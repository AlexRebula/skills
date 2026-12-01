import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanGitEnv } from './git-env';
import {
  branchMatchesTicket,
  extractTicketNumber,
  findBranchesInRepo,
  parseArgs,
  parseBranchList,
  parseWorktreePorcelain,
  recommendedCommands,
  formatReport,
  isProvablyMerged,
  reapFinding,
  formatReapReport,
  PROTECTED_BRANCHES,
  scanRepo,
  formatScanReport,
  type BranchFinding,
} from './reap-ticket-branches';

// ---------------------------------------------------------------------------
// Pure function unit tests
// ---------------------------------------------------------------------------

describe('parseArgs', () => {
  it('parses --ticket and one or more --repo flags', () => {
    const args = parseArgs(['--ticket', '841', '--repo', '/a', '--repo', '/b']);
    expect(args).toEqual({ ticket: '841', branch: null, repos: ['/a', '/b'], deleteMerged: false, deleteRemote: false, scanMerged: false, protect: [] });
  });

  it('parses --branch mode', () => {
    const args = parseArgs(['--branch', 'fix/841-foo', '--repo', '/a']);
    expect(args).toEqual({ ticket: null, branch: 'fix/841-foo', repos: ['/a'], deleteMerged: false, deleteRemote: false, scanMerged: false, protect: [] });
  });

  it('throws when neither --ticket nor --branch is given', () => {
    expect(() => parseArgs(['--repo', '/a'])).toThrow(/--ticket.*--branch/);
  });

  it('throws when both --ticket and --branch are given', () => {
    expect(() => parseArgs(['--ticket', '841', '--branch', 'foo', '--repo', '/a'])).toThrow(/only one/);
  });

  it('throws when no --repo is given', () => {
    expect(() => parseArgs(['--ticket', '841'])).toThrow(/--repo/);
  });
});

describe('extractTicketNumber', () => {
  it('accepts a bare number', () => {
    expect(extractTicketNumber('841')).toBe('841');
  });

  it('extracts trailing digits from a hash-prefixed ref', () => {
    expect(extractTicketNumber('#841')).toBe('841');
  });

  it('extracts trailing digits from a tracker-prefixed ref', () => {
    expect(extractTicketNumber('tracker#841')).toBe('841');
  });

  it('throws when no digits are present', () => {
    expect(() => extractTicketNumber('no-number-here')).toThrow();
  });
});

describe('branchMatchesTicket', () => {
  it('matches the ticket number as a delimited segment', () => {
    expect(branchMatchesTicket('fix/841-hero-background', '841')).toBe(true);
  });

  it('does not match a longer number that merely contains the ticket digits', () => {
    expect(branchMatchesTicket('fix/8410-something', '841')).toBe(false);
    expect(branchMatchesTicket('fix/1841-something', '841')).toBe(false);
  });

  it('does not false-positive on a short ticket number inside a longer one', () => {
    expect(branchMatchesTicket('fix/848-plus-mark', '8')).toBe(false);
  });

  it('matches at the start or end of the branch name', () => {
    expect(branchMatchesTicket('841-fix', '841')).toBe(true);
    expect(branchMatchesTicket('fix-841', '841')).toBe(true);
  });
});

describe('parseWorktreePorcelain', () => {
  it('parses one worktree entry', () => {
    const output = ['worktree /repo', 'HEAD abc1234abcdef', 'branch refs/heads/main', ''].join('\n');
    expect(parseWorktreePorcelain(output)).toEqual([{ path: '/repo', branch: 'main', commit: 'abc1234' }]);
  });

  it('parses multiple worktree entries, including a detached HEAD with no branch line', () => {
    const output = [
      'worktree /repo',
      'HEAD abc1234abcdef',
      'branch refs/heads/main',
      '',
      'worktree /repo-worktrees/fix-841',
      'HEAD def5678abcdef',
      'branch refs/heads/fix/841-foo',
      '',
      'worktree /repo-worktrees/detached',
      'HEAD 9999999abcdef',
      'detached',
      '',
    ].join('\n');
    const parsed = parseWorktreePorcelain(output);
    expect(parsed).toHaveLength(3);
    expect(parsed[1]).toEqual({ path: '/repo-worktrees/fix-841', branch: 'fix/841-foo', commit: 'def5678' });
    expect(parsed[2].branch).toBe('');
  });
});

