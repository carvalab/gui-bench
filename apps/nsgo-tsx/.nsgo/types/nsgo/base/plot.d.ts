
// Go components, declared from their types.
import type { ComponentHostProps, JSX, StyleProp, TextStyle, ViewStyle, YNode, Point, Size, Bounds, Edges, ImageAsset, PressEvent } from "../types";
import type { AnimatedNode, AnimatedValue, Easing } from "../index";

export type Curve = "linear" | "natural" | "stepAfter";

export type Scale = { type: "point"; reverse?: boolean } | { type: "linear"; domain?: [number, number]; reverse?: boolean } | { type: "band"; domain?: string[]; paddingInner?: number; paddingOuter?: number; maxBandWidth?: number; bandCount?: number; groupPadding?: number; reverse?: boolean };

export type ColorScale = { type: "ordinal"; domain?: string[]; range: string[]; unknown?: string } | { type: "sequential"; domain?: [number, number]; range: string[]; unknown?: string } | { type: "diverging"; domain?: [number, number]; pivot?: number; range: string[]; unknown?: string };

export type TooltipPlacement = "pointer" | "top";

export type PlotValueScale = "y" | "y2";

export type BarCornerRadii = number | { topLeft?: number; topRight?: number; bottomRight?: number; bottomLeft?: number };

export type PlotTreemapSort = "data" | "value";

export type PlotTreemapLabelPlacement = "center" | "start";

export type RadiusScale = { type: "sqrt"; domain?: [number, number]; range: [number, number] };

export type PlotAxisPlacement = "bottom" | "left" | "right" | "top";

export type PlotAxisLabelPlacement = "inside" | "outside";

export type PlotSankeyAlign = "center" | "justify" | "left" | "right";

export type PlotSankeyValueScale = "linear" | "sqrt";

export interface PlotMotion {
  pointer?: SpringConfig | null;
  enter?: { duration?: number; easing?: Easing; delay?: number } | null;
  exit?: { duration?: number; easing?: Easing; delay?: number } | null;
  appear?: { duration?: number; easing?: Easing; delay?: number } | null;
  update?: { duration?: number; easing?: Easing; delay?: number } | null;
}

export interface PlotAccessibilityValue {
  min?: number;
  max?: number;
  now?: number;
  noNow?: boolean;
  text?: string;
}

export type PlotTextAlign = "center" | "left" | "right";

export interface PlotText {
  text?: string;
  x: number;
  y: number;
  align?: PlotTextAlign;
  class?: string;
  style?: StyleProp<TextStyle>;
}

export interface PlotSankeyLink {
  source: number;
  target: number;
  value: number;
}

export interface SpringConfig {
  stiffness?: number;
  damping?: number;
  mass?: number;
  velocity?: number;
}

export interface RadialLineProps extends ComponentHostProps {
  radius?: string | ((row: any, index: number) => number) | readonly (number)[];
  angle?: string | ((row: any, index: number) => number) | readonly (number)[];
  startAngle?: number;
  endAngle?: number;
  innerRadius?: number | `${number}%`;
  outerRadius?: number | `${number}%`;
  curve?: Curve;
  closed?: boolean;
  dot?: boolean;
  dotClass?: string;
  dotStyle?: StyleProp<ViewStyle>;
  backgroundClass?: string;
  backgroundStyle?: StyleProp<ViewStyle>;
  hoverDotClass?: string;
  hoverDotStyle?: StyleProp<ViewStyle>;
}
export declare const RadialLine: (props: RadialLineProps) => YNode;

export interface PlotProps extends ComponentHostProps {
  data?: readonly any[];
  y?: string | ((row: any, index: number) => number) | readonly (number)[];
  x?: string | ((row: any, index: number) => number | string) | readonly (number | string)[];
  xScale?: Scale;
  yScale?: Scale;
  y2Scale?: Extract<Scale, { type: "linear" }>;
  alignTicks?: boolean;
  colorScale?: ColorScale;
  interactive?: boolean;
  motion?: PlotMotion;
  appearGeneration?: unknown;
  accessibilityLabel?: string;
  accessibilityValue?: PlotAccessibilityValue;
  crossLineClass?: string;
  crossLineStyle?: StyleProp<ViewStyle>;
  dotClass?: string;
  dotStyle?: StyleProp<ViewStyle>;
  tooltipContent?: JSX.Element;
  tooltipPlacement?: TooltipPlacement;
  tooltipOffset?: number;
  onHoverChange?: (e: { index: number | null }) => void;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
}
export declare const Plot: (props: PlotProps) => YNode;

