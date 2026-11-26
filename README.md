# Business English — public paygated site

Four free lessons; twelve gated. The gated URLs contain gate pages only — no lesson
content is in this repository. Paid lessons are also served from the teaching-site origin
behind a trust-based gate, so this gate is a courtesy, not a secret: do not describe it as
unbypassable.

`site-config.js` holds PayPal link and Wise details. The free set and the advertised prices are compiled into the pages by `build.py` (FREE and the price block): change them there, regenerate, then republish. `freeSlugs` is metadata only.
After paying, email the receipt to hello@articulate.ee; the teacher mints an access link
with `mint-grant.py` in the teaching-site tooling and adds the pair to that site's grants.js.

Deployment: GitHub Pages on `main`.
