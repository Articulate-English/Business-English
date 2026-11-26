# Business English — public paygated site

Four free lessons; twelve gated. The gated URLs contain gate pages only — no lesson
content is in this repository. Paid lessons are also served from the teaching-site origin
behind a trust-based gate, so this gate is a courtesy, not a secret: do not describe it as
unbypassable.

Edit `site-config.js` to change: prices, free set (`freeSlugs`), PayPal link, Wise details.
After paying, email the receipt to hello@articulate.ee; the teacher mints an access link
with `mint-grant.py` in the teaching-site tooling and adds the pair to that site's grants.js.

Deployment: GitHub Pages on `main`.
