# S.S.S.S.: arknightS emojiS stickerS iconS

> It started with a simple question: where are the emojis?
>
> The answer was everywhere
>
> Unfortunately, everywhere is not a valid file path.

An asset pack containing emoji and sticker images from Arknights. Images are grouped by visual series and include Chinese display names, theme information and usage context metadata. The pack provides a runtime API for querying assets by metadata.

A note on terms: in official usage, in-game interactive emojis are called emotes (e.g. Emote Set: Slug Style). This pack also covers web emojis, stickers and interaction icons.

## Usage

```ts
import { assets, usages, themes, series, assetUrl, manifest } from "@ricc-wc/arknights-emojis-stickers-icons";

// Look up an emoji entry, including its image assets
const usage = usages.get("multiv3_room_hello");
usage.name;                              // "你好"
usage.desc;                              // "你好！" (original quick-phrase text)
usage.images["emoticon_basic"];          // icon asset for this theme
usage.composites["emoticon_basic"];      // combined icon and text label plate
assetUrl(usage.images["emoticon_basic"]); // image URL

// Look up an asset by channel shortcode
assets.byShortcode("q9Oz");              // yellow-emoji/pic_clown (clown emoji)

// Search by Chinese display name
usages.allByName("小丑");                // [duel_battle_clown]

// List assets
assets.bySeries("yellow-emoji");
assets.byRole("composite");
themes.get("emoticon_originium_slug").labelPlate;  // plate asset and text color
```

Type definitions are available in `index.d.ts` (`Asset`, `Usage`, `Theme`, `Series`, `Manifest`).

## Asset roles

| Role | Description |
| --- | --- |
| `image` | Regular emoji or sticker image |
| `label-plate` | A shared background for quick-phrase text or icons, not a standalone emoji |
| `composite` | Pre-combined icon and text label plate (available only in the `pictogram` and `originium-slug` series) |

For typical use, use `usage.images` for icons or `usage.composites` for combined images.

A `label-plate` can be queried separately but should not be displayed as an emoji.

Combined images match the in-game emoji item layout: a large icon overlaps the right end of the plate and extends upward, with the text area on the left part of the plate. The consumer renders `usage.desc` using `layout.textArea` and `themes[].labelPlate.textColor`; see the `layout` export for pixel coordinates (top-left origin).

## Naming

Every asset and entry has a Chinese display name stored in `name`.

Quick-phrase icons keep their original text (`你好` / `合作愉快` / `谢谢`). Other images are named based on their content (`小丑` / `飞吻` / `耍酷` / `暗中观察`).

Asset keys and file names retain the official internal identifiers. The `name` field is for display only and is not used as an asset identifier.

## Series

`yellow-emoji` contains Terran animal-eared versions of classic yellow emojis. It has three subdirectories:

- `web/`: Images exclusive to the web version.
- `client/`: Images exclusive to the game client.
- `shared/`: Identical images shared by both versions.

All other series have no subdirectories:

| Series | Content |
| --- | --- |
| `originium-slug` | Originium Slug emojis |
| `pictogram` | White pictogram icons for quick phrases in Rhodes Island Icebreaker Games |
| `building` | White pictogram icons for base interactions |
| `autochess-holo` | Green holographic icons from Stronghold Protocol |
| `foolsday-doctor` / `foolsday-amiya` / `foolsday-wisdel` | April Fools' Day chibi stickers |
| `arkhub-cat` | arkhub black cat |

## Layout

```text
index.js / index.d.ts   Runtime query API and types
data/*.mjs              Normalized data (manifest/series/assets/usages/themes)
images/<series>/        Image assets
images/composite/       Pre-combined images
fonts/                  Embedded font subset, OFL license and font notice
NOTICE                  Bilingual copyright notice (Chinese version takes precedence)
```

## Source

This pack is based on the **PC game client (Chinese Mainland)** and optional **public RICC WebView resources**.

The `manifest` records the version identifier, generation time, counts and source identifiers. Per-asset SHA-256 hashes are stored in `assets.table` for verification and traceability.

Quick-phrase text (`desc`) is available only for entries in the Rhodes Island Icebreaker Games mode. Entries in other modes contain emojis only.

Entries without matching images retain their metadata and have empty `images` objects. Their count is recorded in `manifest.counts.unresolved`.

## Font

`fonts/RICC-Emoji-Phrase-Sans.otf` is an embedded font subset for quick-phrase text, sliced from Source Han Sans CN Heavy (SIL OFL 1.1). It covers only the characters used by the phrases plus basic ASCII. Register it under `layout.textArea.fontFamily` to render `desc` text; see `fonts/README.md` and `fonts/OFL.txt` for licensing.

## Copyright

The intellectual property rights of the game art assets in this pack belong to Hypergryph and the respective rights holders.

This pack only provides asset organization, indexing and programmatic access. It grants no license to these game assets.

See `NOTICE` for details.
