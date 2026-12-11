---
author: Port OS Team
last modified: 2026, december, 11
---

# Port OS reference data

`@portpowered/reference-data` bundles the capability catalog and OpenAPI specification as reusable JSON exports. Website field tables, capability navigation, and native Fumadocs HTTP documentation render automatically from these exports; no per-capability page authoring is required.

## Updating resources

Canonical inputs in the application repository are `docs/skills/` (skills in `<category>/<name>/SKILL.md`, categories `setup`, `general` and `devices`; each file is both a guide and an Agent Skill, with the guide fields in its `metadata` map), `docs/user-guides/` (guides that are not skills, in `oauth`, `connect-ai` and `api`), `api/ci/`, `api/openapi-main.yaml` and its modular references. `api/cif/` and `api/openapi.yaml` are bundled projections. The reader rejects a duplicate `guide-id` or skill `name` across both trees. Generation reuses the existing capability normalizer, preserving the application's generated catalog contract. Install the website dependencies before generating this package.

The plugin skills (`first-setup` and `connected-home`) are authored in
`docs/skills/` like every other skill. The MCP task guides are authored in
`backend/internal/services/documentation/guides/internal/core/content/`; the
`first-setup.md` and `connected-home.md` files there are synced skill copies.
`reference:generate` synchronizes the plugin skills into the plugin package and
the MCP embed, publishes every skill and guide under its `guide-id`, and
publishes the MCP task guides as `task-*` public guides. All of these inputs participate in source provenance. Backend
embedding, pre-review and plugin packaging reject independently edited skill
copies. See the [publishing worksheet](../../docs/design/cloud-plugin-publishing-worksheet.md)
for the ownership map and publisher decisions.

1. Change the canonical reference resources.
2. Record the source commit with `bun packages/reference-data/scripts/source-provenance.mjs --record <full-commit>` from the repository root, then run `bun run reference:generate` from `frontend/website/`.
3. Run `bun run reference:check` to verify generated data. The website production build also runs this check.

The documentation package omits generated descriptions beginning with `Schema for`, while preserving useful field descriptions and all validation properties. `descriptions.json` supplies capability introductions independently of validation rules. Edit it for concise customer-facing copy, then regenerate. Every capability message and attribute needs its own `description` in `api/ci` (`Schema for ...` boilerplate counts as none): generation fails and lists the ones missing. The per-attribute resource files are `attribute-<name>.json` (they were `state-<name>.json`), matching the schema's terms.

