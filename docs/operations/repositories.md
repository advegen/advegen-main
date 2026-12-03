# Repositories

Every Advegen GitHub repository, what it is for, and which copy is authoritative. Audited 2 December 2026.

**Live preview:** <https://advegen.github.io/advegen-main/>

## Core

| Repository | Role | Visibility | State |
|---|---|---|---|
| [Advegen-Website-Main](https://github.com/advegen/Advegen-Website-Main) | Source of truth. Eleventy site, CSS, TypeScript, content, docs, workflows. | Public | Active |
| [advegen-main](https://github.com/advegen/advegen-main) | SHA-1 deploy mirror. GitHub Pages builds and publishes from here. | Public | Active |
| [advegen-documentation](https://github.com/advegen/advegen-documentation) | Documentation mirror. Contents of `docs/` with `docs/README.md` at the root. | Public | Active |

## Backups

Private mirrors only. They are recovery copies, never the place to make changes.

| Repository | Mirrors |
|---|---|
| [advegen-main-backup](https://github.com/advegen/advegen-main-backup) | Primary backup of the site source. |
| [advegen-main-shadow](https://github.com/advegen/advegen-main-shadow) | Secondary backup of the site source. |
| [advegen-documentation-backup](https://github.com/advegen/advegen-documentation-backup) | Primary backup of the documentation mirror. |
| [advegen-documentation-shadow](https://github.com/advegen/advegen-documentation-shadow) | Secondary backup of the documentation mirror. |
| [advegen-abdul-hadi-backup](https://github.com/advegen/advegen-abdul-hadi-backup) | Backup for the Abdul Hadi page repository. |
| [advegen-abdul-hadi-shadow](https://github.com/advegen/advegen-abdul-hadi-shadow) | Secondary backup for the Abdul Hadi page repository. |
| [advegen-ali-nisar-backup](https://github.com/advegen/advegen-ali-nisar-backup) | Backup for the retired Ali Nisar route repository. |
| [advegen-ali-nisar-shadow](https://github.com/advegen/advegen-ali-nisar-shadow) | Secondary backup for the retired Ali Nisar route repository. |
| [advegen-landing-page-backup](https://github.com/advegen/advegen-landing-page-backup) | Backup for the landing-page repository. |
| [advegen-landing-page-shadow](https://github.com/advegen/advegen-landing-page-shadow) | Secondary backup for the landing-page repository. |

## Public placeholders

| Repository | Current scope | State |
|---|---|---|
| [advegen-abdul-hadi](https://github.com/advegen/advegen-abdul-hadi) | Reserved. Abdul Hadi currently has a route inside the main site. | Empty |
| [advegen-ali-nisar](https://github.com/advegen/advegen-ali-nisar) | Reserved. The retired founder route is a `noindex` alias in the main site. | Empty |
| [advegen-landing-page](https://github.com/advegen/advegen-landing-page) | Not used by the current site. | Empty |
| [brandvegen](https://github.com/advegen/brandvegen) | Reserved. Brandvegen has a pending Start row and no public route. | Empty |

## Adjacent product

| Repository | Role | Visibility | State |
|---|---|---|---|
| [Brandvegen-Claudette](https://github.com/advegen/Brandvegen-Claudette) | The Brandevegen AI skill: a 30-day rebranding and outreach guide packaged for Claude. Separate from the Advegen website. | Public | Active |

## Object formats

Measured on 3 December 2026.

| Repository | Objects | Changeable |
|---|---|---|
| `Advegen-Website-Main` | SHA-256 | No |
| `advegen-main` and every mirror, backup and documentation copy | SHA-1 | No |

Git fixes the object format when a repository is created, and GitHub offers no conversion.

- New GitHub repositories are SHA-1. Pushing SHA-256 history into one fails with `protocol error: unexpected capabilities^{}`.
- `actions/checkout` cannot check out the SHA-256 source. It fetches the commit id and the server answers `fatal: couldn't find remote ref <64-character id>`. Cloning by branch name works: a probe cloned `main`, ran `npm ci`, built the site and uploaded the artifact on the runner (run 47208529085).
- The mirrors are therefore SHA-1 by platform constraint, not by choice. The source of truth is SHA-256, and the release bundle keeps SHA-256 object ids.

Practical rules:

1. Never push SHA-256 history to a mirror. It is rejected.
2. Convert and verify every time: `npm run verify:mirror -- main /tmp/source-sha1 main`. The check compares commit subjects and every path, file mode and content hash, and exits non-zero on any difference.
3. The SHA-1 deploy mirror stays until `advegen.com` is live. After the custom domain is active the site can deploy from the SHA-256 source with no change to any public URL, using the clone-by-ref workaround in `backup.md`.

## How changes flow

1. Commit to **Advegen-Website-Main**. It uses SHA-256 objects.
2. Create a release snapshot (`docs/operations/backup.md`).
3. Convert with `git fast-export` / `fast-import` to SHA-1, then run `npm run verify:mirror` against the converted repository.
4. Push the verified `main` to **advegen-main**. GitHub Actions deploys it.
5. Merge the converted history into **advegen-main-backup** and **advegen-main-shadow**.
6. Split `docs/` and push to **advegen-documentation**, then its backups.

## Rules

- Never edit `advegen-main` directly. It is rebuilt from the source mirror and a direct commit will be overwritten.
- Never treat a backup repository as a working copy.
- Do not add site content to the placeholder repositories until their scope is decided; they are not part of the current build.
- `Brandvegen-Claudette` is an adjacent product. It does not publish the Advegen site and should not be linked from the site until Brandvegen has a public route.
- Repository descriptions and topics are currently empty; fill them in so the organisation page is legible.
