#!/usr/bin/env node
/**
 * reap-ticket-branches.ts
 *
 * Finds local git branches and worktrees left behind by a closed or
 * abandoned ticket, and reports what is safe to remove. By default it is
 * read-only: it prints findings plus the exact git commands to run. With
 * `--delete` it removes only what it can prove is merged (see below).
 *
 * Two modes:
 *   --ticket <ref>   Scan every branch in the given repo(s) for one whose
 *                    name contains this ticket number as a delimited
 *                    segment (not adjacent to another digit), e.g. "841"
 *                    matches "fix/841-foo" but not "fix/8410-foo" or
 *                    "fix/1841-foo". Accepts a bare number or a prefixed
 *                    one ("#841", "tracker#841"): only the trailing digits
 *                    are used.
 *   --branch <name>  Skip matching; report on this exact branch name only.
 *                    Used by tools (e.g. a PR-merge cleanup routine) that
 *                    already know the branch and don't need ticket lookup.
 *
 * For each matching branch, classifies it via `gh pr list --head <branch>
 * --state all` (merged / open, never merged / no PR found) so the report
 * can recommend a safe `git branch -d` for the merged case and flag the
 * unmerged case as needing an explicit force delete. Classification is
 * skipped gracefully (not an error) if `gh` isn't installed, isn't
 * authenticated, or the repo has no GitHub remote: the git-level findings
 * are still reported.
 *
 * `--delete` makes it act, but only on branches it can PROVE are merged: the branch tip is
 * already contained in the repo's default branch, or the tip is exactly the head commit of a
 * merged PR (the squash/rebase-merge case, where `git branch -d` refuses even though the work
 * landed). For those it removes the clean worktree (never forced), the local branch and,
 * unless `--keep-remote` is passed, the remote branch. It never touches a branch with an open
 * PR, a protected branch, a dirty worktree, a checked-out branch, or one with commits the PR
 * never contained: those are reported as KEPT with the reason.
 *
 * Usage:
 *   npx tsx scripts/reap-ticket-branches.ts --ticket 841 --repo <path> [--repo <path> ...]
 *   npx tsx scripts/reap-ticket-branches.ts --branch fix/841-foo --repo <path> [--delete [--keep-remote]]
 *
 * Exit codes:
 *   0: ran successfully (regardless of whether anything was found)
 *   1: argument error, or a given --repo path is not a git repository
 */

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { cleanGitEnv } from './git-env.ts';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface WorktreeEntry {
  /** Absolute path of the worktree. */
  path: string;
  /** Branch checked out there, without the "refs/heads/" prefix. Empty for a detached HEAD. */
  branch: string;
  /** Short commit sha. */
  commit: string;
}

export type PrState = 'merged' | 'open' | 'closed-unmerged' | 'none' | 'unavailable';

export interface BranchFinding {
  repoPath: string;
  branch: string;
  commit: string;
  /** Full sha of the branch tip (used to prove a merged PR's head is exactly this branch). */
  tip?: string;
  /** Head commit of the merged PR, when there is one. */
  prHeadOid?: string | null;
  /** The worktree this branch is checked out in, if any (not the main working copy). */
  worktreePath: string | null;
  /** True if this branch is the one currently checked out in its own repo/worktree. */
  isCurrentlyCheckedOut: boolean;
  prState: PrState;
  prNumber: number | null;
  prUrl: string | null;
}

// ---------------------------------------------------------------------------
// CLI parsing
// ---------------------------------------------------------------------------

export interface CliArgs {
  ticket: string | null;
  branch: string | null;
  repos: string[];
  /** Remove what is provably merged instead of only reporting it. */
  deleteMerged: boolean;
  /** With deleteMerged: leave the remote branch alone. */
  keepRemote: boolean;
}

export function parseArgs(argv: string[]): CliArgs {
  const repos: string[] = [];
  let ticket: string | null = null;
  let branch: string | null = null;
  let deleteMerged = false;
  let keepRemote = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--delete') deleteMerged = true;
    if (arg === '--keep-remote') keepRemote = true;
    if (arg === '--ticket' && argv[i + 1]) {
      ticket = argv[++i];
    } else if (arg === '--branch' && argv[i + 1]) {
      branch = argv[++i];
    } else if (arg === '--repo' && argv[i + 1]) {
      repos.push(argv[++i]);
    }
  }

  if (!ticket && !branch) {
    throw new Error('Pass either --ticket <ref> or --branch <name>.');
  }
  if (ticket && branch) {
    throw new Error('Pass only one of --ticket or --branch, not both.');
  }
  if (repos.length === 0) {
    throw new Error('Pass at least one --repo <path>.');
  }

  return { ticket, branch, repos, deleteMerged, keepRemote };
}

