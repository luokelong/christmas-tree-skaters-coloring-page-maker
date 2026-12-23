import React from 'react';
import type {
  ColoringSceneConfig,
  HostTier,
  LineStyle,
  PaperConfig,
  SkaterPoseStyle,
  SnowDensity,
  ThemeId,
  ThemeOption,
  TreeTopperStyle,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line art ready for coloring',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#737373]'],
  },
  {
    id: 'classic-holiday',
    name: 'Classic Holiday',
    description: 'Evergreen pine, festive crimson & warm gold',
    isPro: true,
    swatchClasses: ['bg-[#1F5A36]', 'bg-[#B91C1C]', 'bg-[#D4A017]'],
  },
  {
    id: 'midnight-frost',
    name: 'Midnight Frost',
    description: 'Nordic twilight blue, glacier ice & lantern amber',
    isPro: true,
    swatchClasses: ['bg-[#1B3554]', 'bg-[#CFE6F7]', 'bg-[#E8A838]'],
  },
  {
    id: 'nordic-gingerbread',
    name: 'Nordic Gingerbread',
    description: 'Warm parchment, spiced terracotta & sage spruce',
    isPro: true,
    swatchClasses: ['bg-[#FAF4EA]', 'bg-[#B84A39]', 'bg-[#3F6A5B]'],
  },
];

interface ScenePalette {
  isColor: boolean;
  pageFill: string;
  frameStroke: string;
  ink: string;
  headingFill: string;
  subtitleFill: string;
  mutedTextFill: string;
  skyFill: string;
  hillBackFill: string;
  hillFrontFill: string;
  pondFill: string;
  pondRimStroke: string;
  trailStroke: string;
  treeFill: string;
  treeShadeFill: string;
  pineFill: string;
  trunkFill: string;
  snowCapFill: string;
  starFill: string;
  garlandStroke: string;
  ornamentA: string;
  ornamentB: string;
  ornamentC: string;
  giftA: string;
  giftB: string;
  giftC: string;
  ribbonFill: string;
  cabinWallFill: string;
  cabinRoofFill: string;
  cabinWindowFill: string;
  cabinDoorFill: string;
  chimneyFill: string;
  skinFill: string;
  cheekFill: string | null;
  hairA: string;
  hairB: string;
  outfitA: string;
  outfitB: string;
  outfitC: string;
  outfitD: string;
  scarfA: string;
  scarfB: string;
  bootFill: string;
  bladeStroke: string;
  snowflakeStroke: string;
  snowflakeFill: string;
  moonFill: string;
}

const THEME_PALETTES: Record<ThemeId, ScenePalette> = {
  'ink-saver': {
    isColor: false,
    pageFill: '#FFFFFF',
    frameStroke: '#111111',
    ink: '#111111',
    headingFill: '#111111',
    subtitleFill: '#4A4A4A',
    mutedTextFill: '#666666',
    skyFill: '#FFFFFF',
    hillBackFill: '#FFFFFF',
    hillFrontFill: '#FFFFFF',
    pondFill: '#FFFFFF',
    pondRimStroke: '#111111',
    trailStroke: '#666666',
    treeFill: '#FFFFFF',
    treeShadeFill: '#FFFFFF',
    pineFill: '#FFFFFF',
    trunkFill: '#FFFFFF',
    snowCapFill: '#FFFFFF',
    starFill: '#FFFFFF',
    garlandStroke: '#111111',
    ornamentA: '#FFFFFF',
    ornamentB: '#FFFFFF',
    ornamentC: '#FFFFFF',
    giftA: '#FFFFFF',
    giftB: '#FFFFFF',
    giftC: '#FFFFFF',
    ribbonFill: '#FFFFFF',
    cabinWallFill: '#FFFFFF',
    cabinRoofFill: '#FFFFFF',
    cabinWindowFill: '#FFFFFF',
    cabinDoorFill: '#FFFFFF',
    chimneyFill: '#FFFFFF',
    skinFill: '#FFFFFF',
    cheekFill: null,
    hairA: '#FFFFFF',
    hairB: '#FFFFFF',
    outfitA: '#FFFFFF',
    outfitB: '#FFFFFF',
    outfitC: '#FFFFFF',
    outfitD: '#FFFFFF',
    scarfA: '#FFFFFF',
    scarfB: '#FFFFFF',
    bootFill: '#FFFFFF',
    bladeStroke: '#111111',
    snowflakeStroke: '#111111',
    snowflakeFill: '#FFFFFF',
    moonFill: '#FFFFFF',
  },
  'classic-holiday': {
    isColor: true,
    pageFill: '#FFFDF9',
    frameStroke: '#1F4D34',
    ink: '#1F2933',
    headingFill: '#1F4D34',
    subtitleFill: '#7F1D1D',
    mutedTextFill: '#5B6770',
    skyFill: '#EBF4FB',
    hillBackFill: '#F4F8FB',
    hillFrontFill: '#FFFFFF',
    pondFill: '#D4ECFA',
    pondRimStroke: '#7EA9C4',
    trailStroke: '#FFFFFF',
    treeFill: '#1F5A36',
    treeShadeFill: '#184A2C',
    pineFill: '#2E6F46',
    trunkFill: '#7C4D2B',
    snowCapFill: '#FFFFFF',
    starFill: '#E5B22C',
    garlandStroke: '#E5B22C',
    ornamentA: '#C82829',
    ornamentB: '#E5B22C',
    ornamentC: '#2D6A9F',
    giftA: '#C82829',
    giftB: '#2D6A9F',
    giftC: '#E5B22C',
    ribbonFill: '#F8DF8B',
    cabinWallFill: '#B07B4F',
    cabinRoofFill: '#9B2C2C',
    cabinWindowFill: '#FDE68A',
    cabinDoorFill: '#6B3E26',
    chimneyFill: '#8F3A32',
    skinFill: '#FCE1CA',
    cheekFill: '#F5A3A3',
    hairA: '#5A3A22',
    hairB: '#C28B4E',
    outfitA: '#B91C1C',
    outfitB: '#26547C',
    outfitC: '#2E6F46',
    outfitD: '#9E3A47',
    scarfA: '#E5B22C',
    scarfB: '#C82829',
    bootFill: '#FFFFFF',
    bladeStroke: '#475569',
    snowflakeStroke: '#7FA8C7',
    snowflakeFill: '#FFFFFF',
    moonFill: '#FEF0B2',
  },
  'midnight-frost': {
    isColor: true,
    pageFill: '#F8FAFC',
    frameStroke: '#1B3554',
    ink: '#13243A',
    headingFill: '#1B3554',
    subtitleFill: '#3B5E80',
    mutedTextFill: '#5A7088',
    skyFill: '#1B3554',
    hillBackFill: '#DCE9F5',
    hillFrontFill: '#F1F6FA',
    pondFill: '#C5E1F5',
    pondRimStroke: '#5B84A8',
    trailStroke: '#FFFFFF',
    treeFill: '#24586A',
    treeShadeFill: '#1D4959',
    pineFill: '#336C80',
    trunkFill: '#5E4638',
    snowCapFill: '#F8FAFC',
    starFill: '#F0B642',
    garlandStroke: '#E8EEF5',
    ornamentA: '#F0B642',
    ornamentB: '#D45757',
    ornamentC: '#9BD2F2',
    giftA: '#D45757',
    giftB: '#4479A6',
    giftC: '#F0B642',
    ribbonFill: '#F8FAFC',
    cabinWallFill: '#6C5A4E',
    cabinRoofFill: '#385475',
    cabinWindowFill: '#FCD34D',
    cabinDoorFill: '#45352C',
    chimneyFill: '#5C4B44',
    skinFill: '#FBE0C9',
    cheekFill: '#F09B9B',
    hairA: '#3B2820',
    hairB: '#A67444',
    outfitA: '#C94A4A',
    outfitB: '#386FA4',
    outfitC: '#D99A36',
    outfitD: '#3B7A75',
    scarfA: '#F0B642',
    scarfB: '#E2EBF4',
    bootFill: '#F8FAFC',
    bladeStroke: '#334155',
    snowflakeStroke: '#FFFFFF',
    snowflakeFill: '#FFFFFF',
    moonFill: '#FDE9A8',
  },
  'nordic-gingerbread': {
    isColor: true,
    pageFill: '#FAF4EA',
    frameStroke: '#5B3E2B',
    ink: '#3A271D',
    headingFill: '#5B3E2B',
    subtitleFill: '#A84232',
    mutedTextFill: '#786050',
    skyFill: '#F1E6D6',
    hillBackFill: '#F7F0E4',
    hillFrontFill: '#FFFBF5',
    pondFill: '#DCE9E6',
    pondRimStroke: '#8EA9A2',
    trailStroke: '#FFFFFF',
    treeFill: '#3F6A5B',
    treeShadeFill: '#32584B',
    pineFill: '#567F70',
    trunkFill: '#7B4E34',
    snowCapFill: '#FFFBF5',
    starFill: '#D99E38',
    garlandStroke: '#D99E38',
    ornamentA: '#B84A39',
    ornamentB: '#D99E38',
    ornamentC: '#6B8C85',
    giftA: '#B84A39',
    giftB: '#5B7D72',
    giftC: '#D99E38',
    ribbonFill: '#FAF4EA',
    cabinWallFill: '#A66F48',
    cabinRoofFill: '#9B4031',
    cabinWindowFill: '#F8DA8B',
    cabinDoorFill: '#633A22',
    chimneyFill: '#8A4A3B',
    skinFill: '#F8DBC2',
    cheekFill: '#E89B8B',
    hairA: '#543524',
    hairB: '#B8844A',
    outfitA: '#B84A39',
    outfitB: '#3F6A5B',
    outfitC: '#C88E38',
    outfitD: '#735345',
    scarfA: '#D99E38',
    scarfB: '#B84A39',
    bootFill: '#FFFBF5',
    bladeStroke: '#5B463A',
    snowflakeStroke: '#9A826E',
    snowflakeFill: '#FFFBF5',
    moonFill: '#F6DC9B',
  },
};

