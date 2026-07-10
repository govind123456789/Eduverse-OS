---
name: Recovering a wiped/deregistered artifact
description: What to do when an artifact's registration and/or source files disappear (e.g. after a "Publish"/git operation wipes repo content).
---

Symptom: `listArtifacts()` returns empty, an artifact dir is missing `artifact.toml` or missing entirely, and the canvas/preview shows a crash for a previously-working artifact.

Root cause seen once: a git commit titled "Publish" (created outside normal agent flow, likely a user/platform git action) replaced HEAD with a much older/emptier tree, deleting `artifacts/*` source and `.replit-artifact/artifact.toml` files for every artifact in the repo.

Recovery steps that worked:
1. `git log --oneline` and diff candidate commits to find the last good state (`git diff --stat <old> <bad>`), confirm the artifact's source exists there (`git show <old>:path/to/file`).
2. `git checkout <old-commit> -- artifacts/<slug> ...` to pull the old files back into the working tree (does not touch other commits/HEAD).
3. `createArtifact()` cannot reuse an existing non-empty `artifacts/<slug>/` dir (fails with `ARTIFACT_DIR_EXISTS`) — it's also the only way to re-register the artifact (writes a fresh `.replit-artifact/artifact.toml` and allocates ports/workflows). So: `mv artifacts/<slug> artifacts/<slug>_old`, run `createArtifact()` fresh with the same slug/previewPath/title, then copy the restored `src/`, `public/`, `index.html`, `components.json`, `package.json` etc. from `_old` back over the newly scaffolded skeleton — but keep the freshly generated `.replit-artifact/artifact.toml` and `vite.config.ts` (they carry the new port/env wiring). Diff old vs new `vite.config.ts`/`tsconfig.json` first; they're often identical.
4. Delete the `_old` directory once copied — if left in place with its own leftover `.replit-artifact/artifact.toml`, the platform auto-detects and registers it too as a duplicate artifact (saw this happen automatically), requiring cleanup.
5. Restart the workflow, typecheck, and screenshot to confirm no runtime error before telling the user it's fixed.

**Why:** `createArtifact` is the only supported way to regenerate `artifact.toml`/workflow registration — there's no "re-register existing folder" callback, and hand-editing `artifact.toml` is disallowed outside `verifyAndReplaceArtifactToml` (which requires the file to already exist and be valid).
