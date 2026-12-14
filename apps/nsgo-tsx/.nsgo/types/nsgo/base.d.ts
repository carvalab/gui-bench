// The nsgo/base module: base's components. The runtime's own come
// first; the Go components after them are declared from their types.

import type { Accessor, Easing } from "./index";
import type {
  AndroidDialogHostProps, ColorValue, CommonProps, DialogHostProps, InputHostProps, IOSDialogHostProps, IOSInputHostProps,
  AndroidNavPageHostProps, IOSNavPageHostProps, IOSProps, JSX, ListItemsProps, NavPageHostProps, StyleProp, TextStyle, TransitionShader, ViewStyle, YNode,
} from "./types";

export interface IOSInputProps extends IOSProps, IOSInputHostProps {}
export interface InputProps extends Omit<CommonProps, "ios">, InputHostProps {
  style?: StyleProp<TextStyle>;
  ios?: IOSInputProps & Record<string, unknown>;
  onChange?: (e: { value: string }) => void;
  onSubmit?: (e: { text: string }) => void;
  onSelectionChange?: (e: { start: number; end: number }) => void;
  onPaste?: (e: import("./types").PasteEvent) => void;
  onCaretMove?: (e: import("./types").CaretEvent) => void;
  onKeyPress?: (e: { key: string }) => void;
  onTextCommand?: (e: { command: string }) => void;
  onCompositionChange?: (e: { composing: boolean; text: string }) => void;
  onContentSizeChange?: (e: { size: import("./types").Size }) => void;
  onScroll?: (e: import("./types").ScrollEvent) => void;
}
export declare function Input(props: InputProps): YNode;

export type StatusBarForeground = "auto" | "light" | "dark";
export interface StatusBar { foreground?: StatusBarForeground; hidden?: boolean; immersive?: boolean; animated?: boolean }

export type DialogChangeReason = "cancel" | "backdropPress" | "swipe";
export interface DialogProps extends DialogHostProps {
  testID?: string;
  open?: boolean;
  animation?: "slide" | "fade" | "none";
  transitionShader?: TransitionShader;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  onOpenChange?: (e: { open: boolean; reason: DialogChangeReason }) => void;
  style?: StyleProp<ViewStyle>;
  class?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  backdropClass?: string;
  backdropTestID?: string;
  accessibilityLabel?: string;
  children?: JSX.Element;
  ios?: IOSDialogHostProps;
  android?: AndroidDialogHostProps;
}
export declare function Dialog(props: DialogProps): JSX.Element;

export interface NavStackState<R> {
  routes: Accessor<readonly R[]>;
  push(route: R): void;
  pop(count?: number): void;
  popToRoot(): void;
  replace(route: R): void;
  setRoutes(routes: R[]): void;
  remove(route: R): void;
}
export declare function createNavStack<R>(routes: R[]): NavStackState<R>;
export interface NavStackProps<R> {
  state: NavStackState<R>;
  testID?: string;
  style?: StyleProp<ViewStyle>;
  class?: string;
  children: (route: R, index: Accessor<number>) => JSX.Element;
}
export declare function NavStack<R>(props: NavStackProps<R>): YNode;
/** The colors of a page's system header. */
export interface HeaderStyle { backgroundColor?: ColorValue; color?: ColorValue; tintColor?: ColorValue }
export interface NavPageProps extends NavPageHostProps {
  testID?: string;
  header?: JSX.Element;
  headerLeft?: JSX.Element;
  headerRight?: JSX.Element;
  headerTitle?: JSX.Element;
  headerStyle?: HeaderStyle;
  /** Native compact and expanded title fonts; zero/omitted fields keep platform defaults. */
  headerTitleStyle?: StyleProp<Pick<TextStyle, "fontFamily" | "fontSize" | "fontWeight" | "fontStyle">>;
  headerLargeTitleStyle?: StyleProp<Pick<TextStyle, "fontFamily" | "fontSize" | "fontWeight" | "fontStyle">>;
  /** The system header's colors as classes: bg-*, text-* for the title, tint-* for the buttons; headerStyle wins over them. The header has no siblings: peer-* variants are logged and ignored. */
  headerClass?: string;
  onDismiss?: () => void;
  onBackPress?: () => void;
  style?: StyleProp<ViewStyle>;
  class?: string;
  children?: JSX.Element;
  ios?: IOSNavPageHostProps;
  android?: AndroidNavPageHostProps;
}
export declare function NavPage(props: NavPageProps): YNode;

export type AlertDialogRole = "default" | "cancel" | "destructive";
export type AlertDialogPresentation = "alert" | "actionSheet";
export interface AlertDialogAction { label: string; role?: AlertDialogRole; id?: string | null }
export interface AlertDialogOptions {
  title?: string | null;
  description?: string | null;
  actions: AlertDialogAction[];
  presentation?: AlertDialogPresentation;
  closeOnEscape?: boolean | null;
  closeOnBackdropPress?: boolean | null;
}
export interface AlertDialogModule { show(options: AlertDialogOptions): Promise<string | null> }
export declare const AlertDialog: AlertDialogModule;

export type ToastPriority = "normal" | "high";
export interface ToastEntry { id: string; value: unknown; status: ToastTransitionStatus; priority: ToastPriority }
export interface ToastAdvance { changed: boolean; presented: string[]; ending: string[]; removed: ToastEntry[] }
export interface ToastMotion { duration?: number | null; exitDuration?: number | null; collapsedPeek?: number | null; expandedGap?: number | null; collapsedScaleStep?: number | null; collapsedVisible?: number | null }
export interface ToastManagerOptions extends ToastMotion { limit?: number | null }
export declare class ToastManager {
  constructor(options?: ToastManagerOptions | null);
  push(id: string, value: unknown, options?: ToastOptions | null): unknown | null;
  dismiss(id: string): boolean;
  dismissAll(): string[];
  advance(paused?: boolean | null): ToastAdvance;
  entries(): ToastEntry[];
  visible(limit?: number | null): ToastEntry[];
  waiting(): number;
  setLimit(limit: number): void;
  get(id: string): unknown | null;
  len(): number;
  isEmpty(): boolean;
  dispose(): void;
}
/** How long a toast shows, in milliseconds; null keeps it. */
export interface ToastOptions { timeout?: number | null; priority?: ToastPriority | null }
/** Where toasts stack on the screen. */
export type Anchor = "topLeft" | "topCenter" | "topRight" | "bottomLeft" | "bottomCenter" | "bottomRight" | "leftCenter" | "rightCenter";
export interface ToastStackProps {
  motion?: ToastMotion;
  placement?: Anchor;
  closeOnEscape?: boolean;
  onExpandedChange?: (e: { expanded: boolean }) => void;
  onCancel?: () => void;
  class?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  children?: JSX.Element;
}
export declare function ToastStack(props: ToastStackProps): JSX.Element;

