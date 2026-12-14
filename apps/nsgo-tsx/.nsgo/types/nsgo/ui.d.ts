
// Go components, declared from their types.
import type { ComponentHostProps, JSX, StyleProp, TextStyle, ViewStyle, YNode, Point, Size, Bounds, Edges, ImageAsset, PressEvent } from "./types";
import type { AnimatedNode, AnimatedValue, Easing } from "./index";

export type SpinnerVariant = "ring" | "spokes";

export type Icon = string;

declare module "nsgo" {
  interface Tokens {
    "accent-foreground": string;
    "accentFill": string;
    "card": string;
    "card-foreground": string;
    "chart-1": string;
    "chart-2": string;
    "chart-3": string;
    "chart-4": string;
    "chart-5": string;
    "code": string;
    "destructive": string;
    "down": string;
    "faint": string;
    "field": string;
    "fieldBorder": string;
    "foreground": string;
    "info": string;
    "input": string;
    "inset": string;
    "knob": string;
    "light": string;
    "line": string;
    "muted": string;
    "muted-foreground": string;
    "onLight": string;
    "popover": string;
    "popover-foreground": string;
    "primary": string;
    "primary-foreground": string;
    "raised": string;
    "ring": string;
    "secondary": string;
    "secondary-foreground": string;
    "sidebar": string;
    "sidebar-accent": string;
    "sidebar-accent-foreground": string;
    "sidebar-border": string;
    "sidebar-foreground": string;
    "sidebar-primary": string;
    "sidebar-primary-foreground": string;
    "sidebar-ring": string;
    "track": string;
  }
}

export type MenuItemVariant = "danger" | "default";

export type Axis = "horizontal" | "vertical";

export type BadgeVariant = "accent" | "danger" | "neutral" | "success" | "warn";

export type ButtonVariant = "danger" | "ghost" | "outline" | "primary" | "secondary" | "tinted";

export type HoldVariant = "accent" | "danger" | "neutral";

export type IconButtonVariant = "filled" | "ghost" | "primary" | "raised";

export type MeterVariant = "accent" | "danger" | "down" | "info" | "neutral" | "up" | "warn";

export type AvatarStatus = "none" | "offline" | "online";

export type TabsVariant = "segmented" | "underline";

export type TabsIndicatorFit = "content" | "tab";

export type DatePickerValue = string | [string | null, string | null] | null;

export type DateText = string | Date;

export type TimeOfDayValue = string;

export type TimePrecision = "minute" | "second";

export type HourCycle = "h12" | "h23";

export type OpenChangeReason = "backdropPress" | "cancel" | "contextMenu" | "hover" | "longPress" | "pressOutside" | "select" | "swipe" | "triggerPress";

export type ColorFormat = "hex" | "hsb" | "hsl" | "oklch" | "rgb";

export type CollapsibleVariant = "arrowLeft" | "arrowRight";

export type Role = "adjustable" | "alert" | "alertdialog" | "button" | "cell" | "checkbox" | "columnheader" | "combobox" | "dialog" | "grid" | "group" | "header" | "image" | "imagebutton" | "keyboardkey" | "link" | "list" | "listbox" | "menu" | "menubar" | "menuitem" | "menuitemcheckbox" | "menuitemradio" | "navigation" | "none" | "option" | "progressbar" | "radio" | "radiogroup" | "region" | "row" | "rowgroup" | "rowheader" | "scrollbar" | "search" | "searchbox" | "spinbutton" | "status" | "summary" | "switch" | "tab" | "table" | "tablist" | "text" | "timer" | "toolbar" | "tree" | "treegrid" | "treeitem";

export type Placement = "bottom" | "left" | "right" | "top";

export type Align = "center" | "end" | "start";

export type StepStatus = "complete" | "current" | "failed" | "upcoming";

export type LinkOpenWith = "app" | "system";

export type ResizeMode = "center" | "contain" | "cover" | "stretch";

export interface DockPanelOptions { id: string; closable?: boolean; zoomable?: boolean; visible?: boolean }

export interface DockPanel { id: string }

export interface DockTab { panel: string; group: number; index: number; active: boolean; closable: boolean; zoomed: boolean }

export interface DockDropIndicator { group: number; side?: Placement; index?: number }

export interface DockInfo { placement: DockPlacement; open: boolean; size: number; collapsible: boolean }

export type DockPlacement = "bottom" | "center" | "left" | "right";

export interface DockAreaRef {
  readonly node: YNode;
  addPanel(a0: string, a1: DockPlacement, a2: number): void;
  closePanel(a0: string): void;
  groupOf(a0: string): Promise<number | null>;
  layout(): Promise<DockAreaLayout>;
  movePanel(a0: string, a1: DockTarget): void;
  removePanel(a0: string): void;
  selectPanel(a0: string): void;
  selectTab(a0: number, a1?: number): void;
  setDockOpen(a0: DockPlacement, a1?: boolean): void;
  setDockSize(a0: DockPlacement, a1: number): void;
  splitAt(a0: number, a1: string, a2?: Placement): void;
  toggleDock(a0: DockPlacement): void;
  toggleZoom(group: number | null): void;
  zoomedGroup(): Promise<number | null>;
}

export type Direction = "left-to-right" | "top-to-bottom";

export type CardVariant = "accent" | "default";

export type DiffInline = "char" | "none" | "word" | "wordAlt";

export type DiffIndicators = "bars" | "classic" | "none";

export interface DiffHunk { index: number; oldStart: number; oldLines: number; newStart: number; newLines: number; file: number }

export type DiffExpand = "all" | "down" | "up";

export interface DiffViewRef {
  readonly node: YNode;
  acceptHunk(a0: number): void;
  acceptRegion(a0: DiffRegion): void;
  collapseAll(): void;
  collapseFile(a0: string): void;
  currentHunk(): Promise<number | null>;
  expand(a0: number, a1?: DiffExpand, a2?: number): void;
  expandAll(): void;
  expandFile(a0: string): void;
  files(): Promise<(DiffFile)[]>;
  goToHunk(a0: number): void;
  hunkBounds(): Promise<(DiffHunkBounds)[]>;
  hunks(): Promise<(DiffHunk)[]>;
  nextHunk(): Promise<number | null>;
  previousHunk(): Promise<number | null>;
  revertHunk(a0: number): void;
  revertRegion(a0: DiffRegion): void;
  scrollOffset(): Promise<number>;
  scrollToFile(a0: string): void;
  selectedLines(): Promise<DiffLineRange | null>;
  selectedText(): Promise<string>;
  setScrollOffset(a0: number): void;
  setSelectedLines(a0: DiffLineRange | null): void;
  stats(): Promise<DiffStats>;
  toggleFile(a0: string): void;
}

export interface TextViewClasses {
  alert?: string;
  alertCaution?: string;
  alertContent?: string;
  alertImportant?: string;
  alertNote?: string;
  alertTip?: string;
  alertTitle?: string;
  alertWarning?: string;
  blockquote?: string;
  code?: string;
  codeBlock?: string;
  codeBlockAction?: string;
  codeBlockCode?: string;
  codeBlockHeader?: string;
  codeBlockScroll?: string;
  custom?: string;
  details?: string;
  drawing?: string;
  drawingScroll?: string;
  emphasis?: string;
  footnote?: string;
  footnoteLabel?: string;
  footnoteReference?: string;
  footnotes?: string;
  heading?: string;
  heading1?: string;
  heading2?: string;
  heading3?: string;
  heading4?: string;
  heading5?: string;
  heading6?: string;
  image?: string;
  keyboard?: string;
  link?: string;
  list?: string;
  listItem?: string;
  listItemContent?: string;
  listMarker?: string;
  mark?: string;
  math?: string;
  mathBlock?: string;
  orderedList?: string;
  paragraph?: string;
  root?: string;
  rule?: string;
  search?: string;
  searchSelected?: string;
  small?: string;
  strikethrough?: string;
  strong?: string;
  subscript?: string;
  summary?: string;
  summaryMarker?: string;
  superscript?: string;
  table?: string;
  tableActions?: string;
  tableCell?: string;
  tableHead?: string;
  tableHeaderCell?: string;
  tableRow?: string;
  tableScroll?: string;
  taskDone?: string;
  taskMarker?: string;
  taskMarkerChecked?: string;
  underline?: string;
  unorderedList?: string;
}