describe('parseBranchList', () => {
  it('parses name/sha pairs', () => {
    const output = 'main\tabc1234abcdef\nfix/841-foo\tdef5678abcdef\n';
    const map = parseBranchList(output);
    expect(map.get('main')).toBe('abc1234');
    expect(map.get('fix/841-foo')).toBe('def5678');
  });

  it('ignores blank lines', () => {
    const output = 'main\tabc1234abcdef\n\n';
    expect(parseBranchList(output).size).toBe(1);
  });
});

describe('recommendedCommands', () => {
  const base: BranchFinding = {
    repoPath: '/repo',
    branch: 'fix/841-foo',
    commit: 'abc1234',
    worktreePath: null,
    isCurrentlyCheckedOut: false,
    prState: 'none',
    prNumber: null,
    prUrl: null,
  };

  it('recommends a safe delete for a merged branch', () => {
    const commands = recommendedCommands({ ...base, prState: 'merged', prNumber: 155 });
    expect(commands).toEqual(['git -C /repo branch -d fix/841-foo']);
  });

  it('recommends trying -d then flags -D as needing confirmation for an unmerged branch', () => {
    const commands = recommendedCommands({ ...base, prState: 'none' });
    expect(commands[0]).toContain('branch -d fix/841-foo');
    expect(commands[1]).toContain('branch -D fix/841-foo');
    expect(commands[1]).toContain('confirm');
  });

  it('includes a worktree remove command when the branch lives in a dedicated worktree', () => {
    const commands = recommendedCommands({ ...base, worktreePath: '/repo-worktrees/fix-841' });
    expect(commands[0]).toBe('git -C /repo worktree remove /repo-worktrees/fix-841');
  });

  it('never recommends a delete command for the currently checked out branch', () => {
    const commands = recommendedCommands({ ...base, isCurrentlyCheckedOut: true });
    expect(commands).toHaveLength(1);
    expect(commands[0]).toContain('switch away first');
    expect(commands[0]).not.toContain('branch -d');
    expect(commands[0]).not.toContain('branch -D');
  });
});

describe('formatReport', () => {
  it('reports no findings plainly', () => {
    expect(formatReport([])).toBe('No matching local branches or worktrees found.');
  });

  it('includes the branch, status label, and recommended commands', () => {
    const finding: BranchFinding = {
      repoPath: '/repo',
      branch: 'fix/841-foo',
      commit: 'abc1234',
      worktreePath: null,
      isCurrentlyCheckedOut: false,
      prState: 'merged',
      prNumber: 155,
      prUrl: 'https://github.com/org/repo/pull/155',
    };
    const report = formatReport([finding]);
    expect(report).toContain('fix/841-foo');
    expect(report).toContain('merged via PR (#155)');
    expect(report).toContain('https://github.com/org/repo/pull/155');
    expect(report).toContain('branch -d fix/841-foo');
  });
});

// ---------------------------------------------------------------------------
// End-to-end discovery test against a real temp git repo (no GitHub remote,
// so PR classification is exercised in its graceful "unavailable" path).
// ---------------------------------------------------------------------------

