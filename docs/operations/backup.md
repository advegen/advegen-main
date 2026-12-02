# Backup, restore and deployment

Operational notes for the Advegen website. The public repository is the source of truth; the private mirrors and release snapshots are recovery copies.

## Repositories

| Role | Repository | Visibility |
|---|---|---|
| Source of truth | `advegen/Advegen-Website-Main` | Public |
| Public site mirror | `advegen/advegen-main` | Public |
| Public documentation mirror | `advegen/advegen-documentation` | Public |
| Primary backup | `advegen/advegen-main-backup` | Private |
| Secondary backup | `advegen/advegen-main-shadow` | Private |

## Release snapshot

Run this after a build, before a deploy or a history rewrite.

```bash
cd /data/Advegen-Website-Main
npm run build

SNAPSHOT=$(date +%F)
mkdir -p /data/backups

# Every ref, including branches that are not on GitHub yet.
git bundle create "/data/backups/advegen-website-$SNAPSHOT.bundle" --all

# Readable source and built output.
zip -qr "/data/backups/advegen-website-$SNAPSHOT-source.zip" . \
  -x "node_modules/*" "_site/*" ".git/*"
(cd _site && zip -qr "/data/backups/advegen-website-$SNAPSHOT-build.zip" .)

sha256sum /data/backups/advegen-website-$SNAPSHOT.*
```

Keep the bundle. It is the lossless archive: it carries the SHA-256 object IDs and every local branch. The zips are for inspection and quick restore, not for recreating commit history.

## Mirroring to the private repositories

The source repository uses Git's SHA-256 object format. The public mirrors and private backups were created with SHA-1, so a direct `git push` fails with `mismatched algorithms: client sha1; server sha256`. Convert a content mirror first:

```bash
rm -rf /tmp/source-sha1
mkdir /tmp/source-sha1
git -C /tmp/source-sha1 init -q
git -C /data/Advegen-Website-Main fast-export --all --signed-tags=strip \
  | git -C /tmp/source-sha1 fast-import --quiet

for repo in advegen-main-backup advegen-main-shadow; do
  rm -rf /tmp/backup-sync
  git clone "https://github.com/advegen/$repo.git" /tmp/backup-sync
  git -C /tmp/backup-sync remote add source /tmp/source-sha1
  git -C /tmp/backup-sync fetch source main
  git -C /tmp/backup-sync merge --allow-unrelated-histories \
    -m "Mirror Advegen-Website-Main" source/main
  git -C /tmp/backup-sync push origin main
done
```

The mirror has the same trees and file contents, but different commit hashes. Only the bundle preserves the original SHA-256 history.

### Public mirrors

`advegen-main` carries the same converted site history:

```bash
git -C /tmp/source-sha1 push https://github.com/advegen/advegen-main.git main:main
```

`advegen-documentation` carries only the contents of `docs/`, with `docs/README.md` at its root. Split the subtree and convert it the same way:

```bash
cd /data/Advegen-Website-Main
git subtree split --prefix=docs -b docs-export

rm -rf /tmp/docs-sha1
mkdir /tmp/docs-sha1
git -C /tmp/docs-sha1 init -q
git fast-export docs-export --signed-tags=strip \
  | git -C /tmp/docs-sha1 fast-import --quiet

git -C /tmp/docs-sha1 push \
  https://github.com/advegen/advegen-documentation.git docs-export:main
```

## Restore

From the bundle:

```bash
git clone /data/backups/advegen-website-YYYY-MM-DD.bundle advegen-restored
cd advegen-restored
git branch -a
```

From the source zip:

```bash
unzip /data/backups/advegen-website-YYYY-MM-DD-source.zip -d advegen-restored
cd advegen-restored
npm ci
npm run build
```

From a private mirror:

```bash
git clone https://github.com/advegen/advegen-main-backup.git
```

## Deployment

The site is built by Eleventy and published to GitHub Pages.

- `ci.yml` runs the brand guard, type check, build and HTML validation on pull requests.
- `deploy.yml` builds `_site` and publishes it through `actions/deploy-pages` on pushes to `main`.

Both workflow files are committed on the local `deploy-workflows` branch. GitHub rejects pushes of `.github/workflows/` unless the authenticated token has the `workflow` scope:

```bash
gh auth refresh -h github.com -s workflow

git checkout main
git checkout deploy-workflows -- .github/workflows
git commit -m "Add CI and GitHub Pages deployment workflows"
git push origin main
```

Then set **Settings → Pages → Source: GitHub Actions**.

### Domain requirement

Every internal URL is root-relative (`/assets/…`, `/services/…`). The site must be served from the root of `advegen.com`. A project Pages URL such as `https://advegen.github.io/Advegen-Website-Main/` will not load assets unless the build is made with a path prefix.

Before the first public deploy:

1. Point `advegen.com` at GitHub Pages (A/AAAA records or `www` CNAME).
2. Add a `CNAME` file containing `advegen.com`.
3. Enable **Enforce HTTPS** after the certificate is issued.