export interface TextViewStyles {
  alert?: StyleProp<TextStyle>;
  alertCaution?: StyleProp<TextStyle>;
  alertContent?: StyleProp<TextStyle>;
  alertImportant?: StyleProp<TextStyle>;
  alertNote?: StyleProp<TextStyle>;
  alertTip?: StyleProp<TextStyle>;
  alertTitle?: StyleProp<TextStyle>;
  alertWarning?: StyleProp<TextStyle>;
  blockquote?: StyleProp<TextStyle>;
  code?: StyleProp<TextStyle>;
  codeBlock?: StyleProp<TextStyle>;
  codeBlockAction?: StyleProp<TextStyle>;
  codeBlockCode?: StyleProp<TextStyle>;
  codeBlockHeader?: StyleProp<TextStyle>;
  codeBlockScroll?: StyleProp<TextStyle>;
  custom?: StyleProp<TextStyle>;
  details?: StyleProp<TextStyle>;
  drawing?: StyleProp<TextStyle>;
  drawingScroll?: StyleProp<TextStyle>;
  emphasis?: StyleProp<TextStyle>;
  footnote?: StyleProp<TextStyle>;
  footnoteLabel?: StyleProp<TextStyle>;
  footnoteReference?: StyleProp<TextStyle>;
  footnotes?: StyleProp<TextStyle>;
  heading?: StyleProp<TextStyle>;
  heading1?: StyleProp<TextStyle>;
  heading2?: StyleProp<TextStyle>;
  heading3?: StyleProp<TextStyle>;
  heading4?: StyleProp<TextStyle>;
  heading5?: StyleProp<TextStyle>;
  heading6?: StyleProp<TextStyle>;
  image?: StyleProp<TextStyle>;
  keyboard?: StyleProp<TextStyle>;
  link?: StyleProp<TextStyle>;
  list?: StyleProp<TextStyle>;
  listItem?: StyleProp<TextStyle>;
  listItemContent?: StyleProp<TextStyle>;
  listMarker?: StyleProp<TextStyle>;
  mark?: StyleProp<TextStyle>;
  math?: StyleProp<TextStyle>;
  mathBlock?: StyleProp<TextStyle>;
  orderedList?: StyleProp<TextStyle>;
  paragraph?: StyleProp<TextStyle>;
  root?: StyleProp<TextStyle>;
  rule?: StyleProp<TextStyle>;
  search?: StyleProp<TextStyle>;
  searchSelected?: StyleProp<TextStyle>;
  small?: StyleProp<TextStyle>;
  strikethrough?: StyleProp<TextStyle>;
  strong?: StyleProp<TextStyle>;
  subscript?: StyleProp<TextStyle>;
  summary?: StyleProp<TextStyle>;
  summaryMarker?: StyleProp<TextStyle>;
  superscript?: StyleProp<TextStyle>;
  table?: StyleProp<TextStyle>;
  tableActions?: StyleProp<TextStyle>;
  tableCell?: StyleProp<TextStyle>;
  tableHead?: StyleProp<TextStyle>;
  tableHeaderCell?: StyleProp<TextStyle>;
  tableRow?: StyleProp<TextStyle>;
  tableScroll?: StyleProp<TextStyle>;
  taskDone?: StyleProp<TextStyle>;
  taskMarker?: StyleProp<TextStyle>;
  taskMarkerChecked?: StyleProp<TextStyle>;
  underline?: StyleProp<TextStyle>;
  unorderedList?: StyleProp<TextStyle>;
}

export type ToastPlacement = "bottom" | "bottomEnd" | "bottomStart" | "end" | "start" | "top" | "topEnd" | "topStart";

export type ToastSwipe = "down" | "edge" | "left" | "off" | "right" | "up";

export interface ToastsRef {
  readonly node: YNode;
  dismiss(a0: string): void;
  dismissAll(): void;
  show(a0: ToastContent): Promise<string>;
}

export type CoreTabBarEdge = "automatic" | "bottom" | "leading" | "trailing";

export interface Skeleton {
  lines: number;
  avatar?: boolean;
  label?: string;
  testID?: string;
  style?: StyleProp<TextStyle>;
}

export interface CoreHeaderSymbol {
  name?: string;
  label?: string;
}

export interface AvatarGroupMember {
  name?: string;
  image?: string | ImageAsset;
  status?: AvatarStatus;
  label?: string;
}

export interface Value13 {
  value?: string;
  label?: string;
  labelFunc?: string | (() => string);
  group?: string;
  icon?: Icon | (() => Icon);
  disabled?: boolean | (() => boolean);
  content?: JSX.Element;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  testID?: string;
}

export interface DatePreset {
  label?: string;
  value: DatePickerValue;
}

export interface ColorPicker {
  value?: string | (() => string);
  defaultValue?: string;
  format?: ColorFormat;
  noAlpha?: boolean;
  disabled?: boolean | (() => boolean);
  onChange?: (a0: string, a1: string) => void;
  onChangeEnd?: (a0: string, a1: string) => void;
  testID?: string;
  style?: StyleProp<TextStyle>;
}

export interface AccordionItem {
  text?: string;
  content?: JSX.Element;
  disabled?: boolean | (() => boolean);
  testID?: string;
}

export interface Button {
  ref?: YNode | null;
  labelledBy?: (YNode | null)[];
  text?: string;
  textFunc?: string | (() => string);
  textStyle?: StyleProp<TextStyle>;
  variant?: ButtonVariant;
  color?: string | (() => string);
  icon?: Icon | (() => Icon);
  label?: string;
  labelFunc?: string | (() => string);
  disabled?: boolean | (() => boolean);
  busy?: boolean | (() => boolean);
  busyLabel?: string;
  busyLabelFunc?: string | (() => string);
  shortcut?: string;
  autoFocus?: boolean;
  flex?: number;
  size?: "default" | "large" | "small";
  style?: StyleProp<TextStyle>;
  side?: number;
  iconSize?: number;
  tint?: string | (() => string);
  testID?: string;
  onPress?: () => void;
}

export type AlertRole = "cancel" | "default" | "destructive";

export interface AlertAction {
  text?: string;
  textFunc?: string | (() => string);
  variant?: ButtonVariant;
  color?: string | (() => string);
  role?: AlertRole;
  default?: boolean;
  onPress?: () => void;
  testID?: string;
}

export interface CommandItem {
  id?: string;
  label?: string;
  description?: string;
  keywords?: (string)[];
  group?: string;
  shortcut?: string;
  icon?: Icon;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  disabled?: boolean;
  checked?: boolean;
}

export interface CommandEntry {
  id?: string;
  label?: string;
  description?: string;
  keywords?: (string)[];
  group?: string;
  shortcut?: string;
  shortcutLabel?: string;
  icon?: Icon;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  disabled?: boolean;
  checked?: boolean;
}

export interface CommandGroup {
  heading?: string;
}

export interface Command {
  items?: (CommandItem)[] | (() => (CommandItem)[]);
  placeholder?: string;
  searchLabel?: string;
  emptyText?: string;
  loadingText?: string;
  placeholderFunc?: string | (() => string);
  searchLabelFunc?: string | (() => string);
  emptyTextFunc?: string | (() => string);
  loadingTextFunc?: string | (() => string);
  empty?: JSX.Element;
  header?: JSX.Element;
  footer?: JSX.Element;
  searchSuffix?: JSX.Element;
  renderItem?: (a0: CommandEntry) => JSX.Element;
  renderGroup?: (a0: CommandGroup) => JSX.Element;
  query?: string | null | (() => string | null);
  defaultQuery?: string;
  onQueryChange?: (a0: string) => void;
  filter?: (a0: (CommandItem)[], a1: string) => (CommandItem)[];
  noFilter?: boolean;
  expandOnSearch?: boolean;
  loading?: boolean | (() => boolean);
  error?: string | (() => string);
  inputSource?: string;
  keepInputSource?: boolean;
  ref?: CommandRef | null;
  autoFocus?: boolean;
  onSelect?: (a0: string) => void;
  onHighlightChange?: (a0: string | null) => void;
  onCancel?: () => void;
  label?: string;
  testID?: string;
  style?: StyleProp<TextStyle>;
}