// ---------------------------------------------------------------------------
// Ticket matching
// ---------------------------------------------------------------------------

/** Extracts the trailing digits from a ticket reference like "841", "#841", or "tracker#841". */
export function extractTicketNumber(ref: string): string {
  const match = ref.match(/(\d+)\s*$/);
  if (!match) {
    throw new Error(`Could not find a ticket number in "${ref}".`);
  }
  return match[1];
}

/**
 * True if `branchName` contains `ticketNumber` as a delimited segment: the
 * number must not be immediately preceded or followed by another digit.
 * Matches "fix/841-foo" for ticket "841"; does not match "fix/8410-foo" or
 * "fix/1841-foo".
 */
export function branchMatchesTicket(branchName: string, ticketNumber: string): boolean {
  const escaped = ticketNumber.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(?<!\\d)${escaped}(?!\\d)`);
  return pattern.test(branchName);
}

// ---------------------------------------------------------------------------
// Git discovery (I/O)
// ---------------------------------------------------------------------------

// Invoked from this repo's own pre-push hook (among other contexts), whose GIT_* variables would
// override `-C <repoPath>` and point this script at the wrong repository: see cleanGitEnv.
// `quiet` captures git's stderr instead of passing it through, for failures the caller expects
// and handles.
function runGit(repoPath: string, args: string[], { quiet = false } = {}): string {
  return execFileSync('git', ['-C', repoPath, ...args], {
    encoding: 'utf8',
    env: cleanGitEnv(),
    ...(quiet ? { stdio: 'pipe' as const } : {}),
  }).trim();
}

// For git calls whose failure is an expected answer (no origin remote, not a repository).
function tryRunGit(repoPath: string, args: string[]): string | null {
  try {
    return runGit(repoPath, args, { quiet: true });
  } catch {
    return null;
  }
}

/** Parses `git worktree list --porcelain` output into structured entries. */
export function parseWorktreePorcelain(output: string): WorktreeEntry[] {
  const entries: WorktreeEntry[] = [];
  let current: Partial<WorktreeEntry> = {};

  for (const line of output.split('\n')) {
    if (line.startsWith('worktree ')) {
      if (current.path) entries.push(current as WorktreeEntry);
      current = { path: line.slice('worktree '.length), branch: '', commit: '' };
    } else if (line.startsWith('HEAD ')) {
      current.commit = line.slice('HEAD '.length, 'HEAD '.length + 7);
    } else if (line.startsWith('branch ')) {
      current.branch = line.slice('branch '.length).replace(/^refs\/heads\//, '');
    }
  }
  if (current.path) entries.push(current as WorktreeEntry);

  return entries;
}

/** Parses `git branch --list --format=...` output (one "name<TAB>sha" per line) into a map. */
export function parseBranchList(output: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const line of output.split('\n')) {
    if (!line.trim()) continue;
    const [name, sha] = line.split('\t');
    if (name && sha) map.set(name, sha.slice(0, 7));
  }
  return map;
}

function resolveGithubSlug(repoPath: string): string | null {
  const url = tryRunGit(repoPath, ['remote', 'get-url', 'origin']);
  if (!url) return null;
  const match = url.match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/);
  return match ? match[1] : null;
}

function classifyViaGh(repoPath: string, branch: string): Pick<BranchFinding, 'prState' | 'prNumber' | 'prUrl' | 'prHeadOid'> {
  const slug = resolveGithubSlug(repoPath);
  if (!slug) return { prState: 'unavailable', prNumber: null, prUrl: null, prHeadOid: null };

  try {
    const raw = execFileSync(
      'gh',
      ['pr', 'list', '--repo', slug, '--head', branch, '--state', 'all', '--json', 'number,state,url,headRefOid'],
      { encoding: 'utf8' }
    );
    const prs = JSON.parse(raw) as Array<{ number: number; state: string; url: string; headRefOid?: string }>;
    if (prs.length === 0) return { prState: 'none', prNumber: null, prUrl: null, prHeadOid: null };

    // An open PR wins over an older merged one: a branch reused for new work must never be reaped.
    const open = prs.find((pr) => pr.state === 'OPEN');
    if (open) return { prState: 'open', prNumber: open.number, prUrl: open.url, prHeadOid: null };

    const merged = prs.find((pr) => pr.state === 'MERGED');
    if (merged) return { prState: 'merged', prNumber: merged.number, prUrl: merged.url, prHeadOid: merged.headRefOid ?? null };

    const closed = prs[0];
    return { prState: 'closed-unmerged', prNumber: closed.number, prUrl: closed.url, prHeadOid: null };
  } catch {
    return { prState: 'unavailable', prNumber: null, prUrl: null, prHeadOid: null };
  }
}

/** Scans one repo for branches matching the given predicate, across every worktree and every plain local branch. */
export function findBranchesInRepo(repoPath: string, matches: (branchName: string) => boolean): BranchFinding[] {
  if (!existsSync(repoPath)) {
    throw new Error(`Repo path does not exist: ${repoPath}`);
  }
  const topLevel = tryRunGit(repoPath, ['rev-parse', '--show-toplevel']);
  if (!topLevel) {
    throw new Error(`Not a git repository: ${repoPath}`);
  }

  const worktreeOutput = runGit(repoPath, ['worktree', 'list', '--porcelain']);
  const worktrees = parseWorktreePorcelain(worktreeOutput);
  const worktreeByBranch = new Map(worktrees.filter((w) => w.branch).map((w) => [w.branch, w]));

  const branchListOutput = runGit(repoPath, ['branch', '--list', '--format=%(refname:short)\t%(objectname)']);
  const allBranches = parseBranchList(branchListOutput);

  const currentBranch = tryRunGit(repoPath, ['rev-parse', '--abbrev-ref', 'HEAD']);

  const findings: BranchFinding[] = [];
  for (const [branchName, commit] of allBranches) {
    if (!matches(branchName)) continue;

    const worktree = worktreeByBranch.get(branchName);
    const isMainWorktreeBranch = branchName === currentBranch && !worktree;
    const classification = classifyViaGh(repoPath, branchName);

    findings.push({
      repoPath: topLevel,
      branch: branchName,
      commit,
      tip: tryRunGit(repoPath, ['rev-parse', branchName]) ?? undefined,
      worktreePath: worktree && worktree.path !== topLevel ? worktree.path : null,
      isCurrentlyCheckedOut: isMainWorktreeBranch || (!!worktree && worktree.branch === currentBranch && worktree.path === topLevel),
      ...classification,
    });
  }

  return findings;
}

// ---------------------------------------------------------------------------
// Deleting what is provably merged
// ---------------------------------------------------------------------------

/**
 * Branches that must never be deleted by an agent, locally or remotely. Add repo-specific long-lived branches (an automation
 * branch that looks idle between runs) through `REAP_PROTECTED_BRANCHES`, a comma-separated list in the caller's own environment.
 */
export const PROTECTED_BRANCHES: readonly string[] = [
  'main',
  'master',
  'develop',
  'trunk',
  ...(process.env.REAP_PROTECTED_BRANCHES ?? '').split(',').map((b) => b.trim()).filter(Boolean),
];

/**
 * True only when nothing on the branch can be lost: its tip is already in the default branch, or its tip is exactly the
 * head commit of a merged PR (a squash or rebase merge leaves the tip outside the default branch's history, so
 * `git branch -d` refuses even though the work landed).
 */
export function isProvablyMerged(f: Pick<BranchFinding, 'prState' | 'prHeadOid' | 'tip'> & { containedInBase: boolean }): boolean {
  if (f.containedInBase) return true;
  return f.prState === 'merged' && !!f.prHeadOid && !!f.tip && f.prHeadOid === f.tip;
}

export interface ReapOutcome {
  branch: string;
  repoPath: string;
  /** What was removed, in order. */
  removed: string[];
  /** Why the branch was kept, or null when it was reaped. */
  keptBecause: string | null;
}

/** The default branch to compare against: origin's HEAD when known, else origin/main. */
function baseRef(repoPath: string): string {
  const head = tryRunGit(repoPath, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD']);
  return head ?? 'origin/main';
}

/** Removes one finding if, and only if, it is provably merged and nothing in it is dirty, open or protected. */
export function reapFinding(finding: BranchFinding, { keepRemote = false }: { keepRemote?: boolean } = {}): ReapOutcome {
  const out: ReapOutcome = { branch: finding.branch, repoPath: finding.repoPath, removed: [], keptBecause: null };
  const keep = (why: string): ReapOutcome => ({ ...out, keptBecause: why });

  if (PROTECTED_BRANCHES.includes(finding.branch)) return keep('protected branch');
  if (finding.isCurrentlyCheckedOut) return keep('checked out: switch away first');
  if (finding.prState === 'open') return keep(`open PR #${finding.prNumber}`);

  tryRunGit(finding.repoPath, ['fetch', '--quiet', 'origin', '--prune']);
  const containedInBase = tryRunGit(finding.repoPath, ['merge-base', '--is-ancestor', finding.branch, baseRef(finding.repoPath)]) !== null;
  if (!isProvablyMerged({ ...finding, containedInBase })) return keep('not provably merged (commits the merged PR does not contain, or no merged PR)');

  if (finding.worktreePath) {
    if (tryRunGit(finding.worktreePath, ['status', '--porcelain'])) return keep(`worktree has uncommitted changes: ${finding.worktreePath}`);
    if (tryRunGit(finding.repoPath, ['worktree', 'remove', finding.worktreePath]) === null) return keep(`worktree would not remove: ${finding.worktreePath}`);
    out.removed.push(`worktree ${finding.worktreePath}`);
  }

  // Force delete, and only here: the proof above (tip contained in origin's default branch, or tip equal to the merged PR's
  // head) is stronger than the safe delete's check, which compares against the local checked-out branch. That branch is
  // usually behind origin right after a merge, so the safe delete refuses a branch origin already contains.
  if (tryRunGit(finding.repoPath, ['branch', '-D', finding.branch]) === null) return { ...out, keptBecause: 'the force delete was refused' };
  out.removed.push('local branch');

  if (!keepRemote && tryRunGit(finding.repoPath, ['ls-remote', '--exit-code', '--heads', 'origin', finding.branch]) !== null) {
    if (tryRunGit(finding.repoPath, ['push', 'origin', '--delete', finding.branch]) !== null) out.removed.push('remote branch');
    else out.removed.push('remote branch: delete failed or not allowed');
  }
  tryRunGit(finding.repoPath, ['worktree', 'prune']);
  tryRunGit(finding.repoPath, ['fetch', '--quiet', 'origin', '--prune']);
  return out;
}