describe('findBranchesInRepo (integration, real git, no GitHub remote)', () => {
  let repoPath: string;

  beforeEach(() => {
    repoPath = mkdtempSync(join(tmpdir(), 'reap-ticket-branches-fixture-'));
    const git = (...args: string[]) =>
      execFileSync('git', args, { cwd: repoPath, encoding: 'utf8', env: cleanGitEnv() });
    git('init', '--quiet', '--initial-branch=main');
    git('config', 'user.email', 'test@example.com');
    git('config', 'user.name', 'Test');
    git('commit', '--allow-empty', '-m', 'initial');
    git('branch', 'fix/841-hero-background');
    git('branch', 'fix/8410-unrelated');
  });

  afterEach(() => {
    rmSync(repoPath, { recursive: true, force: true });
  });

  it('finds a plain local branch matching the ticket number, and reports PR state as unavailable with no GitHub remote', () => {
    const findings = findBranchesInRepo(repoPath, (name: string) => branchMatchesTicket(name, '841'));
    expect(findings).toHaveLength(1);
    expect(findings[0].branch).toBe('fix/841-hero-background');
    expect(findings[0].worktreePath).toBeNull();
    expect(findings[0].isCurrentlyCheckedOut).toBe(false);
    expect(findings[0].prState).toBe('unavailable');
  });

  it('flags the currently checked out branch and excludes it from delete recommendations', () => {
    execFileSync('git', ['-C', repoPath, 'checkout', 'fix/841-hero-background'], {
      encoding: 'utf8',
      env: cleanGitEnv(),
    });

    const findings = findBranchesInRepo(repoPath, (name: string) => branchMatchesTicket(name, '841'));
    expect(findings[0].isCurrentlyCheckedOut).toBe(true);
    expect(recommendedCommands(findings[0])[0]).toContain('switch away first');
  });

  it('writes nothing to stderr when git fails in a way it expects (no origin remote)', () => {
    // git writes straight to the inherited stderr file descriptor, which a spy on
    // process.stderr can't see, so run the lookup in a child process and read its stderr.
    const modulePath = fileURLToPath(new URL('./reap-ticket-branches.ts', import.meta.url));
    const script = [
      `import { findBranchesInRepo } from ${JSON.stringify(modulePath)};`,
      `const findings = findBranchesInRepo(${JSON.stringify(repoPath)}, (name) => name === 'fix/841-hero-background');`,
      'process.stdout.write(findings[0].prState);',
    ].join('\n');

    const child = spawnSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e', script], {
      encoding: 'utf8',
      env: cleanGitEnv(),
    });

    expect(child.status).toBe(0);
    expect(child.stdout).toBe('unavailable');
    expect(child.stderr).toBe('');
  });
});

// ---------------------------------------------------------------------------
// Regression: this module must not inherit ambient GIT_* env vars (e.g. from
// the real git hook that invokes it) into its own `-C <repoPath>` git calls,
// or it silently inspects the wrong repository. See cleanGitEnv in
// git-env.ts for the full scenario this guards against.
// ---------------------------------------------------------------------------

describe('findBranchesInRepo (regression: does not leak ambient GIT_* env into its own git calls)', () => {
  let repoPath: string;
  const originalGitDir = process.env.GIT_DIR;
  const originalGitWorkTree = process.env.GIT_WORK_TREE;

  beforeEach(() => {
    repoPath = mkdtempSync(join(tmpdir(), 'reap-ticket-branches-fixture-'));
    const git = (...args: string[]) =>
      execFileSync('git', args, { cwd: repoPath, encoding: 'utf8', env: cleanGitEnv() });
    git('init', '--quiet', '--initial-branch=main');
    git('config', 'user.email', 'test@example.com');
    git('config', 'user.name', 'Test');
    git('commit', '--allow-empty', '-m', 'initial');
    git('branch', 'fix/841-hero-background');
  });

  afterEach(() => {
    rmSync(repoPath, { recursive: true, force: true });
    if (originalGitDir === undefined) delete process.env.GIT_DIR;
    else process.env.GIT_DIR = originalGitDir;
    if (originalGitWorkTree === undefined) delete process.env.GIT_WORK_TREE;
    else process.env.GIT_WORK_TREE = originalGitWorkTree;
    vi.resetModules();
  });

  it('still finds the fixture repo\'s own branch when GIT_DIR/GIT_WORK_TREE point elsewhere in the ambient environment', async () => {
    // Poison the environment the way a real git hook invocation would, THEN
    // (re-)import the module, matching how a real short-lived CLI process runs.
    process.env.GIT_DIR = '/nonexistent/poisoned-git-dir';
    process.env.GIT_WORK_TREE = '/nonexistent/poisoned-work-tree';
    vi.resetModules();
    const { findBranchesInRepo: freshFindBranchesInRepo, branchMatchesTicket: freshBranchMatchesTicket } =
      await import('./reap-ticket-branches');

    const findings = freshFindBranchesInRepo(repoPath, (name: string) => freshBranchMatchesTicket(name, '841'));

    expect(findings).toHaveLength(1);
    expect(findings[0].branch).toBe('fix/841-hero-background');
  });
});

