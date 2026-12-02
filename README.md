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

## Layout

- `index.json` — the format 1 index DSH reads.
- `icons/` — icons referenced by relative path from `index.json`.

GitHub Pages serves this repository from the `main` branch, and DSH caches a fetched
index for 10 minutes, so a change here appears in Discover after that window.
