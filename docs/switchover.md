# Switching enterprise-blueprints.github.io to this library

**Plan · December 18, 2026** · [Port from Enterprise Blueprints](enterprise-blueprints-port.md)

This library was built in a private repository, `public-sector-blueprints`. The content port is finished, so its files replace the original Enterprise Blueprints in the public repository `enterprise-blueprints/enterprise-blueprints.github.io`, which GitHub Pages serves at `https://enterprise-blueprints.github.io/`. Work continues there, and the private repository is retired.

An earlier version of this plan renamed the original's repository and moved this one into its place. Replacing the files is simpler: the repository keeps its name, its Pages settings and its MIT License, and nothing needs to be transferred or renamed.

## What stays and what goes

- **The original's history stays.** The replacement is one new commit on top of it, and the tag `enterprise-blueprints-classic` marks the original's last version. Its `engine-v*` tags stay too.
- **This library's history stays private.** Only its current files are copied, as one commit. The earlier commits, and the `packs-v1` tag that holds the enhancement packs, remain in the private repository. Archive that repository rather than deleting it.
- **The original's pages and data go.** Its item pages, `catalog.json` and packages disappear from the site. No one else uses them, so there are no redirects.
- **Blueprint Kit's sample site loses its library.** It stays online at `https://enterprise-blueprints.github.io/blueprint-kit/`, because it has a repository of its own, but its links to the original break.
- **Solution Studio stops finding a library.** It downloads the original's `catalog.json` from the root address. Architect Studio will replace it.

## Steps

1. **Prepare the files.** The build's addresses use the root, the build writes `robots.txt`, and the 404 page links home to the root. Done in the private repository.
2. **Replace the original's files.** In a fresh clone of the public repository, tag the last version as `enterprise-blueprints-classic`, remove every file, copy in this library's files and commit. Run `npm ci` and `npm test` there.
3. **Push the tag, then `main`.** The push runs `.github/workflows/pages.yml`, which tests the library and deploys it. The repository's Pages site already deploys from a workflow on `main`, so no setting changes.
4. **Check the live site:** the library page, a domain page such as `/grants/`, `sitemap.xml`, `robots.txt`, `data/catalog.json` and the 404 page's link home.
5. **Move the work.** Use a local checkout of the public repository from then on, and archive the private one on GitHub. The last work done there, Court case management, moved on December 29, 2026. Archiving is still to do.

## Going back

Revert the replacement commit on `main` and push. The workflow then builds and deploys the original again.
