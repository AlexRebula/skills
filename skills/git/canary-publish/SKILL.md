---
name: canary-publish
description: Publish a Changesets snapshot/canary release from a source package repo to its registry, then bump a named consumer app onto it and verify it still resolves cleanly. Use when the user says "publish a canary", "bump the canary", "update the canary version", asks to see recent work from a package repo live in a consumer app, or invokes /canary-publish. Also use when a consumer's typecheck/build fails on missing exports from a package that has a canary/snapshot release channel — that's the signature of a stale pinned version.
---

# Canary Publish

Two phases: **publish** a fresh canary from the source package repo, then **bump** a consumer onto it. Most Changesets-based canary setups publish automatically on every merge via CI — check that first, since it decides whether you run the publish phase by hand at all.

## Config

Reads `.canary-publish-config.json` from the source repo's root (gitignored, never committed — same convention as this repo's `sync-core` skills' `.sync-config.json`). If it's missing, run a short interview before doing anything else:

1. **Source repo path** — the package repo whose `main` gets published as a canary. Read its `package.json` for the package `name` and `publishConfig.registry`/`access` directly; never ask for these, they're already in the environment.
2. **Consumers** — one or more `{ name, path }` pairs: apps that pin this package's canary and need bumping. Ask for at least a `default`.
3. **Source quality-gate command**: the command that must pass before publishing, in the repo's smart (affected-only) mode when it has one (e.g. `npm run check:verify:smart`). Package-script names vary per project; don't assume one.
4. **Consumer verify command** — the command(s), run in a consumer after bumping, that decide whether the bump actually worked (e.g. `npm run typecheck && npm run lint && npm run test && npm run build`).
5. **Source build command** — the command that writes the package's build output (e.g. `npm run build`). Read the source `package.json`'s `scripts.build` first and propose it; only ask if there isn't one.

Write the answers to `.canary-publish-config.json` and add it to `.gitignore` if not already there. On every later run, load it silently — never re-interview once it exists. An existing config written before `buildCommand` existed: use the source's `scripts.build` if it has one, otherwise ask for that one field alone, and add it to the file.

```json
{
  "sourceRepo": "/absolute/path/to/source-repo",
  "consumers": { "default": "/absolute/path/to/consumer-repo" },
  "qualityGateCommand": "npm run check:verify:smart",
  "buildCommand": "npm run build",
  "consumerVerifyCommand": "npm run typecheck && npm run lint && npm run test && npm run build"
}
```

## Arguments

`/canary-publish [consumer-name]`: full flow — publish, then bump. `consumer-name` looks up a path in the config's `consumers` map, defaulting to `default`.
`/canary-publish --bump-only [consumer-name]`: skip the publish phase — just bump the named consumer onto whatever canary is already live.
`/canary-publish --publish-only`: publish a fresh canary, skip bumping any consumer.

## Phase 1: Publish

Check the source repo's CI first (e.g. `gh workflow list --repo <owner>/<source-repo> --all`) — if its canary-publish workflow shows active, a merge to `main` already published one; skip straight to the version check at the end of this phase. Only run the commands below if it's disabled or doesn't exist.

```bash
cd <sourceRepo>
git pull
export NODE_AUTH_TOKEN=$(grep _authToken ~/.npmrc | sed 's/.*_authToken=//')   # see below
npm ci
<qualityGateCommand>
```

**Skip the gate when `main`'s tree already passed it.** Repos with a two-tier gate keep a local pass stamp (a record that one exact tree, by content, already passed the full gate), and a merged branch that was up to date with `main` usually leaves `main` on the very tree its PR's full gate passed. When the source repo's `package.json` has a `gate:full:status` script and `npm run gate:full:status` exits 0 on `main`, skip `<qualityGateCommand>` and say so. The build step below still runs, always.

**Export the token before the first npm command, not just before publishing.** When the repo's own `.npmrc` reads the registry token from `${NODE_AUTH_TOKEN}`, every npm command that touches the private registry (`npm ci`, `npm install`, `npm view`, `npm pack`) needs it in the shell, not only `publish`. A `401 Unauthorized` from any of them is most often this variable being unset in a fresh shell, not an expired token. Check `echo ${NODE_AUTH_TOKEN:+set}` before rotating the token.