`generated/` is grouped by consumer: `openapi/openapi.json`, `capabilities/capabilities.json`, `guides/guides.json`, `resources/<capability>/*.json`, `authorization/` (the backend's Go scope inventory) and the byte-for-byte public tree in `public/`. The package export names (`./openapi`, `./capabilities`, `./guides`, `./resources/*`, `./public/*`) are the stable contract; import through them, never through a `generated/` path. The Go module embeds `public/llms.txt`, `public/auth.md` and `public/docs/` (see `assets.go`), so those paths must not move without an `assets.go` change.

The device catalog is generated once, into `public/devices/data/`: one file per model under `records/`, type shards under `indexes/`, the search `manifest.json` and the relationship graph (`graph.json` and `graph/`). The website serves those files at `/devices/data/`, and its build-time pages read the same files (`frontend/website/site/host/deviceCatalogSource.ts`); there is no second build-time copy. The device catalog is not part of the npm package or the Go module, and the release manifest (`public/docs/references/manifest.json`) does not list it. `./devices/types` and `./devices/graph-storage` stay exported for reading the served files.

Never edit generated JSON manually. Regeneration removes obsolete resources when capabilities or members are removed or renamed.

The manifest records the canonical input snapshot's `sourceCommit` and `sourceInputState`; inputs are identified by that revision, never by a content hash, and drift is found by regenerating and diffing. Local development can record inputs modified from the base commit; publication requires `sourceInputState: committed`. After committing canonical changes, record that commit and regenerate before preparing the public tag. This keeps ordinary builds possible before publication and avoids embedding a self-referential release commit. Default-version aliases explicitly record `aliasOf` and have exactly the canonical file's bytes; Markdown `links` describe navigation relationships.

## Guide frontmatter and the docs export

Every guide needs `title`, `guide-id` (equal to the file name), `description` (when to use it) and `content-authorship`. A skill carries the same fields in its `metadata` map, with `name` (its directory) and `description` at the top level; device skills list the space-separated `capabilities` they cover, and each name must be a capability in `api/ci`. A guide may carry `page-description` (a skill keeps it in `metadata`, a plain guide as a top-level key), the customer-facing summary the website uses as the page's meta description; `description` stays the agent trigger and must not change. The website docs manifest generation requires one for every published guide. The MCP task guides have no frontmatter, so their page descriptions live in `taskGuidePageDescriptions` in `scripts/sharedAgentGuidance.mjs`. `guides.json` publishes `description`, `pageDescription`, `group`, `skillId` and `capabilities` next to the existing fields. Public guide URLs come from `slug` or `title`, never from the directory.

`bun scripts/exportPublicDocs.mjs <directory>` writes a self-contained copy of the guides and agent skills for the public `portpowered/portos-docs` repository, as this package is copied to `portpowered/portos-reference-data`. See [Guides as skills](../../docs/design/guides-as-skills.md).

## Private REST contracts

For future internal REST endpoints, put the boolean extension `x-internal: true` on the canonical OpenAPI path item or individual operation. Annotate internal component schemas (or individual properties) the same way. An omitted annotation or `x-internal: false` retains the current public behavior. A private path hides all its operations; a private operation leaves its public siblings available.

Generation parses the bundled YAML with `js-yaml` and applies one structured public projection before producing the JSON export, raw OpenAPI YAML, operation guides and authorization inventories. The static website assets and backend runtime schema consumers use this projection, and the legacy website `/docs/agents/api.md` overview uses the same filter. Canonical contracts remain available to internal code generation. This annotation controls documentation publication; runtime authentication and authorization still apply independently.

Public output may name only `*.portoperatingsystem.com` hosts, example hosts (`example.com`, `*.example`, localhost and loopback), standards and the listed third-party provider hosts; `scripts/public-hosts.mjs` holds the allowlist and `bun run reference:check` fails generation on any other host (an internal Cloud Run host, a retired domain). An operation tagged `Internal` must also carry `x-internal: true`; `bun run lint:spec` in `api/` enforces it.

Public references to removed components, including discriminator mappings and security requirements, fail generation. Move the reference behind an internal operation or provide a separate public schema; do not publish a dangling reference. Literal examples are customer data, not annotation containers. `bun run reference:check` runs exclusion and reference-integrity tests and checks generated bytes before a website release. The raw YAML is serialized from the same filtered document, with a regression checking the parsed exported bytes directly.

## Consuming the package

Every build in the application repository consumes this directory, never a published version. The website depends on `@portpowered/reference-data` as a root workspace package (`"workspace:*"`), so `bun run build`, `bun run build:release` and the pilot image resolve the package exports to the checked-in `generated/` tree. The backend requires `github.com/portpowered/portos-reference-data` through a `replace` directive to `../packages/reference-data` (and `go.work`), the same pattern as the in-tree `integrations/go-*` libraries, so `backend/build/Dockerfile.server` embeds the copy in its build context. A change to the generated files therefore builds and deploys with the pull request that makes it: no release or pin is needed before merging. Public dependencies can be downloaded anonymously.

## Releasing for external consumers

The npm package and the public Go module serve consumers outside this repository only. Release them on a cadence, or when an external consumer needs newer data; a release never blocks a merge.

1. **Prepare.** Merge a pull request that records the merged source commit with `bun packages/reference-data/scripts/source-provenance.mjs --record <commit>`, bumps `package.json` here, and regenerates with `bun run reference:generate` and `bun run reference:check` from `frontend/website/`. Cut the release from merged main.
2. **Publish.** The package.json `files` list is the copy list, so `npm pack` produces exactly the public repository's contents, Go files included. From a fresh clone of `portpowered/portos-reference-data`, replace everything except `.git` and `.github` with the packed files and refresh the workflow from `release/npm-publish.yml`:

   ```sh
   (cd <application>/packages/reference-data && npm pack --pack-destination "$OUT")
   git rm -rq -- . ':!.github' && tar -xzf "$OUT/portpowered-reference-data-X.Y.Z.tgz" --strip-components=1
   cp <application>/packages/reference-data/release/npm-publish.yml .github/workflows/npm-publish.yml
   ```

   Run `node scripts/validate-public-assets.mjs` and `GOWORK=off go test ./...` there, commit, push `main` and the `vX.Y.Z` tag; the tag publishes to npm.
3. **Confirm.** `npm view @portpowered/reference-data dist-tags` shows `next` at the version, and `GOWORK=off GOFLAGS=-mod=mod go list -m github.com/portpowered/portos-reference-data@vX.Y.Z` resolves outside this repository.

There is no pin step: nothing in this repository reads the published version.

## Automated publication

The public data repository owns `.github/workflows/npm-publish.yml`; its source template lives in `release/npm-publish.yml` here. It validates immutable `vX.Y.Z` tags, public asset hashes and Go embeds before publishing under the `next` npm tag. Ordinary application CI has no publishing permission.

Configure a trusted publisher once in [npm package settings](https://www.npmjs.com/package/@portpowered/reference-data/access): provider **GitHub Actions**, organization **portpowered**, repository **portos-reference-data**, workflow filename **npm-publish.yml**, no environment name, and allow direct publishing. The workflow requests `id-token: write`; npm exchanges that short-lived GitHub OIDC identity for publication authority. No user OAuth refresh grant, stored npm token or per-release security-key approval is required. Setup itself may require the package owner's security-key verification. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

Commit the public data projection and push its immutable Go tag to release. Manual dispatch accepts an existing tag for retrying a failed publication; published versions cannot be replaced. Confirm both registry availability and Go module retrieval before announcing the release to external consumers.

Import `@portpowered/reference-data/capabilities`, `@portpowered/reference-data/openapi` or `@portpowered/reference-data/guides` with your runtime's JSON import mechanism. The release repository contains public projections only. Authored application sources stay in the private application repository. Release the same version to npm and the public Go module `github.com/portpowered/portos-reference-data`; the manifest lists identical file hashes for both distributions.

Individual schemas are exported as `@portpowered/reference-data/resources/<capability>/configuration.json`, `attribute-<name>.json`, and `message-<name>.json`. Consumers can render field tables directly from these resources. Keep the package imports on the server or at build time to avoid shipping the complete catalog in browser JavaScript.

REST operation guides link directly to `/docs/references/schemas/<name>.json`, `/docs/references/parameters/<name>.json` and `/docs/references/headers/<name>.json`. Schema files use JSON Schema draft-07 with OpenAPI nullability and exclusive bounds converted; parameter/header files retain their OpenAPI definitions. References and discriminator mappings point to the same public host. `/docs/for-ai/schemas.md` is a small hub linking alphabetical `/docs/for-ai/schemas/<letter>-<page>.md` shards of at most 40 components. `/docs/references/schemas/index.json` retains the complete machine index. Agents can retrieve the components needed for one operation without reading the full OpenAPI bundle. Generation checks compile the complete linked schema graph and validate the API's complete request/response examples through it.

Run `npm pack` in this directory to produce a portable bundle. The bundle contains generated JSON, the public documentation tree, the Go module files and this README; regeneration belongs to the source repository. The Go module embeds that documentation tree and exposes it through `Files() fs.FS`. Public URLs are rooted at `/llms.txt`, `/docs/for-ai/` and `/docs/references/`; missing files are absent rather than an app-shell fallback. Run `node scripts/validate-public-assets.mjs` and `go test ./...` before release.