export function formatReapReport(outcomes: ReapOutcome[]): string {
  if (outcomes.length === 0) return 'No matching local branches or worktrees found.';
  return outcomes
    .map((o) => {
      if (!o.keptBecause) return `REAPED ${o.branch}: ${o.removed.join(', ')}`;
      const done = o.removed.length ? ` (already removed: ${o.removed.join(', ')})` : '';
      return `KEPT   ${o.branch}: ${o.keptBecause}${done}`;
    })
    .join('\n');
}

// ---------------------------------------------------------------------------
// Report formatting
// ---------------------------------------------------------------------------

const PR_STATE_LABEL: Record<PrState, string> = {
  merged: 'merged via PR',
  open: 'open PR, never merged',
  'closed-unmerged': 'closed PR, never merged',
  none: 'no PR found',
  unavailable: 'PR state unavailable (no gh / no auth / no GitHub remote)',
};

/** Builds the recommended git command(s) for one finding. Never executed by this script. */
export function recommendedCommands(finding: BranchFinding): string[] {
  if (finding.isCurrentlyCheckedOut) {
    return [`# currently checked out at ${finding.worktreePath ?? finding.repoPath} -- switch away first`];
  }

  const commands: string[] = [];
  if (finding.worktreePath) {
    commands.push(`git -C ${finding.repoPath} worktree remove ${finding.worktreePath}`);
  }

  if (finding.prState === 'merged') {
    commands.push(`git -C ${finding.repoPath} branch -d ${finding.branch}`);
  } else {
    commands.push(
      `git -C ${finding.repoPath} branch -d ${finding.branch}  # will likely refuse (unmerged)`,
      `git -C ${finding.repoPath} branch -D ${finding.branch}  # force delete -- confirm this branch is really abandoned first`
    );
  }

  return commands;
}