export interface StepperStep {
  label?: string;
  description?: string;
  error?: string;
}

export interface SidebarSection {
  title?: string;
  items?: (SidebarItem)[];
  trailing?: JSX.Element;
  actions?: JSX.Element;
  note?: JSX.Element;
  collapsible?: boolean;
  open?: boolean | (() => boolean);
  onOpenChange?: (a0: boolean) => void;
  defaultClosed?: boolean;
  testID?: string;
}

export interface CoreScrollEvent {
  offset: Point;
  contentSize: Size;
  size: Size;
  zoomScale: number;
  stale: boolean;
}

export type ResizeHandleState = "dragging" | "hovered" | "idle" | "pressed";

export interface ResizeHandleContext {
  index: number;
  axis?: Axis;
  state?: ResizeHandleState;
}

export type DockNode =
  | { type: "split"; id?: number; axis: "horizontal" | "vertical"; children: DockNode[]; sizes?: (number | null)[] }
  | { type: "tabs"; id?: number; panels: string[]; activeIndex?: number };

export interface DockRegion { layout: DockNode; size?: number; open?: boolean; collapsible?: boolean }

export interface DockAreaLayout {
  center: DockNode;
  left?: DockRegion | null;
  right?: DockRegion | null;
  bottom?: DockRegion | null;
}

export interface DockTarget {
  group: number;
  side?: Placement;
  before?: string;
  noActivate?: boolean;
  size: number;
}

export interface Commit {
  hash?: string;
  parents?: (string)[];
  short?: string;
  subject?: string;
  more?: boolean;
  avatar?: string;
  author?: string;
  date: DateText;
  refs?: (Ref)[];
  head?: boolean;
}

export interface Data {
  nodes?: (Node)[];
  edges?: (Edge)[];
}

export type DiffFileStatus = "added" | "copied" | "deleted" | "modified" | "renamed";

export interface DiffFile {
  index: number;
  path?: string;
  oldPath?: string;
  status?: DiffFileStatus;
  binary?: boolean;
  added: number;
  deleted: number;
  hunks: number;
  firstHunk: number;
  collapsed?: boolean;
}

export interface DiffSeparator {
  gap: number;
  lines: number;
  first?: boolean;
  last?: boolean;
  header?: string;
}

export interface DiffRegion {
  old?: (number)[];
  new?: (number)[];
  selected?: boolean;
}

export type DiffSide = "new" | "old";

export interface DiffAnnotation {
  id?: string;
  file?: string;
  side?: DiffSide;
  line: number;
}

export interface DiffLineRange {
  file?: string;
  side?: DiffSide;
  start: number;
  end: number;
}

export interface DiffViewClasses {
  side?: string;
  gutter?: string;
  lineNumber?: string;
  lineNumberAdded?: string;
  lineNumberDeleted?: string;
  content?: string;
  line?: string;
  lineAdded?: string;
  lineDeleted?: string;
  filler?: string;
  wordAdded?: string;
  wordDeleted?: string;
  indicatorAdded?: string;
  indicatorDeleted?: string;
  separator?: string;
  hunkActions?: string;
  fileHeader?: string;
  lineSelected?: string;
  annotation?: string;
  addAnnotation?: string;
  region?: string;
}

export interface DiffViewStyles {
  side?: StyleProp<TextStyle>;
  gutter?: StyleProp<TextStyle>;
  lineNumber?: StyleProp<TextStyle>;
  lineNumberAdded?: StyleProp<TextStyle>;
  lineNumberDeleted?: StyleProp<TextStyle>;
  content?: StyleProp<TextStyle>;
  line?: StyleProp<TextStyle>;
  lineAdded?: StyleProp<TextStyle>;
  lineDeleted?: StyleProp<TextStyle>;
  filler?: StyleProp<TextStyle>;
  wordAdded?: StyleProp<TextStyle>;
  wordDeleted?: StyleProp<TextStyle>;
  indicatorAdded?: StyleProp<TextStyle>;
  indicatorDeleted?: StyleProp<TextStyle>;
  separator?: StyleProp<TextStyle>;
  hunkActions?: StyleProp<TextStyle>;
  fileHeader?: StyleProp<TextStyle>;
  lineSelected?: StyleProp<TextStyle>;
  annotation?: StyleProp<TextStyle>;
  addAnnotation?: StyleProp<TextStyle>;
  region?: StyleProp<TextStyle>;
}

export interface DiffHunkBounds {
  index: number;
  bounds: Bounds;
}

export interface DiffStats {
  added: number;
  deleted: number;
  hunks: number;
}

export interface DiffChange {
  oldValue: string;
  newValue: string;
}

export interface DiffLine {
  file?: string;
  side?: DiffSide;
  line: number;
}

export type TextViewAlert = "caution" | "important" | "none" | "note" | "tip" | "warning";

export type TextViewInline =
  | { type: "break" }
  | { type: "code"; code?: string }
  | ({ type: "custom" } & TextViewCustomNode)
  | { type: "emphasis"; content?: (TextViewInline)[] }
  | { type: "footnoteReference"; label?: string; index: number }
  | { type: "highlight"; content?: (TextViewInline)[]; color?: string }
  | ({ type: "image" } & TextViewImage)
  | { type: "keyboard"; text?: string }
  | { type: "link"; url?: string; title?: string; content?: (TextViewInline)[] }
  | { type: "math"; tex: string; display: boolean }
  | { type: "small"; content?: (TextViewInline)[] }
  | { type: "strikethrough"; content?: (TextViewInline)[] }
  | { type: "strong"; content?: (TextViewInline)[] }
  | { type: "subscript"; content?: (TextViewInline)[] }
  | { type: "superscript"; content?: (TextViewInline)[] }
  | { type: "text"; text?: string }
  | { type: "underline"; content?: (TextViewInline)[] };

export type TextViewBlock =
  | { type: "blockquote"; children?: (TextViewBlock)[]; alert?: TextViewAlert }
  | ({ type: "codeBlock" } & TextViewCodeBlock)
  | ({ type: "custom" } & TextViewCustomNode)
  | { type: "details"; open?: boolean; summary?: (TextViewInline)[]; children?: (TextViewBlock)[] }
  | { type: "heading"; level: number; content?: (TextViewInline)[]; anchor?: string }
  | { type: "list"; ordered?: boolean; start: number; loose?: boolean; items?: (TextViewListItem)[] }
  | { type: "math"; tex: string; display: boolean }
  | { type: "paragraph"; content?: (TextViewInline)[] }
  | { type: "rule" }
  | ({ type: "table" } & TextViewTable);

export interface TextViewDocument {
  blocks?: (TextViewBlock)[];
  footnotes?: (TextViewFootnote)[];
}

export interface TextViewPlugin {
  extension?: MarkdownExtension;
  render?: (a0: TextViewCustomNode) => JSX.Element;
  codeLanguage?: string;
  renderCode?: (a0: TextViewCodeBlock) => JSX.Element;
  renderMath?: (a0: TextViewMath) => JSX.Element;
}

export interface MarkdownExtension {
  name?: string;
  pattern?: string | RegExp;
  language?: string;
  container?: string;
  tag?: string;
}

export interface MarkdownOptions {
  math?: boolean;
  html?: boolean;
  alerts?: boolean;
  frontmatter?: boolean;
  mdx?: boolean;
  streaming?: boolean;
}

