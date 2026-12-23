# NFC Digital Profiles

Static profile pages for NFC cards, hosted on GitHub Pages. One folder per person.

```
index.html             landing page (does not list profiles)
404.html               shown for unknown or inactive cards
_template/index.html   starter card, not published
<slug>/index.html      one profile
```

Profile URL: `https://g2theforce.github.io/nfc-profiles/<slug>/`

## Add a profile

1. Create a folder named with the person's slug: lowercase letters, digits and hyphens, e.g. `sita-rai`.
2. Add their `index.html`, or copy `_template/index.html` and edit `PROFILE` and `LINKS`.
3. Put photos in the same folder and use relative paths: `photo.jpg`, not `/photo.jpg`.
4. Push to `main`, then open the URL to check it once Pages has deployed.
5. Write the URL to the NFC card, including the trailing slash.

## Rules

- Do not rename a folder, or this repo, after its card is written. The card's link would break.
- This repo is public. Only commit details the person has agreed to publish.
- Folders starting with `_` are not published. Do not add a `.nojekyll` file, because it turns that off.
