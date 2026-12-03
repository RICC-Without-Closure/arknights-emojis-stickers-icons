import manifestData from "./data/manifest.mjs";
import seriesData from "./data/series.mjs";
import assetsData from "./data/assets.mjs";
import usagesData from "./data/usages.mjs";
import themesData from "./data/themes.mjs";
import layoutData from "./data/layout.mjs";

/** 包版本与来源校验信息。 */
export const manifest = manifestData;

/**
 * 拼合版式（像素坐标，原点左上）。逆向自客户端表情条目 prefab：
 * 图标大图压底条右端并向上探出，文字区在底条左部。
 * 消费方按 textArea.center/size 与 themes[].labelPlate.textColor 渲染 desc。
 */
export const layout = layoutData;

/** @param {string} value */
function normalizeLookup(value) {
  return value.trim().toLocaleLowerCase();
}

/**
 * 资产文件相对包根的 URL。Node 下为 file: URL 字符串；
 * bundler 下经 import.meta.url 解析，可被静态资源管线接管。
 * @param {{ file: string }} asset
 */
export function assetUrl(asset) {
  return new URL(asset.file, import.meta.url).href;
}

function materializeAsset(id) {
  const asset = assetsData[id];
  return asset ? { id, ...asset } : null;
}

const shortcodeIndex = new Map();
const picIdIndex = new Map();
for (const [id, asset] of Object.entries(assetsData)) {
  const shortcode = asset.references?.webviewShortcode;
  if (shortcode) shortcodeIndex.set(shortcode, id);
  const picId = asset.references?.clientPicId;
  if (picId) {
    const list = picIdIndex.get(picId) ?? [];
    list.push(id);
    picIdIndex.set(picId, list);
  }
}

export const assets = {
  /** 按资产键取资产，如 assets.get("yellow-emoji/pic_clown")。 */
  get: (id) => materializeAsset(id),
  list: () => Object.keys(assetsData).map((id) => materializeAsset(id)),
  bySeries: (series) =>
    Object.entries(assetsData)
      .filter(([, a]) => a.series === series)
      .map(([id]) => materializeAsset(id)),
  byOrigin: (origin) =>
    Object.entries(assetsData)
      .filter(([, a]) => a.origin === origin)
      .map(([id]) => materializeAsset(id)),
  byRole: (role) =>
    Object.entries(assetsData)
      .filter(([, a]) => a.role === role)
      .map(([id]) => materializeAsset(id)),
  /** 按官方频道网页端短码反查，如 assets.byShortcode("q9Oz")。 */
  byShortcode: (shortcode) => materializeAsset(shortcodeIndex.get(shortcode)),
  /** 按客户端 picId 查全部同名资产（同一图案可存在于多个系列）。 */
  allByPicId: (picId) =>
    (picIdIndex.get(picId) ?? []).map((id) => materializeAsset(id)),
  table: assetsData,
};

function materializeUsage(id) {
  const usage = usagesData[id];
  if (!usage) return null;
  const images = {};
  for (const [theme, assetId] of Object.entries(usage.resolved ?? {})) {
    images[theme] = materializeAsset(assetId);
  }
  const composites = {};
  for (const [theme, assetId] of Object.entries(usage.composites ?? {})) {
    composites[theme] = materializeAsset(assetId);
  }
  return { id, ...usage, images, composites };
}

export const usages = {
  /**
   * 按客户端表情条目 id 取物化条目，如 usages.get("multiv3_room_hello")。
   * images 按主题给出图标资产对象；composites 按主题给出图标+文字底条
   * 拼合资产对象（仅客户端带文字底条的主题存在）。
   */
  get: (id) => materializeUsage(id),
  list: () => Object.keys(usagesData).map((id) => materializeUsage(id)),
  byScene: (scene) =>
    Object.entries(usagesData)
      .filter(([, u]) => u.scene === scene)
      .map(([id]) => materializeUsage(id)),
  /** 按中文显示名查找（你好/合作愉快/小丑……），大小写与首尾空白不敏感。 */
  allByName: (name) => {
    const key = normalizeLookup(name);
    return Object.entries(usagesData)
      .filter(([, u]) => u.name && normalizeLookup(u.name) === key)
      .map(([id]) => materializeUsage(id));
  },
  table: usagesData,
};

function materializeTheme(id) {
  const theme = themesData[id];
  if (!theme) return null;
  return {
    id,
    ...theme,
    labelPlate: theme.labelPlate
      ? {
          ...theme.labelPlate,
          asset: materializeAsset(theme.labelPlate.asset),
        }
      : null,
  };
}

export const themes = {
  /** 按客户端主题 id 取物化主题，labelPlate.asset 为资产对象。 */
  get: (id) => materializeTheme(id),
  list: () => Object.keys(themesData).map((id) => materializeTheme(id)),
  table: themesData,
};

export const series = {
  get: (id) => (seriesData[id] ? { id, ...seriesData[id] } : null),
  list: () => Object.entries(seriesData).map(([id, row]) => ({ id, ...row })),
  table: seriesData,
};