/** A list of choices when it takes multiple, selected, defaultSelected or onSelectedChange. */
export interface ListProps<T> extends Pick<ListItemsProps<T>, "each" | "children" | "keyExtractor" | "onLoadMore" | "header" | "footer" | "empty"> {
  /** The app rejected the control's value. */
  invalid?: boolean;
  /** Any number of rows are chosen. */
  multiple?: boolean;
  /** The chosen rows' keys: keyExtractor's, else the items. */
  selected?: readonly unknown[];
  defaultSelected?: readonly unknown[];
  onSelectedChange?: (e: { selected: unknown[] }) => void;
  onActivate?: (e: { item: T; index: number }) => void;
  /** A tap only selects on touch screens, and a second activates. */
  tapSelects?: boolean;
  /** What assistive technology reads for a row, and what typeahead matches. */
  rowLabel?: (item: T, index: number) => string;
  numColumns?: number;
  estimatedItemSize?: number;
  gap?: number;
  accessibilityLabel?: string;
  testID?: string;
  class?: string;
  style?: StyleProp<ViewStyle>;
  listClass?: string;
  listStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
}
export declare function List<T>(props: ListProps<T>): JSX.Element;

export interface ResizablePanelProps {
  size?: number | null;
  minSize?: number;
  maxSize?: number | null;
  fixed?: boolean;
  visible?: boolean;
  onResize?: (e: { size: number }) => void;
  class?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  children?: JSX.Element;
}
export declare function ResizablePanel(props: ResizablePanelProps): JSX.Element;

export type { Easing };

/** The rows or columns of a DataTable in view, from start to before end. */
export interface DataTableRange { start: number; end: number }
/** A cell, a row (no column) or a column (no row) of a DataTable. */
export interface DataTableTarget { row?: number | null; column?: number | null }
/** How a DiffView shows its texts: side by side, or one above the other. */
export type DiffLayout = "split" | "unified";
/** What a press on a TextView's link does: reported to onLinkPress, or opened. */
export type TextViewLinks = "report" | "open";

// Go components, declared from their types.
import type { ComponentHostProps, JSX, StyleProp, TextStyle, ViewStyle, YNode, Point, Size, Bounds, Edges, ImageAsset, PressEvent } from "./types";
import type { AnimatedNode, AnimatedValue, Easing } from "./index";

export type Role = "adjustable" | "alert" | "alertdialog" | "button" | "cell" | "checkbox" | "columnheader" | "combobox" | "dialog" | "grid" | "group" | "header" | "image" | "imagebutton" | "keyboardkey" | "link" | "list" | "listbox" | "menu" | "menubar" | "menuitem" | "menuitemcheckbox" | "menuitemradio" | "navigation" | "none" | "option" | "progressbar" | "radio" | "radiogroup" | "region" | "row" | "rowgroup" | "rowheader" | "scrollbar" | "search" | "searchbox" | "spinbutton" | "status" | "summary" | "switch" | "tab" | "table" | "tablist" | "text" | "timer" | "toolbar" | "tree" | "treegrid" | "treeitem";

export type Axis = "horizontal" | "vertical";

export type OpenChangeReason = "backdropPress" | "cancel" | "contextMenu" | "hover" | "longPress" | "pressOutside" | "select" | "swipe" | "triggerPress";

export type Placement = "bottom" | "left" | "right" | "top";

export type Align = "center" | "end" | "start";

export type DataTableSortDirection = "ascending" | "descending";
export interface DataTableSort { key: string; direction?: DataTableSortDirection }

export interface DataTableSelection { row?: number | null; column?: number | null }

export interface DataTableRef {
  readonly node: YNode;
  blur(): void;
  clearMenuTarget(): void;
  columnWidths(): Promise<(number)[]>;
  copy(): void;
  dump(a0: number, a1?: number): Promise<DataTableDump>;
  fitColumn(a0: string): Promise<number | null>;
  focus(): void;
  menuTarget(): Promise<DataTableSelection | null>;
  scrollToColumn(a0: string, a1?: boolean): void;
  scrollToRow(a0: number, a1?: boolean): void;
  select(a0: DataTableSelection): void;
  selectRows(a0: (number)[]): void;
  selectedRows(): Promise<(number)[]>;
  selection(): Promise<DataTableSelection>;
  setColumnWidth(a0: string, a1: number): void;
  visibleColumns(): Promise<{ start: number; end: number }>;
  visibleRows(): Promise<{ start: number; end: number }>;
}

export interface DataTableContextMenu { row?: number | null; column?: number | null; x: number; y: number }

export type ToastTransitionStatus = "ending" | "present" | "starting";

export type SwipeDirection = "down" | "left" | "off" | "right" | "up";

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

export type LinkOpenWith = "app" | "system";

export type AvatarStatus = "error" | "idle" | "loaded" | "loading";

export type ResizeMode = "center" | "contain" | "cover" | "stretch";

export type SliderValue = number | [number, number];

export type SliderScale = "linear" | "logarithmic";

export interface OtpInputRef {
  readonly node: YNode;
  focus(): void;
}

export interface TreeRef {
  readonly node: YNode;
  focus(): void;
  revealItem(a0: string): void;
}

export type ScrollbarMode = "always" | "hover" | "scrolling";

export type DatePickerValue = string | [string | null, string | null] | null;

export type TimePrecision = "minute" | "second";

export type HourCycle = "h12" | "h23";

export type ColorFormat = "hex" | "hsb" | "hsl" | "oklch" | "rgb";

export type ColorSpace = "hsb" | "hsl" | "oklch" | "rgb";

export type ColorChannel = "alpha" | "blue" | "brightness" | "chroma" | "green" | "hue" | "lightness" | "red" | "saturation";

export interface CommandRef {
  readonly node: YNode;
  focus(): void;
  highlight(a0: string): Promise<boolean>;
  matchedCount(): Promise<number>;
}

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