export interface CoreTextSelection {
  text?: string;
  markdown?: string;
  html?: string;
  bounds: Bounds;
  focusBounds: Bounds;
  ranges?: (CoreSelectedText)[];
}

export interface TextViewLinkPressEvent {
  url: string;
}

export interface TextViewImage {
  src: string;
  alt?: string;
  title?: string;
  width?: number | string;
  height?: number | string;
}

export interface TextViewCustomNode {
  name?: string;
  attributes?: Partial<Record<string, string>>;
  text?: string;
  data?: unknown;
  children?: (TextViewBlock)[];
  content?: (TextViewInline)[];
}

export interface TextViewCodeBlock {
  language?: string;
  meta?: string;
  code: string;
}

export interface TextViewCodeAction {
  id: string;
  label?: string;
}

export interface TextViewCodeActionEvent {
  id: string;
  code: TextViewCodeBlock;
}

export interface TextViewTable {
  align?: ("center" | "left" | "none" | "right")[];
  head?: ({ content?: (TextViewInline)[]; colSpan: number })[];
  rows?: (({ content?: (TextViewInline)[]; colSpan: number })[])[];
}

export type ScrollbarMode = "always" | "hover" | "scrolling";

export interface ScrollbarTheme {
  mode?: ScrollbarMode;
  motion?: ScrollbarMotion;
  minThumbLength?: number;
  vertical?: ScrollbarLook | null;
  horizontal?: ScrollbarLook | null;
}

export interface CoreIOSInputProps {
  keyboardAppearance: number;
}

export interface TextRange {
  start: number;
  end: number;
}

export interface CoreSuggest {
}

export interface CoreComposition {
  composing?: boolean;
  text?: string;
}

export interface CoreCaretEvent {
  bounds: Bounds;
  pageBounds: Bounds;
}

export interface PasteEvent {
  html: string;
  text: string;
  files: (PastedFile)[];
  urIs: (string)[];
}

export interface CoreCaretDrag {
  phase: number;
  offset: Point;
}

export interface PlotAccessibilityValue {
  min?: number;
  max?: number;
  now?: number;
  noNow?: boolean;
  text?: string;
}

export interface AccessibilityAction {
  name?: string;
  label?: string;
}

export interface TreeNode {
  id?: string;
  text?: string;
  icon?: Icon | (() => Icon);
  children?: (TreeNode)[];
}

export type ToastType = "error" | "info" | "plain" | "success" | "warning";

export type ToastPriority = "high" | "normal";

export interface ToastContent {
  id?: string;
  type?: ToastType;
  title?: string;
  description?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  action?: string;
  onAction?: () => void;
  onPress?: () => void;
  noClose?: boolean;
  onClose?: () => void;
  priority?: ToastPriority;
  duration?: number;
  style?: StyleProp<TextStyle>;
  styleFunc?: StyleProp<TextStyle> | (() => StyleProp<TextStyle>);
}

export interface ShellTab {
  text?: string;
  textFunc?: string | (() => string);
  icon?: Icon | (() => Icon);
  systemIcon?: string;
  badge?: TabBadge | (() => TabBadge);
  content?: JSX.Element;
  testID?: string;
}

export type TouchMode = "auto" | "off" | "on";

export type CompactMode = "auto" | "off" | "on";

export type SystemMode = "auto" | "off" | "on";

export interface Adapt {
  touch?: TouchMode;
  compact?: CompactMode;
  system?: SystemMode;
}

export interface CommandRef {
}

export interface SidebarItem {
  id?: string;
  text?: string;
  icon?: Icon | (() => Icon);
  content?: JSX.Element;
  expanded?: boolean | (() => boolean);
  menu?: JSX.Element;
  testID?: string;
}

export type RefKind = "branch" | "head" | "remote" | "tag";

export interface Ref {
  name?: string;
  kind?: RefKind;
  current?: boolean;
}

export interface Node {
  id?: string;
  label?: string;
  width?: number;
  height?: number;
  muted?: boolean;
  content?: JSX.Element;
}

export interface Edge {
  source?: string;
  target?: string;
  label?: string;
  dashed?: boolean;
  color?: string;
  width?: number;
}

export interface TextViewListItem {
  task?: boolean;
  done?: boolean;
  children?: (TextViewBlock)[];
}

export interface TextViewFootnote {
  label?: string;
  index: number;
  children?: (TextViewBlock)[];
}

export interface TextViewMath {
  tex: string;
  display: boolean;
}

export interface CoreSelectedText {
  ref?: YNode | null;
  start: number;
  end: number;
}

export type ScrollbarEntrance = "fade" | "slideAndFade";

export interface ScrollbarMotion {
  idle?: number;
  enter?: number;
  exit?: number;
  entrance?: ScrollbarEntrance;
  thumbHoverEntrance?: ScrollbarEntrance;
}

export interface ScrollbarLook {
  class?: string;
  style?: StyleProp<TextStyle>;
  thumbClass?: string;
  thumbStyle?: StyleProp<TextStyle>;
  thumbStyleFunc?: StyleProp<TextStyle> | (() => StyleProp<TextStyle>);
  accessibilityLabel?: string;
}

export interface PastedFile {
  name?: string;
  mime?: string;
  data?: (number)[];
}

export interface TabBadge {
  dot?: boolean;
  text?: string;
}

export interface ProgressRingProps extends ComponentHostProps {
  value?: number;
  indeterminate?: boolean;
  size?: number;
  lineWidth?: number;
  startAngle?: number;
  counterClockwise?: boolean;
  tint?: string;
  accessibilityLabel?: string;
}
export declare const ProgressRing: (props: ProgressRingProps) => YNode;

export interface SkeletonContentProps extends ComponentHostProps {
  loading?: boolean;
  placeholder?: Skeleton;
  children?: JSX.Element;
}
export declare const SkeletonContent: (props: SkeletonContentProps) => YNode;

export interface SpinnerProps extends ComponentHostProps {
  variant?: SpinnerVariant;
  size?: number;
  lineWidth?: number;
  tint?: string;
  accessibilityLabel?: string;
}
export declare const Spinner: (props: SpinnerProps) => YNode;

export interface MenuItemProps extends ComponentHostProps {
  text?: string;
  icon?: Icon;
  shortcut?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  variant?: MenuItemVariant;
  checked?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  closeOnSelect?: boolean;
}
export declare const MenuItem: (props: MenuItemProps) => YNode;

export interface NavHeaderProps extends ComponentHostProps {
  title?: string;
  onBack?: () => void;
  backAccessibilityLabel?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  scroll?: YNode | null;
  symbols?: (CoreHeaderSymbol)[];
}
export declare const NavHeader: (props: NavHeaderProps) => YNode;

export interface ProgressProps extends ComponentHostProps {
  value?: number;
  indeterminate?: boolean;
  axis?: Axis;
  inverted?: boolean;
  accessibilityLabel?: string;
}
export declare const Progress: (props: ProgressProps) => YNode;

export interface SheetProps extends ComponentHostProps {
  open?: boolean;
  onClose?: () => void;
  closeOnSwipe?: boolean;
  accessibilityLabel?: string;
  children?: JSX.Element;
}
export declare const Sheet: (props: SheetProps) => YNode;

export interface SkeletonProps extends ComponentHostProps {
  lines?: number;
  avatar?: boolean;
  accessibilityLabel?: string;
}
export declare const Skeleton: (props: SkeletonProps) => YNode;

export interface SubmenuProps extends ComponentHostProps {
  text?: string;
  key?: string;
  icon?: Icon;
  back?: string;
  children?: JSX.Element;
  disabled?: boolean;
}
export declare const Submenu: (props: SubmenuProps) => YNode;

export interface ToolbarProps extends ComponentHostProps {
  axis?: Axis;
  disabled?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
}
export declare const Toolbar: (props: ToolbarProps) => YNode;

export interface AvatarGroupProps extends ComponentHostProps {
  members?: (AvatarGroupMember)[];
  max?: number;
  size?: number;
  accessibilityLabel?: string;
  moreAccessibilityLabel?: (a0: number) => string;
}
export declare const AvatarGroup: (props: AvatarGroupProps) => YNode;