export interface PlotAppearScopeProps extends ComponentHostProps {
  id?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  children?: JSX.Element;
}
export declare const PlotAppearScope: (props: PlotAppearScopeProps) => YNode;

export interface BarProps extends ComponentHostProps {
  value?: string | ((row: any, index: number) => number) | readonly (number)[];
  base?: number | string | ((row: any, index: number) => number) | readonly (number)[];
  stack?: string;
  scale?: PlotValueScale;
  cornerRadii?: BarCornerRadii;
  stagger?: number;
  inactiveOpacity?: number;
  hoverDim?: number;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  label?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  labelClass?: string;
  labelStyle?: StyleProp<ViewStyle>;
  backgroundClass?: string;
  backgroundStyle?: StyleProp<ViewStyle>;
}
export declare const Bar: (props: BarProps) => YNode;

export interface RuleProps extends ComponentHostProps {
  value?: string | ((row: any, index: number) => number) | readonly (number)[];
  base?: number | string | ((row: any, index: number) => number) | readonly (number)[];
  scale?: PlotValueScale;
  stagger?: number;
  inactiveOpacity?: number;
  hoverDim?: number;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
}
export declare const Rule: (props: RuleProps) => YNode;

export interface ArcProps extends ComponentHostProps {
  startAngle?: number;
  endAngle?: number;
  innerRadius?: number | `${number}%`;
  outerRadius?: number | `${number}%`;
  cornerRadius?: number;
}
export declare const Arc: (props: ArcProps) => YNode;

export interface PlotLabelProps extends ComponentHostProps {
  texts?: (PlotText)[];
  scale?: PlotValueScale;
}
export declare const PlotLabel: (props: PlotLabelProps) => YNode;

export interface TreemapProps extends ComponentHostProps {
  id?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  parent?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  value?: string | ((row: any, index: number) => number) | readonly (number)[];
  sort?: PlotTreemapSort;
  ratio?: number;
  paddingInner?: (number)[];
  paddingOuter?: (number)[];
  paddingTop?: (number)[];
  cornerRadii?: BarCornerRadii;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  colorValue?: string | ((row: any, index: number) => number) | readonly (number)[];
  leafClass?: string | ((d: any, index: number) => string);
  leafStyle?: StyleProp<ViewStyle>;
  groupClass?: string | ((d: any, index: number) => string);
  groupStyle?: StyleProp<ViewStyle>;
  inactiveOpacity?: number;
  hoverDim?: number;
  label?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  valueLabel?: (row: any, value: number, index: number) => string;
  labelPlacement?: PlotTreemapLabelPlacement;
  labelClass?: string;
  labelStyle?: StyleProp<ViewStyle>;
  darkLabelClass?: string;
  darkLabelStyle?: StyleProp<ViewStyle>;
  valueLabelClass?: string;
  valueLabelStyle?: StyleProp<ViewStyle>;
  groupLabel?: string | ((row: any, index: number) => string) | readonly (string)[];
  groupLabelClass?: string;
  groupLabelStyle?: StyleProp<ViewStyle>;
  stagger?: number;
  hoverClass?: string;
  hoverStyle?: StyleProp<ViewStyle>;
}
export declare const Treemap: (props: TreemapProps) => YNode;

export interface AreaProps extends ComponentHostProps {
  y1?: string | ((row: any, index: number) => number) | readonly (number)[];
  x?: string | ((row: any, index: number) => number | string) | readonly (number | string)[];
  y0?: number | string | ((row: any, index: number) => number) | readonly (number)[];
  scale?: PlotValueScale;
  curve?: Curve;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  backgroundClass?: string;
  backgroundStyle?: StyleProp<ViewStyle>;
  hoverDotClass?: string;
  hoverDotStyle?: StyleProp<ViewStyle>;
}
export declare const Area: (props: AreaProps) => YNode;

export interface GridProps extends ComponentHostProps {
  x?: string | ((row: any, index: number) => number | string) | readonly (number | string)[];
  y?: string | ((row: any, index: number) => number) | readonly (number)[];
  scale?: PlotValueScale;
  ticks?: number;
}
export declare const Grid: (props: GridProps) => YNode;

export interface DotProps extends ComponentHostProps {
  value?: string | ((row: any, index: number) => number) | readonly (number)[];
  r?: number | string | ((row: any, index: number) => number) | readonly (number)[];
  rScale?: RadiusScale;
  stagger?: number;
  inactiveOpacity?: number;
  hoverDim?: number;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  hitRadius?: number;
  scale?: PlotValueScale;
  hoverDotClass?: string;
  hoverDotStyle?: StyleProp<ViewStyle>;
}
export declare const Dot: (props: DotProps) => YNode;

