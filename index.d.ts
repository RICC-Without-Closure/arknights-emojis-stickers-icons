/**
 * arknights-emojis-stickers-icons —— 明日方舟表情/贴纸/图标资源包运行时 API。
 */

export type AssetOrigin = "client" | "web" | "shared";
export type AssetRole = "image" | "label-plate" | "composite";

export interface AssetReferences {
  /** 客户端内部图片 ID。 */
  clientPicId?: string;
  /** 该图像所属的客户端主题包。 */
  clientTheme?: string;
  /** 官方频道网页端引用短码。 */
  webviewShortcode?: string;
  /** composite 资产：参与拼合的图标资产键。 */
  iconAsset?: string;
  /** composite 资产：参与拼合的底条资产键。 */
  plateAsset?: string;
}

/** 一个可寻址图像资产。键为稳定资产键。 */
export interface Asset {
  id: string;
  /** 中文通称（社区名），可直接用作显示名。 */
  name: string;
  /** 包内相对路径（POSIX 分隔符），可用 assetUrl() 解析。 */
  file: string;
  series: string;
  origin: AssetOrigin;
  role: AssetRole;
  /** 像素尺寸 [宽, 高]。 */
  size: [number, number] | null;
  /** 文件内容 SHA-256（hex），识别与校验手段。 */
  sha256: string;
  references: AssetReferences;
}

export type AssetTable = Record<string, Omit<Asset, "id">>;

export interface Usage {
  id: string;
  /** 中文显示名：官方 desc 去感叹号，或资产通称。 */
  name: string | null;
  /** 客户端场景类型，如 ACTMULTIV3_ROOM、ENEMYDUEL_BATTLE。 */
  scene: string;
  sortId: number;
  picId: string;
  /** 官方快捷短语文本（仅促融共竞场景存在），纯表情为 null。 */
  desc: string | null;
  /** 该条目可用的客户端主题 id 列表。 */
  themes: string[];
  /** 主题 id → 图标资产对象（已物化）。 */
  images: Record<string, Asset | null>;
  /** 主题 id → 图标+文字底条拼合资产对象；仅带文字底条的主题存在。 */
  composites: Record<string, Asset | null>;
}

export interface LabelPlate {
  /** 底条资产对象（已物化）。 */
  asset: Asset | null;
  /** 文字颜色，如 #101010。 */
  textColor: string | null;
}

export interface Theme {
  id: string;
  series: string;
  itemId: string;
  sortId: number;
  isBasic: boolean;
  isDyn: boolean;
  scenes: string[];
  /** 快捷短语文字底条；无文字体系的主题为 null。 */
  labelPlate: LabelPlate | null;
  /** 属于该主题的官方表情条目 id。 */
  members: string[];
}

export interface Series {
  id: string;
  note: string | null;
  clientThemes: string[];
  origins: AssetOrigin[];
}

export interface Manifest {
  schema: "ssss/2";
  name: string;
  /** 组合版本：client-<客户端版本>-webview-<快照修订>。 */
  version: string;
  generatedAt: string;
  counts: { assets: number; usages: number; themes: number; unresolved: number };
  provenance: {
    client: { hotUpdateVersion: string; displayMetaSha256: string };
    webview: { mirrorVersion: string; api: string } | null;
  };
}

export interface UnresolvedUsage {
  id: string;
  scene: string;
  picId: string;
  themes: string[];
}

export const manifest: Manifest;

/** 资产文件相对包根的 URL 字符串。 */
export function assetUrl(asset: { file: string }): string;

export const assets: {
  get(id: string): Asset | null;
  list(): Asset[];
  bySeries(series: string): Asset[];
  byOrigin(origin: AssetOrigin): Asset[];
  byRole(role: AssetRole): Asset[];
  byShortcode(shortcode: string): Asset | null;
  allByPicId(picId: string): Asset[];
  table: AssetTable;
};

export const usages: {
  get(id: string): Usage | null;
  list(): Usage[];
  byScene(scene: string): Usage[];
  allByName(name: string): Usage[];
  table: Record<string, unknown>;
};

export const themes: {
  get(id: string): Theme | null;
  list(): Theme[];
  table: Record<string, unknown>;
};

export const series: {
  get(id: string): Series | null;
  list(): Series[];
  table: Record<string, unknown>;
};

/** 拼合版式数据（像素坐标，原点左上）。 */
export interface CompositeLayout {
  coordinateSystem: "px-top-left";
  source: string;
  /** 拼合画布尺寸 [宽, 高]。 */
  compositeSize: [number, number];
  iconArea: { topLeft: [number, number]; size: [number, number] };
  plateArea: { topLeft: [number, number]; size: [number, number] };
  textArea: {
    center: [number, number];
    size: [number, number] | null;
    /** 客户端使用的字体名。 */
    font?: string;
    /** 包内子集字体文件路径（思源黑体切片，OFL 授权）。 */
    fontFile?: string;
    /** 子集字体的内嵌字族名，@font-face / registerFont 后用此名引用。 */
    fontFamily?: string;
  };
}

/** 拼合版式（像素坐标，原点左上）。 */
export const layout: CompositeLayout;
