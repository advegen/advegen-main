# Backup, restore and deployment

Operational notes for the Advegen website. The public repository is the source of truth; the private mirrors and release snapshots are recovery copies.

## Repositories

| Role | Repository | Visibility |
|---|---|---|
| Source of truth | `advegen/Advegen-Website-Main` | Public |
| Public site mirror / deploy target | `advegen/advegen-main` | Public |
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

sha256sum /data/backups/advegen-website-$SNAPSHOT* > /data/backups/SHA256SUMS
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

Verify a conversion before pushing it:

```bash
cd /data/Advegen-Website-Main
npm run verify:mirror -- main /tmp/source-sha1 main
```

The check compares commit subjects and every path, file mode and content hash. It exits non-zero on any difference.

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

**Live preview:** <https://advegen.github.io/advegen-main/>

The site is deployed from `advegen/advegen-main`, not from the SHA-256 source repository. The GitHub Actions runner cannot check out SHA-256 objects, so both workflows carry `if: github.repository == 'advegen/advegen-main'` and skip on the source repository.

- `ci.yml` runs the brand guard, type check, build and HTML validation.
- `deploy.yml` builds `_site` and publishes it through `actions/deploy-pages`.
- Pages is configured with **Source: GitHub Actions**.

### Path prefix and public origin

The workflow sets:

```yaml
PATH_PREFIX: ${{ vars.PATH_PREFIX || format('/{0}/', github.event.repository.name) }}
SITE_URL: ${{ vars.SITE_URL || format('https://{0}.github.io/{1}', github.repository_owner, github.event.repository.name) }}
```

Eleventy's `pathPrefix` and `HtmlBasePlugin` rewrite internal URLs to `/advegen-main/…`; font URLs in `fonts.css` are relative to the stylesheet. `SITE_URL` feeds canonical links, Open Graph images, the sitemap, `robots.txt` and JSON-LD, so those never point at a host that is not serving the site.

When `advegen.com` is live, set `PATH_PREFIX` to `/` and `SITE_URL` to `https://advegen.com`.

### Deploying from the SHA-256 source

Pages is already enabled on the source repository. After the custom domain is active the deploy mirror can be retired:

1. Change the `if:` guard in `ci.yml` and `deploy.yml` to `github.repository == 'advegen/Advegen-Website-Main'`.
2. Replace `actions/checkout` in `deploy.yml` with a clone by branch name, because `actions/checkout` fetches the commit id and a SHA-256 server cannot serve it:
   ```yaml
   - name: Check out by branch
     run: |
       git clone --depth=1 --branch "${GITHUB_REF_NAME}" \
         "https://github.com/${GITHUB_REPOSITORY}.git" .
   ```
3. Add `WEB3FORMS_ACCESS_KEY` to the source repository. Secrets cannot be copied between repositories.
4. Set the `PATH_PREFIX` and `SITE_URL` repository variables on the source.
5. Push to `main`, confirm the Pages run, then remove the deploy step from `advegen-main` and mark it read-only.

The public origin does not change because `advegen.com` is the canonical host.

### Custom domain

1. Point `advegen.com` at GitHub Pages (A/AAAA records or `www` CNAME).
2. Set the `PATH_PREFIX` repository variable to `/`.
3. Set the `SITE_URL` repository variable to `https://advegen.com`.
4. Add a `CNAME` file containing `advegen.com`.
5. Enable **Enforce HTTPS** after the certificate is issued.

### Workflow scope

GitHub rejects pushes of `.github/workflows/` unless the authenticated token has the `workflow` scope. Refresh it once:

```bash
gh auth refresh -h github.com -s workflow
```

Then push and sync the SHA-1 site mirror as described above.
