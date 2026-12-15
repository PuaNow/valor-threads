# Valor Threads

A static gallery of 25 original veteran tribute T-shirt designs.

**Honoring the military's greatest moments.**

The page uses relative paths, so the same files work at the project site (`https://puanow.github.io/valor-threads/`) and at the root of a custom domain.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/`.

Full-size prints live in `images/full/`. The grid uses 600px WebP thumbnails in `images/thumbs/`. Rebuild those with `python3 scripts/make-thumbnails.py` (requires Pillow) if a print changes.

## Turn the shop on

The shop is off while `enabled` is `false` in `shop-config.js`. In that state, nothing shop-related appears on the site.

Edit only that file:

1. Set `storeUrl` to the external storefront URL (a Printify Pop-Up Store or Fourthwall).
2. Paste a product URL into `buyUrls` for any design number from `"1"` through `"25"`. Leave an entry as `""` to use `storeUrl` for that design.
3. Set `enabled` to `true`. `defaultPrice` is `"$26.99"`. Change it only if the price changes. Each button then reads `Buy –` followed by that price.
4. Commit `shop-config.js` and push to `main`. GitHub Pages redeploys from that push.

The Shop link in the header and the Buy button on each card open the store in a new tab.

## GitHub Pages

`.github/workflows/pages.yml` deploys the repository root to GitHub Pages on every push to `main`. There is no `CNAME` file yet.

After the workflow is on `main`:

1. Open **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions**.

The first push to `main` after that publishes the site. If the Pages environment asks for a reviewer, approve the deployment.

### Custom domain, when one is chosen

Do not add a `CNAME` file until the hostname is final.

- **Subdomain** (for example `www.example.com`): create a DNS `CNAME` record pointing at `puanow.github.io`.
- **Apex domain** (for example `example.com`): create `A` records for `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.

Then, in **Settings → Pages**, enter the custom domain and turn on **Enforce HTTPS** after the certificate is ready.

The Department of War, nor any Military Service or other DoW Component, does not approve, endorse, or authorize this site, its products or services. All designs are original tribute art.
