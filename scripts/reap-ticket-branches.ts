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
 * `--delete` makes it act, but only on branches it can PROVE are merged, by any of three proofs:
 * the branch tip is already contained in the repo's default branch; the tip is exactly the head
 * commit of a merged PR; or every commit on the branch is patch-equivalent to a commit already in
 * the default branch (`git cherry`, or the branch's combined diff matching one default-branch
 * commit's patch id: the squash-merge and rewritten-history cases, where `git branch -d` refuses
 * even though the work landed). For those it removes the clean worktree (never forced) and the
 * local branch together, or neither, and, only with `--delete-remote`, the remote branch. It never
 * touches a branch with an open PR, a protected branch, a dirty worktree, a checked-out branch,
 * or one with commits found nowhere else: those are reported as KEPT with the reason.
 *
 * `--scan-merged` is the read-only decision list over one or more repos: per repo, the provably
 * merged branches (safe to remove), branches with commits found nowhere else, worktrees with
 * uncommitted changes and detached worktrees. Add `--delete` to also remove the provably merged
 * ones. `--protect <branch>` (repeatable, or comma-separated) names extra branches that are never
 * touched; the default branch is always protected.
 *
 * Usage:
 *   npx tsx scripts/reap-ticket-branches.ts --ticket 841 --repo <path> [--repo <path> ...]
 *   npx tsx scripts/reap-ticket-branches.ts --branch fix/841-foo --repo <path> [--delete [--delete-remote]] [--protect <b>]
 *   npx tsx scripts/reap-ticket-branches.ts --scan-merged --repo <path> [--repo <path> ...] [--protect <b>] [--delete [--delete-remote]]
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
  /** With deleteMerged: also delete the remote branch (never done otherwise). */
  deleteRemote: boolean;
  /** Read-only decision list over every given repo instead of a ticket or branch lookup. */
  scanMerged: boolean;
  /** Extra branch names that are never touched, on top of the built-in protected list. */
  protect: string[];
}

export function parseArgs(argv: string[]): CliArgs {
  const repos: string[] = [];
  let ticket: string | null = null;
  let branch: string | null = null;
  let deleteMerged = false;
  let deleteRemote = false;
  let scanMerged = false;
  const protect: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--delete') deleteMerged = true;
    if (arg === '--delete-remote') deleteRemote = true;
    if (arg === '--scan-merged') scanMerged = true;
    if (arg === '--protect' && argv[i + 1]) {
      protect.push(...argv[++i].split(',').map((b) => b.trim()).filter(Boolean));
      continue;
    }
    if (arg === '--ticket' && argv[i + 1]) {
      ticket = argv[++i];
    } else if (arg === '--branch' && argv[i + 1]) {
      branch = argv[++i];
    } else if (arg === '--repo' && argv[i + 1]) {
      repos.push(argv[++i]);
    }
  }

  if (!ticket && !branch && !scanMerged) {
    throw new Error('Pass either --ticket <ref> or --branch <name> (or --scan-merged).');
  }
  if ((ticket && branch) || (scanMerged && (ticket || branch))) {
    throw new Error('Pass only one of --ticket, --branch or --scan-merged.');
  }
  if (repos.length === 0) {
    throw new Error('Pass at least one --repo <path>.');
  }

  return { ticket, branch, repos, deleteMerged, deleteRemote, scanMerged, protect };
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
 * True only when nothing on the branch can be lost: its tip is already in the default branch, its tip is exactly the
 * head commit of a merged PR, or every commit on it is patch-equivalent to a commit already in the default branch
 * (squash and rebase merges leave the tip outside the default branch's history, so `git branch -d` refuses even
 * though the work landed).
 */
export function isProvablyMerged(
  f: Pick<BranchFinding, 'prState' | 'prHeadOid' | 'tip'> & { containedInBase: boolean; patchEquivalent?: boolean },
): boolean {
  if (f.containedInBase || f.patchEquivalent) return true;
  return f.prState === 'merged' && !!f.prHeadOid && !!f.tip && f.prHeadOid === f.tip;
}