export interface BadgeProps extends ComponentHostProps {
  text?: string;
  variant?: BadgeVariant;
}
export declare const Badge: (props: BadgeProps) => YNode;

export interface ButtonProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  text?: string;
  textStyle?: StyleProp<ViewStyle>;
  variant?: ButtonVariant;
  color?: string;
  icon?: Icon;
  accessibilityLabel?: string;
  disabled?: boolean;
  busy?: boolean;
  busyAccessibilityLabel?: string;
  shortcut?: string;
  autoFocus?: boolean;
  flex?: number;
  size?: "default" | "large" | "small";
  side?: number;
  iconSize?: number;
  tint?: string;
  onPress?: () => void;
}
export declare const Button: (props: ButtonProps) => YNode;

export interface HoldToConfirmProps extends ComponentHostProps {
  text?: string;
  confirmedText?: string;
  icon?: Icon;
  variant?: HoldVariant;
  duration?: number;
  confirmed?: boolean;
  onConfirm?: () => void;
  accessibilityHint?: string;
  disabled?: boolean;
}
export declare const HoldToConfirm: (props: HoldToConfirmProps) => YNode;

export interface IconButtonProps extends ComponentHostProps {
  icon?: Icon;
  accessibilityLabel?: string;
  tooltip?: string;
  shortcut?: string;
  variant?: IconButtonVariant;
  size?: number;
  iconSize?: number;
  tint?: string;
  fill?: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
}
export declare const IconButton: (props: IconButtonProps) => YNode;

export interface MenuSeparatorProps extends ComponentHostProps {
}
export declare const MenuSeparator: (props: MenuSeparatorProps) => YNode;

export interface SpacerProps extends ComponentHostProps {
}
export declare const Spacer: (props: SpacerProps) => YNode;

export interface MenuLabelProps extends ComponentHostProps {
  text?: string;
}
export declare const MenuLabel: (props: MenuLabelProps) => YNode;

export interface MeterProps extends ComponentHostProps {
  value?: number;
  variant?: MeterVariant;
  marker?: number;
}
export declare const Meter: (props: MeterProps) => YNode;

export interface RadioGroupProps extends ComponentHostProps {
  horizontal?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
}
export declare const RadioGroup: (props: RadioGroupProps) => YNode;

export interface SkeletonBlockProps extends ComponentHostProps {
  width?: number | string;
  height?: number | string;
  round?: boolean;
  index?: number;
}
export declare const SkeletonBlock: (props: SkeletonBlockProps) => YNode;

export interface ToggleGroupProps extends ComponentHostProps {
  disabled?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
}
export declare const ToggleGroup: (props: ToggleGroupProps) => YNode;

export interface ToolbarGroupProps extends ComponentHostProps {
  disabled?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
}
export declare const ToolbarGroup: (props: ToolbarGroupProps) => YNode;

export interface ToolbarSeparatorProps extends ComponentHostProps {
}
export declare const ToolbarSeparator: (props: ToolbarSeparatorProps) => YNode;

export interface AvatarProps extends ComponentHostProps {
  name?: string;
  image?: string | ImageAsset;
  status?: AvatarStatus;
  size?: number;
  accessibilityLabel?: string;
}
export declare const Avatar: (props: AvatarProps) => YNode;

export interface PlainShellProps extends ComponentHostProps {
  title?: string;
  leading?: JSX.Element;
  actions?: JSX.Element;
  content?: JSX.Element;
  behindHeader?: boolean;
}
export declare const PlainShell: (props: PlainShellProps) => YNode;

export interface CheckboxProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onChange?: (e: { checked: boolean }) => void;
  onChangeEvent?: (e: { checked: boolean; press: PressEvent }) => void;
  text?: string;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}
export declare const Checkbox: (props: CheckboxProps) => YNode;

export interface RadioProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (e: { checked: boolean }) => void;
  text?: string;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}
export declare const Radio: (props: RadioProps) => YNode;

export interface SwitchProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  disabled?: boolean;
  checked?: boolean;
  onChange?: (e: { checked: boolean }) => void;
  accessibilityLabel?: string;
  size?: "default" | "large" | "small";
}
export declare const Switch: (props: SwitchProps) => YNode;

export interface ToggleButtonProps extends ComponentHostProps {
  text?: string;
  icon?: Icon;
  accessibilityLabel?: string;
  on?: boolean;
  onChange?: (e: { on: boolean }) => void;
  disabled?: boolean;
}
export declare const ToggleButton: (props: ToggleButtonProps) => YNode;

export interface RatingProps extends ComponentHostProps {
  value?: number;
  onChange?: (e: { value: number }) => void;
  max?: number;
  readonly?: boolean;
  disabled?: boolean;
  valueText?: (a0: number) => string;
  accessibilityLabel?: string;
}
export declare const Rating: (props: RatingProps) => YNode;

export interface SelectProps extends ComponentHostProps {
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  options?: (Value13)[];
  value?: string;
  onChange?: (e: { value: string }) => void;
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  empty?: string;
  onClear?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}
export declare const Select: (props: SelectProps) => YNode;

export interface ComboboxProps extends ComponentHostProps {
  options?: (Value13)[];
  multiple?: boolean;
  value?: (string)[];
  onChange?: (e: { value: (string)[] }) => void;
  placeholder?: string;
  empty?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}
export declare const Combobox: (props: ComboboxProps) => YNode;

export interface TabsProps extends ComponentHostProps {
  variant?: TabsVariant;
  options?: (Value13)[];
  value?: string;
  onChange?: (e: { value: string }) => void;
  equal?: boolean;
  size?: "default" | "large" | "small";
  indicatorColor?: string;
  indicatorFit?: TabsIndicatorFit;
  accessibilityLabel?: string;
  tabStyle?: StyleProp<ViewStyle>;
  indicatorStyle?: StyleProp<ViewStyle>;
}
export declare const Tabs: (props: TabsProps) => YNode;

export interface TagInputProps extends ComponentHostProps {
  tags?: (string)[];
  onChange?: (e: { value: (string)[] }) => void;
  accept?: (a0: string) => boolean;
  placeholder?: string;
  disabled?: boolean;
  removeAccessibilityLabel?: (a0: string) => string;
  accessibilityLabel?: string;
}
export declare const TagInput: (props: TagInputProps) => YNode;

export interface NumberInputProps extends ComponentHostProps {
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  value?: number;
  onChange?: (e: { value: number }) => void;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  snap?: boolean;
  format?: (a0: number) => string;
  leading?: Icon;
  leadingText?: string;
  hideSteppers?: boolean;
  incrementAccessibilityLabel?: string;
  decrementAccessibilityLabel?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}
export declare const NumberInput: (props: NumberInputProps) => YNode;

export interface OtpInputProps extends ComponentHostProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  masked?: boolean;
  disabled?: boolean;
  groups?: number;
  size?: number;
  cellWidth?: number;
  cellHeight?: number;
  textStyle?: StyleProp<ViewStyle>;
  cornerRadius?: number;
  caretHeight?: number;
  onChange?: (e: { value: string }) => void;
  onComplete?: (e: { value: string }) => void;
  accessibilityLabel?: string;
}
export declare const OtpInput: (props: OtpInputProps) => YNode;

export interface SliderProps extends ComponentHostProps {
  axis?: Axis;
  inverted?: boolean;
  thumbRef?: YNode | null;
  startThumbRef?: YNode | null;
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  value?: number;
  onChange?: (e: { value: number }) => void;
  high?: number;
  onHighChange?: (e: { value: number }) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  lowAccessibilityLabel?: string;
  highAccessibilityLabel?: string;
  valueText?: (a0: number) => string;
}
export declare const Slider: (props: SliderProps) => YNode;