export interface RadialGridProps extends ComponentHostProps {
  rings?: (number)[];
  spokes?: boolean;
  circular?: boolean;
  startAngle?: number;
  endAngle?: number;
  innerRadius?: number | `${number}%`;
  outerRadius?: number | `${number}%`;
}
export declare const RadialGrid: (props: RadialGridProps) => YNode;

export interface PlotAxisProps extends ComponentHostProps {
  placement?: PlotAxisPlacement;
  labelPlacement?: PlotAxisLabelPlacement;
  scale?: PlotValueScale;
  ticks?: number;
  tickValues?: (number)[];
  format?: (a0: number, a1: number) => string;
  labelClass?: string;
  labelStyle?: StyleProp<ViewStyle>;
  tickClass?: string;
  tickStyle?: StyleProp<ViewStyle>;
  lineClass?: string;
  lineStyle?: StyleProp<ViewStyle>;
}
export declare const PlotAxis: (props: PlotAxisProps) => YNode;

export interface SankeyProps extends ComponentHostProps {
  links?: (PlotSankeyLink)[];
  nodeWidth?: number;
  nodePadding?: number;
  nodeAlign?: PlotSankeyAlign;
  iterations?: number;
  valueScale?: PlotSankeyValueScale;
  minLinkWidth?: number;
  nodeCornerRadius?: number;
  nodeClass?: string | ((d: any, index: number) => string);
  nodeStyle?: StyleProp<ViewStyle>;
  linkClass?: string | ((d: SankeyLink, index: number) => string);
  linkStyle?: StyleProp<ViewStyle>;
  linkBackgroundClass?: string | ((d: SankeyLink, index: number) => string);
  linkBackgroundStyle?: StyleProp<ViewStyle>;
  inactiveOpacity?: number;
  hoverDim?: number;
  nodeLabel?: string | ((row: any, index: number) => string) | readonly (string)[];
  valueLabel?: (row: any, value: number, index: number) => string;
  nodeLabelClass?: string;
  nodeLabelStyle?: StyleProp<ViewStyle>;
  valueLabelClass?: string;
  valueLabelStyle?: StyleProp<ViewStyle>;
}
export declare const Sankey: (props: SankeyProps) => YNode;

export interface LineProps extends ComponentHostProps {
  y?: string | ((row: any, index: number) => number) | readonly (number)[];
  x?: string | ((row: any, index: number) => number | string) | readonly (number | string)[];
  scale?: PlotValueScale;
  curve?: Curve;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  dot?: boolean;
  dotClass?: string;
  dotStyle?: StyleProp<ViewStyle>;
  hoverDotClass?: string;
  hoverDotStyle?: StyleProp<ViewStyle>;
}
export declare const Line: (props: LineProps) => YNode;

export interface CellProps extends ComponentHostProps {
  x?: string | ((row: any, index: number) => number | string) | readonly (number | string)[];
  y?: string | ((row: any, index: number) => number) | readonly (number)[];
  value?: string | ((row: any, index: number) => number) | readonly (number)[];
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  cornerRadii?: BarCornerRadii;
  stagger?: number;
  inactiveOpacity?: number;
  hoverDim?: number;
  label?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  labelClass?: string;
  labelStyle?: StyleProp<ViewStyle>;
  darkLabelClass?: string;
  darkLabelStyle?: StyleProp<ViewStyle>;
  hoverCellClass?: string;
  hoverCellStyle?: StyleProp<ViewStyle>;
}
export declare const Cell: (props: CellProps) => YNode;

export interface PieProps extends ComponentHostProps {
  value?: string | ((row: any, index: number) => number) | readonly (number)[];
  startAngle?: number;
  endAngle?: number;
  padAngle?: number;
  innerRadius?: number | `${number}%`;
  outerRadius?: number | `${number}%`;
  cornerRadius?: number;
  sliceClass?: string | ((d: any, index: number) => string);
  sliceStyle?: StyleProp<ViewStyle>;
  hoverLift?: number;
  inactiveOpacity?: number;
  hoverDim?: number;
  color?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  label?: string | ((row: any, index: number) => string | number) | readonly (string | number)[];
  labelGap?: number;
  labelClass?: string;
  labelStyle?: StyleProp<ViewStyle>;
  labelLineClass?: string | ((d: any, index: number) => string);
  labelLineStyle?: StyleProp<ViewStyle>;
}
export declare const Pie: (props: PieProps) => YNode;