/** Patch ids ("<patch-id> <commit>" lines) of whatever diff text is piped in. */
function patchIds(repoPath: string, diffArgs: string[]): string[] {
  const diff = execFileSync('git', ['-C', repoPath, ...diffArgs], { encoding: 'utf8', env: cleanGitEnv(), stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024 });
  if (!diff.trim()) return [];
  const ids = execFileSync('git', ['-C', repoPath, 'patch-id', '--stable'], { encoding: 'utf8', env: cleanGitEnv(), input: diff, stdio: ['pipe', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  return ids.split('\n').filter(Boolean);
}

/** Commits on `branch` whose patch is not found in `base` (`git cherry` "+" lines). Null when git cannot tell. */
export function commitsNotInBase(repoPath: string, branch: string, base: string): number | null {
  const cherry = tryRunGit(repoPath, ['cherry', base, branch]);
  if (cherry === null) return null;
  return cherry.split('\n').filter((l) => l.startsWith('+')).length;
}

/**
 * True when every commit on `branch` is already in `base` by patch: each commit has a patch-equivalent commit there
 * (rebase, cherry-pick), or the branch's combined change equals a single commit's patch in `base` (a squash merge).
 * Any commit found nowhere else makes this false; any doubt makes it false.
 */
export function isPatchEquivalentToBase(repoPath: string, branch: string, base: string): boolean {
  const missing = commitsNotInBase(repoPath, branch, base);
  if (missing === null) return false;
  if (missing === 0) return true;

  const mergeBase = tryRunGit(repoPath, ['merge-base', base, branch]);
  if (!mergeBase) return false;
  try {
    const combined = patchIds(repoPath, ['diff', mergeBase, branch])[0]?.split(' ')[0];
    if (!combined) return false;
    const baseIds = patchIds(repoPath, ['log', '-p', '--no-merges', '--max-count=1000', `${mergeBase}..${base}`]);
    return baseIds.some((line) => line.split(' ')[0] === combined);
  } catch {
    return false;
  }
}

export interface ReapOutcome {
  branch: string;
  repoPath: string;
  /** What was removed, in order. */
  removed: string[];
  /** Why the branch was kept, or null when it was reaped. */
  keptBecause: string | null;
}

/** The default branch to compare against: origin's HEAD when known, else origin/main, else a local main or master. */
function baseRef(repoPath: string): string {
  const head = tryRunGit(repoPath, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD']);
  if (head) return head;
  for (const candidate of ['origin/main', 'origin/master', 'main', 'master']) {
    if (tryRunGit(repoPath, ['rev-parse', '--verify', '--quiet', candidate]) !== null) return candidate;
  }
  return 'origin/main';
}

export interface ReapOptions {
  /** Also delete the remote branch (never done otherwise). */
  deleteRemote?: boolean;
  /** Extra branch names that are never touched. */
  protect?: string[];
}

function isProtected(branch: string, base: string, protect: string[] = []): boolean {
  return PROTECTED_BRANCHES.includes(branch) || protect.includes(branch) || branch === base.replace(/^origin\//, '');
}

/** Removes one finding if, and only if, it is provably merged and nothing in it is dirty, open or protected. */
export function reapFinding(finding: BranchFinding, { deleteRemote = false, protect = [] }: ReapOptions = {}): ReapOutcome {
  const out: ReapOutcome = { branch: finding.branch, repoPath: finding.repoPath, removed: [], keptBecause: null };
  const keep = (why: string): ReapOutcome => ({ ...out, keptBecause: why });

  const base = baseRef(finding.repoPath);
  if (isProtected(finding.branch, base, protect)) return keep('protected branch');
  if (finding.isCurrentlyCheckedOut) return keep('checked out: switch away first');
  if (finding.prState === 'open') return keep(`open PR #${finding.prNumber}`);

  tryRunGit(finding.repoPath, ['fetch', '--quiet', 'origin', '--prune']);
  const containedInBase = tryRunGit(finding.repoPath, ['merge-base', '--is-ancestor', finding.branch, base]) !== null;
  const patchEquivalent = containedInBase || isPatchEquivalentToBase(finding.repoPath, finding.branch, base);
  if (!isProvablyMerged({ ...finding, containedInBase, patchEquivalent })) {
    return keep('not provably merged (commits found nowhere else, or no merged PR)');
  }

  // Worktree and branch go together or not at all: a refused branch delete puts the worktree back.
  if (finding.worktreePath) {
    if (tryRunGit(finding.worktreePath, ['status', '--porcelain'])) return keep(`worktree has uncommitted changes: ${finding.worktreePath}`);
    if (tryRunGit(finding.repoPath, ['worktree', 'remove', finding.worktreePath]) === null) return keep(`worktree would not remove: ${finding.worktreePath}`);
  }

  // Remote safety is decided before the local branch goes: the remote copy must be the same commit, or already in base.
  const remoteLine = deleteRemote ? tryRunGit(finding.repoPath, ['ls-remote', '--heads', 'origin', finding.branch]) : null;
  const remoteSha = remoteLine ? remoteLine.split(/\s/)[0] : null;

  // Force delete, and only here: the proof above is stronger than the safe delete's check, which compares against the
  // local checked-out branch. That branch is usually behind origin right after a merge, so the safe delete refuses a
  // branch origin already contains.
  if (tryRunGit(finding.repoPath, ['branch', '-D', finding.branch]) === null) {
    if (finding.worktreePath) {
      const restored = tryRunGit(finding.repoPath, ['worktree', 'add', finding.worktreePath, finding.branch]) !== null;
      return keep(`the force delete was refused${restored ? '; the worktree was put back' : `; the worktree could not be put back: ${finding.worktreePath}`}`);
    }
    return keep('the force delete was refused');
  }
  if (finding.worktreePath) out.removed.push(`worktree ${finding.worktreePath}`);
  out.removed.push('local branch');

  if (remoteSha) {
    const sameAsLocal = remoteSha === finding.tip;
    const inBase = tryRunGit(finding.repoPath, ['merge-base', '--is-ancestor', remoteSha, base]) !== null;
    if (!sameAsLocal && !inBase) out.removed.push('remote branch: kept (it holds commits the local branch did not have)');
    else if (tryRunGit(finding.repoPath, ['push', 'origin', '--delete', finding.branch]) !== null) out.removed.push('remote branch');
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
// Scan: the decision list over one or more repos (read-only)
// ---------------------------------------------------------------------------

export interface ScanRemovable { branch: string; proof: string; worktreePath: string | null; finding: BranchFinding }
export interface ScanUnique { branch: string; commits: number; age: string }
export interface ScanDirty { path: string; branch: string; changes: string[] }
export interface ScanDetached { path: string; commit: string; purpose: string }
export interface ScanResult {
  repoPath: string;
  removable: ScanRemovable[];
  unique: ScanUnique[];
  dirty: ScanDirty[];
  detached: ScanDetached[];
}

const PURPOSE_HINTS = ['deploy', 'preview', 'release', 'build', 'staging', 'review'];

function inferPurpose(repoPath: string, wt: WorktreeEntry): string {
  const name = wt.path.split('/').pop() ?? '';
  const hint = PURPOSE_HINTS.find((h) => name.toLowerCase().includes(h));
  if (hint) return `looks like a ${hint} worktree (from its folder name)`;
  const subject = tryRunGit(wt.path, ['log', '-1', '--format=%s']) ?? tryRunGit(repoPath, ['log', '-1', '--format=%s', wt.commit]);
  return subject ? `purpose unknown; at "${subject}"` : 'purpose unknown';
}

/** Read-only: classifies every non-protected branch and every worktree of one repo. */
export function scanRepo(repoPath: string, { protect = [] }: { protect?: string[] } = {}): ScanResult {
  if (!existsSync(repoPath)) throw new Error(`Repo path does not exist: ${repoPath}`);
  const topLevel = tryRunGit(repoPath, ['rev-parse', '--show-toplevel']);
  if (!topLevel) throw new Error(`Not a git repository: ${repoPath}`);

  const base = baseRef(topLevel);
  const worktrees = parseWorktreePorcelain(runGit(topLevel, ['worktree', 'list', '--porcelain']));
  const mainWorktree = worktrees[0];
  const worktreeByBranch = new Map(worktrees.filter((w) => w.branch).map((w) => [w.branch, w]));
  const result: ScanResult = { repoPath: topLevel, removable: [], unique: [], dirty: [], detached: [] };

  const dirtyPaths = new Set<string>();
  for (const wt of worktrees) {
    const status = tryRunGit(wt.path, ['status', '--porcelain']);
    if (status) {
      dirtyPaths.add(wt.path);
      result.dirty.push({ path: wt.path, branch: wt.branch || '(detached)', changes: status.split('\n') });
    }
    if (!wt.branch && wt.path !== mainWorktree?.path) result.detached.push({ path: wt.path, commit: wt.commit, purpose: inferPurpose(topLevel, wt) });
  }

  const names = (tryRunGit(topLevel, ['for-each-ref', '--format=%(refname:short)', 'refs/heads']) ?? '').split('\n').filter(Boolean);
  for (const branch of names) {
    if (isProtected(branch, base, protect)) continue;
    const wt = worktreeByBranch.get(branch);
    if (wt && wt.path === mainWorktree?.path) continue; // checked out in the main working copy: live work
    const tip = tryRunGit(topLevel, ['rev-parse', branch]) ?? undefined;
    const pr = classifyViaGh(topLevel, branch);
    if (pr.prState === 'open') continue;
    const finding: BranchFinding = {
      repoPath: topLevel, branch, commit: (tip ?? '').slice(0, 7), tip, worktreePath: wt?.path ?? null, isCurrentlyCheckedOut: false, ...pr,
    };
    const contained = tryRunGit(topLevel, ['merge-base', '--is-ancestor', branch, base]) !== null;
    const patchEq = contained || isPatchEquivalentToBase(topLevel, branch, base);
    if (isProvablyMerged({ ...finding, containedInBase: contained, patchEquivalent: patchEq })) {
      if (wt && dirtyPaths.has(wt.path)) continue; // listed as a dirty worktree instead
      const proof = contained ? `tip is in ${base}` : patchEq ? `every commit is already in ${base} by patch` : `tip is the head of merged PR #${pr.prNumber}`;
      result.removable.push({ branch, proof, worktreePath: finding.worktreePath, finding });
    } else {
      const commits = commitsNotInBase(topLevel, branch, base) ?? 0;
      const age = tryRunGit(topLevel, ['log', '-1', '--format=%cr', branch]) ?? 'unknown age';
      result.unique.push({ branch, commits, age });
    }
  }
  return result;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function formatScanReport(results: ScanResult[]): string {
  const lines: string[] = [];
  for (const r of results) {
    lines.push(r.repoPath);
    for (const b of r.removable) lines.push(`  REMOVE   ${b.branch}: ${b.proof}${b.worktreePath ? ` (with its worktree ${b.worktreePath})` : ''}`);
    for (const b of r.unique) lines.push(`  UNIQUE   ${b.branch}: ${plural(b.commits, 'commit')} not found elsewhere, last commit ${b.age}`);
    for (const d of r.dirty) {
      const shown = d.changes.slice(0, 5).join('; ');
      lines.push(`  DIRTY    ${d.path} (${d.branch}): ${shown}${d.changes.length > 5 ? `; and ${d.changes.length - 5} more` : ''}`);
    }
    for (const d of r.detached) lines.push(`  DETACHED ${d.path} at ${d.commit}: ${d.purpose}`);
    if (!r.removable.length && !r.unique.length && !r.dirty.length && !r.detached.length) lines.push('  nothing to remove or decide');
  }
  if (results.some((r) => r.removable.length)) lines.push('', 'Re-run with --delete to remove the REMOVE lines (add --delete-remote to delete their remote branches too).');
  return lines.join('\n');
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
    console.error('Usage: reap-ticket-branches.ts (--ticket <ref> | --branch <name> | --scan-merged) --repo <path> [--repo <path> ...] [--protect <branch>] [--delete [--delete-remote]]');
    process.exit(1);
  }

  if (args.scanMerged) {
    const results: ScanResult[] = [];
    for (const repoPath of args.repos) {
      try {
        results.push(scanRepo(repoPath, { protect: args.protect }));
      } catch (error) {
        console.error((error as Error).message);
        process.exit(1);
      }
    }
    console.log(formatScanReport(args.deleteMerged ? results.map((r) => ({ ...r, removable: [] })) : results));
    if (args.deleteMerged) {
      const outcomes = results.flatMap((r) => r.removable.map((b) => reapFinding(b.finding, { deleteRemote: args.deleteRemote, protect: args.protect })));
      console.log(formatReapReport(outcomes));
    }
    return;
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
    console.log(formatReapReport(allFindings.map((f) => reapFinding(f, { deleteRemote: args.deleteRemote, protect: args.protect }))));
    return;
  }
  console.log(formatReport(allFindings));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