export interface CalendarProps extends ComponentHostProps {
  value?: DatePickerValue;
  defaultValue?: DatePickerValue;
  range?: boolean;
  numberOfMonths?: number;
  firstDayOfWeek?: number;
  disabledMatcher?: (a0: DateText) => boolean;
  onChange?: (e: { value: DatePickerValue }) => void;
}
export declare const Calendar: (props: CalendarProps) => YNode;

export interface TimeFieldProps extends ComponentHostProps {
  value?: TimeOfDayValue;
  defaultValue?: TimeOfDayValue;
  precision?: TimePrecision;
  hourCycle?: HourCycle;
  disabled?: boolean;
  onChange?: (e: { value: TimeOfDayValue }) => void;
  accessibilityLabel?: string;
}
export declare const TimeField: (props: TimeFieldProps) => YNode;

export interface DatePickerProps extends ComponentHostProps {
  value?: DatePickerValue;
  defaultValue?: DatePickerValue;
  range?: boolean;
  timePrecision?: TimePrecision;
  hourCycle?: HourCycle;
  defaultTime?: TimeOfDayValue;
  timeAccessibilityLabel?: string;
  presets?: (DatePreset)[];
  numberOfMonths?: number;
  firstDayOfWeek?: number;
  disabledMatcher?: (a0: DateText) => boolean;
  dateFormat?: string;
  placeholder?: string;
  cleanable?: boolean;
  disabled?: boolean;
  onChange?: (e: { value: DatePickerValue }) => void;
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  accessibilityLabel?: string;
}
export declare const DatePicker: (props: DatePickerProps) => YNode;

export interface ColorPickerProps extends ComponentHostProps {
  value?: string;
  defaultValue?: string;
  format?: ColorFormat;
  alpha?: boolean;
  disabled?: boolean;
  onChange?: (e: { value: string; formatted: string }) => void;
  onChangeEnd?: (e: { value: string; formatted: string }) => void;
}
export declare const ColorPicker: (props: ColorPickerProps) => YNode;

export interface ColorWellProps extends ComponentHostProps {
  value?: string;
  picker?: ColorPicker;
  onChange?: (e: { value: string }) => void;
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  accessibilityLabel?: string;
}
export declare const ColorWell: (props: ColorWellProps) => YNode;

export interface AccordionProps extends ComponentHostProps {
  items?: (AccordionItem)[];
  open?: (a0: number) => boolean;
  onOpenChange?: (e: { index: number; open: boolean }) => void;
}
export declare const Accordion: (props: AccordionProps) => YNode;

export interface CollapsibleProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean }) => void;
  variant?: CollapsibleVariant;
  text?: string;
  trigger?: JSX.Element;
  content?: JSX.Element;
  disabled?: boolean;
}
export declare const Collapsible: (props: CollapsibleProps) => YNode;

export interface DialogProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onClose?: () => void;
  onConfirm?: () => void;
  title?: string;
  description?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  titleStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  footer?: JSX.Element;
  closeOnEscape?: boolean;
  closeOnBackdropPress?: boolean;
  inset?: number;
  bare?: boolean;
  grabber?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  startingStyle?: StyleProp<ViewStyle>;
  endingStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  role?: Role;
  backdropStyle?: StyleProp<ViewStyle>;
}
export declare const Dialog: (props: DialogProps) => YNode;

export interface HoverCardProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  openDelay?: number;
  closeDelay?: number;
  placement?: Placement;
  align?: Align;
  trigger?: JSX.Element;
  children?: JSX.Element;
}
export declare const HoverCard: (props: HoverCardProps) => YNode;

export interface MenuProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  trigger?: Button;
  face?: JSX.Element;
  placement?: Placement;
  align?: Align;
  children?: JSX.Element;
  maxHeight?: number;
  accessibilityLabel?: string;
}
export declare const Menu: (props: MenuProps) => YNode;

export interface PopoverProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  trigger?: Button;
  onPress?: boolean;
  placement?: Placement;
  align?: Align;
  children?: JSX.Element;
  accessibilityLabel?: string;
}
export declare const Popover: (props: PopoverProps) => YNode;

export interface TooltipProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  text?: string;
  trigger?: JSX.Element;
  placement?: Placement;
}
export declare const Tooltip: (props: TooltipProps) => YNode;

export interface AlertDialogProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onClose?: () => void;
  title?: string;
  description?: string;
  actions?: (AlertAction)[];
}
export declare const AlertDialog: (props: AlertDialogProps) => YNode;

export interface ContextMenuProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  disabled?: boolean;
  trigger?: JSX.Element;
  children?: JSX.Element;
}
export declare const ContextMenu: (props: ContextMenuProps) => YNode;

export interface CommandProps extends ComponentHostProps {
  items?: (CommandItem)[];
  placeholder?: string;
  searchAccessibilityLabel?: string;
  emptyText?: string;
  loadingText?: string;
  empty?: JSX.Element;
  header?: JSX.Element;
  footer?: JSX.Element;
  searchSuffix?: JSX.Element;
  renderItem?: (a0: CommandEntry) => JSX.Element;
  renderGroup?: (a0: CommandGroup) => JSX.Element;
  query?: string | null;
  defaultQuery?: string;
  onQueryChange?: (e: { query: string }) => void;
  filter?: boolean;
  expandOnSearch?: boolean;
  loading?: boolean;
  error?: string;
  inputSource?: string;
  keepInputSource?: boolean;
  autoFocus?: boolean;
  onSelect?: (e: { id: string }) => void;
  onHighlightChange?: (e: { highlighted: string | null }) => void;
  onCancel?: () => void;
  accessibilityLabel?: string;
}
export declare const Command: (props: CommandProps) => YNode;

export interface CommandDialogProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onClose?: () => void;
  command?: Command;
  inset?: number;
}
export declare const CommandDialog: (props: CommandDialogProps) => YNode;

export interface BreadcrumbsProps extends ComponentHostProps {
  items?: (string)[];
  onSelect?: (e: { index: number }) => void;
}
export declare const Breadcrumbs: (props: BreadcrumbsProps) => YNode;

export interface StepperProps extends ComponentHostProps {
  steps?: (StepperStep)[];
  current?: number;
  vertical?: boolean;
  currentDescription?: boolean;
  compact?: boolean;
  onSelect?: (e: { step: number }) => void;
  accessibilityLabel?: string;
  completeAccessibilityLabel?: string;
  statusText?: (a0: StepStatus) => string;
}
export declare const Stepper: (props: StepperProps) => YNode;

export interface PaginationProps extends ComponentHostProps {
  page?: number;
  totalPages?: number;
  visiblePages?: number;
  compact?: boolean;
  disabled?: boolean;
  onChange?: (e: { page: number }) => void;
  accessibilityLabel?: string;
  previousAccessibilityLabel?: string;
  nextAccessibilityLabel?: string;
  children?: JSX.Element;
}
export declare const Pagination: (props: PaginationProps) => YNode;

export interface CarouselProps extends ComponentHostProps {
  count?: number;
  slide?: (a0: number) => JSX.Element;
  index?: number;
  onChange?: (e: { index: number }) => void;
  slideWidth?: number;
  looping?: boolean;
  accessibilityLabel?: string;
  slideAccessibilityLabel?: (a0: number, a1: number) => string;
  previousAccessibilityLabel?: string;
  nextAccessibilityLabel?: string;
}
export declare const Carousel: (props: CarouselProps) => YNode;

export interface SidebarProps extends ComponentHostProps {
  sections?: (SidebarSection)[];
  selected?: string;
  onSelect?: (e: { id: string }) => void;
}
export declare const Sidebar: (props: SidebarProps) => YNode;