// ---------------------------------------------------------------------------
// Deleting only what is provably merged
// ---------------------------------------------------------------------------

describe('parseArgs --delete', () => {
  it('turns on deleting and, separately and only when asked, deleting the remote branch', () => {
    expect(parseArgs(['--branch', 'a', '--repo', '/r', '--delete'])).toMatchObject({ deleteMerged: true, deleteRemote: false });
    expect(parseArgs(['--branch', 'a', '--repo', '/r', '--delete', '--delete-remote'])).toMatchObject({ deleteMerged: true, deleteRemote: true });
  });
});

describe('parseArgs --scan-merged and --protect', () => {
  it('needs no --ticket or --branch in scan mode, and takes several repos', () => {
    expect(parseArgs(['--scan-merged', '--repo', '/a', '--repo', '/b'])).toMatchObject({ scanMerged: true, repos: ['/a', '/b'] });
  });
  it('collects repeated and comma-separated --protect values', () => {
    expect(parseArgs(['--scan-merged', '--repo', '/a', '--protect', 'nightly', '--protect', 'x, y']).protect).toEqual(['nightly', 'x', 'y']);
  });
  it('still needs a repo in scan mode', () => {
    expect(() => parseArgs(['--scan-merged'])).toThrow(/--repo/);
  });
});

describe('isProvablyMerged', () => {
  const base = { prState: 'none' as const, prHeadOid: null, tip: 'aaa', containedInBase: false };
  it('is true when the tip is already in the default branch', () => {
    expect(isProvablyMerged({ ...base, containedInBase: true })).toBe(true);
  });
  it('is true for a squash or rebase merge whose PR head is exactly the branch tip', () => {
    expect(isProvablyMerged({ ...base, prState: 'merged', prHeadOid: 'aaa' })).toBe(true);
  });
  it('is false when the branch has commits the merged PR did not contain', () => {
    expect(isProvablyMerged({ ...base, prState: 'merged', prHeadOid: 'bbb' })).toBe(false);
  });
  it('is false with no merged PR and the tip outside the default branch', () => {
    expect(isProvablyMerged(base)).toBe(false);
    expect(isProvablyMerged({ ...base, prState: 'open', prHeadOid: 'aaa' })).toBe(false);
  });
});

