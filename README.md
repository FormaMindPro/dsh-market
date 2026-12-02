# FormaMindPro DSH Plugin Market

DeepSeek Harness (DSH) plugin index for FormaMindPro plugins.

## Add to DeepSeek Harness

1. Open **Plugins → Experimental plugins** and enable **Custom plugin indexes**.
2. Go to **Discover → Add index source**.
3. Paste the index URL:

```
https://formamindpro.github.io/dsh-market/index.json
```

Indexes are third-party content: DSH checks the file format, not the claims in it.
The installed package is always what settles what runs.

## Plugins

| Package | What it does | Source |
|---|---|---|
| [`@formamindpro/dsh-vibeforma`](https://www.npmjs.com/package/@formamindpro/dsh-vibeforma) | Local speech-to-text for Windows: a microphone button in the chat, agent tools for audio and video files, and a setup master that installs the VibeForma app | [github.com/FormaMindPro/dsh-vibeforma](https://github.com/FormaMindPro/dsh-vibeforma) |

## How the index is built

`index.json` is generated — do not edit it by hand.

- `plugins/<name>.json` — display metadata for one package: `name`, `title`,
  `description`, `icon`, `repository`, `metadata.keywords`, and the `engines.dsh`
  range the package supports. Optional: `author`, `homepage`, `includePrerelease`,
  `maxVersions`.
- `site.json` — the index title shown in Discover.
- `scripts/build-index.mjs` — reads every `plugins/*.json`, asks the npm registry for
  the published versions and their times, and writes `index.json`.
- `.github/workflows/index.yml` — runs the script on a schedule (03:17 UTC), on a
  manual dispatch, and on any change to `plugins/`, `scripts/` or `site.json`. It
  commits only when the result differs from the committed tree.

A published npm release therefore reaches Discover without anyone touching this
repository; at most it waits for the next scheduled run. To rebuild immediately
after a release, run the `index` workflow from the Actions tab.

## Adding another plugin

1. Add `plugins/<package-name>.json` with the fields above.
2. Open a pull request or push to `main` — the `index` workflow regenerates and
   commits `index.json`.

GitHub Pages serves this repository from the `main` branch, and DSH caches a fetched
index for 10 minutes, so a change here appears in Discover after that window.