export interface CoreDesktopViewProps {
  windowDrag: number;
  dragFiles?: (string)[] | (() => (string)[]);
  dragFilesMove?: boolean;
  onDragFilesEnd?: (a0: number) => void;
}

export type ResizeHandleState = "dragging" | "hovered" | "idle" | "pressed";

export interface ResizeHandleContext {
  index: number;
  axis?: Axis;
  state?: ResizeHandleState;
}

export interface PlotAccessibilityValue {
  min?: number;
  max?: number;
  now?: number;
  noNow?: boolean;
  text?: string;
}

export type DataTableAlign = "center" | "end" | "start";

export interface DataTableColumn {
  key?: string;
  title?: string;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  fitPadding?: number;
  align?: DataTableAlign;
  sortable?: boolean;
  fixed?: boolean;
  fixedRight?: boolean;
  resizable?: boolean;
  movable?: boolean;
  selectable?: boolean;
  cellClass?: string;
  headerClass?: string;
  positiveClass?: string;
  negativeClass?: string;
  cellStyle?: StyleProp<TextStyle>;
  headerStyle?: StyleProp<TextStyle>;
  positiveStyle?: StyleProp<TextStyle>;
  negativeStyle?: StyleProp<TextStyle>;
}

export interface DataTableColumnGroup {
  label?: string;
  labelFunc?: string | (() => string);
  span: number;
}

export interface DataTableCell {
  row: number;
  column: number;
  key?: string;
  text?: string;
  selected?: boolean;
  tooltip?: string;
}

export interface DataTableHeaderCell {
  column: number;
  key?: string;
  title?: string;
  sorted?: boolean;
  descending?: boolean;
  selected?: boolean;
}

export interface DataTableClasses {
  root?: string;
  header?: string;
  groupCell?: string;
  headerCell?: string;
  headerContent?: string;
  headerCellDragging?: string;
  headerCellSorted?: string;
  headerCellSelected?: string;
  sortIndicator?: string;
  sortAscending?: string;
  sortDescending?: string;
  resizeHandle?: string;
  moveIndicator?: string;
  row?: string;
  rowOdd?: string;
  rowHover?: string;
  rowSelected?: string;
  rowActive?: string;
  cell?: string;
  cellSelected?: string;
  cellActive?: string;
  cellColumnSelected?: string;
  rowHeader?: string;
  rowHeaderCorner?: string;
  fixedEdge?: string;
  empty?: string;
  cellTooltip?: string;
}

export interface DataTableStyles {
  header?: StyleProp<TextStyle>;
  groupCell?: StyleProp<TextStyle>;
  headerCell?: StyleProp<TextStyle>;
  headerContent?: StyleProp<TextStyle>;
  headerCellDragging?: StyleProp<TextStyle>;
  headerCellSorted?: StyleProp<TextStyle>;
  headerCellSelected?: StyleProp<TextStyle>;
  sortIndicator?: StyleProp<TextStyle>;
  sortAscending?: StyleProp<TextStyle>;
  sortDescending?: StyleProp<TextStyle>;
  resizeHandle?: StyleProp<TextStyle>;
  moveIndicator?: StyleProp<TextStyle>;
  row?: StyleProp<TextStyle>;
  rowOdd?: StyleProp<TextStyle>;
  rowHover?: StyleProp<TextStyle>;
  rowSelected?: StyleProp<TextStyle>;
  rowActive?: StyleProp<TextStyle>;
  cell?: StyleProp<TextStyle>;
  cellSelected?: StyleProp<TextStyle>;
  cellActive?: StyleProp<TextStyle>;
  cellColumnSelected?: StyleProp<TextStyle>;
  rowHeader?: StyleProp<TextStyle>;
  rowHeaderCorner?: StyleProp<TextStyle>;
  fixedEdge?: StyleProp<TextStyle>;
  empty?: StyleProp<TextStyle>;
  cellTooltip?: StyleProp<TextStyle>;
}

export interface DataTableDump {
  headers: (string)[];
  rows: ((string)[])[];
}

export interface DataTablePress {
  row: number;
  column: number;
  clicks: number;
  modifiers: Modifiers;
}