describe('reapFinding (integration, real git, no remote)', () => {
  let dir: string;
  const git = (args: string[], cwd = dir) => execFileSync('git', args, { cwd, encoding: 'utf8', env: cleanGitEnv() }).trim();
  const finding = (branch: string, extra: Partial<BranchFinding> = {}): BranchFinding => ({
    repoPath: dir, branch, commit: '', tip: git(['rev-parse', branch]), worktreePath: null, isCurrentlyCheckedOut: false,
    prState: 'unavailable', prNumber: null, prUrl: null, prHeadOid: null, ...extra,
  });

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'reap-delete-'));
    git(['init', '-q', '-b', 'main']);
    git(['config', 'user.email', 't@t.t']); git(['config', 'user.name', 't']);
    git(['commit', '-q', '--allow-empty', '-m', 'init']);
    git(['update-ref', 'refs/remotes/origin/main', 'main']);
  });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  it('removes a branch already contained in the default branch, and its clean worktree', () => {
    git(['branch', 'feature/done']);
    const wt = join(dir, '..', `${dir.split('/').pop()}-wt`);
    git(['worktree', 'add', '-q', wt, 'feature/done']);
    const out = reapFinding(finding('feature/done', { worktreePath: wt }), { deleteRemote: false });
    expect(out.keptBecause).toBeNull();
    expect(git(['branch', '--list', 'feature/done'])).toBe('');
    rmSync(wt, { recursive: true, force: true });
  });

  it('removes a branch that origin already contains even while the local main is still behind origin', () => {
    git(['checkout', '-q', '-b', 'feature/behind']);
    git(['commit', '-q', '--allow-empty', '-m', 'landed on origin']);
    git(['update-ref', 'refs/remotes/origin/main', 'feature/behind']);
    git(['checkout', '-q', 'main']);
    const out = reapFinding(finding('feature/behind'), { deleteRemote: false });
    expect(out.keptBecause).toBeNull();
    expect(git(['branch', '--list', 'feature/behind'])).toBe('');
  });

  it('reports what it already removed when a later step is refused', () => {
    expect(formatReapReport([{ branch: 'b', repoPath: '/r', removed: ['worktree /w'], keptBecause: 'the force delete was refused' }])).toBe(
      'KEPT   b: the force delete was refused (already removed: worktree /w)',
    );
  });

  it('keeps a branch with commits that are not in the default branch, even if a PR once merged', () => {
    git(['checkout', '-q', '-b', 'feature/extra']);
    git(['commit', '-q', '--allow-empty', '-m', 'unmerged work']);
    git(['checkout', '-q', 'main']);
    const out = reapFinding(finding('feature/extra', { prState: 'merged', prHeadOid: 'someotheroid' }));
    expect(out.keptBecause).toMatch(/not provably merged/);
    expect(git(['branch', '--list', 'feature/extra'])).not.toBe('');
  });

  it('removes a squash-merged branch whose tip is exactly the merged PR head, using -D', () => {
    git(['checkout', '-q', '-b', 'feature/squashed']);
    git(['commit', '-q', '--allow-empty', '-m', 'squashed away']);
    git(['checkout', '-q', 'main']);
    const f = finding('feature/squashed');
    const out = reapFinding({ ...f, prState: 'merged', prHeadOid: f.tip }, { deleteRemote: false });
    expect(out.keptBecause).toBeNull();
    expect(out.removed).toContain('local branch');
  });

  it('keeps a branch whose worktree has uncommitted changes', () => {
    git(['branch', 'feature/dirty']);
    const wt = join(dir, '..', `${dir.split('/').pop()}-dirty`);
    git(['worktree', 'add', '-q', wt, 'feature/dirty']);
    execFileSync('sh', ['-c', 'echo x > new.txt'], { cwd: wt });
    const out = reapFinding(finding('feature/dirty', { worktreePath: wt }));
    expect(out.keptBecause).toMatch(/uncommitted/);
    expect(git(['branch', '--list', 'feature/dirty'])).not.toBe('');
    git(['worktree', 'remove', '--force', wt]);
  });

  it('never touches an open PR, a protected branch or the checked-out branch', () => {
    git(['branch', 'feature/open']);
    expect(reapFinding(finding('feature/open', { prState: 'open', prNumber: 7 })).keptBecause).toMatch(/open PR #7/);
    expect(PROTECTED_BRANCHES).toEqual(expect.arrayContaining(['main', 'master']));
    expect(reapFinding(finding('main')).keptBecause).toMatch(/protected/);
    git(['branch', 'feature/here']);
    expect(reapFinding(finding('feature/here', { isCurrentlyCheckedOut: true })).keptBecause).toMatch(/checked out/);
  });
});

// ---------------------------------------------------------------------------
// Patch-equivalence proof, protection, atomic removal, remote deletion, scan
// ---------------------------------------------------------------------------

