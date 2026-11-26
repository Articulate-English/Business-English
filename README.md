# Business English — public paygated site

Four free lessons; twelve gated. The gated URLs contain gate pages only — the lesson
content is NOT in this repository, so the gate cannot be bypassed by view-source.

Edit `site-config.js` to change: prices, free set (`freeSlugs`), PayPal link, Wise details.
After paying, email the receipt to hello@articulate.ee; the teacher mints an access link
with `mint-grant.py` in the teaching-site tooling and adds the pair to that site's grants.js.

Deployment: GitHub Pages on `main`.
