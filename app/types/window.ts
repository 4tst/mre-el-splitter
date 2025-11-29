import { v7 as uuidv7 } from "uuid";

export interface Option<T = unknown> {
  id?: string;
  icon?: any;
  label: string;
  value?: T;
  children?: Option<T>[];
  [key: string]: any;
}

export type LayoutDirection = "horizontal" | "vertical";
export type SplitterType = "splitter" | "splitter-panel";
export interface WindowOption<T = any> extends Option<T> {
  layout?: LayoutDirection;
  type: SplitterType | undefined;
  children: WindowOption<T>[];
  attrs?: Record<string, any>;
  id: string;
  parentId?: string;
}

export class WindowSplitter<T = any> {
  public readonly root: WindowOption<T>;
  private currentWindowId?: string;
  private readonly idWindowMap: Record<string, WindowOption<T>> = {};
  constructor(root: WindowOption<T>) {
    this.root = root;
    this.manage(root);
  }

  public get() {
    return JSON.parse(JSON.stringify(this.root)) as WindowOption<T>;
  }

  public manage(w: WindowOption<T>) {
    this.idWindowMap[w.id!] = w;
  }

  public load(v: any, w: WindowOption<any>) {
    switch (w.type) {
      case "splitter-panel":
        w.value = v;
        break;
      default:
        break;
    }
  }

  getWindowById(id: string) {
    return this.idWindowMap[id];
  }

  newWindowOption(
    type: SplitterType,
    opts?: Partial<WindowOption<T>>
  ): WindowOption<T> {
    const inst = {
      label: "",
      id: uuidv7(),
      type,
      children: [],
      ...opts,
    };
    this.manage(inst);
    return inst;
  }

  public focusWindow(id: string) {
    this.currentWindowId = id;
    console.log("focus window", id);
  }

  public get currentWindow() {
    if (this.currentWindowId === undefined) {
      return undefined;
    }
    return this.idWindowMap[this.currentWindowId];
  }

  public splitWindow(layout: LayoutDirection, w?: WindowOption<any>) {
    w = (w ?? this.currentWindow) as WindowOption<any>;
    if (!w) {
      throw new Error(`no window focused`);
    }
    if (!w.children) {
      w.children = [];
    }
    if (w.children.length !== 0) {
      console.warn("splitted, ignore");
      return w.children;
    }
    let container: WindowOption<any>;
    switch (w.type) {
      case "splitter":
        container = w;
        container.children!.splice(
          0,
          0,
          this.newWindowOption("splitter-panel", { parentId: w.id })
        );
        container.children!.splice(
          0,
          0,
          this.newWindowOption("splitter-panel", { parentId: w.id })
        );
        break;
      case "splitter-panel":
        container = this.newWindowOption("splitter");
        w.children.splice(0, 0, container);
        let oldValue = undefined;
        if (w.value) {
          oldValue = w.value;
          w.value = undefined;
        }
        this.splitWindow(layout, container);
        container.children!.at(0)!.value = oldValue;
        break;
      default:
        console.warn(w);
        throw new Error(`unsupported window type: ${w.type}`);
        break;
    }
    container.layout = layout;
    return container.children!;
  }

  public closeWindow(w?: WindowOption<any>) {
    w = w ?? this.currentWindow;
    if (!w) {
      console.warn("nothing to close");
      return;
    }
    if (!w.parentId) {
      console.warn("root window already", w);
      return;
    }
    const parent = this.getWindowById(w.parentId);
    if (!parent) {
      console.error(
        "can not find parent window of",
        w,
        this.root,
        this.idWindowMap
      );
      return;
    }
    const index = parent.children.indexOf(w);
    if (index < 0) {
      console.warn(w, "is not child of", parent);
      return;
    }
    parent.children.splice(index, 1);
    if (parent.children.length === 0) {
      console.warn("parent window", parent, "is empty");
    }
  }
}