describe('patch-equivalence proof and scan (integration, real git)', () => {
  let dir: string;
  const cleanup: string[] = [];
  const git = (args: string[], cwd = dir) => execFileSync('git', args, { cwd, encoding: 'utf8', env: cleanGitEnv() }).trim();
  const write = (file: string, text: string, cwd = dir) => writeFileSync(join(cwd, file), text);
  const commitFile = (file: string, text: string, msg: string) => { write(file, text); git(['add', file]); git(['commit', '-q', '-m', msg]); };
  const finding = (branch: string, extra: Partial<BranchFinding> = {}): BranchFinding => ({
    repoPath: dir, branch, commit: '', tip: git(['rev-parse', branch]), worktreePath: null, isCurrentlyCheckedOut: false,
    prState: 'unavailable', prNumber: null, prUrl: null, prHeadOid: null, ...extra,
  });
  const syncOrigin = () => git(['update-ref', 'refs/remotes/origin/main', 'main']);

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'reap-patch-'));
    git(['init', '-q', '-b', 'main']);
    git(['config', 'user.email', 't@t.t']); git(['config', 'user.name', 't']);
    commitFile('base.txt', 'base\n', 'init');
    syncOrigin();
  });
  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
    for (const p of cleanup.splice(0)) rmSync(p, { recursive: true, force: true });
  });

  /** A single-commit branch whose change lands on main as a different commit (squash or cherry-pick). */
  const landSquashed = (branch: string, files: Record<string, string>) => {
    git(['checkout', '-q', '-b', branch]);
    for (const [f, t] of Object.entries(files)) commitFile(f, t, `add ${f}`);
    git(['checkout', '-q', 'main']);
    git(['merge', '--squash', branch]);
    git(['commit', '-q', '-m', `squash ${branch}`]);
    syncOrigin();
  };

  it('removes a squash-merged multi-commit branch whose combined change is already in the default branch', () => {
    landSquashed('feature/squash', { 'a.txt': 'a\n', 'b.txt': 'b\n' });
    const out = reapFinding(finding('feature/squash'));
    expect(out.keptBecause).toBeNull();
    expect(git(['branch', '--list', 'feature/squash'])).toBe('');
  });

  it('removes a rebased branch whose every commit is patch-equivalent to one in the default branch', () => {
    git(['checkout', '-q', '-b', 'feature/rebased']);
    commitFile('a.txt', 'a\n', 'add a');
    git(['checkout', '-q', 'main']);
    commitFile('other.txt', 'o\n', 'unrelated main work');
    git(['cherry-pick', 'feature/rebased']);
    syncOrigin();
    expect(reapFinding(finding('feature/rebased')).keptBecause).toBeNull();
  });

  it('keeps a rewritten-history branch that has one extra local commit', () => {
    git(['checkout', '-q', '-b', 'feature/extra']);
    commitFile('a.txt', 'a\n', 'add a');
    git(['checkout', '-q', 'main']);
    git(['cherry-pick', 'feature/extra']);
    syncOrigin();
    git(['checkout', '-q', 'feature/extra']);
    commitFile('local.txt', 'l\n', 'only here');
    git(['checkout', '-q', 'main']);
    const out = reapFinding(finding('feature/extra'));
    expect(out.keptBecause).toMatch(/not provably merged/);
    expect(git(['branch', '--list', 'feature/extra'])).not.toBe('');
  });

  it('never removes a protected branch passed through the protect list, nor the default branch itself', () => {
    git(['branch', 'automation']);
    expect(reapFinding(finding('automation'), { protect: ['automation'] }).keptBecause).toMatch(/protected/);
    git(['branch', '-q', 'trunk-like']);
    git(['symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main']);
    expect(reapFinding(finding('main')).keptBecause).toMatch(/protected/);
  });

  it('removes a worktree and its branch together, or neither: a refused branch delete restores the worktree', () => {
    git(['branch', 'feature/both']);
    const wt = join(dir, '..', `${dir.split('/').pop()}-both`);
    cleanup.push(wt);
    git(['worktree', 'add', '-q', wt, 'feature/both']);
    // A reference-transaction hook refuses the deletion of this one ref, so the force delete fails after the worktree is gone.
    const hooks = mkdtempSync(join(tmpdir(), 'reap-hooks-'));
    cleanup.push(hooks);
    const hook = join(hooks, 'reference-transaction');
    writeFileSync(hook, '#!/bin/sh\n[ "$1" = prepared ] && grep -q "^[0-9a-f]* 0000000000000000000000000000000000000000 refs/heads/feature/both$" && exit 1\nexit 0\n');
    chmodSync(hook, 0o755);
    git(['config', 'core.hooksPath', hooks]);
    const out = reapFinding(finding('feature/both', { worktreePath: wt }));
    expect(out.keptBecause).toMatch(/refused/);
    expect(out.removed).toEqual([]);
    expect(git(['worktree', 'list'])).toContain('feature/both');
    expect(git(['branch', '--list', 'feature/both'])).not.toBe('');
  });

  describe('remote branches', () => {
    let remote: string;
    beforeEach(() => {
      remote = mkdtempSync(join(tmpdir(), 'reap-remote-'));
      git(['init', '-q', '--bare', '--template=', '-b', 'main'], remote);
      git(['config', 'core.hooksPath', '/dev/null']); // fixture pushes to its own bare remote, whatever hooks the machine installs globally
      git(['remote', 'add', 'origin', remote]);
      git(['push', '-q', 'origin', 'main']);
      git(['fetch', '-q', 'origin']);
      git(['branch', 'feature/pushed']);
      git(['push', '-q', 'origin', 'feature/pushed']);
    });
    afterEach(() => rmSync(remote, { recursive: true, force: true }));
    const remoteHas = (b: string) => git(['ls-remote', '--heads', 'origin', b]) !== '';

    it('leaves the remote branch alone unless asked', () => {
      const out = reapFinding(finding('feature/pushed'));
      expect(out.keptBecause).toBeNull();
      expect(out.removed).not.toContain('remote branch');
      expect(remoteHas('feature/pushed')).toBe(true);
    });

    it('deletes the remote branch of a provably merged branch when asked', () => {
      const out = reapFinding(finding('feature/pushed'), { deleteRemote: true });
      expect(out.removed).toContain('remote branch');
      expect(remoteHas('feature/pushed')).toBe(false);
    });

    it('keeps a remote branch that holds a commit the local branch lacks', () => {
      git(['checkout', '-q', 'feature/pushed']);
      commitFile('r.txt', 'r\n', 'remote only');
      git(['push', '-q', 'origin', 'feature/pushed']);
      git(['reset', '-q', '--hard', 'main']);
      git(['checkout', '-q', 'main']);
      const out = reapFinding(finding('feature/pushed'), { deleteRemote: true });
      expect(out.removed).not.toContain('remote branch');
      expect(out.removed.join()).toMatch(/kept/);
      expect(remoteHas('feature/pushed')).toBe(true);
    });
  });

  describe('scanRepo', () => {
    it('lists provably merged branches, unique-work branches, dirty worktrees and detached worktrees, and nothing else', () => {
      landSquashed('feature/merged', { 'a.txt': 'a\n' });
      git(['checkout', '-q', '-b', 'feature/unique', 'main']);
      commitFile('u1.txt', '1\n', 'u1');
      commitFile('u2.txt', '2\n', 'u2');
      git(['checkout', '-q', 'main']);
      git(['branch', 'feature/same-as-main']);
      const dirty = join(dir, '..', `${dir.split('/').pop()}-dirty`);
      const detached = join(dir, '..', `${dir.split('/').pop()}-preview`);
      cleanup.push(dirty, detached);
      git(['worktree', 'add', '-q', '-b', 'feature/dirty-wt', dirty, 'main']);
      write('scratch.txt', 'x', dirty);
      git(['worktree', 'add', '-q', '--detach', detached, 'main']);

      const result = scanRepo(dir);
      expect(result.removable.map((b) => b.branch).sort()).toEqual(['feature/dirty-wt', 'feature/merged', 'feature/same-as-main'].filter((b) => b !== 'feature/dirty-wt'));
      expect(result.unique).toHaveLength(1);
      expect(result.unique[0]).toMatchObject({ branch: 'feature/unique', commits: 2 });
      expect(result.dirty).toHaveLength(1);
      expect(result.dirty[0].changes.join('\n')).toContain('scratch.txt');
      expect(result.detached).toHaveLength(1);
      expect(result.detached[0].path).toContain('-preview');
      expect(result.detached[0].purpose).toMatch(/preview/);
    });

    it('is read-only and does not list protected branches', () => {
      git(['branch', 'automation']);
      const before = git(['branch', '--list']);
      const result = scanRepo(dir, { protect: ['automation'] });
      expect(result.removable).toEqual([]);
      expect(git(['branch', '--list'])).toBe(before);
    });

    it('formats a short per-repo decision list', () => {
      git(['branch', 'feature/same-as-main']);
      git(['checkout', '-q', '-b', 'feature/unique', 'main']);
      commitFile('u1.txt', '1\n', 'u1');
      git(['checkout', '-q', 'main']);
      const report = formatScanReport([scanRepo(dir)]);
      expect(report).toContain('REMOVE   feature/same-as-main');
      expect(report).toMatch(/UNIQUE   feature\/unique: 1 commit not found elsewhere, last commit .* ago/);
    });

    it('says plainly when a repo has nothing to decide', () => {
      expect(formatScanReport([scanRepo(dir)])).toMatch(/nothing to remove or decide/);
    });
  });
});