export interface DataTableColumnMove {
  key: string;
  from: number;
  to: number;
  order: (string)[];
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

export type PaginationItemKind = "ellipsis" | "next" | "page" | "previous";

export interface PaginationItem {
  kind?: PaginationItemKind;
  page: number;
  start: number;
  end: number;
  current?: boolean;
  disabled?: boolean;
}

export interface TreeItem {
  id?: string;
  label?: string;
  children?: (TreeItem)[];
  disabled?: boolean;
}

export interface TreeEntry {
  id?: string;
  label?: string;
  depth: number;
  folder?: boolean;
  disabled?: boolean;
}

export interface TreeRow {
  row: CoreListRow;
  entry?: TreeEntry | (() => TreeEntry);
  expanded?: boolean | (() => boolean);
  toggle?: () => void;
  takeKeys?: () => void;
}

export interface CoreAnimatedXY {
  x?: AnimatedValue;
  y?: AnimatedValue;
}

export type ScrollbarEntrance = "fade" | "slideAndFade";

export interface ScrollbarMotion {
  idle?: number;
  enter?: number;
  exit?: number;
  entrance?: ScrollbarEntrance;
  thumbHoverEntrance?: ScrollbarEntrance;
}

export interface CoreOverlayPosition {
  placement?: Placement;
  bounds: Bounds;
  available: Size;
  anchor: Bounds;
  anchorHidden?: boolean;
}

export interface SelectItem {
  value?: string;
  title?: string;
  disabled?: boolean;
  group?: string;
}

export interface SelectEntry {
  value?: string;
  title?: string;
  disabled?: boolean;
  group?: string;
  index: number;
}

export interface SelectGroup {
  title?: string;
}

export type CalendarItemKind = "day" | "month" | "monthToggle" | "next" | "previous" | "weekday" | "year" | "yearToggle";

export interface CalendarEntry {
  kind?: CalendarItemKind;
  value: number;
  date?: string;
  year: number;
  month: number;
  today?: boolean;
  outside?: boolean;
}

export type TimeSegment = "hour" | "minute" | "period" | "second";

export interface TimeFieldSegmentEntry {
  segment?: TimeSegment;
  value: number;
  label?: string;
}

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

export interface CoreScrollEvent {
  offset: Point;
  contentSize: Size;
  size: Size;
  zoomScale: number;
  stale: boolean;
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

export interface Modifiers {
  control?: boolean;
  alt?: boolean;
  shift?: boolean;
  platform?: boolean;
}

export interface CoreListRow {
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

export interface ButtonProps extends ComponentHostProps {
  invalid?: boolean;
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  onPress?: (a0: PressEvent) => void;
  onLongPress?: (a0: PressEvent) => void;
  onPressDown?: (a0: PressEvent) => void;
  onPressUp?: (a0: PressEvent) => void;
  disabled?: boolean;
  busy?: boolean;
  selected?: boolean;
  expanded?: boolean;
  role?: Role;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  tooltip?: JSX.Element;
  hitSlop?: number | Partial<Edges>;
  focus?: boolean;
  autoFocus?: boolean;
  accessibilityElementsHidden?: boolean;
  onLayout?: (e: { bounds: Bounds }) => void;
  desktop?: CoreDesktopViewProps;
  children?: JSX.Element;
}
export declare const Button: (props: ButtonProps) => YNode;

export interface CheckboxProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onChange?: (e: { checked: boolean }) => void;
  onChangeEvent?: (e: { checked: boolean; press: PressEvent }) => void;
  role?: Role;
  indicatorClass?: string;
  indicatorStyle?: StyleProp<ViewStyle>;
  indicator?: JSX.Element;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  hitSlop?: number | Partial<Edges>;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Checkbox: (props: CheckboxProps) => YNode;

export interface RadioGroupProps extends ComponentHostProps {
  invalid?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const RadioGroup: (props: RadioGroupProps) => YNode;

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

export interface SwitchProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (e: { checked: boolean }) => void;
  trackClass?: string;
  trackStyle?: StyleProp<ViewStyle>;
  thumbClass?: string;
  thumbStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  hitSlop?: number | Partial<Edges>;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Switch: (props: SwitchProps) => YNode;

export interface TableCaptionProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableCaption: (props: TableCaptionProps) => YNode;

export interface TooltipProps extends ComponentHostProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  delay?: number;
  disabled?: boolean;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  startingClass?: string;
  startingStyle?: StyleProp<ViewStyle>;
  endingClass?: string;
  endingStyle?: StyleProp<ViewStyle>;
  trigger?: JSX.Element;
  children?: JSX.Element;
}
export declare const Tooltip: (props: TooltipProps) => YNode;

export interface CollapsibleProps extends ComponentHostProps {
  open?: boolean;
  reveal?: boolean;
  content?: JSX.Element;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Collapsible: (props: CollapsibleProps) => YNode;

export interface MenuSeparatorProps extends ComponentHostProps {
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const MenuSeparator: (props: MenuSeparatorProps) => YNode;

export interface ProgressProps extends ComponentHostProps {
  value?: number;
  axis?: Axis;
  inverted?: boolean;
  indeterminate?: boolean;
  trackClass?: string;
  trackStyle?: StyleProp<ViewStyle>;
  indicatorClass?: string;
  indicatorStyle?: StyleProp<ViewStyle>;
  valueText?: (a0: number) => string;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Progress: (props: ProgressProps) => YNode;

export interface SubmenuProps extends ComponentHostProps {
  disabled?: boolean;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  trigger?: JSX.Element;
  back?: JSX.Element;
  backClass?: string;
  backStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  key?: string;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Submenu: (props: SubmenuProps) => YNode;

export interface TableProps extends ComponentHostProps {
  accessibilityLabel?: string;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Table: (props: TableProps) => YNode;

export interface TableHeaderProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableHeader: (props: TableHeaderProps) => YNode;

export interface TableHeadProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableHead: (props: TableHeadProps) => YNode;

export interface SheetProps extends ComponentHostProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  onConfirm?: () => void;
  side?: Placement;
  closeOnEscape?: boolean;
  closeOnBackdropPress?: boolean;
  closeOnSwipe?: boolean;
  backdropClass?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  startingClass?: string;
  startingStyle?: StyleProp<ViewStyle>;
  endingClass?: string;
  endingStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityDescription?: string;
  role?: Role;
}
export declare const Sheet: (props: SheetProps) => YNode;

export interface TabsProps extends ComponentHostProps {
  invalid?: boolean;
  indicatorClass?: string;
  indicatorStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Tabs: (props: TabsProps) => YNode;

export interface TableFooterProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableFooter: (props: TableFooterProps) => YNode;

export interface TableRowProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableRow: (props: TableRowProps) => YNode;

export interface RadioProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (e: { checked: boolean }) => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  hitSlop?: number | Partial<Edges>;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Radio: (props: RadioProps) => YNode;

export interface TabProps extends ComponentHostProps {
  invalid?: boolean;
  selected?: boolean;
  disabled?: boolean;
  onPress?: (a0: PressEvent) => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityValue?: PlotAccessibilityValue;
  accessibilityHint?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Tab: (props: TabProps) => YNode;

export interface TableBodyProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableBody: (props: TableBodyProps) => YNode;

export interface TableCellProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TableCell: (props: TableCellProps) => YNode;

export interface DataTableProps extends ComponentHostProps {
  columns?: (DataTableColumn)[];
  rowCount?: number;
  data?: readonly unknown[];
  dataStart?: number;
  rowClasses?: readonly string[];
  rowStyle?: (a0: number) => StyleProp<TextStyle>;
  rowHeight?: number;
  headerHeight?: number;
  groups?: ((DataTableColumnGroup)[])[];
  sort?: DataTableSort;
  rowSelectable?: boolean;
  columnSelectable?: boolean;
  cellSelectable?: boolean;
  selectOnModifierPress?: boolean;
  multiSelect?: boolean;
  selectedRows?: (number)[];
  selection?: DataTableSelection;
  loopSelection?: boolean;
  rowHeader?: boolean;
  stripe?: boolean;
  resizableColumns?: boolean;
  movableColumns?: boolean;
  loading?: boolean;
  hasMore?: boolean;
  loadMoreThreshold?: number;
  fontFamily?: string;
  fontSize?: number;
  scrollbar?: boolean;
  verticalScrollbar?: boolean;
  horizontalScrollbar?: boolean;
  bounces?: boolean;
  renderCell?: (a0: DataTableCell) => JSX.Element;
  renderHeaderCell?: (a0: DataTableHeaderCell) => JSX.Element;
  cellTooltip?: (a0: number, a1: number) => string;
  empty?: JSX.Element;
  loadingView?: JSX.Element;
  classes?: DataTableClasses;
  styles?: DataTableStyles;
  accessibilityLabel?: string;
  ref?: DataTableRef | ((ref: DataTableRef) => void);
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
  onSelectionChange?: (e: { selection: DataTableSelection }) => void;
  onSelectedRowsChange?: (e: { rows: (number)[] }) => void;
  onRowPress?: (a0: DataTablePress) => void;
  onDoublePress?: (e: { target: DataTableTarget }) => void;
  onContextMenu?: (a0: DataTableContextMenu) => void;
  onSortChange?: (e: { sort: DataTableSort }) => void;
  onColumnResize?: (e: { key: string; width: number }) => void;
  onColumnMove?: (a0: DataTableColumnMove) => void;
  onVisibleRowsChange?: (e: { range: DataTableRange }) => void;
  onVisibleColumnsChange?: (e: { range: DataTableRange }) => void;
  onLoadMore?: () => void;
}
export declare const DataTable: (props: DataTableProps) => YNode;

export interface ToastProps extends ComponentHostProps {
  transitionStatus?: ToastTransitionStatus;
  swipeDirection?: SwipeDirection;
  swipeThreshold?: number;
  startingClass?: string;
  startingStyle?: StyleProp<ViewStyle>;
  endingClass?: string;
  endingStyle?: StyleProp<ViewStyle>;
  swipingClass?: string;
  swipingStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  onPress?: () => void;
  polite?: boolean;
  onDismissRequest?: () => void;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Toast: (props: ToastProps) => YNode;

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

export interface ToggleProps extends ComponentHostProps {
  invalid?: boolean;
  pressed?: boolean;
  disabled?: boolean;
  onChange?: (e: { pressed: boolean }) => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  hitSlop?: number | Partial<Edges>;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Toggle: (props: ToggleProps) => YNode;

export interface AccordionItemProps extends ComponentHostProps {
  value?: string;
  disabled?: boolean;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const AccordionItem: (props: AccordionItemProps) => YNode;

export interface AccordionTriggerProps extends ComponentHostProps {
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const AccordionTrigger: (props: AccordionTriggerProps) => YNode;

export interface AccordionPanelProps extends ComponentHostProps {
  reveal?: boolean;
  keepMounted?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const AccordionPanel: (props: AccordionPanelProps) => YNode;

export interface ToggleGroupProps extends ComponentHostProps {
  invalid?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ToggleGroup: (props: ToggleGroupProps) => YNode;

export interface ToolbarProps extends ComponentHostProps {
  axis?: Axis;
  disabled?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Toolbar: (props: ToolbarProps) => YNode;

export interface ToolbarGroupProps extends ComponentHostProps {
  disabled?: boolean;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ToolbarGroup: (props: ToolbarGroupProps) => YNode;

export interface ToolbarSeparatorProps extends ComponentHostProps {
}
export declare const ToolbarSeparator: (props: ToolbarSeparatorProps) => YNode;

export interface LinkProps extends ComponentHostProps {
  invalid?: boolean;
  href?: string;
  openWith?: LinkOpenWith;
  disabled?: boolean;
  onOpen?: (e: { href: string }) => void;
  onPress?: (a0: PressEvent) => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  hitSlop?: number | Partial<Edges>;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Link: (props: LinkProps) => YNode;

export interface AccordionHeaderProps extends ComponentHostProps {
  level?: number;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const AccordionHeader: (props: AccordionHeaderProps) => YNode;

export interface AccordionProps extends ComponentHostProps {
  value?: (string)[];
  multiple?: boolean;
  disabled?: boolean;
  onChange?: (e: { value: (string)[] }) => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Accordion: (props: AccordionProps) => YNode;

export interface AvatarProps extends ComponentHostProps {
  src?: ImageSource;
  name?: string;
  accessibilityLabel?: string;
  fallbackDelay?: number;
  onStatusChange?: (e: { status: AvatarStatus }) => void;
  fallback?: JSX.Element;
  imageClass?: string;
  imageStyle?: StyleProp<ViewStyle>;
  imageResizeMode?: ResizeMode;
  fallbackClass?: string;
  fallbackStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Avatar: (props: AvatarProps) => YNode;

export interface AvatarGroupProps extends ComponentHostProps {
  limit?: number;
  total?: number;
  overflow?: JSX.Element;
  overflowAccessibilityLabel?: string;
  overflowClass?: string;
  overflowStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element | readonly JSX.Element[];
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const AvatarGroup: (props: AvatarGroupProps) => YNode;

export interface PaginationProps extends ComponentHostProps {
  page?: number;
  totalPages?: number;
  visiblePages?: number;
  compact?: boolean;
  disabled?: boolean;
  previousAccessibilityLabel?: string;
  nextAccessibilityLabel?: string;
  onChange?: (e: { page: number }) => void;
  renderItem?: (a0: PaginationItem) => JSX.Element;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Pagination: (props: PaginationProps) => YNode;

export interface SliderProps extends ComponentHostProps {
  invalid?: boolean;
  value?: SliderValue;
  defaultValue?: SliderValue;
  min?: number;
  max?: number;
  step?: number;
  scale?: SliderScale;
  axis?: Axis;
  inverted?: boolean;
  disabled?: boolean;
  labelledBy?: (YNode | null)[];
  accessibilityLabel?: string;
  startAccessibilityLabel?: string;
  onChange?: (e: { value: SliderValue }) => void;
  onChangeEnd?: (e: { value: SliderValue }) => void;
  trackClass?: string;
  trackStyle?: StyleProp<ViewStyle>;
  indicatorClass?: string;
  rangeClass?: string;
  thumbClass?: string;
  indicatorStyle?: StyleProp<ViewStyle>;
  rangeStyle?: StyleProp<ViewStyle>;
  thumbStyle?: StyleProp<ViewStyle>;
  valueText?: (a0: number) => string;
  marks?: JSX.Element;
  children?: JSX.Element;
  thumbRef?: YNode | null;
  startThumbRef?: YNode | null;
  thumbTestID?: string;
  startThumbTestID?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Slider: (props: SliderProps) => YNode;

export interface RatingProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  value?: number;
  defaultValue?: number;
  onChange?: (e: { value: number }) => void;
  max?: number;
  half?: boolean;
  clear?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  valueText?: (a0: number) => string;
  accessibilityLabel?: string;
  starClass?: string;
  starStyle?: StyleProp<ViewStyle>;
  star?: (index: number, fill: () => number) => JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Rating: (props: RatingProps) => YNode;

export interface NumberInputProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  value?: number | null;
  defaultValue?: number | null;
  min?: number | null;
  max?: number | null;
  step?: number;
  disabled?: boolean;
  readonly?: boolean;
  placeholder?: string;
  accessibilityLabel?: string;
  controlsRight?: boolean;
  format?: (a0: number) => string;
  parse?: (a0: string) => void;
  onCommit?: boolean;
  live?: boolean;
  snap?: boolean;
  precision?: number;
  incrementAccessibilityLabel?: string;
  decrementAccessibilityLabel?: string;
  scrub?: JSX.Element;
  scrubDistance?: number;
  scrubClass?: string;
  scrubStyle?: StyleProp<ViewStyle>;
  scrubTestID?: string;
  onChange?: (e: { value: number | null }) => void;
  onChangeEnd?: () => void;
  onSubmit?: (e: { value: number | null }) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  inputClass?: string;
  inputStyle?: StyleProp<ViewStyle>;
  buttonLook?: StyleProp<TextStyle>;
  decrementButton?: JSX.Element;
  decrementButtonClass?: string;
  decrementButtonStyle?: StyleProp<ViewStyle>;
  incrementButton?: JSX.Element;
  incrementButtonClass?: string;
  incrementButtonStyle?: StyleProp<ViewStyle>;
  controlsClass?: string;
  controlsStyle?: StyleProp<ViewStyle>;
  prefix?: JSX.Element;
  suffix?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const NumberInput: (props: NumberInputProps) => YNode;

export interface OtpInputProps extends ComponentHostProps {
  invalid?: boolean;
  length?: number;
  value?: string;
  defaultValue?: string;
  masked?: boolean;
  disabled?: boolean;
  groups?: number;
  accessibilityLabel?: string;
  onChange?: (e: { value: string }) => void;
  onComplete?: (e: { value: string }) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  ref?: OtpInputRef | ((ref: OtpInputRef) => void);
  cellClass?: string;
  cellStyle?: StyleProp<ViewStyle>;
  groupClass?: string;
  groupStyle?: StyleProp<ViewStyle>;
  caretClass?: string;
  caretStyle?: StyleProp<ViewStyle>;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const OtpInput: (props: OtpInputProps) => YNode;

export interface TreeProps extends ComponentHostProps {
  invalid?: boolean;
  items?: (TreeItem)[];
  expanded?: (string)[];
  defaultExpanded?: (string)[];
  selected?: string | null;
  defaultSelected?: string;
  disabled?: boolean;
  reveal?: boolean;
  accessibilityLabel?: string;
  listClass?: string;
  listStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  renderItem?: (a0: TreeEntry) => JSX.Element;
  row?: (a0: TreeRow) => JSX.Element;
  estimatedSize?: number;
  empty?: JSX.Element;
  listRef?: YNode | null;
  onExpandedChange?: (e: { expanded: (string)[] }) => void;
  onSelectedChange?: (e: { selected: string }) => void;
  onExpand?: (e: { id: string }) => void;
  onCollapse?: (e: { id: string }) => void;
  onAction?: (e: { id: string }) => void;
  ref?: TreeRef | ((ref: TreeRef) => void);
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Tree: (props: TreeProps) => YNode;

export interface CarouselItemProps extends ComponentHostProps {
  children?: JSX.Element;
  accessibilityLabel?: string;
  tooltip?: JSX.Element;
}
export declare const CarouselItem: (props: CarouselItemProps) => YNode;

export interface CarouselPreviousProps extends ComponentHostProps {
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const CarouselPrevious: (props: CarouselPreviousProps) => YNode;

export interface CarouselNextProps extends ComponentHostProps {
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const CarouselNext: (props: CarouselNextProps) => YNode;

export interface CarouselPaginationProps extends ComponentHostProps {
  indicatorClass?: string;
  indicatorStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const CarouselPagination: (props: CarouselPaginationProps) => YNode;

export interface CarouselPaginationItemProps extends ComponentHostProps {
  index?: number;
  hitSlop?: number | Partial<Edges>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const CarouselPaginationItem: (props: CarouselPaginationItemProps) => YNode;

export interface CarouselProps extends ComponentHostProps {
  index?: number;
  defaultIndex?: number;
  axis?: Axis;
  looping?: boolean;
  onChange?: (e: { index: number }) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Carousel: (props: CarouselProps) => YNode;

export interface CarouselContentProps extends ComponentHostProps {
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  offsetValues?: CoreAnimatedXY;
}
export declare const CarouselContent: (props: CarouselContentProps) => YNode;

export interface ScrollbarProps extends ComponentHostProps {
  scroll?: ViewRef | null;
  axis?: "horizontal" | "vertical";
  mode?: ScrollbarMode;
  motion?: ScrollbarMotion;
  minThumbLength?: number;
  thumbClass?: string;
  thumbStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
export declare const Scrollbar: (props: ScrollbarProps) => YNode;

export interface MenuItemProps extends ComponentHostProps {
  onSelect?: () => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
  checked?: boolean | null;
  role?: "menuitem" | "menuitemcheckbox" | "menuitemradio";
  indicator?: JSX.Element;
  indicatorClass?: string;
  indicatorStyle?: StyleProp<ViewStyle>;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const MenuItem: (props: MenuItemProps) => YNode;

export interface ContextMenuProps extends ComponentHostProps {
  open?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  onPosition?: (a0: CoreOverlayPosition) => void;
  disabled?: boolean;
  presentation?: number;
  offset?: number;
  margin?: number;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  popupStartingClass?: string;
  popupStartingStyle?: StyleProp<ViewStyle>;
  popupEndingClass?: string;
  popupEndingStyle?: StyleProp<ViewStyle>;
  backdropClass?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  trigger?: JSX.Element;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ContextMenu: (props: ContextMenuProps) => YNode;

export interface PopoverProps extends ComponentHostProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  onPosition?: (a0: CoreOverlayPosition) => void;
  disabled?: boolean;
  onPress?: boolean;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  closeOnEscape?: boolean;
  closeOnPressOutside?: boolean;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  popupStartingClass?: string;
  popupStartingStyle?: StyleProp<ViewStyle>;
  popupEndingClass?: string;
  popupEndingStyle?: StyleProp<ViewStyle>;
  trigger?: JSX.Element;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Popover: (props: PopoverProps) => YNode;

export interface MenuProps extends ComponentHostProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  onPosition?: (a0: CoreOverlayPosition) => void;
  presentation?: number;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  popupStartingClass?: string;
  popupStartingStyle?: StyleProp<ViewStyle>;
  popupEndingClass?: string;
  popupEndingStyle?: StyleProp<ViewStyle>;
  backdropClass?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  trigger?: JSX.Element;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Menu: (props: MenuProps) => YNode;

export interface HoverCardProps extends ComponentHostProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onPosition?: (a0: CoreOverlayPosition) => void;
  openDelay?: number;
  closeDelay?: number;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  popupStartingClass?: string;
  popupStartingStyle?: StyleProp<ViewStyle>;
  popupEndingClass?: string;
  popupEndingStyle?: StyleProp<ViewStyle>;
  trigger?: JSX.Element;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const HoverCard: (props: HoverCardProps) => YNode;

export interface SelectProps extends ComponentHostProps {
  ref?: YNode | ((node: YNode) => void);
  labelledBy?: (YNode | null)[];
  invalid?: boolean;
  items?: (SelectItem)[];
  value?: string | null;
  defaultValue?: string;
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchAccessibilityLabel?: string;
  cleanable?: boolean;
  presentation?: number;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  rootClass?: string;
  rootStyle?: StyleProp<ViewStyle>;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  startingClass?: string;
  startingStyle?: StyleProp<ViewStyle>;
  endingClass?: string;
  endingStyle?: StyleProp<ViewStyle>;
  backdropClass?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  listClass?: string;
  listStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  groupClass?: string;
  groupStyle?: StyleProp<ViewStyle>;
  searchClass?: string;
  searchStyle?: StyleProp<ViewStyle>;
  clearButtonClass?: string;
  clearButtonStyle?: StyleProp<ViewStyle>;
  clearButton?: JSX.Element;
  clearButtonAccessibilityLabel?: string;
  trigger?: JSX.Element;
  empty?: JSX.Element;
  renderItem?: (a0: SelectEntry) => JSX.Element;
  renderGroup?: (a0: SelectGroup) => JSX.Element;
  onChange?: (e: { value: string | null }) => void;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Select: (props: SelectProps) => YNode;

export interface CalendarProps extends ComponentHostProps {
  invalid?: boolean;
  value?: DatePickerValue;
  defaultValue?: DatePickerValue;
  range?: boolean;
  numberOfMonths?: number;
  firstDayOfWeek?: number;
  disabledMatcher?: number[] | { before?: string | null; after?: string | null } | { from?: string | null; to?: string | null } | ((date: string) => boolean);
  yearRange?: [number, number];
  previousAccessibilityLabel?: string;
  nextAccessibilityLabel?: string;
  headerClass?: string;
  headerStyle?: StyleProp<ViewStyle>;
  bodyClass?: string;
  bodyStyle?: StyleProp<ViewStyle>;
  monthClass?: string;
  monthStyle?: StyleProp<ViewStyle>;
  rowClass?: string;
  rowStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  renderItem?: (a0: CalendarEntry) => JSX.Element;
  onChange?: (e: { value: DatePickerValue }) => void;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Calendar: (props: CalendarProps) => YNode;

export interface TimeFieldProps extends ComponentHostProps {
  invalid?: boolean;
  value?: string;
  defaultValue?: string;
  precision?: TimePrecision;
  hourCycle?: HourCycle;
  disabled?: boolean;
  accessibilityLabel?: string;
  segmentClass?: string;
  segmentStyle?: StyleProp<ViewStyle>;
  separatorClass?: string;
  separatorStyle?: StyleProp<ViewStyle>;
  renderSegment?: (a0: TimeFieldSegmentEntry) => JSX.Element;
  onChange?: (e: { value: string }) => void;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const TimeField: (props: TimeFieldProps) => YNode;

export interface DatePickerProps extends ComponentHostProps {
  invalid?: boolean;
  value?: DatePickerValue;
  defaultValue?: DatePickerValue;
  range?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  dateFormat?: string;
  timePrecision?: TimePrecision;
  hourCycle?: HourCycle;
  defaultTime?: string;
  cleanable?: boolean;
  presets?: readonly { label: string; value: DatePickerValue }[];
  numberOfMonths?: number;
  firstDayOfWeek?: number;
  disabledMatcher?: number[] | { before?: string | null; after?: string | null } | { from?: string | null; to?: string | null } | ((date: string) => boolean);
  yearRange?: [number, number];
  previousAccessibilityLabel?: string;
  nextAccessibilityLabel?: string;
  headerClass?: string;
  headerStyle?: StyleProp<ViewStyle>;
  bodyClass?: string;
  bodyStyle?: StyleProp<ViewStyle>;
  monthClass?: string;
  monthStyle?: StyleProp<ViewStyle>;
  rowClass?: string;
  rowStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  renderItem?: (a0: CalendarEntry) => JSX.Element;
  presentation?: number;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  rootClass?: string;
  rootStyle?: StyleProp<ViewStyle>;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  startingClass?: string;
  startingStyle?: StyleProp<ViewStyle>;
  endingClass?: string;
  endingStyle?: StyleProp<ViewStyle>;
  backdropClass?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  contentClass?: string;
  contentStyle?: StyleProp<ViewStyle>;
  presetsClass?: string;
  presetsStyle?: StyleProp<ViewStyle>;
  presetClass?: string;
  presetStyle?: StyleProp<ViewStyle>;
  calendarClass?: string;
  calendarStyle?: StyleProp<ViewStyle>;
  timeClass?: string;
  timeStyle?: StyleProp<ViewStyle>;
  timeLabel?: JSX.Element;
  timeFieldClass?: string;
  timeFieldStyle?: StyleProp<ViewStyle>;
  segmentStyle?: StyleProp<ViewStyle>;
  timeAccessibilityLabel?: string;
  segmentClass?: string;
  separatorClass?: string;
  separatorStyle?: StyleProp<ViewStyle>;
  renderSegment?: (a0: TimeFieldSegmentEntry) => JSX.Element;
  clearButtonClass?: string;
  clearButtonStyle?: StyleProp<ViewStyle>;
  clearButton?: JSX.Element;
  clearButtonAccessibilityLabel?: string;
  trigger?: JSX.Element;
  onChange?: (e: { value: DatePickerValue }) => void;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const DatePicker: (props: DatePickerProps) => YNode;

export interface ColorPickerProps extends ComponentHostProps {
  invalid?: boolean;
  value?: string;
  defaultValue?: string;
  format?: ColorFormat;
  alpha?: boolean;
  disabled?: boolean;
  onChange?: (e: { value: string; formatted: string }) => void;
  onChangeEnd?: (e: { value: string; formatted: string }) => void;
  children?: JSX.Element;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ColorPicker: (props: ColorPickerProps) => YNode;

export interface ColorAreaProps extends ComponentHostProps {
  invalid?: boolean;
  disabled?: boolean;
  panelClass?: string;
  panelStyle?: StyleProp<ViewStyle>;
  thumbClass?: string;
  thumbStyle?: StyleProp<ViewStyle>;
  fillThumb?: boolean;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ColorArea: (props: ColorAreaProps) => YNode;

export interface ColorSliderProps extends ComponentHostProps {
  invalid?: boolean;
  colorSpace?: ColorSpace;
  channel?: ColorChannel;
  axis?: Axis;
  disabled?: boolean;
  trackClass?: string;
  trackStyle?: StyleProp<ViewStyle>;
  thumbClass?: string;
  thumbStyle?: StyleProp<ViewStyle>;
  fillThumb?: boolean;
  checkerboardColor?: string;
  checkerboardSize?: number;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ColorSlider: (props: ColorSliderProps) => YNode;

export interface ColorFieldProps extends ComponentHostProps {
  invalid?: boolean;
  channel?: ColorChannel;
  colorSpace?: ColorSpace;
  format?: ColorFormat;
  digits?: boolean;
  disabled?: boolean;
  placeholder?: string;
  letter?: string;
  accessibilityLabel?: string;
}
export declare const ColorField: (props: ColorFieldProps) => YNode;

export interface ColorSwatchProps extends ComponentHostProps {
  color?: string;
  checkerboardColor?: string;
  checkerboardSize?: number;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ColorSwatch: (props: ColorSwatchProps) => YNode;

export interface ColorEyeDropperProps extends ComponentHostProps {
  invalid?: boolean;
  disabled?: boolean;
  onPick?: (e: { color: string }) => void;
  children?: JSX.Element;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const ColorEyeDropper: (props: ColorEyeDropperProps) => YNode;

export interface CommandProps extends ComponentHostProps {
  items?: (CommandItem)[];
  query?: string;
  defaultQuery?: string;
  searchable?: boolean;
  filterable?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  expandOnSearch?: boolean;
  expandedClass?: string;
  expandedStyle?: StyleProp<ViewStyle>;
  loading?: boolean;
  pending?: JSX.Element;
  error?: string;
  renderError?: (a0: string) => JSX.Element;
  inputSource?: string;
  keepInputSource?: boolean;
  separator?: boolean;
  searchAccessibilityLabel?: string;
  ref?: CommandRef | ((ref: CommandRef) => void);
  searchBarClass?: string;
  searchBarStyle?: StyleProp<ViewStyle>;
  searchClass?: string;
  searchStyle?: StyleProp<ViewStyle>;
  listClass?: string;
  listStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  groupClass?: string;
  groupStyle?: StyleProp<ViewStyle>;
  separatorClass?: string;
  separatorStyle?: StyleProp<ViewStyle>;
  header?: JSX.Element;
  footer?: JSX.Element;
  empty?: JSX.Element;
  searchPrefix?: JSX.Element;
  searchSuffix?: JSX.Element;
  renderItem?: (a0: CommandEntry) => JSX.Element;
  renderGroup?: (a0: CommandGroup) => JSX.Element;
  onSelect?: (e: { id: string }) => void;
  onHighlightChange?: (e: { highlighted: string | null }) => void;
  onQueryChange?: (e: { query: string }) => void;
  onCancel?: () => void;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Command: (props: CommandProps) => YNode;

export interface ComboboxProps extends ComponentHostProps {
  invalid?: boolean;
  items?: (SelectItem)[];
  multiple?: boolean;
  value?: readonly string[];
  defaultValue?: (string)[];
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  query?: string;
  defaultQuery?: string;
  placeholder?: string;
  cleanable?: boolean;
  presentation?: number;
  placement?: Placement;
  align?: Align;
  offset?: number;
  margin?: number;
  inputClass?: string;
  inputStyle?: StyleProp<ViewStyle>;
  popupClass?: string;
  popupStyle?: StyleProp<ViewStyle>;
  startingClass?: string;
  startingStyle?: StyleProp<ViewStyle>;
  endingClass?: string;
  endingStyle?: StyleProp<ViewStyle>;
  backdropClass?: string;
  backdropStyle?: StyleProp<ViewStyle>;
  listClass?: string;
  listStyle?: StyleProp<ViewStyle>;
  itemClass?: string;
  itemStyle?: StyleProp<ViewStyle>;
  groupClass?: string;
  groupStyle?: StyleProp<ViewStyle>;
  footerClass?: string;
  footerStyle?: StyleProp<ViewStyle>;
  clearButtonClass?: string;
  clearButtonStyle?: StyleProp<ViewStyle>;
  clearButton?: JSX.Element;
  clearButtonAccessibilityLabel?: string;
  prefix?: JSX.Element;
  suffix?: JSX.Element;
  triggerButton?: JSX.Element;
  triggerButtonClass?: string;
  triggerButtonStyle?: StyleProp<ViewStyle>;
  empty?: JSX.Element;
  footer?: JSX.Element;
  renderItem?: (a0: SelectEntry) => JSX.Element;
  renderGroup?: (a0: SelectGroup) => JSX.Element;
  onChange?: (e: { value: (string)[] }) => void;
  onConfirm?: (e: { value: (string)[] }) => void;
  onQueryChange?: (e: { query: string }) => void;
  onOpenChange?: (e: { open: boolean; reason: OpenChangeReason }) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  accessibilityLabel?: string;
  onLayout?: (e: { bounds: Bounds }) => void;
  tooltip?: JSX.Element;
}
export declare const Combobox: (props: ComboboxProps) => YNode;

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