export function formatReport(findings: BranchFinding[]): string {
  if (findings.length === 0) {
    return 'No matching local branches or worktrees found.';
  }

  const lines: string[] = [];
  for (const finding of findings) {
    lines.push(`- ${finding.branch} (${finding.commit}) in ${finding.repoPath}`);
    if (finding.worktreePath) lines.push(`    worktree: ${finding.worktreePath}`);
    lines.push(`    status: ${PR_STATE_LABEL[finding.prState]}${finding.prNumber ? ` (#${finding.prNumber})` : ''}`);
    if (finding.prUrl) lines.push(`    ${finding.prUrl}`);
    for (const cmd of recommendedCommands(finding)) {
      lines.push(`    ${cmd}`);
    }
  }
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  let args: CliArgs;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error((error as Error).message);
    console.error('Usage: reap-ticket-branches.ts (--ticket <ref> | --branch <name>) --repo <path> [--repo <path> ...] [--delete [--keep-remote]]');
    process.exit(1);
  }

  const matches = args.ticket
    ? (branchName: string) => branchMatchesTicket(branchName, extractTicketNumber(args.ticket as string))
    : (branchName: string) => branchName === args.branch;

  const allFindings: BranchFinding[] = [];
  for (const repoPath of args.repos) {
    try {
      allFindings.push(...findBranchesInRepo(repoPath, matches));
    } catch (error) {
      console.error((error as Error).message);
      process.exit(1);
    }
  }

  if (args.deleteMerged) {
    console.log(formatReapReport(allFindings.map((f) => reapFinding(f, { keepRemote: args.keepRemote }))));
    return;
  }
  console.log(formatReport(allFindings));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