export interface SidebarShellProps extends ComponentHostProps {
  variant?: number;
  chromeStyle?: StyleProp<ViewStyle>;
  backdrop?: JSX.Element;
  sidebar?: JSX.Element;
  sidebarActions?: JSX.Element;
  sidebarFooter?: JSX.Element;
  header?: JSX.Element;
  actions?: JSX.Element;
  content?: JSX.Element;
  open?: boolean;
  onOpenChange?: (e: { open: boolean }) => void;
  toggleAccessibilityLabel?: string;
  width?: number;
  onWidthChange?: (e: { width: number }) => void;
  defaultWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  resizeAccessibilityLabel?: string;
  fixed?: boolean;
  right?: JSX.Element;
  rightHeader?: JSX.Element;
  rightOpen?: boolean;
  onRightOpenChange?: (e: { open: boolean }) => void;
  rightToggleAccessibilityLabel?: string;
  rightResizeAccessibilityLabel?: string;
  rightWidth?: number;
  onRightWidthChange?: (e: { width: number }) => void;
  rightDefaultWidth?: number;
  rightMinWidth?: number;
  rightMaxWidth?: number;
}
export declare const SidebarShell: (props: SidebarShellProps) => YNode;

export interface LinkProps extends ComponentHostProps {
  text?: string;
  href?: string;
  openWith?: LinkOpenWith;
  disabled?: boolean;
  onOpen?: (e: { href: string }) => void;
  onPress?: () => void;
  accessibilityLabel?: string;
}
export declare const Link: (props: LinkProps) => YNode;

export interface ImageProps extends ComponentHostProps {
  source?: string | ImageAsset;
  accessibilityLabel?: string;
  resizeMode?: ResizeMode;
  aspectRatio?: number;
  placeholder?: JSX.Element;
  onLoad?: (e: { pixels: Size }) => void;
  onError?: (a0: Error | null) => void;
}
export declare const Image: (props: ImageProps) => YNode;

export interface ImageCompareProps extends ComponentHostProps {
  before?: JSX.Element;
  after?: JSX.Element;
  position?: number;
  onChange?: (e: { position: number }) => void;
  vertical?: boolean;
  beforeAccessibilityLabel?: string;
  afterAccessibilityLabel?: string;
  accessibilityLabel?: string;
  aspectRatio?: number;
}
export declare const ImageCompare: (props: ImageCompareProps) => YNode;

export interface ScrollViewProps extends ComponentHostProps {
  horizontal?: boolean;
  children?: JSX.Element;
  topBar?: JSX.Element;
  bottomBar?: JSX.Element;
  topBarAccessibilityLabel?: string;
  bottomBarAccessibilityLabel?: string;
  edgeColor?: string;
  onScroll?: (a0: CoreScrollEvent) => void;
  ref?: YNode | ((node: YNode) => void);
  contentStyle?: StyleProp<ViewStyle>;
}
export declare const ScrollView: (props: ScrollViewProps) => YNode;

