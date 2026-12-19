var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { app, BrowserWindow, Menu } from "electron";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
const __dirname$2 = path.dirname(fileURLToPath(import.meta.url));
const icon = () => path.join(process.env.VITE_PUBLIC, "icon.png");
const preload = path.join(__dirname$2, "preload.mjs");
class WindowManager {
  constructor(windowConfigs) {
    __publicField(this, "windowConfigs");
    this.windowConfigs = windowConfigs;
  }
  createWindow(name) {
    var _a, _b;
    const win = this.makeWindow(this.windowConfigs[name].options);
    this.loadView(win, name);
    (_b = (_a = this.windowConfigs[name]).afterCreate) == null ? void 0 : _b.call(_a, win, this.windowConfigs);
    this.windowConfigs[name].window = win;
    win.on("closed", () => {
      this.windowConfigs[name].window = win;
    });
  }
  loadView(win, view, query = {}) {
    const search = new URLSearchParams({ view, ...query }).toString();
    if (VITE_DEV_SERVER_URL) {
      win.loadURL(`${VITE_DEV_SERVER_URL}?${search}`);
    } else {
      win.loadFile(path.join(RENDERER_DIST, "index.html"), {
        query: { view, ...query }
      });
    }
  }
  makeWindow(options) {
    const isDevPlan = !app.isPackaged;
    const win = new BrowserWindow({
      autoHideMenuBar: true,
      icon: icon(),
      ...options,
      webPreferences: {
        preload,
        devTools: isDevPlan,
        ...options.webPreferences,
        ...isDevPlan ? {} : { devTools: false }
      }
    });
    win.webContents.on("before-input-event", (event, input) => {
      if (input.control && input.shift && input.key.toLowerCase() === "i" && isDevPlan) {
        win.webContents.toggleDevTools();
        event.preventDefault();
      }
      if (input.control && input.shift && input.key.toLowerCase() === "r" && isDevPlan) {
        win.webContents.reload();
        event.preventDefault();
      }
    });
    return win;
  }
  maximizeAndShow(win) {
    win.once("ready-to-show", () => {
      win.maximize();
      win.show();
    });
  }
}
let windowManager;
const desktopMinSize = process.platform !== "linux" ? { minHeight: 800, minWidth: 1200 } : {};
const appWindowConfigs = {
  splash: {
    window: null,
    options: {
      title: "Grader Splash",
      titleBarStyle: "hidden",
      frame: false,
      height: 400,
      width: 750
    },
    afterCreate: (win) => {
      win.webContents.on("did-finish-load", () => {
        setTimeout(() => {
          win.close();
          windowManager.createWindow("updater");
        }, 5e3);
      });
    }
  },
  updater: {
    window: null,
    options: {
      title: "Grader Updater",
      titleBarStyle: "hidden",
      frame: false,
      height: 700,
      width: 400
    }
  },
  main: {
    options: {
      title: "Grader",
      ...desktopMinSize
    },
    window: null,
    afterCreate: () => {
    }
  }
};
Menu.setApplicationMenu(null);
windowManager = new WindowManager(appWindowConfigs);
const windowManager$1 = windowManager;
createRequire(import.meta.url);
const __dirname$1 = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname$1, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    windowManager$1.createWindow("main");
  }
});
app.whenReady().then(() => {
  windowManager$1.createWindow("splash");
});
export {
  MAIN_DIST,
  RENDERER_DIST,
  VITE_DEV_SERVER_URL
};
