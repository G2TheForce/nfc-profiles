# Profile studio

Turns an order (customer details, files, theme) into a profile page, contact file and QR code.

- `themes.js`: the five themes (`himal`, `neon`, `executive`, `mandala`, `bazaar`). The order desk preview and the build both use it.
- `desk.html`: source of the order desk page on claude.ai. Orders are in its database, collection `orders`.
- `build.js`: builds one order.
- `gh.js`, `make-desk.js`: the public order desk at `/nfc-profiles/desk/`, which commits profiles straight to `main` with the user's own token. Signing in uses a password that unlocks the token, which is stored encrypted on that device only. `desk/` is generated: edit the sources here, then run `node make-desk.js`.

## Deploy an order from the claude.ai desk

1. Read `orders/<slug>` from the order desk database. Download its `photo`, `logo`, `cover`, `bg`, `gallery` and `files` by asset id into a folder outside this repo.
2. Write `order.json` in that folder: the same fields, with `photo`, `logo`, `cover` and `bg` (page background) as file names, `gallery` as a list of file names, and `files` as `[{"label", "file"}]`. Each `reels[].cover` each entry of `sections[].photos` and each `sections[].items[].photo` is an asset id in the database and a file name in `order.json`.
3. `npm install`, then `node build.js <folder>/order.json`. Add `--replace` to rebuild a profile made earlier.
4. Check the page, then commit `<slug>/` and `_orders/` and push to `main`.
5. When the live URL answers, set the order's `status` to `"live"` and `live` to `true`. The desk then shows its link and QR.

## A customer's own HTML

Set `"html": "their-page.html"` in `order.json`. The page is copied unchanged, and the contact file, QR and list entry are added. Edit `<slug>/index.html` directly after that. `--replace` overwrites those edits.

`_orders/` and `_studio/` are not published, but this repo is public: only put in details the customer agreed to publish.