export interface ResizablePanelGroupProps extends ComponentHostProps {
  axis?: Axis;
  children?: JSX.Element;
  onResize?: (e: { sizes: (number)[] }) => void;
  disabled?: boolean;
  handleClass?: string;
  handleStyle?: StyleProp<ViewStyle>;
  handleThumbClass?: string;
  handleThumbStyle?: StyleProp<ViewStyle>;
  renderHandle?: (a0: ResizeHandleContext) => JSX.Element;
  handleAccessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ResizablePanelGroup: (props: ResizablePanelGroupProps) => YNode;

export interface DockAreaProps extends ComponentHostProps {
  layout?: DockAreaLayout;
  defaultLayout?: DockAreaLayout;
  onLayoutChange?: (e: { layout: DockAreaLayout }) => void;
  locked?: boolean;
  compact?: boolean;
  panels?: readonly DockPanelOptions[];
  renderPanel?: (panel: DockPanel) => JSX.Element;
  renderTab?: (a0: DockTab) => JSX.Element;
  renderDropIndicator?: (a0: DockDropIndicator) => JSX.Element;
  renderDock?: (a0: DockInfo) => JSX.Element;
  renderEmpty?: () => JSX.Element;
  renderDragPreview?: (a0: DockTab) => JSX.Element;
  groupClass?: string;
  tabBarClass?: string;
  tabClass?: string;
  contentClass?: string;
  dropIndicatorClass?: string;
  handleClass?: string;
  handleThumbClass?: string;
  dockClass?: string;
  drawerClass?: string;
  sheetClass?: string;
  backdropClass?: string;
  groupStyle?: StyleProp<ViewStyle>;
  tabBarStyle?: StyleProp<ViewStyle>;
  tabStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  dropIndicatorStyle?: StyleProp<ViewStyle>;
  handleStyle?: StyleProp<ViewStyle>;
  handleThumbStyle?: StyleProp<ViewStyle>;
  dockStyle?: StyleProp<ViewStyle>;
  drawerStyle?: StyleProp<ViewStyle>;
  sheetStyle?: StyleProp<ViewStyle>;
  backdropStyle?: StyleProp<ViewStyle>;
  handleAccessibilityLabel?: string;
  onPanelActiveChange?: (e: { panel: string; active: boolean }) => void;
  onPanelRemove?: (e: { panel: string }) => void;
  onZoomChange?: (e: { panel: string | null }) => void;
  onDockOpenChange?: (e: { placement: DockPlacement; open: boolean }) => void;
  ref?: DockAreaRef | ((ref: DockAreaRef) => void);
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const DockArea: (props: DockAreaProps) => YNode;

export interface DockTabLabelProps extends ComponentHostProps {
  tab?: DockTab;
  text?: string;
  icon?: Icon;
  closeAccessibilityLabel?: string;
}
export declare const DockTabLabel: (props: DockTabLabelProps) => YNode;

export interface CommitGraphProps extends ComponentHostProps {
  commits?: (Commit)[];
  onActivate?: (e: { commit: Commit }) => void;
  onLoadMore?: () => void;
  empty?: JSX.Element;
  accessibilityLabel?: string;
  ref?: YNode | ((node: YNode) => void);
}
export declare const CommitGraph: (props: CommitGraphProps) => YNode;

export interface FlowProps extends ComponentHostProps {
  data?: Data;
  direction?: Direction;
  nodeGap?: number;
  rankGap?: number;
  selected?: string;
  onSelect?: (e: { id: string }) => void;
  onOpen?: (e: { id: string }) => void;
  empty?: JSX.Element;
  overlay?: JSX.Element;
  emptyText?: string;
  accessibilityLabel?: string;
}
export declare const Flow: (props: FlowProps) => YNode;

export interface FlowCardProps extends ComponentHostProps {
  width?: number;
  title?: string;
  description?: string;
  header?: JSX.Element;
  leading?: JSX.Element;
  body?: JSX.Element;
  trailing?: JSX.Element;
  footer?: JSX.Element;
  variant?: CardVariant;
}
export declare const FlowCard: (props: FlowCardProps) => YNode;

export interface DiffViewProps extends ComponentHostProps {
  oldValue?: string;
  newValue?: string;
  patch?: string;
  language?: string;
  highlighter?: (a0: string) => unknown;
  layout?: DiffLayout;
  inline?: DiffInline;
  indicators?: DiffIndicators;
  contextLines?: number;
  expandAll?: boolean;
  lineNumbers?: boolean;
  softWrap?: boolean;
  fitContent?: boolean;
  selectable?: boolean;
  fontFamily?: string;
  fontSize?: number;
  lineHeight?: number;
  separatorHeight?: number;
  renderFileHeader?: (a0: DiffFile) => JSX.Element;
  renderSeparator?: (a0: DiffSeparator) => JSX.Element;
  renderHunkActions?: (a0: DiffHunk) => JSX.Element;
  renderRegionActions?: (a0: DiffRegion) => JSX.Element;
  annotations?: (DiffAnnotation)[];
  renderAnnotation?: (a0: DiffAnnotation) => JSX.Element;
  renderAddAnnotation?: (a0: DiffLineRange) => JSX.Element;
  classes?: DiffViewClasses;
  styles?: DiffViewStyles;
  ref?: DiffViewRef | ((ref: DiffViewRef) => void);
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
  onChange?: (e: { change: DiffChange }) => void;
  onLineNumberPress?: (e: { line: DiffLine }) => void;
  onLineSelectionChange?: (e: { range: DiffLineRange | null }) => void;
  onStatsChange?: (e: { stats: DiffStats }) => void;
  onFileToggle?: (e: { file: DiffFile }) => void;
  onScroll?: (a0: CoreScrollEvent) => void;
  onHunkBoundsChange?: (e: { hunks: (DiffHunkBounds)[] }) => void;
  onError?: (a0: Error | null) => void;
}
export declare const DiffView: (props: DiffViewProps) => YNode;

export interface TextViewProps extends ComponentHostProps {
  markdown?: string;
  html?: string;
  document?: TextViewDocument;
  plugins?: (TextViewPlugin)[];
  extensions?: (MarkdownExtension)[];
  options?: MarkdownOptions;
  streamingCaret?: JSX.Element;
  fadeIn?: number;
  classes?: TextViewClasses;
  styles?: TextViewStyles;
  selectable?: boolean;
  onTextSelection?: (a0: CoreTextSelection) => void;
  ref?: YNode | ((node: YNode) => void);
  onLinkPress?: (a0: TextViewLinkPressEvent) => void;
  links?: TextViewLinks;
  onImagePress?: (e: { image: TextViewImage }) => void;
  renderCustom?: (a0: TextViewCustomNode) => JSX.Element;
  renderCodeBlock?: (a0: TextViewCodeBlock) => JSX.Element;
  codeBlockActions?: (TextViewCodeAction)[];
  renderCodeBlockAction?: (a0: { id?: string; label?: string; code: TextViewCodeBlock; done?: boolean | (() => boolean) }) => JSX.Element;
  onCodeBlockAction?: (a0: TextViewCodeActionEvent) => void;
  renderTableActions?: (a0: TextViewTable) => JSX.Element;
  tableScroll?: boolean;
  tableScrollbar?: boolean;
  codeBlockScrollbar?: boolean;
  drawingScrollbar?: boolean;
  renderImage?: (a0: TextViewImage) => JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TextView: (props: TextViewProps) => YNode;

export interface InputProps extends ComponentHostProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  masked?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  multiline?: boolean;
  scrollbar?: boolean | ScrollbarTheme;
  maxLength?: number;
  returnKeyType?: number;
  submitBehavior?: number;
  autoCapitalize?: number;
  autoCorrect?: boolean;
  autoComplete?: number;
  inputSource?: string;
  keepInputSource?: boolean;
  ios?: CoreIOSInputProps;
  hideCaret?: boolean;
  selectedRange?: TextRange;
  inputAccessoryViewID?: string;
  suggest?: CoreSuggest | null;
  fontScaling?: boolean;
  maxFontSizeMultiplier?: number;
  onChange?: (e: { value: string }) => void;
  onSubmit?: (e: { text: string }) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onSelectionChange?: (a0: TextRange) => void;
  onKeyPress?: (e: { value: string }) => void;
  onCompositionChange?: (a0: CoreComposition) => void;
  onContentSizeChange?: (a0: Size) => void;
  onCaretMove?: (a0: CoreCaretEvent) => void;
  onPaste?: (a0: PasteEvent) => void;
  onEditAction?: (e: { value: number }) => void;
  onTextCommand?: (e: { value: string }) => void;
  onCaretDrag?: (a0: CoreCaretDrag) => void;
  pasteBehavior?: number;
  onScroll?: (a0: CoreScrollEvent) => void;
  onLayout?: (e: { bounds: Bounds }) => void;
  ref?: YNode | ((node: YNode) => void);
  accessibilityLabel?: string;
  labelledBy?: (YNode | null)[];
  accessibilityDescription?: string;
  invalid?: boolean;
  role?: Role;
  readonly?: boolean;
  keyboardType?: number;
  accessibilityValue?: PlotAccessibilityValue;
  accessibilityActions?: (AccessibilityAction)[];
  onAccessibilityAction?: (e: { value: string }) => void;
  expanded?: boolean;
}
export declare const Input: (props: InputProps) => YNode;

export interface FieldProps extends ComponentHostProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  masked?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  multiline?: boolean;
  scrollbar?: boolean | ScrollbarTheme;
  maxLength?: number;
  returnKeyType?: number;
  submitBehavior?: number;
  autoCapitalize?: number;
  autoCorrect?: boolean;
  autoComplete?: number;
  inputSource?: string;
  keepInputSource?: boolean;
  ios?: CoreIOSInputProps;
  hideCaret?: boolean;
  selectedRange?: TextRange;
  inputAccessoryViewID?: string;
  suggest?: CoreSuggest | null;
  fontScaling?: boolean;
  maxFontSizeMultiplier?: number;
  onChange?: (e: { value: string }) => void;
  onSubmit?: (e: { text: string }) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onSelectionChange?: (a0: TextRange) => void;
  onKeyPress?: (e: { value: string }) => void;
  onCompositionChange?: (a0: CoreComposition) => void;
  onContentSizeChange?: (a0: Size) => void;
  onCaretMove?: (a0: CoreCaretEvent) => void;
  onPaste?: (a0: PasteEvent) => void;
  onEditAction?: (e: { value: number }) => void;
  onTextCommand?: (e: { value: string }) => void;
  onCaretDrag?: (a0: CoreCaretDrag) => void;
  pasteBehavior?: number;
  onScroll?: (a0: CoreScrollEvent) => void;
  onLayout?: (e: { bounds: Bounds }) => void;
  ref?: YNode | ((node: YNode) => void);
  accessibilityLabel?: string;
  labelledBy?: (YNode | null)[];
  accessibilityDescription?: string;
  invalid?: boolean;
  role?: Role;
  readonly?: boolean;
  keyboardType?: number;
  accessibilityValue?: PlotAccessibilityValue;
  accessibilityActions?: (AccessibilityAction)[];
  onAccessibilityAction?: (e: { value: string }) => void;
  expanded?: boolean;
}
export declare const Field: (props: FieldProps) => YNode;

export interface IconProps extends ComponentHostProps {
  name?: Icon;
  size?: number;
  color?: string;
}
export declare const Icon: (props: IconProps) => YNode;

export interface ListProps extends ComponentHostProps {
  count?: number;
  key?: (a0: number) => string;
  row?: (a0: number) => JSX.Element;
  multiple?: boolean;
  selected?: (string)[];
  onSelectedChange?: (e: { selected: (string)[] }) => void;
  onActivate?: (e: { index: number }) => void;
  tapSelects?: boolean;
  rowAccessibilityLabel?: (a0: number) => string;
  columns?: number;
  estimatedSize?: number;
  gap?: number;
  header?: JSX.Element;
  footer?: JSX.Element;
  empty?: JSX.Element;
  onLoadMore?: () => void;
  accessibilityLabel?: string;
  ref?: YNode | ((node: YNode) => void);
  rowStyle?: StyleProp<ViewStyle>;
}
export declare const List: (props: ListProps) => YNode;

export interface TreeProps extends ComponentHostProps {
  items?: (TreeNode)[];
  defaultExpanded?: (string)[];
  selected?: (string)[];
  onSelectedChange?: (e: { selected: (string)[] }) => void;
  onActivate?: (e: { id: string }) => void;
  toggleAccessibilityLabel?: string;
  estimatedSize?: number;
  empty?: JSX.Element;
  accessibilityLabel?: string;
}
export declare const Tree: (props: TreeProps) => YNode;

export interface ToastsProps extends ComponentHostProps {
  placement?: ToastPlacement;
  reverse?: boolean;
  swipe?: ToastSwipe;
  inset?: number;
  closeAccessibilityLabel?: string;
  ref?: ToastsRef | ((ref: ToastsRef) => void);
}
export declare const Toasts: (props: ToastsProps) => YNode;

export interface TabShellProps extends ComponentHostProps {
  tabs?: (ShellTab)[];
  selected?: number;
  onChange?: (e: { index: number }) => void;
  edge?: CoreTabBarEdge;
  accessibilityLabel?: string;
}
export declare const TabShell: (props: TabShellProps) => YNode;

export declare function adaptOf(): Adapt;
export declare function setAdapt(arg0: Adapt): void;