**Gotcha to check for, not assume away**: if the quality gate includes any local-only safety check (gitignored, not part of the repo's real CI — e.g. a personal banned-terms list), a failure there can be that check being stricter than what CI actually enforces, not a real gate failure. Confirm by moving the local-only file aside, re-running the gate, and restoring it immediately after — never leave it moved, and never treat a genuine failure (one that persists with the file moved aside) as anything but a real blocker.

**Build right before versioning, every time, even if you already ran the gate or decided to skip it.** `changeset publish` packs whatever is in the build output (`dist/`, or whatever the package's `files` lists) at that moment. It does not build, and neither does `npm publish` unless the package has its own `prepack`/`prepublishOnly` build script. A checkout's leftover build from an older commit ships as-is. The quality gate may build as a side effect, but don't count on that. Skipping the gate for a sound reason (for example, the same tree already passed it elsewhere) silently skips the build too, and a stale `dist/` goes out under a new version number.

```bash
<buildCommand>
```

Then check the build actually has the merged work, **before** publishing. Pick one or more exports (or other names) that the merged PRs added, and confirm each one appears in the built type declarations, or in the built JS if the package ships no types:

```bash
grep -c "<NewExportName>" dist/<entry>.d.ts   # must be > 0 for every name checked; 0 means stop
```

```bash
npx changeset add            # only if no changeset is already pending for the merged work —
                              # check the source repo's own tooling first: some repos script this
                              # step (e.g. an "ensure a changeset exists" helper) to keep every
                              # canary installable even for changeset-less merges
npx changeset version --snapshot canary
```

**If the repo's `.changeset/config.json` uses `@changesets/changelog-github`, this step needs a `GITHUB_TOKEN`** to look up PR info, and it fails without one (in CI the workflow provides it; locally nothing does). Pass it inline: `GITHUB_TOKEN=$(gh auth token) npx changeset version --snapshot canary`.

**Never pipe this step's output (`| tail`, `| grep`) or chain it with `&&` straight into `publish`.** In `a | tail && b`, the `&&` checks `tail`'s exit code, not `a`'s, so a failed version step reads as success and the next line publishes the unbumped real version. Redirect to a log file instead, check `$?`, and confirm the version is actually a snapshot before going on:

```bash
npx changeset version --snapshot canary > /tmp/changeset-version.log 2>&1
echo "exit: $?"   # must be 0; if not, read the log and stop
node -p "require('./package.json').version"   # must look like 0.0.0-canary-<timestamp>
```

Do not continue to publish unless both checks pass. A real version number published by mistake can't be taken back: deleting a registry version is permanent, and the number stays used.

Publishing needs a token in `NODE_AUTH_TOKEN` with both read and write package-registry scope (GitHub Packages: `read:packages` + `write:packages`; classic PATs have more reliable registry support than fine-grained ones, which also need org-owner approval for org-owned resources). Store it in the user-level `~/.npmrc` (global, outside every repo):
```
//<registry-host>/:_authToken=<token>
```
**Check whether the source repo's own project-level `.npmrc` overrides this** — a line like `//<registry-host>/:_authToken=${NODE_AUTH_TOKEN}` there beats the user-level file for that key, so export the token into the shell instead of relying on `~/.npmrc` alone:
```bash
export NODE_AUTH_TOKEN=$(grep _authToken ~/.npmrc | sed 's/.*_authToken=//')
node -p "require('./package.json').version" | grep -q '^0\.0\.0-canary-' \
  || { echo "ABORT: version is not a canary snapshot"; exit 1; }
npx changeset publish --tag canary
```

**You just ran a CI step on a real, permanent checkout, not a throwaway runner — undo the side effects it would never leave behind:**
```bash
git tag -d $(git tag --points-at HEAD)     # changeset publish tags the commit it published from
git checkout -- package.json .changeset    # `changeset version` consumes EVERY pending changeset,
                                            # not just yours; they belong to main and must come back
git ls-files --error-unmatch CHANGELOG.md >/dev/null 2>&1 \
  && git checkout -- CHANGELOG.md || rm -f CHANGELOG.md   # restore if tracked, else delete the new one
git status --short   # must be empty (a changeset you created with `changeset add` above was
                      # untracked, so `changeset version` consumed it for good; that's expected)
```

Then verify what the registry actually holds, not the local build. Download the tarball you just published and repeat the export check against it:

```bash
cd "$(mktemp -d)"
npm pack <package-name>@<new-version> --<scope>:registry=<registry-url>   # a scoped package on a
                                            # private registry needs the scope mapping here, or npm
                                            # asks the public registry and gets a 404
tar xzf *.tgz
grep -c "<NewExportName>" package/dist/<entry>.d.ts   # must be > 0, same names as before publishing
```

If a name is missing from the registry tarball, that version is broken: rebuild, publish a fresh snapshot so it takes over the `canary` tag, verify that one, and tell the user which version not to use. Don't try to delete the bad version; that's permanent and the number stays used anyway.

Completion: `git status --short` on the source repo shows clean, the registry tarball contains the merged work's exports, and the registry's `dist-tags` for the package show a `canary` (or equivalent) version newer than what the target consumer currently pins (`npm view <package-name> dist-tags --<scope>:registry=<registry-url>`).

## Phase 2: Bump the consumer

**Put the bump where the consumer's work is.** When the consumer has its own changes waiting for this canary (adopting a new export, replacing code the release makes redundant), make the bump on that branch, so the bump and the adoption are one PR and one gate run. A separate bump PR costs a second gate run and a second review for the same release. Only bump on a branch of its own when the consumer has nothing else to change.

```bash
cd <consumers[consumer-name]>
# edit package.json: the package's dependency line -> the new version from Phase 1
export NODE_AUTH_TOKEN=$(grep _authToken ~/.npmrc | sed 's/.*_authToken=//')
npm install
<consumerVerifyCommand>
```

If typecheck fails on stale generated types that point at a since-moved or renamed source path, clear the framework's build cache (e.g. `.next`) and re-run. **Before deleting it, check that no dev server is running from this checkout** (e.g. `lsof -i :<port>` then `lsof -p <pid> -d cwd`). Deleting the build cache out from under a live dev server can break it, and that server may be the user's, not yours.

Completion: the whole verify command exits clean. Then:
```bash
git add package.json package-lock.json
git commit -m "chore(deps): bump <package> canary to <version>"
git push
```

Never mark this done on a red verify command — a stale canary missing exports is exactly what that looks like, and it means the version you bumped to genuinely doesn't have what the consumer needs yet.