interface StrokeMetrics {
  main: number;
  detail: number;
  fine: number;
  isSimple: boolean;
  isDetailed: boolean;
  label: string;
}

const LINE_METRICS: Record<LineStyle, StrokeMetrics> = {
  bold: {
    main: 2.35,
    detail: 1.5,
    fine: 1.1,
    isSimple: true,
    isDetailed: false,
    label: 'Bold Lines',
  },
  classic: {
    main: 1.55,
    detail: 1.05,
    fine: 0.78,
    isSimple: false,
    isDetailed: false,
    label: 'Classic Lines',
  },
  detailed: {
    main: 1.15,
    detail: 0.8,
    fine: 0.56,
    isSimple: false,
    isDetailed: true,
    label: 'Detailed Lines',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function buildStarPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points = 5
): string {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    coords.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  return coords.join(' ');
}

function BackgroundPine({
  x,
  baseY,
  scale,
  palette,
  strokes,
}: {
  x: number;
  baseY: number;
  scale: number;
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  return (
    <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
      <rect
        x={-4.5}
        y={-12}
        width={9}
        height={13}
        fill={palette.trunkFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail / scale}
        strokeLinejoin="round"
      />
      {/* Bottom tier */}
      <path
        d="M 0 -46 C -10 -31 -22 -18 -27 -10 Q -14 -7 0 -10 Q 14 -7 27 -10 C 22 -18 10 -31 0 -46 Z"
        fill={palette.pineFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail / scale}
        strokeLinejoin="round"
      />
      {/* Middle tier */}
      <path
        d="M 0 -64 C -9 -50 -19 -38 -22 -30 Q -11 -27 0 -30 Q 11 -27 22 -30 C 19 -38 9 -50 0 -64 Z"
        fill={palette.pineFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail / scale}
        strokeLinejoin="round"
      />
      {/* Crown tier */}
      <path
        d="M 0 -80 C -7 -68 -13 -56 -15 -49 Q -7 -47 0 -49 Q 7 -47 15 -49 C 13 -56 7 -68 0 -80 Z"
        fill={palette.pineFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail / scale}
        strokeLinejoin="round"
      />
      {strokes.isDetailed ? (
        <g stroke={palette.ink} strokeWidth={strokes.fine / scale} strokeLinecap="round" fill="none">
          <line x1={-6} y1={-54} x2={-2} y2={-57} />
          <line x1={5} y1={-37} x2={10} y2={-34} />
          <line x1={-12} y1={-18} x2={-6} y2={-16} />
          <line x1={8} y1={-19} x2={14} y2={-16} />
        </g>
      ) : null}
    </g>
  );
}

function CozyCabin({
  palette,
  strokes,
}: {
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  return (
    <g transform="translate(36, 224)">
      {/* Chimney */}
      <rect
        x={58}
        y={-6}
        width={13}
        height={24}
        fill={palette.chimneyFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail}
        strokeLinejoin="round"
      />
      <rect
        x={56}
        y={-9}
        width={17}
        height={4.5}
        rx={1.5}
        fill={palette.snowCapFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail}
        strokeLinejoin="round"
      />
      {/* Gentle chimney smoke curls */}
      {!strokes.isSimple ? (
        <g fill="none" stroke={palette.ink} strokeWidth={strokes.fine} strokeLinecap="round">
          <path d="M 65 -14 C 63 -20 71 -22 69 -28" />
          <path d="M 70 -20 C 74 -24 72 -30 77 -34" />
        </g>
      ) : null}

      {/* Main cabin wall */}
      <rect
        x={10}
        y={24}
        width={68}
        height={44}
        fill={palette.cabinWallFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />
      {/* Horizontal timber log seams in detailed mode */}
      {strokes.isDetailed ? (
        <g stroke={palette.ink} strokeWidth={strokes.fine} opacity={0.7}>
          <line x1={10} y1={34} x2={78} y2={34} />
          <line x1={10} y1={45} x2={78} y2={45} />
          <line x1={10} y1={56} x2={78} y2={56} />
        </g>
      ) : null}

      {/* Gable triangle */}
      <polygon
        points="10,24 44,1 78,24"
        fill={palette.cabinWallFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Snow-covered pitched roof */}
      <path
        d="M 2 27 L 44 -4 L 86 27 C 83 31 78 30 75 26 L 44 4 L 13 26 C 10 30 5 31 2 27 Z"
        fill={palette.snowCapFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Attic circular window */}
      <circle
        cx={44}
        cy={15}
        r={4.5}
        fill={palette.cabinWindowFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail}
      />

      {/* Arched wooden door */}
      <path
        d="M 20 68 L 20 44 A 8 8 0 0 1 36 44 L 36 68 Z"
        fill={palette.cabinDoorFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail}
        strokeLinejoin="round"
      />
      <circle cx={32} cy={55} r={1.4} fill={palette.ink} />

      {/* Warm paned window */}
      <rect
        x={46}
        y={38}
        width={21}
        height={18}
        rx={1.5}
        fill={palette.cabinWindowFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail}
      />
      <line x1={56.5} y1={38} x2={56.5} y2={56} stroke={palette.ink} strokeWidth={strokes.fine} />
      <line x1={46} y1={47} x2={67} y2={47} stroke={palette.ink} strokeWidth={strokes.fine} />
      <rect
        x={44}
        y={56}
        width={25}
        height={3.2}
        rx={1}
        fill={palette.snowCapFill}
        stroke={palette.ink}
        strokeWidth={strokes.fine}
      />
    </g>
  );
}

function TreeTopper({
  style,
  palette,
  strokes,
}: {
  style: TreeTopperStyle;
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  if (style === 'bow') {
    return (
      <g transform="translate(250, 108)">
        {/* Trailing ribbons */}
        <path
          d="M -4 3 L -15 22 L -8 19 L -4 24 L 0 5 Z"
          fill={palette.ornamentA}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
        <path
          d="M 4 3 L 15 22 L 8 19 L 4 24 L 0 5 Z"
          fill={palette.ornamentA}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
        {/* Left & right bow loops */}
        <path
          d="M -2 0 C -14 -14 -28 -8 -24 3 C -21 11 -10 8 -2 2 Z"
          fill={palette.ornamentA}
          stroke={palette.ink}
          strokeWidth={strokes.main}
          strokeLinejoin="round"
        />
        <path
          d="M 2 0 C 14 -14 28 -8 24 3 C 21 11 10 8 2 2 Z"
          fill={palette.ornamentA}
          stroke={palette.ink}
          strokeWidth={strokes.main}
          strokeLinejoin="round"
        />
        {/* Center knot */}
        <rect
          x={-5.5}
          y={-5}
          width={11}
          height={10}
          rx={3.5}
          fill={palette.starFill}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
        />
      </g>
    );
  }

  if (style === 'sparkle') {
    return (
      <g transform="translate(250, 99)">
        <polygon
          points={buildStarPoints(0, 0, 21, 7.5, 8)}
          fill={palette.starFill}
          stroke={palette.ink}
          strokeWidth={strokes.main}
          strokeLinejoin="round"
        />
        {!strokes.isSimple ? (
          <circle
            cx={0}
            cy={0}
            r={4.5}
            fill={palette.pageFill}
            stroke={palette.ink}
            strokeWidth={strokes.fine}
          />
        ) : null}
      </g>
    );
  }

  return (
    <g transform="translate(250, 99)">
      <polygon
        points={buildStarPoints(0, 0, 20, 8.2, 5)}
        fill={palette.starFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />
      {strokes.isDetailed ? (
        <polygon
          points={buildStarPoints(0, 0, 10, 4.2, 5)}
          fill="none"
          stroke={palette.ink}
          strokeWidth={strokes.fine}
          strokeLinejoin="round"
        />
      ) : null}
    </g>
  );
}

interface OrnamentSpec {
  cx: number;
  cy: number;
  r: number;
  colorKey: 'ornamentA' | 'ornamentB' | 'ornamentC';
  pattern: 'stripe' | 'dots' | 'star' | 'band';
}

const ORNAMENTS: OrnamentSpec[] = [
  { cx: 250, cy: 149, r: 6.5, colorKey: 'ornamentA', pattern: 'star' },
  { cx: 229, cy: 186, r: 7, colorKey: 'ornamentB', pattern: 'band' },
  { cx: 270, cy: 189, r: 7, colorKey: 'ornamentC', pattern: 'dots' },
  { cx: 249, cy: 215, r: 7.5, colorKey: 'ornamentA', pattern: 'stripe' },
  { cx: 214, cy: 237, r: 7.5, colorKey: 'ornamentC', pattern: 'dots' },
  { cx: 286, cy: 240, r: 7.5, colorKey: 'ornamentB', pattern: 'star' },
  { cx: 237, cy: 274, r: 8, colorKey: 'ornamentB', pattern: 'stripe' },
  { cx: 269, cy: 278, r: 8, colorKey: 'ornamentA', pattern: 'band' },
  { cx: 196, cy: 294, r: 8, colorKey: 'ornamentA', pattern: 'dots' },
  { cx: 304, cy: 296, r: 8, colorKey: 'ornamentC', pattern: 'star' },
  { cx: 215, cy: 336, r: 8.5, colorKey: 'ornamentB', pattern: 'band' },
  { cx: 254, cy: 340, r: 8.5, colorKey: 'ornamentC', pattern: 'stripe' },
  { cx: 292, cy: 335, r: 8.5, colorKey: 'ornamentA', pattern: 'dots' },
];

function WrappedGifts({
  palette,
  strokes,
}: {
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  return (
    <g>
      {/* Left tall gift */}
      <g transform="translate(186, 368)">
        <rect
          x={0}
          y={4}
          width={28}
          height={28}
          rx={1.5}
          fill={palette.giftA}
          stroke={palette.ink}
          strokeWidth={strokes.main}
          strokeLinejoin="round"
        />
        <rect
          x={-2}
          y={0}
          width={32}
          height={6.5}
          rx={1.5}
          fill={palette.giftA}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
        <rect
          x={11.5}
          y={0}
          width={5}
          height={32}
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.fine}
        />
        <path
          d="M 14 0 C 9 -8 3 -5 7 0 M 14 0 C 19 -8 25 -5 21 0"
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
      </g>

      {/* Center-left small square gift */}
      <g transform="translate(216, 381)">
        <rect
          x={0}
          y={3}
          width={22}
          height={19}
          rx={1.5}
          fill={palette.giftC}
          stroke={palette.ink}
          strokeWidth={strokes.main}
          strokeLinejoin="round"
        />
        <rect
          x={8.5}
          y={3}
          width={5}
          height={19}
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.fine}
        />
        <rect
          x={0}
          y={10.5}
          width={22}
          height={4.5}
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.fine}
        />
        <path
          d="M 11 3 C 7 -4 3 -1 6 3 M 11 3 C 15 -4 19 -1 16 3"
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
      </g>

      {/* Right wide gift */}
      <g transform="translate(263, 376)">
        <rect
          x={0}
          y={4}
          width={34}
          height={24}
          rx={1.5}
          fill={palette.giftB}
          stroke={palette.ink}
          strokeWidth={strokes.main}
          strokeLinejoin="round"
        />
        <rect
          x={-2}
          y={0}
          width={38}
          height={6}
          rx={1.5}
          fill={palette.giftB}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
        <rect
          x={14.5}
          y={0}
          width={5}
          height={28}
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.fine}
        />
        {strokes.isDetailed ? (
          <g stroke={palette.ink} strokeWidth={strokes.fine} opacity={0.65}>
            <circle cx={7} cy={14} r={1.4} fill={palette.ribbonFill} />
            <circle cx={7} cy={22} r={1.4} fill={palette.ribbonFill} />
            <circle cx={27} cy={14} r={1.4} fill={palette.ribbonFill} />
            <circle cx={27} cy={22} r={1.4} fill={palette.ribbonFill} />
          </g>
        ) : null}
        <path
          d="M 17 0 C 11 -8 5 -5 10 0 M 17 0 C 23 -8 29 -5 24 0"
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
      </g>

      {/* Far-right petite gift */}
      <g transform="translate(298, 385)">
        <rect
          x={0}
          y={0}
          width={18}
          height={16}
          rx={1.5}
          fill={palette.giftA}
          stroke={palette.ink}
          strokeWidth={strokes.detail}
          strokeLinejoin="round"
        />
        <line x1={9} y1={0} x2={9} y2={16} stroke={palette.ink} strokeWidth={strokes.fine} />
        <line x1={0} y1={8} x2={18} y2={8} stroke={palette.ink} strokeWidth={strokes.fine} />
        <path
          d="M 9 0 C 6 -5 2 -3 5 0 M 9 0 C 12 -5 16 -3 13 0"
          fill={palette.ribbonFill}
          stroke={palette.ink}
          strokeWidth={strokes.fine}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

function ChristmasTree({
  treeTopper,
  showOrnaments,
  showGarland,
  showGifts,
  palette,
  strokes,
}: {
  treeTopper: TreeTopperStyle;
  showOrnaments: boolean;
  showGarland: boolean;
  showGifts: boolean;
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  return (
    <g>
      {/* Snowy island mound at center of pond */}
      <ellipse
        cx={250}
        cy={398}
        rx={78}
        ry={18}
        fill={palette.hillFrontFill}
        stroke={palette.ink}
        strokeWidth={strokes.detail}
      />

      {/* Tree trunk */}
      <path
        d="M 237 364 L 263 364 L 266 398 Q 250 402 234 398 Z"
        fill={palette.trunkFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />
      {strokes.isDetailed ? (
        <g stroke={palette.ink} strokeWidth={strokes.fine} strokeLinecap="round">
          <line x1={244} y1={372} x2={243} y2={392} />
          <line x1={254} y1={374} x2={255} y2={394} />
        </g>
      ) : null}

      {/* Tier 5 (Bottom widest evergreen layer) */}
      <path
        d="M 250 282 C 218 308 176 336 146 364 Q 168 378 192 368 Q 218 380 250 370 Q 282 380 308 368 Q 332 378 354 364 C 324 336 282 308 250 282 Z"
        fill={palette.treeFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Tier 4 */}
      <path
        d="M 250 232 C 222 258 188 286 162 312 Q 184 324 206 316 Q 228 326 250 318 Q 272 326 294 316 Q 316 324 338 312 C 312 286 278 258 250 232 Z"
        fill={palette.treeFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Tier 3 */}
      <path
        d="M 250 186 C 226 210 198 236 178 260 Q 198 271 218 263 Q 234 271 250 264 Q 266 271 282 263 Q 302 271 322 260 C 302 236 274 210 250 186 Z"
        fill={palette.treeFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Tier 2 */}
      <path
        d="M 250 144 C 231 167 210 189 196 210 Q 213 219 230 212 Q 240 219 250 214 Q 260 219 270 212 Q 287 219 304 210 C 290 189 269 167 250 144 Z"
        fill={palette.treeFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Tier 1 (Top crown) */}
      <path
        d="M 250 112 C 237 131 224 150 216 165 Q 232 173 250 168 Q 268 173 284 165 C 276 150 263 131 250 112 Z"
        fill={palette.treeFill}
        stroke={palette.ink}
        strokeWidth={strokes.main}
        strokeLinejoin="round"
      />

      {/* Subtle pine needle texture in Detailed mode */}
      {strokes.isDetailed ? (
        <g stroke={palette.ink} strokeWidth={strokes.fine} strokeLinecap="round" fill="none" opacity={0.65}>
          <path d="M 240 136 L 234 142 M 261 138 L 267 144" />
          <path d="M 222 192 L 214 198 M 278 194 L 286 200" />
          <path d="M 196 244 L 188 250 M 304 245 L 312 251" />
          <path d="M 180 296 L 172 303 M 320 296 L 328 303" />
          <path d="M 168 348 L 160 355 M 332 348 L 340 355" />
        </g>
      ) : null}

      {/* Draped garlands */}
      {showGarland ? (
        <g fill="none" strokeLinecap="round">
          <path
            d="M 218 164 Q 250 181 282 164"
            stroke={palette.garlandStroke}
            strokeWidth={strokes.detail + 0.6}
          />
          <path
            d="M 199 208 Q 225 224 250 214 Q 275 224 301 208"
            stroke={palette.garlandStroke}
            strokeWidth={strokes.detail + 0.6}
          />
          <path
            d="M 181 258 Q 214 277 250 264 Q 286 277 319 258"
            stroke={palette.garlandStroke}
            strokeWidth={strokes.detail + 0.6}
          />
          <path
            d="M 165 310 Q 208 332 250 318 Q 292 332 335 310"
            stroke={palette.garlandStroke}
            strokeWidth={strokes.detail + 0.6}
          />
          {/* Secondary dotted bead garland on Classic/Detailed */}
          {!strokes.isSimple ? (
            <g stroke={palette.ink} strokeWidth={strokes.fine} strokeDasharray="2.5 5">
              <path d="M 203 213 Q 226 228 250 218 Q 274 228 297 213" />
              <path d="M 184 263 Q 215 282 250 269 Q 285 282 316 263" />
              <path d="M 169 315 Q 209 337 250 323 Q 291 337 331 315" />
            </g>
          ) : null}
        </g>
      ) : null}

      {/* Ornaments */}
      {showOrnaments ? (
        <g>
          {ORNAMENTS.map((item, idx) => {
            const radius = strokes.isSimple ? item.r + 0.9 : item.r;
            const fill = palette[item.colorKey];
            return (
              <g key={idx}>
                {/* Ornament cap */}
                <rect
                  x={item.cx - 2.3}
                  y={item.cy - radius - 2.6}
                  width={4.6}
                  height={3}
                  rx={0.8}
                  fill={palette.starFill}
                  stroke={palette.ink}
                  strokeWidth={strokes.fine}
                />
                {/* Ornament sphere */}
                <circle
                  cx={item.cx}
                  cy={item.cy}
                  r={radius}
                  fill={fill}
                  stroke={palette.ink}
                  strokeWidth={strokes.detail}
                />
                {/* Classic / Detailed ornament motifs */}
                {!strokes.isSimple && item.pattern === 'band' ? (
                  <path
                    d={`M ${(item.cx - radius + 1).toFixed(1)} ${item.cy - 2} Q ${item.cx} ${item.cy + 1} ${(item.cx + radius - 1).toFixed(1)} ${item.cy - 2} M ${(item.cx - radius + 1).toFixed(1)} ${item.cy + 2.5} Q ${item.cx} ${item.cy + 5} ${(item.cx + radius - 1).toFixed(1)} ${item.cy + 2.5}`}
                    fill="none"
                    stroke={palette.ink}
                    strokeWidth={strokes.fine}
                  />
                ) : null}
                {!strokes.isSimple && item.pattern === 'dots' ? (
                  <g fill={palette.pageFill} stroke={palette.ink} strokeWidth={strokes.fine * 0.7}>
                    <circle cx={item.cx - 3} cy={item.cy - 1} r={1.3} />
                    <circle cx={item.cx + 2.8} cy={item.cy - 1.5} r={1.3} />
                    <circle cx={item.cx} cy={item.cy + 2.8} r={1.3} />
                  </g>
                ) : null}
                {strokes.isDetailed && item.pattern === 'stripe' ? (
                  <path
                    d={`M ${(item.cx - radius + 1.5).toFixed(1)} ${item.cy} L ${(item.cx - 2.5).toFixed(1)} ${(item.cy - 2.6).toFixed(1)} L ${(item.cx + 2.5).toFixed(1)} ${(item.cy + 2.6).toFixed(1)} L ${(item.cx + radius - 1.5).toFixed(1)} ${item.cy}`}
                    fill="none"
                    stroke={palette.ink}
                    strokeWidth={strokes.fine}
                    strokeLinejoin="round"
                  />
                ) : null}
                {strokes.isDetailed && item.pattern === 'star' ? (
                  <polygon
                    points={buildStarPoints(item.cx, item.cy, 3.8, 1.6, 4)}
                    fill={palette.pageFill}
                    stroke={palette.ink}
                    strokeWidth={strokes.fine * 0.75}
                  />
                ) : null}
              </g>
            );
          })}
        </g>
      ) : null}

      {/* Tree Topper */}
      <TreeTopper style={treeTopper} palette={palette} strokes={strokes} />

      {/* Wrapped Gifts around the base */}
      {showGifts ? <WrappedGifts palette={palette} strokes={strokes} /> : null}
    </g>
  );
}

type IndividualPose = 'glide' | 'spin' | 'wave';

interface SkaterPlacement {
  id: string;
  x: number;
  y: number;
  scale: number;
  flipX: boolean;
  variant: 0 | 1 | 2 | 3;
  mixedPose: IndividualPose;
  layer: 'back' | 'front';
}

function getSkaterPlacements(count: 1 | 2 | 3 | 4): SkaterPlacement[] {
  if (count === 1) {
    return [
      {
        id: 'skater-1',
        x: 130,
        y: 446,
        scale: 1.05,
        flipX: false,
        variant: 0,
        mixedPose: 'glide',
        layer: 'front',
      },
    ];
  }
  if (count === 2) {
    return [
      {
        id: 'skater-1',
        x: 112,
        y: 444,
        scale: 1.0,
        flipX: false,
        variant: 0,
        mixedPose: 'glide',
        layer: 'front',
      },
      {
        id: 'skater-2',
        x: 388,
        y: 446,
        scale: 0.98,
        flipX: true,
        variant: 1,
        mixedPose: 'spin',
        layer: 'front',
      },
    ];
  }
  if (count === 3) {
    return [
      {
        id: 'skater-3',
        x: 372,
        y: 382,
        scale: 0.78,
        flipX: true,
        variant: 2,
        mixedPose: 'wave',
        layer: 'back',
      },
      {
        id: 'skater-1',
        x: 108,
        y: 448,
        scale: 1.0,
        flipX: false,
        variant: 0,
        mixedPose: 'glide',
        layer: 'front',
      },
      {
        id: 'skater-2',
        x: 392,
        y: 446,
        scale: 0.96,
        flipX: true,
        variant: 1,
        mixedPose: 'spin',
        layer: 'front',
      },
    ];
  }
  return [
    {
      id: 'skater-4',
      x: 128,
      y: 382,
      scale: 0.76,
      flipX: false,
      variant: 3,
      mixedPose: 'glide',
      layer: 'back',
    },
    {
      id: 'skater-3',
      x: 374,
      y: 380,
      scale: 0.76,
      flipX: true,
      variant: 2,
      mixedPose: 'wave',
      layer: 'back',
    },
    {
      id: 'skater-1',
      x: 108,
      y: 452,
      scale: 0.98,
      flipX: false,
      variant: 0,
      mixedPose: 'glide',
      layer: 'front',
    },
    {
      id: 'skater-2',
      x: 392,
      y: 450,
      scale: 0.96,
      flipX: true,
      variant: 1,
      mixedPose: 'spin',
      layer: 'front',
    },
  ];
}

function SkaterFigure({
  placement,
  poseMode,
  showScarves,
  showHats,
  palette,
  strokes,
}: {
  placement: SkaterPlacement;
  poseMode: SkaterPoseStyle;
  showScarves: boolean;
  showHats: boolean;
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  const pose: IndividualPose =
    poseMode === 'mixed' ? placement.mixedPose : poseMode;

  const outfitFills = [
    palette.outfitA,
    palette.outfitB,
    palette.outfitC,
    palette.outfitD,
  ];
  const outfitFill = outfitFills[placement.variant];
  const scarfFill = placement.variant % 2 === 0 ? palette.scarfA : palette.scarfB;
  const hairFill = placement.variant % 2 === 0 ? palette.hairA : palette.hairB;
  const isSkirt = placement.variant === 0 || placement.variant === 2;
  const hatType: 'beanie' | 'santa' | 'earmuffs' =
    placement.variant === 1
      ? 'santa'
      : placement.variant === 2
        ? 'earmuffs'
        : 'beanie';

  const sx = placement.flipX ? -placement.scale : placement.scale;
  const sy = placement.scale;
  const swMain = strokes.main / placement.scale;
  const swDetail = strokes.detail / placement.scale;
  const swFine = strokes.fine / placement.scale;

  // Pose-specific limb geometry (origin = hip center (0, 0), head ~ (0, -34), feet ~ (0, +40))
  const backLegPath =
    pose === 'glide'
      ? 'M -5 10 C -14 18 -23 23 -31 20'
      : pose === 'spin'
        ? 'M -4 11 C -10 22 -14 28 -10 34'
        : 'M -5 11 C -13 21 -21 26 -28 24';

  const backBootPos =
    pose === 'glide'
      ? { x: -33, y: 20, rot: 26 }
      : pose === 'spin'
        ? { x: -10, y: 35, rot: -12 }
        : { x: -29, y: 24, rot: 18 };

  const frontLegPath =
    pose === 'glide'
      ? 'M 4 11 C 6 22 4 30 6 38'
      : pose === 'spin'
        ? 'M 3 11 C 4 22 4 30 3 38'
        : 'M 4 11 C 7 22 6 30 8 38';

  const frontBootPos =
    pose === 'glide'
      ? { x: 6, y: 39, rot: 0 }
      : pose === 'spin'
        ? { x: 3, y: 39, rot: -4 }
        : { x: 8, y: 39, rot: 3 };

  const backArmPath =
    pose === 'glide'
      ? 'M -8 -16 C -18 -17 -26 -14 -33 -18'
      : pose === 'spin'
        ? 'M -8 -17 C -15 -27 -13 -39 -4 -45'
        : 'M -8 -16 C -18 -14 -25 -10 -30 -14';
  const backHandPos =
    pose === 'glide'
      ? { x: -34, y: -18 }
      : pose === 'spin'
        ? { x: -3, y: -46 }
        : { x: -31, y: -14 };

  const frontArmPath =
    pose === 'glide'
      ? 'M 9 -16 C 18 -18 26 -15 33 -19'
      : pose === 'spin'
        ? 'M 9 -16 C 19 -20 26 -18 32 -24'
        : 'M 9 -16 C 18 -24 24 -32 28 -38';
  const frontHandPos =
    pose === 'glide'
      ? { x: 34, y: -19 }
      : pose === 'spin'
        ? { x: 33, y: -25 }
        : { x: 29, y: -39 };

  return (
    <g transform={`translate(${placement.x}, ${placement.y}) scale(${sx}, ${sy})`}>
      {/* Subtle ice contact arc beneath front blade */}
      <path
        d="M -16 48 Q 6 52 24 47"
        fill="none"
        stroke={palette.isColor ? palette.pondRimStroke : palette.trailStroke}
        strokeWidth={swFine}
        strokeLinecap="round"
        opacity={0.7}
      />

      {/* Back arm */}
      <path
        d={backArmPath}
        fill="none"
        stroke={palette.ink}
        strokeWidth={swMain + 3.6}
        strokeLinecap="round"
      />
      <path
        d={backArmPath}
        fill="none"
        stroke={outfitFill}
        strokeWidth={swMain + 1.2}
        strokeLinecap="round"
      />
      <circle
        cx={backHandPos.x}
        cy={backHandPos.y}
        r={showScarves ? 4.3 : 3.2}
        fill={showScarves ? scarfFill : palette.skinFill}
        stroke={palette.ink}
        strokeWidth={swDetail}
      />

      {/* Back leg + Ice skate */}
      <path
        d={backLegPath}
        fill="none"
        stroke={palette.ink}
        strokeWidth={swMain + 4}
        strokeLinecap="round"
      />
      <path
        d={backLegPath}
        fill="none"
        stroke={!palette.isColor ? palette.pageFill : isSkirt ? palette.pageFill : palette.frameStroke}
        strokeWidth={swMain + 1.5}
        strokeLinecap="round"
      />
      <g transform={`translate(${backBootPos.x}, ${backBootPos.y}) rotate(${backBootPos.rot})`}>
        {/* Blade */}
        <path
          d="M -5 7 L 13 7 Q 16 7 17 4.5"
          fill="none"
          stroke={palette.bladeStroke}
          strokeWidth={swDetail}
          strokeLinecap="round"
        />
        <line x1={-1} y1={3.5} x2={-1} y2={7} stroke={palette.bladeStroke} strokeWidth={swFine} />
        <line x1={8} y1={3.5} x2={8} y2={7} stroke={palette.bladeStroke} strokeWidth={swFine} />
        {/* Boot */}
        <path
          d="M -4 -5 L 3 -5 L 5 0 L 11 0.5 Q 13 2 11 4 L -4 4 Z"
          fill={palette.bootFill}
          stroke={palette.ink}
          strokeWidth={swDetail}
          strokeLinejoin="round"
        />
      </g>

      {/* Front leg + Ice skate */}
      <path
        d={frontLegPath}
        fill="none"
        stroke={palette.ink}
        strokeWidth={swMain + 4.2}
        strokeLinecap="round"
      />
      <path
        d={frontLegPath}
        fill="none"
        stroke={!palette.isColor ? palette.pageFill : isSkirt ? palette.pageFill : palette.frameStroke}
        strokeWidth={swMain + 1.6}
        strokeLinecap="round"
      />
      <g transform={`translate(${frontBootPos.x}, ${frontBootPos.y}) rotate(${frontBootPos.rot})`}>
        {/* Blade */}
        <path
          d="M -6 7.5 L 14 7.5 Q 17 7.5 18.5 5"
          fill="none"
          stroke={palette.bladeStroke}
          strokeWidth={swDetail}
          strokeLinecap="round"
        />
        <line x1={-1} y1={4} x2={-1} y2={7.5} stroke={palette.bladeStroke} strokeWidth={swFine} />
        <line x1={9} y1={4} x2={9} y2={7.5} stroke={palette.bladeStroke} strokeWidth={swFine} />
        {/* Boot */}
        <path
          d="M -4.5 -5.5 L 3.5 -5.5 L 5.5 0 L 12 0.5 Q 14.5 2 12 4.5 L -4.5 4.5 Z"
          fill={palette.bootFill}
          stroke={palette.ink}
          strokeWidth={swDetail}
          strokeLinejoin="round"
        />
      </g>

      {/* Fluttering scarf tail behind body */}
      {showScarves ? (
        <g>
          <path
            d={
              pose === 'spin'
                ? 'M -6 -22 C -20 -26 -29 -31 -37 -24 C -33 -17 -21 -18 -7 -16 Z'
                : 'M -6 -22 C -19 -20 -29 -13 -38 -15 C -35 -8 -23 -9 -7 -15 Z'
            }
            fill={scarfFill}
            stroke={palette.ink}
            strokeWidth={swDetail}
            strokeLinejoin="round"
          />
          {strokes.isDetailed ? (
            <path
              d={
                pose === 'spin'
                  ? 'M -18 -24 L -16 -19 M -27 -26 L -25 -20'
                  : 'M -17 -18 L -16 -13 M -26 -15 L -25 -10'
              }
              stroke={palette.ink}
              strokeWidth={swFine}
              strokeLinecap="round"
            />
          ) : null}
        </g>
      ) : null}

      {/* Torso coat / skating dress */}
      {isSkirt ? (
        <path
          d="M -9 -21 L 9 -21 L 12 -4 L 22 13 Q 11 17 0 15 Q -11 17 -22 13 L -12 -4 Z"
          fill={outfitFill}
          stroke={palette.ink}
          strokeWidth={swMain}
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -10 -21 L 10 -21 L 13 11 Q 0 14 -13 11 Z"
          fill={outfitFill}
          stroke={palette.ink}
          strokeWidth={swMain}
          strokeLinejoin="round"
        />
      )}

      {/* Sweater / coat hem & waist belt details */}
      {!strokes.isSimple ? (
        <g stroke={palette.ink} strokeWidth={swFine} fill="none">
          <path d="M -11 -4 Q 0 -2 11 -4" />
          {isSkirt ? (
            <path d="M -18 9 Q 0 13 18 9" strokeDasharray={strokes.isDetailed ? '2.5 2.5' : undefined} />
          ) : (
            <>
              <line x1={0} y1={-16} x2={0} y2={11} />
              <circle cx={3.5} cy={-10} r={1.2} fill={palette.pageFill} />
              <circle cx={3.5} cy={-2} r={1.2} fill={palette.pageFill} />
              <circle cx={3.5} cy={5} r={1.2} fill={palette.pageFill} />
            </>
          )}
        </g>
      ) : null}

      {/* Cozy neck scarf wrap */}
      {showScarves ? (
        <rect
          x={-11}
          y={-24.5}
          width={22}
          height={7.5}
          rx={3.5}
          fill={scarfFill}
          stroke={palette.ink}
          strokeWidth={swDetail}
        />
      ) : null}

      {/* Back hair volume for skirt characters */}
      {isSkirt ? (
        <path
          d="M -13 -35 C -16 -27 -15 -22 -10 -21 L 10 -21 C 14 -23 14 -29 12 -35 Z"
          fill={hairFill}
          stroke={palette.ink}
          strokeWidth={swDetail}
          strokeLinejoin="round"
        />
      ) : null}

      {/* Head */}
      <circle
        cx={0}
        cy={-35}
        r={12.2}
        fill={palette.skinFill}
        stroke={palette.ink}
        strokeWidth={swMain}
      />

      {/* Bangs / hair sweep */}
      <path
        d="M -12 -37 C -10 -46 8 -48 12 -37 C 8 -40 2 -41 -3 -39 C -7 -41 -10 -39 -12 -37 Z"
        fill={hairFill}
        stroke={palette.ink}
        strokeWidth={swDetail}
        strokeLinejoin="round"
      />

      {/* Cheerful face */}
      <circle cx={-3.5} cy={-34.5} r={1.45} fill={palette.ink} />
      <circle cx={4.8} cy={-34.5} r={1.45} fill={palette.ink} />
      <path
        d="M -2.5 -30 Q 1 -27 4.8 -30"
        fill="none"
        stroke={palette.ink}
        strokeWidth={swDetail}
        strokeLinecap="round"
      />
      {palette.cheekFill ? (
        <>
          <circle cx={-6.5} cy={-31.8} r={2} fill={palette.cheekFill} opacity={0.75} />
          <circle cx={7.2} cy={-31.8} r={2} fill={palette.cheekFill} opacity={0.75} />
        </>
      ) : null}

      {/* Winter Hats & Earmuffs */}
      {showHats ? (
        hatType === 'beanie' ? (
          <g>
            <path
              d="M -12.5 -41 C -12 -53 12 -53 12.5 -41 Z"
              fill={scarfFill}
              stroke={palette.ink}
              strokeWidth={swMain}
              strokeLinejoin="round"
            />
            <rect
              x={-13.5}
              y={-43.5}
              width={27}
              height={5.5}
              rx={2.5}
              fill={palette.snowCapFill}
              stroke={palette.ink}
              strokeWidth={swDetail}
            />
            <circle
              cx={0}
              cy={-53.5}
              r={4.2}
              fill={palette.snowCapFill}
              stroke={palette.ink}
              strokeWidth={swDetail}
            />
          </g>
        ) : hatType === 'santa' ? (
          <g>
            <path
              d="M -12 -41 C -10 -54 5 -58 17 -48 C 12 -47 10 -44 12 -41 Z"
              fill={palette.ornamentA}
              stroke={palette.ink}
              strokeWidth={swMain}
              strokeLinejoin="round"
            />
            <rect
              x={-13.5}
              y={-43.5}
              width={27}
              height={5.5}
              rx={2.7}
              fill={palette.snowCapFill}
              stroke={palette.ink}
              strokeWidth={swDetail}
            />
            <circle
              cx={17.5}
              cy={-47.5}
              r={4}
              fill={palette.snowCapFill}
              stroke={palette.ink}
              strokeWidth={swDetail}
            />
          </g>
        ) : (
          <g>
            <path
              d="M -13.5 -35 A 14 14 0 0 1 13.5 -35"
              fill="none"
              stroke={palette.ink}
              strokeWidth={swMain + 0.5}
              strokeLinecap="round"
            />
            <circle
              cx={-13.5}
              cy={-34}
              r={4.5}
              fill={scarfFill}
              stroke={palette.ink}
              strokeWidth={swDetail}
            />
            <circle
              cx={13.5}
              cy={-34}
              r={4.5}
              fill={scarfFill}
              stroke={palette.ink}
              strokeWidth={swDetail}
            />
          </g>
        )
      ) : null}

      {/* Front arm & mitten */}
      <path
        d={frontArmPath}
        fill="none"
        stroke={palette.ink}
        strokeWidth={swMain + 3.6}
        strokeLinecap="round"
      />
      <path
        d={frontArmPath}
        fill="none"
        stroke={outfitFill}
        strokeWidth={swMain + 1.2}
        strokeLinecap="round"
      />
      <circle
        cx={frontHandPos.x}
        cy={frontHandPos.y}
        r={showScarves ? 4.3 : 3.2}
        fill={showScarves ? scarfFill : palette.skinFill}
        stroke={palette.ink}
        strokeWidth={swDetail}
      />
    </g>
  );
}

interface SnowflakeItem {
  x: number;
  y: number;
  r: number;
  kind: 'crystal' | 'dot';
  tier: 'light' | 'snowy';
}

const SNOWFLAKES: SnowflakeItem[] = [
  { x: 48, y: 92, r: 9, kind: 'crystal', tier: 'light' },
  { x: 132, y: 54, r: 10.5, kind: 'crystal', tier: 'light' },
  { x: 184, y: 118, r: 7.5, kind: 'crystal', tier: 'light' },
  { x: 320, y: 66, r: 10.5, kind: 'crystal', tier: 'light' },
  { x: 386, y: 118, r: 8, kind: 'crystal', tier: 'light' },
  { x: 446, y: 64, r: 9.5, kind: 'crystal', tier: 'light' },
  { x: 96, y: 152, r: 4, kind: 'dot', tier: 'light' },
  { x: 422, y: 168, r: 4, kind: 'dot', tier: 'light' },
  { x: 156, y: 176, r: 3.5, kind: 'dot', tier: 'light' },
  // Extra snowfall for "snowy"
  { x: 30, y: 162, r: 8, kind: 'crystal', tier: 'snowy' },
  { x: 104, y: 102, r: 4, kind: 'dot', tier: 'snowy' },
  { x: 196, y: 52, r: 4.5, kind: 'dot', tier: 'snowy' },
  { x: 292, y: 116, r: 4, kind: 'dot', tier: 'snowy' },
  { x: 354, y: 42, r: 4, kind: 'dot', tier: 'snowy' },
  { x: 468, y: 132, r: 8.5, kind: 'crystal', tier: 'snowy' },
  { x: 64, y: 198, r: 3.5, kind: 'dot', tier: 'snowy' },
  { x: 344, y: 168, r: 7.5, kind: 'crystal', tier: 'snowy' },
  { x: 464, y: 202, r: 4, kind: 'dot', tier: 'snowy' },
  { x: 42, y: 382, r: 3.5, kind: 'dot', tier: 'snowy' },
  { x: 462, y: 386, r: 3.5, kind: 'dot', tier: 'snowy' },
];

function SnowfallLayer({
  density,
  palette,
  strokes,
}: {
  density: SnowDensity;
  palette: ScenePalette;
  strokes: StrokeMetrics;
}) {
  if (density === 'none') {
    return null;
  }

  const activeFlakes =
    density === 'light'
      ? SNOWFLAKES.filter((item) => item.tier === 'light')
      : SNOWFLAKES;

  return (
    <g>
      {activeFlakes.map((flake, idx) => {
        if (flake.kind === 'dot') {
          return (
            <circle
              key={idx}
              cx={flake.x}
              cy={flake.y}
              r={strokes.isSimple ? flake.r + 0.8 : flake.r}
              fill={palette.snowflakeFill}
              stroke={palette.snowflakeStroke}
              strokeWidth={strokes.fine}
            />
          );
        }

        const r = flake.r;
        const diag = r * 0.866;
        const half = r * 0.5;
        return (
          <g
            key={idx}
            transform={`translate(${flake.x}, ${flake.y})`}
            stroke={palette.snowflakeStroke}
            strokeWidth={strokes.detail}
            strokeLinecap="round"
            fill="none"
          >
            <line x1={0} y1={-r} x2={0} y2={r} />
            <line x1={-diag} y1={-half} x2={diag} y2={half} />
            <line x1={-diag} y1={half} x2={diag} y2={-half} />
            {strokes.isDetailed ? (
              <g strokeWidth={strokes.fine}>
                <path d={`M -2.5 ${(-r * 0.65).toFixed(1)} L 0 ${(-r * 0.45).toFixed(1)} L 2.5 ${(-r * 0.65).toFixed(1)}`} />
                <path d={`M -2.5 ${(r * 0.65).toFixed(1)} L 0 ${(r * 0.45).toFixed(1)} L 2.5 ${(r * 0.65).toFixed(1)}`} />
                <circle cx={0} cy={0} r={2} fill={palette.snowflakeFill} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

export interface SkatersSceneCanvasProps {
  config: ColoringSceneConfig;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function SkatersSceneCanvas({
  config,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: SkatersSceneCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const strokes = LINE_METRICS[config.lineStyle];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const displayTitle = clampText(config.title || 'Winter Wonderland', 48);
  const displaySubtitle = clampText(
    config.subtitle || 'Skating Around the Christmas Tree',
    72
  );
  const cleanedSignature = clampText(config.signature, 36);

  // Adaptive portrait band layout that preserves exact 500x540 scene proportions on both US Letter and A4
  const headerTitleY = innerY + 32;
  const headerSubtitleY = innerY + 54;
  const dividerY = innerY + 68;

  const sceneBandTop = innerY + 82;
  const sceneBandBottom = innerY + innerH - 58;
  const availSceneW = innerW - 8;
  const availSceneH = sceneBandBottom - sceneBandTop;
  const sceneLogicalW = 500;
  const sceneLogicalH = 540;
  const sceneScale = Math.min(availSceneW / sceneLogicalW, availSceneH / sceneLogicalH);
  const renderedSceneW = sceneLogicalW * sceneScale;
  const renderedSceneH = sceneLogicalH * sceneScale;
  const sceneX = (widthPt - renderedSceneW) / 2;
  const sceneY = sceneBandTop + (availSceneH - renderedSceneH) / 2;

  const signatureY = sceneY + renderedSceneH + 26;
  const footerY = innerY + innerH - 6;

  const placements = getSkaterPlacements(config.skaterCount);
  const backSkaters = placements.filter((item) => item.layer === 'back');
  const frontSkaters = placements.filter((item) => item.layer === 'front');

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} - Christmas Tree and Skaters Coloring Page`}
      >
        {/* Full-bleed flat paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Page Header */}
        <text
          x={centerX}
          y={headerTitleY}
          fill={palette.headingFill}
          fontFamily='"Times", Georgia, serif'
          fontSize={27}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>

        <text
          x={centerX}
          y={headerSubtitleY}
          fill={palette.subtitleFill}
          fontFamily='"Helvetica", Arial, sans-serif'
          fontSize={11.5}
          fontWeight={400}
          letterSpacing={0.3}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displaySubtitle}
        </text>

        {/* Minimalist header flourish */}
        <g stroke={palette.frameStroke} strokeWidth={0.75} fill="none" opacity={0.65}>
          <line x1={centerX - 66} y1={dividerY} x2={centerX - 12} y2={dividerY} />
          <line x1={centerX + 12} y1={dividerY} x2={centerX + 66} y2={dividerY} />
          <polygon
            points={buildStarPoints(centerX, dividerY, 4.5, 1.8, 4)}
            fill={palette.isColor ? palette.starFill : palette.pageFill}
            stroke={palette.frameStroke}
            strokeWidth={0.75}
          />
        </g>

        {/* Pure-Vector 500 x 540 Coloring Scene */}
        <g transform={`translate(${sceneX.toFixed(2)}, ${sceneY.toFixed(2)}) scale(${sceneScale.toFixed(5)})`}>
          {/* 1. Sky backdrop */}
          <rect x={0} y={0} width={500} height={540} fill={palette.skyFill} />

          {/* Subtle crescent moon & sky stars */}
          <path
            d="M 54 34 A 15 15 0 1 0 70 52 A 11.5 11.5 0 1 1 54 34 Z"
            fill={palette.moonFill}
            stroke={palette.isColor && themeId === 'midnight-frost' ? palette.moonFill : palette.ink}
            strokeWidth={strokes.detail}
            strokeLinejoin="round"
          />
          {!strokes.isSimple ? (
            <g>
              <polygon
                points={buildStarPoints(94, 42, 5.5, 2.2, 4)}
                fill={palette.moonFill}
                stroke={palette.isColor && themeId === 'midnight-frost' ? palette.moonFill : palette.ink}
                strokeWidth={strokes.fine}
              />
              <polygon
                points={buildStarPoints(414, 42, 6, 2.4, 4)}
                fill={palette.moonFill}
                stroke={palette.isColor && themeId === 'midnight-frost' ? palette.moonFill : palette.ink}
                strokeWidth={strokes.fine}
              />
            </g>
          ) : null}

          {/* 2. Distant snowy ridge */}
          <path
            d="M 0 306 Q 116 266 248 292 Q 378 316 500 280 L 500 540 L 0 540 Z"
            fill={palette.hillBackFill}
            stroke={palette.ink}
            strokeWidth={strokes.detail}
            strokeLinejoin="round"
          />

          {/* 3. Cozy Cabin & Evergreen Pines */}
          {config.showCabinAndPines ? (
            <g>
              <BackgroundPine x={22} baseY={308} scale={0.92} palette={palette} strokes={strokes} />
              <BackgroundPine x={144} baseY={294} scale={0.78} palette={palette} strokes={strokes} />
              <CozyCabin palette={palette} strokes={strokes} />
              <BackgroundPine x={360} baseY={298} scale={0.82} palette={palette} strokes={strokes} />
              <BackgroundPine x={412} baseY={312} scale={1.06} palette={palette} strokes={strokes} />
              <BackgroundPine x={468} baseY={302} scale={0.92} palette={palette} strokes={strokes} />
            </g>
          ) : null}

          {/* 4. Midground snowy meadow framing the pond */}
          <path
            d="M 0 356 Q 126 330 250 340 Q 374 350 500 332 L 500 540 L 0 540 Z"
            fill={palette.hillFrontFill}
            stroke={palette.ink}
            strokeWidth={strokes.main}
            strokeLinejoin="round"
          />

          {/* 5. Oval Frozen Skating Pond */}
          <ellipse
            cx={250}
            cy={434}
            rx={226}
            ry={86}
            fill={palette.pondFill}
            stroke={palette.pondRimStroke}
            strokeWidth={strokes.main}
          />
          {/* Subtle snowbank rim highlight along upper inner edge */}
          <path
            d="M 52 404 Q 140 354 250 352 Q 360 354 448 404"
            fill="none"
            stroke={palette.isColor ? palette.snowCapFill : palette.trailStroke}
            strokeWidth={strokes.fine}
            strokeLinecap="round"
            opacity={0.8}
          />

          {/* 6. Ice Skate Trails */}
          {config.showSkateTrails ? (
            <g
              fill="none"
              stroke={palette.trailStroke}
              strokeWidth={strokes.detail}
              strokeLinecap="round"
              opacity={palette.isColor ? 0.9 : 0.72}
            >
              <path
                d="M 58 446 C 84 486 172 504 252 496 C 334 488 416 474 442 436"
                strokeDasharray="7 6"
              />
              <path
                d="M 88 418 C 110 462 178 478 248 470 C 316 462 374 442 396 408"
                strokeDasharray="5 5"
              />
              <path d="M 192 492 Q 250 506 312 490" />
            </g>
          ) : null}

          {/* 7. Background Skaters (behind the central Christmas tree) */}
          {backSkaters.map((placement) => (
            <SkaterFigure
              key={placement.id}
              placement={placement}
              poseMode={config.skaterPose}
              showScarves={config.showScarves}
              showHats={config.showHats}
              palette={palette}
              strokes={strokes}
            />
          ))}

          {/* 8. Grand Decorated Christmas Tree */}
          <ChristmasTree
            treeTopper={config.treeTopper}
            showOrnaments={config.showOrnaments}
            showGarland={config.showGarland}
            showGifts={config.showGifts}
            palette={palette}
            strokes={strokes}
          />

          {/* 9. Foreground Skaters */}
          {frontSkaters.map((placement) => (
            <SkaterFigure
              key={placement.id}
              placement={placement}
              poseMode={config.skaterPose}
              showScarves={config.showScarves}
              showHats={config.showHats}
              palette={palette}
              strokes={strokes}
            />
          ))}

          {/* 10. Snowfall */}
          <SnowfallLayer
            density={config.snowDensity}
            palette={palette}
            strokes={strokes}
          />

          {/* 11. Crisp Outer Scene Frame */}
          <rect
            x={0}
            y={0}
            width={500}
            height={540}
            fill="none"
            stroke={palette.frameStroke}
            strokeWidth={strokes.main}
          />
        </g>

        {/* Artist Signature & Date Line */}
        <g>
          <text
            x={sceneX}
            y={signatureY}
            fill={palette.headingFill}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={10.5}
            fontWeight={600}
            textAnchor="start"
            dominantBaseline="alphabetic"
          >
            {cleanedSignature ? `Colored by: ${cleanedSignature}` : 'Colored by:'}
          </text>
          {!cleanedSignature ? (
            <line
              x1={sceneX + 62}
              y1={signatureY + 1}
              x2={sceneX + 250}
              y2={signatureY + 1}
              stroke={palette.mutedTextFill}
              strokeWidth={0.85}
            />
          ) : null}

          <text
            x={sceneX + renderedSceneW - 96}
            y={signatureY}
            fill={palette.headingFill}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={10.5}
            fontWeight={600}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            Date:
          </text>
          <line
            x1={sceneX + renderedSceneW - 90}
            y1={signatureY + 1}
            x2={sceneX + renderedSceneW}
            y2={signatureY + 1}
            stroke={palette.mutedTextFill}
            strokeWidth={0.85}
          />
        </g>

        {/* Footer Metadata & Conditional Centered Free-Tier Watermark */}
        <text
          x={sceneX}
          y={footerY}
          fill={palette.mutedTextFill}
          fontFamily='"Helvetica", Arial, sans-serif'
          fontSize={8}
          textAnchor="start"
          dominantBaseline="alphabetic"
        >
          Holiday Coloring Page
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#999999"
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={sceneX + renderedSceneW}
          y={footerY}
          fill={palette.mutedTextFill}
          fontFamily='"Helvetica", Arial, sans-serif'
          fontSize={8}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {`${paper.shortLabel} · ${strokes.label}`}
        </text>
      </svg>
    </div>
  );
}
