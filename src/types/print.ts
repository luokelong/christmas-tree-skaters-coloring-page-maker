export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'classic-holiday'
  | 'midnight-frost'
  | 'nordic-gingerbread';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type SkaterCount = 1 | 2 | 3 | 4;
export type SkaterPoseStyle = 'glide' | 'spin' | 'mixed';
export type TreeTopperStyle = 'star' | 'bow' | 'sparkle';
export type SnowDensity = 'none' | 'light' | 'snowy';
export type LineStyle = 'bold' | 'classic' | 'detailed';

export interface ColoringSceneConfig {
  title: string;
  subtitle: string;
  signature: string;
  skaterCount: SkaterCount;
  skaterPose: SkaterPoseStyle;
  showScarves: boolean;
  showHats: boolean;
  treeTopper: TreeTopperStyle;
  showOrnaments: boolean;
  showGarland: boolean;
  showGifts: boolean;
  snowDensity: SnowDensity;
  showCabinAndPines: boolean;
  showSkateTrails: boolean;
  lineStyle: LineStyle;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
