/**
 * 主题背景图为 8% 透明度的全屏装饰图，无需 astro:assets 优化管线；
 * 用 Vite 原生 ?url 导入，保证 dev/build 都稳定产出资源 URL。
 */
import WallpaperWhite from '@/assets/images/wallpaper-white.webp?url';

export type ThemeType =
  | 'Coral'
  | 'Sage'
  | 'Azure'
  | 'Indigo'
  | 'Mauve'
  | 'Slate'
  | 'Terracotta'
  | 'Lilac';

export interface Theme {
  type: ThemeType;
  name: string;
  description: string;
  color: {
    primary: string;
    background: string;
    /** 夜间模式（data-scheme='dark'）下的页面底色：保住色相、明度压到约 11% */
    darkBackground: string;
    /**
     * 夜间模式强调色（2026-12-11 方案 B）：原 primary 直接沿用亮色值，
     * Indigo/Terracotta 在暗底仅 2.99/3.93:1、作文字不达标；这里给出暗色专用提亮值，
     * 统一提到 ≥5.5:1（已达标主题沿用原值）。用于链接、hover、选中态、竖条等。
     */
    darkPrimary: string;
    /**
     * 夜间模式表面色（2026-12-11 方案 B）：原 --panel-surface 固定 #2a2724、与各主题
     * 暗底差值不均（12%–18%）。改为「所在主题暗底 +6% 白」同色相派生，读作浮起的一层。
     */
    darkPanelSurface: string;
  };
  image: string;
  url: string;
}

/**
 * hex → rgba（替代旧站 color 库，仅用于色块底色的 30% 透明度）
 *
 * 2026-10-31 加容错：
 *  - 支持 `#abc` 三位简写（`c` → `cc`）
 *  - 非法输入（缺 `#`、长度不对、非十六进制）不再产出 `rgba(NaN, NaN, NaN, a)`
 *    —— 那是个会被浏览器整条丢弃的非法值，表现为色块突然无色且控制台无报错，
 *    排查成本很高。这里回落成「黑色 + 同样的 alpha」，至少布局与叠色行为一致。
 */
export const withAlpha = (hex: string, alpha: number) => {
  const value = hex.trim().replace(/^#/, '');
  const full = value.length === 3 ? [...value].map((c) => c + c).join('') : value;
  if (!/^[0-9a-f]{6}$/i.test(full)) return `rgba(0, 0, 0, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// 旧站 utils/theme.ts 的主题列表（Keqing 已在旧版注释停用，2026-10-01 连同其余角色名标识一并清理）
// 逻辑 ID 由角色名改为色名，与配色语义对齐；中文主题名与配色值保持不变。
const themes: Theme[] = [
  {
    type: 'Coral',
    name: '朱砂點記',
    description: 'illus.不想当画家的Leo',
    color: {
      primary: '#E06458',
      background: '#FCFAF2',
      darkBackground: '#201E18',
      darkPrimary: '#E37368',
      darkPanelSurface: '#2D2C26',
    },
    image: WallpaperWhite,
    url: 'https://www.pixiv.net/artworks/133591148',
  },
  {
    type: 'Sage',
    name: '綠意初萌',
    description: 'illus.门特ment',
    color: {
      primary: '#7EA08A',
      background: '#F3F7F2',
      darkBackground: '#1A2018',
      darkPrimary: '#7EA08A',
      darkPanelSurface: '#282D26',
    },
    image: WallpaperWhite,
    url: 'https://v.douyin.com/BlCBRA-Syyg/',
  },
  {
    type: 'Azure',
    name: '天光雲影',
    description: 'illus.紺屋',
    color: {
      primary: '#74B5DB',
      background: '#DBEAF1',
      darkBackground: '#181D20',
      darkPrimary: '#74B5DB',
      darkPanelSurface: '#262B2D',
    },
    image: WallpaperWhite,
    url: 'https://www.pixiv.net/artworks/118359840',
  },
  {
    type: 'Indigo',
    name: '深海星辰',
    description: 'illus.Rafa',
    color: {
      primary: '#5260A6',
      background: '#E2E5F5',
      darkBackground: '#181920',
      darkPrimary: '#848EC0',
      darkPanelSurface: '#26272D',
    },
    image: WallpaperWhite,
    url: 'https://www.pixiv.net/users/3970196',
  },
  {
    type: 'Mauve',
    name: '落星微塵',
    description: 'illus.花铭',
    color: {
      primary: '#BF9997',
      background: '#F2E1DC',
      darkBackground: '#201A18',
      darkPrimary: '#BF9997',
      darkPanelSurface: '#2D2826',
    },
    image: WallpaperWhite,
    url: 'https://www.pixiv.net/artworks/134109172',
  },
  {
    type: 'Slate',
    name: '煙波浩渺',
    description: 'illus.nawtis✤',
    color: {
      primary: '#8996B2',
      background: '#D8E2EC',
      darkBackground: '#181C20',
      darkPrimary: '#8996B2',
      darkPanelSurface: '#262A2D',
    },
    image: WallpaperWhite,
    url: 'https://www.pixiv.net/artworks/135637025',
  },
  {
    type: 'Terracotta',
    name: '秋色連波',
    description: 'illus.门特ment',
    color: {
      primary: '#C15C42',
      background: '#F3E8DB',
      darkBackground: '#201C18',
      darkPrimary: '#CE7E6A',
      darkPanelSurface: '#2D2A26',
    },
    image: WallpaperWhite,
    url: 'https://v.douyin.com/bwDvrIOTCvA/',
  },
  {
    type: 'Lilac',
    name: '紫夢初醒',
    description: 'illus.Miracle',
    color: {
      primary: '#8C78B0',
      background: '#E3DBED',
      darkBackground: '#1C1820',
      darkPrimary: '#9A88B9',
      darkPanelSurface: '#2A262D',
    },
    image: WallpaperWhite,
    url: 'https://www.pixiv.net/artworks/149130893',
  },
];

/** 主题名列表（首屏防闪脚本按访问次数轮换默认主题时用） */
export const themeTypes: ThemeType[] = themes.map((t) => t.type);

export default themes;
