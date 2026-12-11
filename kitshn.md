# kitshn

This repository deploys with [kitshn](https://kitshn.yarden-zamir.com).

- `kitshn.recipe.ts` declares one `site` app. The deploy runs `python3 build.py`, then kitshn publishes the files of `site/` to Cloudflare R2 and serves them on the edge (`place-edge`). No machine, container or web server runs.
- `.github/workflows/kitshn.yml` calls `kitshn-deploy.yml`. It signs in to kitshn with GitHub OIDC, so the repo needs no deploy secrets.
- A push to `main` deploys the site at `free-oracle-vps.yarden-zamir.com`. Each pull request deploys a preview at `free-oracle-vps-pr-<number>.yarden-zamir.com`, and kitshn removes it when the pull request closes.
- Check the recipe with `kitshn check`. Run the site locally with `kitshn try`.
