# THE 11:47

**Play online:** [https://the-1147.jurino.workers.dev](https://the-1147.jurino.workers.dev)  
**Source:** [https://github.com/hiroyukimatsuno/the-1147](https://github.com/hiroyukimatsuno/the-1147)

A branching sound novel. Separate from 『403 ―汐見クロッシング―』.

One night in Marrow Bay. Four viewpoints. A ferry logged at 11:47.

The story is written in English first, with Japanese alongside it. The interface and the story both follow the language setting. Switch language from the title screen or from Settings.

Art, ambience, and scene sound are generated in the browser. Click the chapter card to begin an hour.

## Play

Open the live site above, or open `index.html` locally in a browser.

- Click, tap, Space, or Enter to advance.
- Clear the prologue, then clear all four viewpoints in an hour to open the next.
- Bad ends return you to the choice. The timetable keeps cleared hours.
- Settings include language, sound, text speed, and text size.

## Build

```sh
python3 tools/build.py
```

`story.js` is generated from `data/*.json`.

## Deploy

Static assets on Cloudflare Workers (see `wrangler.jsonc`):

```sh
npx wrangler deploy
```
