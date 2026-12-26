# YOLO Rent a Boat

Website for YOLO Rent a Boat in Vourvourou, Halkidiki, in Greek, English, Romanian, Serbian, Bulgarian and Japanese.

**This is a draft.** Until the site moves to the owner's domain, the footer says so and search engines are told not to index it.

The headline sits on a map of the real bay. Tap the sea and the boat finds its way there around the islands.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`, and `npm run format` runs Prettier.

## Edit it

- `src/data/boats.ts`: boats, seats and prices
- `src/data/site.ts`: phone, email and links
- `src/text/`: every text, one file for each language. For one more, copy `en.ts`, translate it, and add it to `src/text/index.ts`, `astro.config.mjs` and the flags in `src/pages/[...lang].astro`.
- `src/data/bay.json`: the shape of the bay. It comes from the open [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), and isn't for navigation.
- `public/*.png`: the picture that chats show for each language, 1200×630

Requests open WhatsApp with a message that is already written. The Romanian, Serbian, Bulgarian and Japanese ones repeat it in English for the team.

## Where the facts come from

Boats, seats, prices, rules and contact details are from [yolorentaboat.gr](https://www.yolorentaboat.gr), read in December 2026. The advice about the beaches of Diaporos is from [Discover Greece](https://www.discovergreece.com/node/7189).

To confirm with the owner:

- That the list has every boat of the next season. The questions page of the current site doesn't mention the Marinelo, the Compass 7br and the Sea-Doo, but its price list does.
- That the prices hold for the next season
- The Romanian, Serbian, Bulgarian and Japanese texts, with someone who speaks each language

Built with [Astro](https://astro.build) and plain CSS, with flags from [flag-icons](https://flagicons.lipis.dev). There are no trackers or cookies, and the fonts are self-hosted: Sofia Sans, [Commissioner](https://github.com/kosbarts/Commissioner), and [Dela Gothic One](https://github.com/syakuzen/DelaGothic) for the Japanese titles.

## Deploy

Every push to `main` deploys to GitHub Pages. Turn it on once under Settings → Pages → Source: GitHub Actions.

---

Made with ❤️ by [Lipis](https://lipis.dev)
