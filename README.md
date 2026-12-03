# S.S.S.S.: arknightS emojiS stickerS iconS

> 海猫小时候很喜欢发表情包，但他的表情包分别存在家里的电脑、手机和学习机上。每次想发表情，都要先回忆自己是在哪台设备上见过它。
>
> 后来海猫做了《明日方舟》，并将这个习惯保留了下来。

《明日方舟》表情 / 贴纸 图标资源包。按美术系列组织图像资产，附带中文通称、主题归属与场景元信息，提供元信息寻址的运行时查询接口。

术语说明：游戏内互动表情在官方英文中称为 Emote（如 Emote Set: Slug Style）；本包收录范围同时覆盖网页表情、贴纸与交互图标，较游戏内 emote 更广，故四者并列命名。

## 使用

```ts
import { assets, usages, themes, series, assetUrl, manifest } from "@ricc-wc/arknights-emojis-stickers-icons";

// 按表情条目查询（返回物化对象，图像资产直接在内）
const usage = usages.get("multiv3_room_hello");
usage.name;                              // "你好"
usage.desc;                              // "你好！"（快捷短语原文）
usage.images["emoticon_basic"];          // 该主题下的图标资产对象
usage.composites["emoticon_basic"];      // 图标+文字底条拼合资产对象
assetUrl(usage.images["emoticon_basic"]); // 图像的 URL 字符串

// 按频道短码反查
assets.byShortcode("q9Oz");              // yellow-emoji/pic_clown（小丑）

// 按中文通称查找
usages.allByName("小丑");                // [duel_battle_clown]

// 枚举
assets.bySeries("yellow-emoji");
assets.byRole("composite");
themes.get("emoticon_originium_slug").labelPlate;  // 底条资产与文字颜色
```

类型约束见 `index.d.ts`（`Asset`/`Usage`/`Theme`/`Series`/`Manifest`）。

## 资产角色

| role | 含义 |
| --- | --- |
| `image` | 常规表情/贴纸图像 |
| `label-plate` | 快捷短语文字底条或图标底板，是同组表情的共同叠加底，不是独立表情 |
| `composite` | 图标 + 文字底条的预拼合版本（仅 pictogram/originium-slug 两个系列提供） |

常规使用取 `usage.images`（图标）或 `usage.composites`（拼合版）。`label-plate` 可单独查询，但不应当作表情展示。拼合版式与客户端表情条目一致：图标大图压底条右端并向上探出，文字区在底条左部。文字由使用方按 `layout.textArea` 与 `themes[].labelPlate.textColor` 渲染 `usage.desc`；版式坐标见 `layout` 导出（像素坐标，原点左上）。

## 命名

每个资产与条目均有中文通称 `name`，可直接用作显示名。快捷短语图标沿用原文（`你好`/`合作愉快`/`谢谢`），其余按图像内容取通称（`小丑`/`飞吻`/`耍酷`/`暗中观察`）。官方内部标识始终是资产键与文件名，`name` 是显示层，不参与寻址。

## 系列

`yellow-emoji`（黄豆表情泰拉兽耳变体）内分三个子目录：`web/` 为网页端独有，`client/` 为客户端独有，`shared/` 为两端同图。其余系列不分层：

| 系列 | 内容 |
| --- | --- |
| `originium-slug` | 源石虫 |
| `pictogram` | 促融共竞白色象形快捷短语图标 |
| `building` | 基建互动白色象形图标 |
| `autochess-holo` | 卫戍协议绿色全息 |
| `foolsday-doctor` / `foolsday-amiya` / `foolsday-wisdel` | 愚人节 Q 版贴纸 |
| `arkhub-cat` | arkhub 黑猫 |

## 目录结构

```text
index.js / index.d.ts   运行时查询接口与类型
data/*.mjs              归化数据（manifest/series/assets/usages/themes）
images/<series>/        图像资产
images/composite/       预拼合图像
fonts/                  内嵌字体子集、OFL 许可证与字体说明
NOTICE                  版权告知（中英双语，以中文为准）
```

## 来源

本包内容来自 **PC 游戏客户端（国服）**与可选的 **RICC WebView 公开资源快照**。`manifest` 记录版本标识、生成时间、数量统计与来源标识。逐资产内容哈希（SHA-256）记录在 `assets.table`，用于校验与溯源。

部分条目的快捷短语文本（`desc`）仅促融共竞场景存在，其余场景为纯表情。未匹配图像的条目保留元信息，其 `images` 为空，数量见 `manifest.counts.unresolved`。

## 字体

`fonts/RICC-Emoji-Phrase-Sans.otf` 是内嵌的快捷短语字体子集，切片自思源黑体 CN Heavy（SIL OFL 1.1 授权），仅收录短语实际用字与 ASCII 基本字符集。按 `layout.textArea.fontFamily` 注册后即可渲染 `desc` 文字；授权与衍生说明见 `fonts/README.md` 与 `fonts/OFL.txt`。

## 版权

本包收录的游戏美术资源知识产权归鹰角网络及相应权利人所有。本包仅提供整理、索引与程序化访问接口，不就这些资源授予任何许可。详见 `NOTICE`。
