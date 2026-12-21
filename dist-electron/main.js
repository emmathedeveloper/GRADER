var _1 = Object.defineProperty;
var Bm = (e) => {
  throw TypeError(e);
};
var E1 = (e, t, r) => t in e ? _1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var he = (e, t, r) => E1(e, typeof t != "symbol" ? t + "" : t, r), Hl = (e, t, r) => t.has(e) || Bm("Cannot " + r);
var K = (e, t, r) => (Hl(e, t, "read from private field"), r ? r.call(e) : t.get(e)), tt = (e, t, r) => t.has(e) ? Bm("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), xe = (e, t, r, n) => (Hl(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), H = (e, t, r) => (Hl(e, t, "access private method"), r);
import Vr, { app as hs, BrowserWindow as Rf, ipcMain as Cr, Menu as w1 } from "electron";
import { fileURLToPath as iv } from "node:url";
import ue from "node:path";
import Se from "path";
import Bo from "child_process";
import qn from "os";
import Zt from "fs";
import zc from "util";
import Wc from "events";
import sv from "http";
import b1 from "https";
import S1 from "constants";
import Ho from "stream";
import ov from "assert";
import Go from "crypto";
import av from "tty";
import Bn from "url";
import cv from "zlib";
import Fe from "node:process";
import { Buffer as Gl } from "node:buffer";
import { promisify as ht, isDeepStrictEqual as zl } from "node:util";
import ie from "node:fs";
import qs from "node:crypto";
import lv from "node:os";
import "node:events";
import "node:stream";
const P1 = ue.dirname(iv(import.meta.url)), T1 = () => ue.join(process.env.VITE_PUBLIC, "icon.png"), A1 = ue.join(P1, "preload.mjs");
class uv {
  constructor(t) {
    he(this, "windowConfigs");
    this.windowConfigs = t;
  }
  createWindow(t) {
    var n, i;
    const r = this.makeWindow(this.windowConfigs[t].options);
    this.loadView(r, t), (i = (n = this.windowConfigs[t]).afterCreate) == null || i.call(n, r, this.windowConfigs), this.windowConfigs[t].window = r, r.on("closed", () => {
      this.windowConfigs[t].window = null;
    });
  }
  loadView(t, r, n = {}) {
    const i = new URLSearchParams({ view: r, ...n }).toString();
    Id ? t.loadURL(`${Id}?${i}`) : t.loadFile(ue.join(ES, "index.html"), {
      query: { view: r, ...n }
    });
  }
  makeWindow(t) {
    const r = !hs.isPackaged, n = new Rf({
      autoHideMenuBar: !0,
      ...hs.isPackaged ? {} : { icon: T1() },
      ...t,
      webPreferences: {
        preload: A1,
        devTools: r,
        ...t.webPreferences,
        ...r ? {} : { devTools: !1 }
      }
    });
    return n.webContents.on("before-input-event", (i, s) => {
      s.control && s.shift && s.key.toLowerCase() === "i" && r && (n.webContents.toggleDevTools(), i.preventDefault()), s.control && s.shift && s.key.toLowerCase() === "r" && r && (n.webContents.reload(), i.preventDefault());
    }), n;
  }
  static maximizeAndShow(t) {
    t.once("ready-to-show", () => {
      t.maximize(), t.show();
    });
  }
  registerIPC() {
    Cr.on("goto-window", (t, { name: r, closeSender: n }) => {
      if (this.createWindow(r), n) {
        const i = Rf.fromWebContents(t.sender);
        i && i.close();
      }
    });
  }
}
let Cd;
const O1 = process.platform !== "linux" ? { minHeight: 800, minWidth: 1200 } : {}, R1 = {
  splash: {
    window: null,
    options: {
      title: "Grader Splash",
      titleBarStyle: "hidden",
      frame: !1,
      height: 400,
      width: 750
    },
    afterCreate: (e) => {
      e.webContents.on("did-finish-load", () => {
        setTimeout(() => {
          e.close(), Cd.createWindow("updater");
        }, 5e3);
      });
    }
  },
  updater: {
    window: null,
    options: {
      title: "Grader Updater",
      titleBarStyle: "hidden",
      frame: !1,
      height: 700,
      width: 400
    }
  },
  main: {
    options: {
      title: "Grader",
      ...O1
    },
    window: null,
    afterCreate: (e) => {
      uv.maximizeAndShow(e);
    }
  }
};
w1.setApplicationMenu(null);
Cd = new uv(R1);
const Xr = Cd;
var Dt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Dd(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ic = { exports: {} }, Wl = { exports: {} }, Hm;
function fv() {
  return Hm || (Hm = 1, function(e) {
    let t = {};
    try {
      t = require("electron");
    } catch {
    }
    t.ipcRenderer && r(t), e.exports = r;
    function r({ contextBridge: n, ipcRenderer: i }) {
      if (!i)
        return;
      i.on("__ELECTRON_LOG_IPC__", (o, a) => {
        window.postMessage({ cmd: "message", ...a });
      }), i.invoke("__ELECTRON_LOG__", { cmd: "getOptions" }).catch((o) => console.error(new Error(
        `electron-log isn't initialized in the main process. Please call log.initialize() before. ${o.message}`
      )));
      const s = {
        sendToMain(o) {
          try {
            i.send("__ELECTRON_LOG__", o);
          } catch (a) {
            console.error("electronLog.sendToMain ", a, "data:", o), i.send("__ELECTRON_LOG__", {
              cmd: "errorHandler",
              error: { message: a == null ? void 0 : a.message, stack: a == null ? void 0 : a.stack },
              errorName: "sendToMain"
            });
          }
        },
        log(...o) {
          s.sendToMain({ data: o, level: "info" });
        }
      };
      for (const o of ["error", "warn", "info", "verbose", "debug", "silly"])
        s[o] = (...a) => s.sendToMain({
          data: a,
          level: o
        });
      if (n && process.contextIsolated)
        try {
          n.exposeInMainWorld("__electronLog", s);
        } catch {
        }
      typeof window == "object" ? window.__electronLog = s : __electronLog = s;
    }
  }(Wl)), Wl.exports;
}
var Kl = { exports: {} }, Yl, Gm;
function N1() {
  if (Gm) return Yl;
  Gm = 1, Yl = e;
  function e(t) {
    return Object.defineProperties(r, {
      defaultLabel: { value: "", writable: !0 },
      labelPadding: { value: !0, writable: !0 },
      maxLabelLength: { value: 0, writable: !0 },
      labelLength: {
        get() {
          switch (typeof r.labelPadding) {
            case "boolean":
              return r.labelPadding ? r.maxLabelLength : 0;
            case "number":
              return r.labelPadding;
            default:
              return 0;
          }
        }
      }
    });
    function r(n) {
      r.maxLabelLength = Math.max(r.maxLabelLength, n.length);
      const i = {};
      for (const s of t.levels)
        i[s] = (...o) => t.logData(o, { level: s, scope: n });
      return i.log = i.info, i;
    }
  }
  return Yl;
}
var Xl, zm;
function I1() {
  if (zm) return Xl;
  zm = 1;
  class e {
    constructor({ processMessage: r }) {
      this.processMessage = r, this.buffer = [], this.enabled = !1, this.begin = this.begin.bind(this), this.commit = this.commit.bind(this), this.reject = this.reject.bind(this);
    }
    addMessage(r) {
      this.buffer.push(r);
    }
    begin() {
      this.enabled = [];
    }
    commit() {
      this.enabled = !1, this.buffer.forEach((r) => this.processMessage(r)), this.buffer = [];
    }
    reject() {
      this.enabled = !1, this.buffer = [];
    }
  }
  return Xl = e, Xl;
}
var Jl, Wm;
function dv() {
  if (Wm) return Jl;
  Wm = 1;
  const e = N1(), t = I1(), n = class n {
    constructor({
      allowUnknownLevel: s = !1,
      dependencies: o = {},
      errorHandler: a,
      eventLogger: c,
      initializeFn: u,
      isDev: l = !1,
      levels: f = ["error", "warn", "info", "verbose", "debug", "silly"],
      logId: h,
      transportFactories: p = {},
      variables: v
    } = {}) {
      he(this, "dependencies", {});
      he(this, "errorHandler", null);
      he(this, "eventLogger", null);
      he(this, "functions", {});
      he(this, "hooks", []);
      he(this, "isDev", !1);
      he(this, "levels", null);
      he(this, "logId", null);
      he(this, "scope", null);
      he(this, "transports", {});
      he(this, "variables", {});
      this.addLevel = this.addLevel.bind(this), this.create = this.create.bind(this), this.initialize = this.initialize.bind(this), this.logData = this.logData.bind(this), this.processMessage = this.processMessage.bind(this), this.allowUnknownLevel = s, this.buffering = new t(this), this.dependencies = o, this.initializeFn = u, this.isDev = l, this.levels = f, this.logId = h, this.scope = e(this), this.transportFactories = p, this.variables = v || {};
      for (const g of this.levels)
        this.addLevel(g, !1);
      this.log = this.info, this.functions.log = this.log, this.errorHandler = a, a == null || a.setOptions({ ...o, logFn: this.error }), this.eventLogger = c, c == null || c.setOptions({ ...o, logger: this });
      for (const [g, y] of Object.entries(p))
        this.transports[g] = y(this, o);
      n.instances[h] = this;
    }
    static getInstance({ logId: s }) {
      return this.instances[s] || this.instances.default;
    }
    addLevel(s, o = this.levels.length) {
      o !== !1 && this.levels.splice(o, 0, s), this[s] = (...a) => this.logData(a, { level: s }), this.functions[s] = this[s];
    }
    catchErrors(s) {
      return this.processMessage(
        {
          data: ["log.catchErrors is deprecated. Use log.errorHandler instead"],
          level: "warn"
        },
        { transports: ["console"] }
      ), this.errorHandler.startCatching(s);
    }
    create(s) {
      return typeof s == "string" && (s = { logId: s }), new n({
        dependencies: this.dependencies,
        errorHandler: this.errorHandler,
        initializeFn: this.initializeFn,
        isDev: this.isDev,
        transportFactories: this.transportFactories,
        variables: { ...this.variables },
        ...s
      });
    }
    compareLevels(s, o, a = this.levels) {
      const c = a.indexOf(s), u = a.indexOf(o);
      return u === -1 || c === -1 ? !0 : u <= c;
    }
    initialize(s = {}) {
      this.initializeFn({ logger: this, ...this.dependencies, ...s });
    }
    logData(s, o = {}) {
      this.buffering.enabled ? this.buffering.addMessage({ data: s, date: /* @__PURE__ */ new Date(), ...o }) : this.processMessage({ data: s, ...o });
    }
    processMessage(s, { transports: o = this.transports } = {}) {
      if (s.cmd === "errorHandler") {
        this.errorHandler.handle(s.error, {
          errorName: s.errorName,
          processType: "renderer",
          showDialog: !!s.showDialog
        });
        return;
      }
      let a = s.level;
      this.allowUnknownLevel || (a = this.levels.includes(s.level) ? s.level : "info");
      const c = {
        date: /* @__PURE__ */ new Date(),
        logId: this.logId,
        ...s,
        level: a,
        variables: {
          ...this.variables,
          ...s.variables
        }
      };
      for (const [u, l] of this.transportEntries(o))
        if (!(typeof l != "function" || l.level === !1) && this.compareLevels(l.level, s.level))
          try {
            const f = this.hooks.reduce((h, p) => h && p(h, l, u), c);
            f && l({ ...f, data: [...f.data] });
          } catch (f) {
            this.processInternalErrorFn(f);
          }
    }
    processInternalErrorFn(s) {
    }
    transportEntries(s = this.transports) {
      return (Array.isArray(s) ? s : Object.entries(s)).map((a) => {
        switch (typeof a) {
          case "string":
            return this.transports[a] ? [a, this.transports[a]] : null;
          case "function":
            return [a.name, a];
          default:
            return Array.isArray(a) ? a : null;
        }
      }).filter(Boolean);
    }
  };
  he(n, "instances", {});
  let r = n;
  return Jl = r, Jl;
}
var Ql, Km;
function C1() {
  if (Km) return Ql;
  Km = 1;
  const e = console.error;
  class t {
    constructor({ logFn: n = null } = {}) {
      he(this, "logFn", null);
      he(this, "onError", null);
      he(this, "showDialog", !1);
      he(this, "preventDefault", !0);
      this.handleError = this.handleError.bind(this), this.handleRejection = this.handleRejection.bind(this), this.startCatching = this.startCatching.bind(this), this.logFn = n;
    }
    handle(n, {
      logFn: i = this.logFn,
      errorName: s = "",
      onError: o = this.onError,
      showDialog: a = this.showDialog
    } = {}) {
      try {
        (o == null ? void 0 : o({ error: n, errorName: s, processType: "renderer" })) !== !1 && i({ error: n, errorName: s, showDialog: a });
      } catch {
        e(n);
      }
    }
    setOptions({ logFn: n, onError: i, preventDefault: s, showDialog: o }) {
      typeof n == "function" && (this.logFn = n), typeof i == "function" && (this.onError = i), typeof s == "boolean" && (this.preventDefault = s), typeof o == "boolean" && (this.showDialog = o);
    }
    startCatching({ onError: n, showDialog: i } = {}) {
      this.isActive || (this.isActive = !0, this.setOptions({ onError: n, showDialog: i }), window.addEventListener("error", (s) => {
        var o;
        this.preventDefault && ((o = s.preventDefault) == null || o.call(s)), this.handleError(s.error || s);
      }), window.addEventListener("unhandledrejection", (s) => {
        var o;
        this.preventDefault && ((o = s.preventDefault) == null || o.call(s)), this.handleRejection(s.reason || s);
      }));
    }
    handleError(n) {
      this.handle(n, { errorName: "Unhandled" });
    }
    handleRejection(n) {
      const i = n instanceof Error ? n : new Error(JSON.stringify(n));
      this.handle(i, { errorName: "Unhandled rejection" });
    }
  }
  return Ql = t, Ql;
}
var Zl, Ym;
function wi() {
  if (Ym) return Zl;
  Ym = 1, Zl = { transform: e };
  function e({
    logger: t,
    message: r,
    transport: n,
    initialData: i = (r == null ? void 0 : r.data) || [],
    transforms: s = n == null ? void 0 : n.transforms
  }) {
    return s.reduce((o, a) => typeof a == "function" ? a({ data: o, logger: t, message: r, transport: n }) : o, i);
  }
  return Zl;
}
var eu, Xm;
function D1() {
  if (Xm) return eu;
  Xm = 1;
  const { transform: e } = wi();
  eu = r;
  const t = {
    error: console.error,
    warn: console.warn,
    info: console.info,
    verbose: console.info,
    debug: console.debug,
    silly: console.debug,
    log: console.log
  };
  function r(i) {
    return Object.assign(s, {
      format: "{h}:{i}:{s}.{ms}{scope} › {text}",
      transforms: [n],
      writeFn({ message: { level: o, data: a } }) {
        const c = t[o] || t.info;
        setTimeout(() => c(...a));
      }
    });
    function s(o) {
      s.writeFn({
        message: { ...o, data: e({ logger: i, message: o, transport: s }) }
      });
    }
  }
  function n({
    data: i = [],
    logger: s = {},
    message: o = {},
    transport: a = {}
  }) {
    if (typeof a.format == "function")
      return a.format({
        data: i,
        level: (o == null ? void 0 : o.level) || "info",
        logger: s,
        message: o,
        transport: a
      });
    if (typeof a.format != "string")
      return i;
    i.unshift(a.format), typeof i[1] == "string" && i[1].match(/%[1cdfiOos]/) && (i = [`${i[0]}${i[1]}`, ...i.slice(2)]);
    const c = o.date || /* @__PURE__ */ new Date();
    return i[0] = i[0].replace(/\{(\w+)}/g, (u, l) => {
      var f, h;
      switch (l) {
        case "level":
          return o.level;
        case "logId":
          return o.logId;
        case "scope": {
          const p = o.scope || ((f = s.scope) == null ? void 0 : f.defaultLabel);
          return p ? ` (${p})` : "";
        }
        case "text":
          return "";
        case "y":
          return c.getFullYear().toString(10);
        case "m":
          return (c.getMonth() + 1).toString(10).padStart(2, "0");
        case "d":
          return c.getDate().toString(10).padStart(2, "0");
        case "h":
          return c.getHours().toString(10).padStart(2, "0");
        case "i":
          return c.getMinutes().toString(10).padStart(2, "0");
        case "s":
          return c.getSeconds().toString(10).padStart(2, "0");
        case "ms":
          return c.getMilliseconds().toString(10).padStart(3, "0");
        case "iso":
          return c.toISOString();
        default:
          return ((h = o.variables) == null ? void 0 : h[l]) || u;
      }
    }).trim(), i;
  }
  return eu;
}
var tu, Jm;
function k1() {
  if (Jm) return tu;
  Jm = 1;
  const { transform: e } = wi();
  tu = r;
  const t = /* @__PURE__ */ new Set([Promise, WeakMap, WeakSet]);
  function r(s) {
    return Object.assign(o, {
      depth: 5,
      transforms: [i]
    });
    function o(a) {
      if (!window.__electronLog) {
        s.processMessage(
          {
            data: ["electron-log: logger isn't initialized in the main process"],
            level: "error"
          },
          { transports: ["console"] }
        );
        return;
      }
      try {
        const c = e({
          initialData: a,
          logger: s,
          message: a,
          transport: o
        });
        __electronLog.sendToMain(c);
      } catch (c) {
        s.transports.console({
          data: ["electronLog.transports.ipc", c, "data:", a.data],
          level: "error"
        });
      }
    }
  }
  function n(s) {
    return Object(s) !== s;
  }
  function i({
    data: s,
    depth: o,
    seen: a = /* @__PURE__ */ new WeakSet(),
    transport: c = {}
  } = {}) {
    const u = o || c.depth || 5;
    return a.has(s) ? "[Circular]" : u < 1 ? n(s) ? s : Array.isArray(s) ? "[Array]" : `[${typeof s}]` : ["function", "symbol"].includes(typeof s) ? s.toString() : n(s) ? s : t.has(s.constructor) ? `[${s.constructor.name}]` : Array.isArray(s) ? s.map((l) => i({
      data: l,
      depth: u - 1,
      seen: a
    })) : s instanceof Date ? s.toISOString() : s instanceof Error ? s.stack : s instanceof Map ? new Map(
      Array.from(s).map(([l, f]) => [
        i({ data: l, depth: u - 1, seen: a }),
        i({ data: f, depth: u - 1, seen: a })
      ])
    ) : s instanceof Set ? new Set(
      Array.from(s).map(
        (l) => i({ data: l, depth: u - 1, seen: a })
      )
    ) : (a.add(s), Object.fromEntries(
      Object.entries(s).map(
        ([l, f]) => [
          l,
          i({ data: f, depth: u - 1, seen: a })
        ]
      )
    ));
  }
  return tu;
}
var Qm;
function F1() {
  return Qm || (Qm = 1, function(e) {
    const t = dv(), r = C1(), n = D1(), i = k1();
    typeof process == "object" && process.type === "browser" && console.warn(
      "electron-log/renderer is loaded in the main process. It could cause unexpected behaviour."
    ), e.exports = s(), e.exports.Logger = t, e.exports.default = e.exports;
    function s() {
      const o = new t({
        allowUnknownLevel: !0,
        errorHandler: new r(),
        initializeFn: () => {
        },
        logId: "default",
        transportFactories: {
          console: n,
          ipc: i
        },
        variables: {
          processType: "renderer"
        }
      });
      return o.errorHandler.setOptions({
        logFn({ error: a, errorName: c, showDialog: u }) {
          o.transports.console({
            data: [c, a].filter(Boolean),
            level: "error"
          }), o.transports.ipc({
            cmd: "errorHandler",
            error: {
              cause: a == null ? void 0 : a.cause,
              code: a == null ? void 0 : a.code,
              name: a == null ? void 0 : a.name,
              message: a == null ? void 0 : a.message,
              stack: a == null ? void 0 : a.stack
            },
            errorName: c,
            logId: o.logId,
            showDialog: u
          });
        }
      }), typeof window == "object" && window.addEventListener("message", (a) => {
        const { cmd: c, logId: u, ...l } = a.data || {}, f = t.getInstance({ logId: u });
        c === "message" && f.processMessage(l, { transports: ["console"] });
      }), new Proxy(o, {
        get(a, c) {
          return typeof a[c] < "u" ? a[c] : (...u) => o.logData(u, { level: c });
        }
      });
    }
  }(Kl)), Kl.exports;
}
var ru, Zm;
function L1() {
  if (Zm) return ru;
  Zm = 1;
  const e = Zt, t = Se;
  ru = {
    findAndReadPackageJson: r,
    tryReadJsonAt: n
  };
  function r() {
    return n(o()) || n(s()) || n(process.resourcesPath, "app.asar") || n(process.resourcesPath, "app") || n(process.cwd()) || { name: void 0, version: void 0 };
  }
  function n(...a) {
    if (a[0])
      try {
        const c = t.join(...a), u = i("package.json", c);
        if (!u)
          return;
        const l = JSON.parse(e.readFileSync(u, "utf8")), f = (l == null ? void 0 : l.productName) || (l == null ? void 0 : l.name);
        return !f || f.toLowerCase() === "electron" ? void 0 : f ? { name: f, version: l == null ? void 0 : l.version } : void 0;
      } catch {
        return;
      }
  }
  function i(a, c) {
    let u = c;
    for (; ; ) {
      const l = t.parse(u), f = l.root, h = l.dir;
      if (e.existsSync(t.join(u, a)))
        return t.resolve(t.join(u, a));
      if (u === f)
        return null;
      u = h;
    }
  }
  function s() {
    const a = process.argv.filter((u) => u.indexOf("--user-data-dir=") === 0);
    return a.length === 0 || typeof a[0] != "string" ? null : a[0].replace("--user-data-dir=", "");
  }
  function o() {
    var a;
    try {
      return (a = require.main) == null ? void 0 : a.filename;
    } catch {
      return;
    }
  }
  return ru;
}
var nu, eg;
function hv() {
  if (eg) return nu;
  eg = 1;
  const e = Bo, t = qn, r = Se, n = L1();
  class i {
    constructor() {
      he(this, "appName");
      he(this, "appPackageJson");
      he(this, "platform", process.platform);
    }
    getAppLogPath(o = this.getAppName()) {
      return this.platform === "darwin" ? r.join(this.getSystemPathHome(), "Library/Logs", o) : r.join(this.getAppUserDataPath(o), "logs");
    }
    getAppName() {
      var a;
      const o = this.appName || ((a = this.getAppPackageJson()) == null ? void 0 : a.name);
      if (!o)
        throw new Error(
          "electron-log can't determine the app name. It tried these methods:\n1. Use `electron.app.name`\n2. Use productName or name from the nearest package.json`\nYou can also set it through log.transports.file.setAppName()"
        );
      return o;
    }
    /**
     * @private
     * @returns {undefined}
     */
    getAppPackageJson() {
      return typeof this.appPackageJson != "object" && (this.appPackageJson = n.findAndReadPackageJson()), this.appPackageJson;
    }
    getAppUserDataPath(o = this.getAppName()) {
      return o ? r.join(this.getSystemPathAppData(), o) : void 0;
    }
    getAppVersion() {
      var o;
      return (o = this.getAppPackageJson()) == null ? void 0 : o.version;
    }
    getElectronLogPath() {
      return this.getAppLogPath();
    }
    getMacOsVersion() {
      const o = Number(t.release().split(".")[0]);
      return o <= 19 ? `10.${o - 4}` : o - 9;
    }
    /**
     * @protected
     * @returns {string}
     */
    getOsVersion() {
      let o = t.type().replace("_", " "), a = t.release();
      return o === "Darwin" && (o = "macOS", a = this.getMacOsVersion()), `${o} ${a}`;
    }
    /**
     * @return {PathVariables}
     */
    getPathVariables() {
      const o = this.getAppName(), a = this.getAppVersion(), c = this;
      return {
        appData: this.getSystemPathAppData(),
        appName: o,
        appVersion: a,
        get electronDefaultDir() {
          return c.getElectronLogPath();
        },
        home: this.getSystemPathHome(),
        libraryDefaultDir: this.getAppLogPath(o),
        libraryTemplate: this.getAppLogPath("{appName}"),
        temp: this.getSystemPathTemp(),
        userData: this.getAppUserDataPath(o)
      };
    }
    getSystemPathAppData() {
      const o = this.getSystemPathHome();
      switch (this.platform) {
        case "darwin":
          return r.join(o, "Library/Application Support");
        case "win32":
          return process.env.APPDATA || r.join(o, "AppData/Roaming");
        default:
          return process.env.XDG_CONFIG_HOME || r.join(o, ".config");
      }
    }
    getSystemPathHome() {
      var o;
      return ((o = t.homedir) == null ? void 0 : o.call(t)) || process.env.HOME;
    }
    getSystemPathTemp() {
      return t.tmpdir();
    }
    getVersions() {
      return {
        app: `${this.getAppName()} ${this.getAppVersion()}`,
        electron: void 0,
        os: this.getOsVersion()
      };
    }
    isDev() {
      return process.env.NODE_ENV === "development" || process.env.ELECTRON_IS_DEV === "1";
    }
    isElectron() {
      return !!process.versions.electron;
    }
    onAppEvent(o, a) {
    }
    onAppReady(o) {
      o();
    }
    onEveryWebContentsEvent(o, a) {
    }
    /**
     * Listen to async messages sent from opposite process
     * @param {string} channel
     * @param {function} listener
     */
    onIpc(o, a) {
    }
    onIpcInvoke(o, a) {
    }
    /**
     * @param {string} url
     * @param {Function} [logFunction]
     */
    openUrl(o, a = console.error) {
      const u = { darwin: "open", win32: "start", linux: "xdg-open" }[process.platform] || "xdg-open";
      e.exec(`${u} ${o}`, {}, (l) => {
        l && a(l);
      });
    }
    setAppName(o) {
      this.appName = o;
    }
    setPlatform(o) {
      this.platform = o;
    }
    setPreloadFileForSessions({
      filePath: o,
      // eslint-disable-line no-unused-vars
      includeFutureSession: a = !0,
      // eslint-disable-line no-unused-vars
      getSessions: c = () => []
      // eslint-disable-line no-unused-vars
    }) {
    }
    /**
     * Sent a message to opposite process
     * @param {string} channel
     * @param {any} message
     */
    sendIpc(o, a) {
    }
    showErrorBox(o, a) {
    }
  }
  return nu = i, nu;
}
var iu, tg;
function j1() {
  if (tg) return iu;
  tg = 1;
  const e = Se, t = hv();
  class r extends t {
    /**
     * @param {object} options
     * @param {typeof Electron} [options.electron]
     */
    constructor({ electron: s } = {}) {
      super();
      /**
       * @type {typeof Electron}
       */
      he(this, "electron");
      this.electron = s;
    }
    getAppName() {
      var o, a;
      let s;
      try {
        s = this.appName || ((o = this.electron.app) == null ? void 0 : o.name) || ((a = this.electron.app) == null ? void 0 : a.getName());
      } catch {
      }
      return s || super.getAppName();
    }
    getAppUserDataPath(s) {
      return this.getPath("userData") || super.getAppUserDataPath(s);
    }
    getAppVersion() {
      var o;
      let s;
      try {
        s = (o = this.electron.app) == null ? void 0 : o.getVersion();
      } catch {
      }
      return s || super.getAppVersion();
    }
    getElectronLogPath() {
      return this.getPath("logs") || super.getElectronLogPath();
    }
    /**
     * @private
     * @param {any} name
     * @returns {string|undefined}
     */
    getPath(s) {
      var o;
      try {
        return (o = this.electron.app) == null ? void 0 : o.getPath(s);
      } catch {
        return;
      }
    }
    getVersions() {
      return {
        app: `${this.getAppName()} ${this.getAppVersion()}`,
        electron: `Electron ${process.versions.electron}`,
        os: this.getOsVersion()
      };
    }
    getSystemPathAppData() {
      return this.getPath("appData") || super.getSystemPathAppData();
    }
    isDev() {
      var s;
      return ((s = this.electron.app) == null ? void 0 : s.isPackaged) !== void 0 ? !this.electron.app.isPackaged : typeof process.execPath == "string" ? e.basename(process.execPath).toLowerCase().startsWith("electron") : super.isDev();
    }
    onAppEvent(s, o) {
      var a;
      return (a = this.electron.app) == null || a.on(s, o), () => {
        var c;
        (c = this.electron.app) == null || c.off(s, o);
      };
    }
    onAppReady(s) {
      var o, a, c;
      (o = this.electron.app) != null && o.isReady() ? s() : (a = this.electron.app) != null && a.once ? (c = this.electron.app) == null || c.once("ready", s) : s();
    }
    onEveryWebContentsEvent(s, o) {
      var c, u, l;
      return (u = (c = this.electron.webContents) == null ? void 0 : c.getAllWebContents()) == null || u.forEach((f) => {
        f.on(s, o);
      }), (l = this.electron.app) == null || l.on("web-contents-created", a), () => {
        var f, h;
        (f = this.electron.webContents) == null || f.getAllWebContents().forEach((p) => {
          p.off(s, o);
        }), (h = this.electron.app) == null || h.off("web-contents-created", a);
      };
      function a(f, h) {
        h.on(s, o);
      }
    }
    /**
     * Listen to async messages sent from opposite process
     * @param {string} channel
     * @param {function} listener
     */
    onIpc(s, o) {
      var a;
      (a = this.electron.ipcMain) == null || a.on(s, o);
    }
    onIpcInvoke(s, o) {
      var a, c;
      (c = (a = this.electron.ipcMain) == null ? void 0 : a.handle) == null || c.call(a, s, o);
    }
    /**
     * @param {string} url
     * @param {Function} [logFunction]
     */
    openUrl(s, o = console.error) {
      var a;
      (a = this.electron.shell) == null || a.openExternal(s).catch(o);
    }
    setPreloadFileForSessions({
      filePath: s,
      includeFutureSession: o = !0,
      getSessions: a = () => {
        var c;
        return [(c = this.electron.session) == null ? void 0 : c.defaultSession];
      }
    }) {
      for (const u of a().filter(Boolean))
        c(u);
      o && this.onAppEvent("session-created", (u) => {
        c(u);
      });
      function c(u) {
        typeof u.registerPreloadScript == "function" ? u.registerPreloadScript({
          filePath: s,
          id: "electron-log-preload",
          type: "frame"
        }) : u.setPreloads([...u.getPreloads(), s]);
      }
    }
    /**
     * Sent a message to opposite process
     * @param {string} channel
     * @param {any} message
     */
    sendIpc(s, o) {
      var a, c;
      (c = (a = this.electron.BrowserWindow) == null ? void 0 : a.getAllWindows()) == null || c.forEach((u) => {
        var l, f;
        ((l = u.webContents) == null ? void 0 : l.isDestroyed()) === !1 && ((f = u.webContents) == null ? void 0 : f.isCrashed()) === !1 && u.webContents.send(s, o);
      });
    }
    showErrorBox(s, o) {
      var a;
      (a = this.electron.dialog) == null || a.showErrorBox(s, o);
    }
  }
  return iu = r, iu;
}
var su, rg;
function U1() {
  if (rg) return su;
  rg = 1;
  const e = Zt, t = qn, r = Se, n = fv();
  let i = !1, s = !1;
  su = {
    initialize({
      externalApi: c,
      getSessions: u,
      includeFutureSession: l,
      logger: f,
      preload: h = !0,
      spyRendererConsole: p = !1
    }) {
      c.onAppReady(() => {
        try {
          h && o({
            externalApi: c,
            getSessions: u,
            includeFutureSession: l,
            logger: f,
            preloadOption: h
          }), p && a({ externalApi: c, logger: f });
        } catch (v) {
          f.warn(v);
        }
      });
    }
  };
  function o({
    externalApi: c,
    getSessions: u,
    includeFutureSession: l,
    logger: f,
    preloadOption: h
  }) {
    let p = typeof h == "string" ? h : void 0;
    if (i) {
      f.warn(new Error("log.initialize({ preload }) already called").stack);
      return;
    }
    i = !0;
    try {
      p = r.resolve(
        __dirname,
        "../renderer/electron-log-preload.js"
      );
    } catch {
    }
    if (!p || !e.existsSync(p)) {
      p = r.join(
        c.getAppUserDataPath() || t.tmpdir(),
        "electron-log-preload.js"
      );
      const v = `
      try {
        (${n.toString()})(require('electron'));
      } catch(e) {
        console.error(e);
      }
    `;
      e.writeFileSync(p, v, "utf8");
    }
    c.setPreloadFileForSessions({
      filePath: p,
      includeFutureSession: l,
      getSessions: u
    });
  }
  function a({ externalApi: c, logger: u }) {
    if (s) {
      u.warn(
        new Error("log.initialize({ spyRendererConsole }) already called").stack
      );
      return;
    }
    s = !0;
    const l = ["debug", "info", "warn", "error"];
    c.onEveryWebContentsEvent(
      "console-message",
      (f, h, p) => {
        u.processMessage({
          data: [p],
          level: l[h],
          variables: { processType: "renderer" }
        });
      }
    );
  }
  return su;
}
var ou, ng;
function M1() {
  if (ng) return ou;
  ng = 1;
  class e {
    constructor({
      externalApi: n,
      logFn: i = void 0,
      onError: s = void 0,
      showDialog: o = void 0
    } = {}) {
      he(this, "externalApi");
      he(this, "isActive", !1);
      he(this, "logFn");
      he(this, "onError");
      he(this, "showDialog", !0);
      this.createIssue = this.createIssue.bind(this), this.handleError = this.handleError.bind(this), this.handleRejection = this.handleRejection.bind(this), this.setOptions({ externalApi: n, logFn: i, onError: s, showDialog: o }), this.startCatching = this.startCatching.bind(this), this.stopCatching = this.stopCatching.bind(this);
    }
    handle(n, {
      logFn: i = this.logFn,
      onError: s = this.onError,
      processType: o = "browser",
      showDialog: a = this.showDialog,
      errorName: c = ""
    } = {}) {
      var u;
      n = t(n);
      try {
        if (typeof s == "function") {
          const l = ((u = this.externalApi) == null ? void 0 : u.getVersions()) || {}, f = this.createIssue;
          if (s({
            createIssue: f,
            error: n,
            errorName: c,
            processType: o,
            versions: l
          }) === !1)
            return;
        }
        c ? i(c, n) : i(n), a && !c.includes("rejection") && this.externalApi && this.externalApi.showErrorBox(
          `A JavaScript error occurred in the ${o} process`,
          n.stack
        );
      } catch {
        console.error(n);
      }
    }
    setOptions({ externalApi: n, logFn: i, onError: s, showDialog: o }) {
      typeof n == "object" && (this.externalApi = n), typeof i == "function" && (this.logFn = i), typeof s == "function" && (this.onError = s), typeof o == "boolean" && (this.showDialog = o);
    }
    startCatching({ onError: n, showDialog: i } = {}) {
      this.isActive || (this.isActive = !0, this.setOptions({ onError: n, showDialog: i }), process.on("uncaughtException", this.handleError), process.on("unhandledRejection", this.handleRejection));
    }
    stopCatching() {
      this.isActive = !1, process.removeListener("uncaughtException", this.handleError), process.removeListener("unhandledRejection", this.handleRejection);
    }
    createIssue(n, i) {
      var s;
      (s = this.externalApi) == null || s.openUrl(
        `${n}?${new URLSearchParams(i).toString()}`
      );
    }
    handleError(n) {
      this.handle(n, { errorName: "Unhandled" });
    }
    handleRejection(n) {
      const i = n instanceof Error ? n : new Error(JSON.stringify(n));
      this.handle(i, { errorName: "Unhandled rejection" });
    }
  }
  function t(r) {
    if (r instanceof Error)
      return r;
    if (r && typeof r == "object") {
      if (r.message)
        return Object.assign(new Error(r.message), r);
      try {
        return new Error(JSON.stringify(r));
      } catch (n) {
        return new Error(`Couldn't normalize error ${String(r)}: ${n}`);
      }
    }
    return new Error(`Can't normalize error ${String(r)}`);
  }
  return ou = e, ou;
}
var au, ig;
function x1() {
  if (ig) return au;
  ig = 1;
  class e {
    constructor(r = {}) {
      he(this, "disposers", []);
      he(this, "format", "{eventSource}#{eventName}:");
      he(this, "formatters", {
        app: {
          "certificate-error": ({ args: r }) => this.arrayToObject(r.slice(1, 4), [
            "url",
            "error",
            "certificate"
          ]),
          "child-process-gone": ({ args: r }) => r.length === 1 ? r[0] : r,
          "render-process-gone": ({ args: [r, n] }) => n && typeof n == "object" ? { ...n, ...this.getWebContentsDetails(r) } : []
        },
        webContents: {
          "console-message": ({ args: [r, n, i, s] }) => {
            if (!(r < 3))
              return { message: n, source: `${s}:${i}` };
          },
          "did-fail-load": ({ args: r }) => this.arrayToObject(r, [
            "errorCode",
            "errorDescription",
            "validatedURL",
            "isMainFrame",
            "frameProcessId",
            "frameRoutingId"
          ]),
          "did-fail-provisional-load": ({ args: r }) => this.arrayToObject(r, [
            "errorCode",
            "errorDescription",
            "validatedURL",
            "isMainFrame",
            "frameProcessId",
            "frameRoutingId"
          ]),
          "plugin-crashed": ({ args: r }) => this.arrayToObject(r, ["name", "version"]),
          "preload-error": ({ args: r }) => this.arrayToObject(r, ["preloadPath", "error"])
        }
      });
      he(this, "events", {
        app: {
          "certificate-error": !0,
          "child-process-gone": !0,
          "render-process-gone": !0
        },
        webContents: {
          // 'console-message': true,
          "did-fail-load": !0,
          "did-fail-provisional-load": !0,
          "plugin-crashed": !0,
          "preload-error": !0,
          unresponsive: !0
        }
      });
      he(this, "externalApi");
      he(this, "level", "error");
      he(this, "scope", "");
      this.setOptions(r);
    }
    setOptions({
      events: r,
      externalApi: n,
      level: i,
      logger: s,
      format: o,
      formatters: a,
      scope: c
    }) {
      typeof r == "object" && (this.events = r), typeof n == "object" && (this.externalApi = n), typeof i == "string" && (this.level = i), typeof s == "object" && (this.logger = s), (typeof o == "string" || typeof o == "function") && (this.format = o), typeof a == "object" && (this.formatters = a), typeof c == "string" && (this.scope = c);
    }
    startLogging(r = {}) {
      this.setOptions(r), this.disposeListeners();
      for (const n of this.getEventNames(this.events.app))
        this.disposers.push(
          this.externalApi.onAppEvent(n, (...i) => {
            this.handleEvent({ eventSource: "app", eventName: n, handlerArgs: i });
          })
        );
      for (const n of this.getEventNames(this.events.webContents))
        this.disposers.push(
          this.externalApi.onEveryWebContentsEvent(
            n,
            (...i) => {
              this.handleEvent(
                { eventSource: "webContents", eventName: n, handlerArgs: i }
              );
            }
          )
        );
    }
    stopLogging() {
      this.disposeListeners();
    }
    arrayToObject(r, n) {
      const i = {};
      return n.forEach((s, o) => {
        i[s] = r[o];
      }), r.length > n.length && (i.unknownArgs = r.slice(n.length)), i;
    }
    disposeListeners() {
      this.disposers.forEach((r) => r()), this.disposers = [];
    }
    formatEventLog({ eventName: r, eventSource: n, handlerArgs: i }) {
      var f;
      const [s, ...o] = i;
      if (typeof this.format == "function")
        return this.format({ args: o, event: s, eventName: r, eventSource: n });
      const a = (f = this.formatters[n]) == null ? void 0 : f[r];
      let c = o;
      if (typeof a == "function" && (c = a({ args: o, event: s, eventName: r, eventSource: n })), !c)
        return;
      const u = {};
      return Array.isArray(c) ? u.args = c : typeof c == "object" && Object.assign(u, c), n === "webContents" && Object.assign(u, this.getWebContentsDetails(s == null ? void 0 : s.sender)), [this.format.replace("{eventSource}", n === "app" ? "App" : "WebContents").replace("{eventName}", r), u];
    }
    getEventNames(r) {
      return !r || typeof r != "object" ? [] : Object.entries(r).filter(([n, i]) => i).map(([n]) => n);
    }
    getWebContentsDetails(r) {
      if (!(r != null && r.loadURL))
        return {};
      try {
        return {
          webContents: {
            id: r.id,
            url: r.getURL()
          }
        };
      } catch {
        return {};
      }
    }
    handleEvent({ eventName: r, eventSource: n, handlerArgs: i }) {
      var o;
      const s = this.formatEventLog({ eventName: r, eventSource: n, handlerArgs: i });
      if (s) {
        const a = this.scope ? this.logger.scope(this.scope) : this.logger;
        (o = a == null ? void 0 : a[this.level]) == null || o.call(a, ...s);
      }
    }
  }
  return au = e, au;
}
var cu, sg;
function pv() {
  if (sg) return cu;
  sg = 1;
  const { transform: e } = wi();
  cu = {
    concatFirstStringElements: t,
    formatScope: n,
    formatText: s,
    formatVariables: i,
    timeZoneFromOffset: r,
    format({ message: o, logger: a, transport: c, data: u = o == null ? void 0 : o.data }) {
      switch (typeof c.format) {
        case "string":
          return e({
            message: o,
            logger: a,
            transforms: [i, n, s],
            transport: c,
            initialData: [c.format, ...u]
          });
        case "function":
          return c.format({
            data: u,
            level: (o == null ? void 0 : o.level) || "info",
            logger: a,
            message: o,
            transport: c
          });
        default:
          return u;
      }
    }
  };
  function t({ data: o }) {
    return typeof o[0] != "string" || typeof o[1] != "string" || o[0].match(/%[1cdfiOos]/) ? o : [`${o[0]} ${o[1]}`, ...o.slice(2)];
  }
  function r(o) {
    const a = Math.abs(o), c = o > 0 ? "-" : "+", u = Math.floor(a / 60).toString().padStart(2, "0"), l = (a % 60).toString().padStart(2, "0");
    return `${c}${u}:${l}`;
  }
  function n({ data: o, logger: a, message: c }) {
    const { defaultLabel: u, labelLength: l } = (a == null ? void 0 : a.scope) || {}, f = o[0];
    let h = c.scope;
    h || (h = u);
    let p;
    return h === "" ? p = l > 0 ? "".padEnd(l + 3) : "" : typeof h == "string" ? p = ` (${h})`.padEnd(l + 3) : p = "", o[0] = f.replace("{scope}", p), o;
  }
  function i({ data: o, message: a }) {
    let c = o[0];
    if (typeof c != "string")
      return o;
    c = c.replace("{level}]", `${a.level}]`.padEnd(6, " "));
    const u = a.date || /* @__PURE__ */ new Date();
    return o[0] = c.replace(/\{(\w+)}/g, (l, f) => {
      var h;
      switch (f) {
        case "level":
          return a.level || "info";
        case "logId":
          return a.logId;
        case "y":
          return u.getFullYear().toString(10);
        case "m":
          return (u.getMonth() + 1).toString(10).padStart(2, "0");
        case "d":
          return u.getDate().toString(10).padStart(2, "0");
        case "h":
          return u.getHours().toString(10).padStart(2, "0");
        case "i":
          return u.getMinutes().toString(10).padStart(2, "0");
        case "s":
          return u.getSeconds().toString(10).padStart(2, "0");
        case "ms":
          return u.getMilliseconds().toString(10).padStart(3, "0");
        case "z":
          return r(u.getTimezoneOffset());
        case "iso":
          return u.toISOString();
        default:
          return ((h = a.variables) == null ? void 0 : h[f]) || l;
      }
    }).trim(), o;
  }
  function s({ data: o }) {
    const a = o[0];
    if (typeof a != "string")
      return o;
    if (a.lastIndexOf("{text}") === a.length - 6)
      return o[0] = a.replace(/\s?{text}/, ""), o[0] === "" && o.shift(), o;
    const u = a.split("{text}");
    let l = [];
    return u[0] !== "" && l.push(u[0]), l = l.concat(o.slice(1)), u[1] !== "" && l.push(u[1]), l;
  }
  return cu;
}
var lu = { exports: {} }, og;
function Kc() {
  return og || (og = 1, function(e) {
    const t = zc;
    e.exports = {
      serialize: n,
      maxDepth({ data: i, transport: s, depth: o = (s == null ? void 0 : s.depth) ?? 6 }) {
        if (!i)
          return i;
        if (o < 1)
          return Array.isArray(i) ? "[array]" : typeof i == "object" && i ? "[object]" : i;
        if (Array.isArray(i))
          return i.map((c) => e.exports.maxDepth({
            data: c,
            depth: o - 1
          }));
        if (typeof i != "object" || i && typeof i.toISOString == "function")
          return i;
        if (i === null)
          return null;
        if (i instanceof Error)
          return i;
        const a = {};
        for (const c in i)
          Object.prototype.hasOwnProperty.call(i, c) && (a[c] = e.exports.maxDepth({
            data: i[c],
            depth: o - 1
          }));
        return a;
      },
      toJSON({ data: i }) {
        return JSON.parse(JSON.stringify(i, r()));
      },
      toString({ data: i, transport: s }) {
        const o = (s == null ? void 0 : s.inspectOptions) || {}, a = i.map((c) => {
          if (c !== void 0)
            try {
              const u = JSON.stringify(c, r(), "  ");
              return u === void 0 ? void 0 : JSON.parse(u);
            } catch {
              return c;
            }
        });
        return t.formatWithOptions(o, ...a);
      }
    };
    function r(i = {}) {
      const s = /* @__PURE__ */ new WeakSet();
      return function(o, a) {
        if (typeof a == "object" && a !== null) {
          if (s.has(a))
            return;
          s.add(a);
        }
        return n(o, a, i);
      };
    }
    function n(i, s, o = {}) {
      const a = (o == null ? void 0 : o.serializeMapAndSet) !== !1;
      return s instanceof Error ? s.stack : s && (typeof s == "function" ? `[function] ${s.toString()}` : s instanceof Date ? s.toISOString() : a && s instanceof Map && Object.fromEntries ? Object.fromEntries(s) : a && s instanceof Set && Array.from ? Array.from(s) : s);
    }
  }(lu)), lu.exports;
}
var uu, ag;
function kd() {
  if (ag) return uu;
  ag = 1, uu = {
    transformStyles: n,
    applyAnsiStyles({ data: i }) {
      return n(i, t, r);
    },
    removeStyles({ data: i }) {
      return n(i, () => "");
    }
  };
  const e = {
    unset: "\x1B[0m",
    black: "\x1B[30m",
    red: "\x1B[31m",
    green: "\x1B[32m",
    yellow: "\x1B[33m",
    blue: "\x1B[34m",
    magenta: "\x1B[35m",
    cyan: "\x1B[36m",
    white: "\x1B[37m",
    gray: "\x1B[90m"
  };
  function t(i) {
    const s = i.replace(/color:\s*(\w+).*/, "$1").toLowerCase();
    return e[s] || "";
  }
  function r(i) {
    return i + e.unset;
  }
  function n(i, s, o) {
    const a = {};
    return i.reduce((c, u, l, f) => {
      if (a[l])
        return c;
      if (typeof u == "string") {
        let h = l, p = !1;
        u = u.replace(/%[1cdfiOos]/g, (v) => {
          if (h += 1, v !== "%c")
            return v;
          const g = f[h];
          return typeof g == "string" ? (a[h] = !0, p = !0, s(g, u)) : v;
        }), p && o && (u = o(u));
      }
      return c.push(u), c;
    }, []);
  }
  return uu;
}
var fu, cg;
function V1() {
  if (cg) return fu;
  cg = 1;
  const {
    concatFirstStringElements: e,
    format: t
  } = pv(), { maxDepth: r, toJSON: n } = Kc(), {
    applyAnsiStyles: i,
    removeStyles: s
  } = kd(), { transform: o } = wi(), a = {
    error: console.error,
    warn: console.warn,
    info: console.info,
    verbose: console.info,
    debug: console.debug,
    silly: console.debug,
    log: console.log
  };
  fu = l;
  const u = `%c{h}:{i}:{s}.{ms}{scope}%c ${process.platform === "win32" ? ">" : "›"} {text}`;
  Object.assign(l, {
    DEFAULT_FORMAT: u
  });
  function l(g) {
    return Object.assign(y, {
      colorMap: {
        error: "red",
        warn: "yellow",
        info: "cyan",
        verbose: "unset",
        debug: "gray",
        silly: "gray",
        default: "unset"
      },
      format: u,
      level: "silly",
      transforms: [
        f,
        t,
        p,
        e,
        r,
        n
      ],
      useStyles: process.env.FORCE_STYLES,
      writeFn({ message: m }) {
        (a[m.level] || a.info)(...m.data);
      }
    });
    function y(m) {
      const E = o({ logger: g, message: m, transport: y });
      y.writeFn({
        message: { ...m, data: E }
      });
    }
  }
  function f({ data: g, message: y, transport: m }) {
    return typeof m.format != "string" || !m.format.includes("%c") ? g : [
      `color:${v(y.level, m)}`,
      "color:unset",
      ...g
    ];
  }
  function h(g, y) {
    if (typeof g == "boolean")
      return g;
    const E = y === "error" || y === "warn" ? process.stderr : process.stdout;
    return E && E.isTTY;
  }
  function p(g) {
    const { message: y, transport: m } = g;
    return (h(m.useStyles, y.level) ? i : s)(g);
  }
  function v(g, y) {
    return y.colorMap[g] || y.colorMap.default;
  }
  return fu;
}
var du, lg;
function mv() {
  if (lg) return du;
  lg = 1;
  const e = Wc, t = Zt, r = qn;
  class n extends e {
    constructor({
      path: a,
      writeOptions: c = { encoding: "utf8", flag: "a", mode: 438 },
      writeAsync: u = !1
    }) {
      super();
      he(this, "asyncWriteQueue", []);
      he(this, "bytesWritten", 0);
      he(this, "hasActiveAsyncWriting", !1);
      he(this, "path", null);
      he(this, "initialSize");
      he(this, "writeOptions", null);
      he(this, "writeAsync", !1);
      this.path = a, this.writeOptions = c, this.writeAsync = u;
    }
    get size() {
      return this.getSize();
    }
    clear() {
      try {
        return t.writeFileSync(this.path, "", {
          mode: this.writeOptions.mode,
          flag: "w"
        }), this.reset(), !0;
      } catch (a) {
        return a.code === "ENOENT" ? !0 : (this.emit("error", a, this), !1);
      }
    }
    crop(a) {
      try {
        const c = i(this.path, a || 4096);
        this.clear(), this.writeLine(`[log cropped]${r.EOL}${c}`);
      } catch (c) {
        this.emit(
          "error",
          new Error(`Couldn't crop file ${this.path}. ${c.message}`),
          this
        );
      }
    }
    getSize() {
      if (this.initialSize === void 0)
        try {
          const a = t.statSync(this.path);
          this.initialSize = a.size;
        } catch {
          this.initialSize = 0;
        }
      return this.initialSize + this.bytesWritten;
    }
    increaseBytesWrittenCounter(a) {
      this.bytesWritten += Buffer.byteLength(a, this.writeOptions.encoding);
    }
    isNull() {
      return !1;
    }
    nextAsyncWrite() {
      const a = this;
      if (this.hasActiveAsyncWriting || this.asyncWriteQueue.length === 0)
        return;
      const c = this.asyncWriteQueue.join("");
      this.asyncWriteQueue = [], this.hasActiveAsyncWriting = !0, t.writeFile(this.path, c, this.writeOptions, (u) => {
        a.hasActiveAsyncWriting = !1, u ? a.emit(
          "error",
          new Error(`Couldn't write to ${a.path}. ${u.message}`),
          this
        ) : a.increaseBytesWrittenCounter(c), a.nextAsyncWrite();
      });
    }
    reset() {
      this.initialSize = void 0, this.bytesWritten = 0;
    }
    toString() {
      return this.path;
    }
    writeLine(a) {
      if (a += r.EOL, this.writeAsync) {
        this.asyncWriteQueue.push(a), this.nextAsyncWrite();
        return;
      }
      try {
        t.writeFileSync(this.path, a, this.writeOptions), this.increaseBytesWrittenCounter(a);
      } catch (c) {
        this.emit(
          "error",
          new Error(`Couldn't write to ${this.path}. ${c.message}`),
          this
        );
      }
    }
  }
  du = n;
  function i(s, o) {
    const a = Buffer.alloc(o), c = t.statSync(s), u = Math.min(c.size, o), l = Math.max(0, c.size - o), f = t.openSync(s, "r"), h = t.readSync(f, a, 0, u, l);
    return t.closeSync(f), a.toString("utf8", 0, h);
  }
  return du;
}
var hu, ug;
function q1() {
  if (ug) return hu;
  ug = 1;
  const e = mv();
  class t extends e {
    clear() {
    }
    crop() {
    }
    getSize() {
      return 0;
    }
    isNull() {
      return !0;
    }
    writeLine() {
    }
  }
  return hu = t, hu;
}
var pu, fg;
function B1() {
  if (fg) return pu;
  fg = 1;
  const e = Wc, t = Zt, r = Se, n = mv(), i = q1();
  class s extends e {
    constructor() {
      super();
      he(this, "store", {});
      this.emitError = this.emitError.bind(this);
    }
    /**
     * Provide a File object corresponding to the filePath
     * @param {string} filePath
     * @param {WriteOptions} [writeOptions]
     * @param {boolean} [writeAsync]
     * @return {File}
     */
    provide({ filePath: c, writeOptions: u = {}, writeAsync: l = !1 }) {
      let f;
      try {
        if (c = r.resolve(c), this.store[c])
          return this.store[c];
        f = this.createFile({ filePath: c, writeOptions: u, writeAsync: l });
      } catch (h) {
        f = new i({ path: c }), this.emitError(h, f);
      }
      return f.on("error", this.emitError), this.store[c] = f, f;
    }
    /**
     * @param {string} filePath
     * @param {WriteOptions} writeOptions
     * @param {boolean} async
     * @return {File}
     * @private
     */
    createFile({ filePath: c, writeOptions: u, writeAsync: l }) {
      return this.testFileWriting({ filePath: c, writeOptions: u }), new n({ path: c, writeOptions: u, writeAsync: l });
    }
    /**
     * @param {Error} error
     * @param {File} file
     * @private
     */
    emitError(c, u) {
      this.emit("error", c, u);
    }
    /**
     * @param {string} filePath
     * @param {WriteOptions} writeOptions
     * @private
     */
    testFileWriting({ filePath: c, writeOptions: u }) {
      t.mkdirSync(r.dirname(c), { recursive: !0 }), t.writeFileSync(c, "", { flag: "a", mode: u.mode });
    }
  }
  return pu = s, pu;
}
var mu, dg;
function H1() {
  if (dg) return mu;
  dg = 1;
  const e = Zt, t = qn, r = Se, n = B1(), { transform: i } = wi(), { removeStyles: s } = kd(), {
    format: o,
    concatFirstStringElements: a
  } = pv(), { toString: c } = Kc();
  mu = l;
  const u = new n();
  function l(h, { registry: p = u, externalApi: v } = {}) {
    let g;
    return p.listenerCount("error") < 1 && p.on("error", (C, z) => {
      E(`Can't write to ${z}`, C);
    }), Object.assign(y, {
      fileName: f(h.variables.processType),
      format: "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}",
      getFile: O,
      inspectOptions: { depth: 5 },
      level: "silly",
      maxSize: 1024 ** 2,
      readAllLogs: N,
      sync: !0,
      transforms: [s, o, a, c],
      writeOptions: { flag: "a", mode: 438, encoding: "utf8" },
      archiveLogFn(C) {
        const z = C.toString(), J = r.parse(z);
        try {
          e.renameSync(z, r.join(J.dir, `${J.name}.old${J.ext}`));
        } catch (le) {
          E("Could not rotate log", le);
          const Q = Math.round(y.maxSize / 4);
          C.crop(Math.min(Q, 256 * 1024));
        }
      },
      resolvePathFn(C) {
        return r.join(C.libraryDefaultDir, C.fileName);
      },
      setAppName(C) {
        h.dependencies.externalApi.setAppName(C);
      }
    });
    function y(C) {
      const z = O(C);
      y.maxSize > 0 && z.size > y.maxSize && (y.archiveLogFn(z), z.reset());
      const le = i({ logger: h, message: C, transport: y });
      z.writeLine(le);
    }
    function m() {
      g || (g = Object.create(
        Object.prototype,
        {
          ...Object.getOwnPropertyDescriptors(
            v.getPathVariables()
          ),
          fileName: {
            get() {
              return y.fileName;
            },
            enumerable: !0
          }
        }
      ), typeof y.archiveLog == "function" && (y.archiveLogFn = y.archiveLog, E("archiveLog is deprecated. Use archiveLogFn instead")), typeof y.resolvePath == "function" && (y.resolvePathFn = y.resolvePath, E("resolvePath is deprecated. Use resolvePathFn instead")));
    }
    function E(C, z = null, J = "error") {
      const le = [`electron-log.transports.file: ${C}`];
      z && le.push(z), h.transports.console({ data: le, date: /* @__PURE__ */ new Date(), level: J });
    }
    function O(C) {
      m();
      const z = y.resolvePathFn(g, C);
      return p.provide({
        filePath: z,
        writeAsync: !y.sync,
        writeOptions: y.writeOptions
      });
    }
    function N({ fileFilter: C = (z) => z.endsWith(".log") } = {}) {
      m();
      const z = r.dirname(y.resolvePathFn(g));
      return e.existsSync(z) ? e.readdirSync(z).map((J) => r.join(z, J)).filter(C).map((J) => {
        try {
          return {
            path: J,
            lines: e.readFileSync(J, "utf8").split(t.EOL)
          };
        } catch {
          return null;
        }
      }).filter(Boolean) : [];
    }
  }
  function f(h = process.type) {
    switch (h) {
      case "renderer":
        return "renderer.log";
      case "worker":
        return "worker.log";
      default:
        return "main.log";
    }
  }
  return mu;
}
var gu, hg;
function G1() {
  if (hg) return gu;
  hg = 1;
  const { maxDepth: e, toJSON: t } = Kc(), { transform: r } = wi();
  gu = n;
  function n(i, { externalApi: s }) {
    return Object.assign(o, {
      depth: 3,
      eventId: "__ELECTRON_LOG_IPC__",
      level: i.isDev ? "silly" : !1,
      transforms: [t, e]
    }), s != null && s.isElectron() ? o : void 0;
    function o(a) {
      var c;
      ((c = a == null ? void 0 : a.variables) == null ? void 0 : c.processType) !== "renderer" && (s == null || s.sendIpc(o.eventId, {
        ...a,
        data: r({ logger: i, message: a, transport: o })
      }));
    }
  }
  return gu;
}
var yu, pg;
function z1() {
  if (pg) return yu;
  pg = 1;
  const e = sv, t = b1, { transform: r } = wi(), { removeStyles: n } = kd(), { toJSON: i, maxDepth: s } = Kc();
  yu = o;
  function o(a) {
    return Object.assign(c, {
      client: { name: "electron-application" },
      depth: 6,
      level: !1,
      requestOptions: {},
      transforms: [n, i, s],
      makeBodyFn({ message: u }) {
        return JSON.stringify({
          client: c.client,
          data: u.data,
          date: u.date.getTime(),
          level: u.level,
          scope: u.scope,
          variables: u.variables
        });
      },
      processErrorFn({ error: u }) {
        a.processMessage(
          {
            data: [`electron-log: can't POST ${c.url}`, u],
            level: "warn"
          },
          { transports: ["console", "file"] }
        );
      },
      sendRequestFn({ serverUrl: u, requestOptions: l, body: f }) {
        const p = (u.startsWith("https:") ? t : e).request(u, {
          method: "POST",
          ...l,
          headers: {
            "Content-Type": "application/json",
            "Content-Length": f.length,
            ...l.headers
          }
        });
        return p.write(f), p.end(), p;
      }
    });
    function c(u) {
      if (!c.url)
        return;
      const l = c.makeBodyFn({
        logger: a,
        message: { ...u, data: r({ logger: a, message: u, transport: c }) },
        transport: c
      }), f = c.sendRequestFn({
        serverUrl: c.url,
        requestOptions: c.requestOptions,
        body: Buffer.from(l, "utf8")
      });
      f.on("error", (h) => c.processErrorFn({
        error: h,
        logger: a,
        message: u,
        request: f,
        transport: c
      }));
    }
  }
  return yu;
}
var $u, mg;
function gv() {
  if (mg) return $u;
  mg = 1;
  const e = dv(), t = M1(), r = x1(), n = V1(), i = H1(), s = G1(), o = z1();
  $u = a;
  function a({ dependencies: c, initializeFn: u }) {
    var f;
    const l = new e({
      dependencies: c,
      errorHandler: new t(),
      eventLogger: new r(),
      initializeFn: u,
      isDev: (f = c.externalApi) == null ? void 0 : f.isDev(),
      logId: "default",
      transportFactories: {
        console: n,
        file: i,
        ipc: s,
        remote: o
      },
      variables: {
        processType: "main"
      }
    });
    return l.default = l, l.Logger = e, l.processInternalErrorFn = (h) => {
      l.transports.console.writeFn({
        message: {
          data: ["Unhandled electron-log error", h],
          level: "error"
        }
      });
    }, l;
  }
  return $u;
}
var vu, gg;
function W1() {
  if (gg) return vu;
  gg = 1;
  const e = Vr, t = j1(), { initialize: r } = U1(), n = gv(), i = new t({ electron: e }), s = n({
    dependencies: { externalApi: i },
    initializeFn: r
  });
  vu = s, i.onIpc("__ELECTRON_LOG__", (a, c) => {
    c.scope && s.Logger.getInstance(c).scope(c.scope);
    const u = new Date(c.date);
    o({
      ...c,
      date: u.getTime() ? u : /* @__PURE__ */ new Date()
    });
  }), i.onIpcInvoke("__ELECTRON_LOG__", (a, { cmd: c = "", logId: u }) => {
    switch (c) {
      case "getOptions":
        return {
          levels: s.Logger.getInstance({ logId: u }).levels,
          logId: u
        };
      default:
        return o({ data: [`Unknown cmd '${c}'`], level: "error" }), {};
    }
  });
  function o(a) {
    var c;
    (c = s.Logger.getInstance(a)) == null || c.processMessage(a);
  }
  return vu;
}
var _u, yg;
function K1() {
  if (yg) return _u;
  yg = 1;
  const e = hv(), t = gv(), r = new e();
  return _u = t({
    dependencies: { externalApi: r }
  }), _u;
}
const Y1 = typeof process > "u" || process.type === "renderer" || process.type === "worker", X1 = typeof process == "object" && process.type === "browser";
Y1 ? (fv(), ic.exports = F1()) : X1 ? ic.exports = W1() : ic.exports = K1();
var J1 = ic.exports;
const un = /* @__PURE__ */ Dd(J1);
var Jt = {}, bi = {}, Ft = {};
Ft.fromCallback = function(e) {
  return Object.defineProperty(function(...t) {
    if (typeof t[t.length - 1] == "function") e.apply(this, t);
    else
      return new Promise((r, n) => {
        t.push((i, s) => i != null ? n(i) : r(s)), e.apply(this, t);
      });
  }, "name", { value: e.name });
};
Ft.fromPromise = function(e) {
  return Object.defineProperty(function(...t) {
    const r = t[t.length - 1];
    if (typeof r != "function") return e.apply(this, t);
    t.pop(), e.apply(this, t).then((n) => r(null, n), r);
  }, "name", { value: e.name });
};
var fn = S1, Q1 = process.cwd, sc = null, Z1 = process.env.GRACEFUL_FS_PLATFORM || process.platform;
process.cwd = function() {
  return sc || (sc = Q1.call(process)), sc;
};
try {
  process.cwd();
} catch {
}
if (typeof process.chdir == "function") {
  var $g = process.chdir;
  process.chdir = function(e) {
    sc = null, $g.call(process, e);
  }, Object.setPrototypeOf && Object.setPrototypeOf(process.chdir, $g);
}
var eP = tP;
function tP(e) {
  fn.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./) && t(e), e.lutimes || r(e), e.chown = s(e.chown), e.fchown = s(e.fchown), e.lchown = s(e.lchown), e.chmod = n(e.chmod), e.fchmod = n(e.fchmod), e.lchmod = n(e.lchmod), e.chownSync = o(e.chownSync), e.fchownSync = o(e.fchownSync), e.lchownSync = o(e.lchownSync), e.chmodSync = i(e.chmodSync), e.fchmodSync = i(e.fchmodSync), e.lchmodSync = i(e.lchmodSync), e.stat = a(e.stat), e.fstat = a(e.fstat), e.lstat = a(e.lstat), e.statSync = c(e.statSync), e.fstatSync = c(e.fstatSync), e.lstatSync = c(e.lstatSync), e.chmod && !e.lchmod && (e.lchmod = function(l, f, h) {
    h && process.nextTick(h);
  }, e.lchmodSync = function() {
  }), e.chown && !e.lchown && (e.lchown = function(l, f, h, p) {
    p && process.nextTick(p);
  }, e.lchownSync = function() {
  }), Z1 === "win32" && (e.rename = typeof e.rename != "function" ? e.rename : function(l) {
    function f(h, p, v) {
      var g = Date.now(), y = 0;
      l(h, p, function m(E) {
        if (E && (E.code === "EACCES" || E.code === "EPERM" || E.code === "EBUSY") && Date.now() - g < 6e4) {
          setTimeout(function() {
            e.stat(p, function(O, N) {
              O && O.code === "ENOENT" ? l(h, p, m) : v(E);
            });
          }, y), y < 100 && (y += 10);
          return;
        }
        v && v(E);
      });
    }
    return Object.setPrototypeOf && Object.setPrototypeOf(f, l), f;
  }(e.rename)), e.read = typeof e.read != "function" ? e.read : function(l) {
    function f(h, p, v, g, y, m) {
      var E;
      if (m && typeof m == "function") {
        var O = 0;
        E = function(N, C, z) {
          if (N && N.code === "EAGAIN" && O < 10)
            return O++, l.call(e, h, p, v, g, y, E);
          m.apply(this, arguments);
        };
      }
      return l.call(e, h, p, v, g, y, E);
    }
    return Object.setPrototypeOf && Object.setPrototypeOf(f, l), f;
  }(e.read), e.readSync = typeof e.readSync != "function" ? e.readSync : /* @__PURE__ */ function(l) {
    return function(f, h, p, v, g) {
      for (var y = 0; ; )
        try {
          return l.call(e, f, h, p, v, g);
        } catch (m) {
          if (m.code === "EAGAIN" && y < 10) {
            y++;
            continue;
          }
          throw m;
        }
    };
  }(e.readSync);
  function t(l) {
    l.lchmod = function(f, h, p) {
      l.open(
        f,
        fn.O_WRONLY | fn.O_SYMLINK,
        h,
        function(v, g) {
          if (v) {
            p && p(v);
            return;
          }
          l.fchmod(g, h, function(y) {
            l.close(g, function(m) {
              p && p(y || m);
            });
          });
        }
      );
    }, l.lchmodSync = function(f, h) {
      var p = l.openSync(f, fn.O_WRONLY | fn.O_SYMLINK, h), v = !0, g;
      try {
        g = l.fchmodSync(p, h), v = !1;
      } finally {
        if (v)
          try {
            l.closeSync(p);
          } catch {
          }
        else
          l.closeSync(p);
      }
      return g;
    };
  }
  function r(l) {
    fn.hasOwnProperty("O_SYMLINK") && l.futimes ? (l.lutimes = function(f, h, p, v) {
      l.open(f, fn.O_SYMLINK, function(g, y) {
        if (g) {
          v && v(g);
          return;
        }
        l.futimes(y, h, p, function(m) {
          l.close(y, function(E) {
            v && v(m || E);
          });
        });
      });
    }, l.lutimesSync = function(f, h, p) {
      var v = l.openSync(f, fn.O_SYMLINK), g, y = !0;
      try {
        g = l.futimesSync(v, h, p), y = !1;
      } finally {
        if (y)
          try {
            l.closeSync(v);
          } catch {
          }
        else
          l.closeSync(v);
      }
      return g;
    }) : l.futimes && (l.lutimes = function(f, h, p, v) {
      v && process.nextTick(v);
    }, l.lutimesSync = function() {
    });
  }
  function n(l) {
    return l && function(f, h, p) {
      return l.call(e, f, h, function(v) {
        u(v) && (v = null), p && p.apply(this, arguments);
      });
    };
  }
  function i(l) {
    return l && function(f, h) {
      try {
        return l.call(e, f, h);
      } catch (p) {
        if (!u(p)) throw p;
      }
    };
  }
  function s(l) {
    return l && function(f, h, p, v) {
      return l.call(e, f, h, p, function(g) {
        u(g) && (g = null), v && v.apply(this, arguments);
      });
    };
  }
  function o(l) {
    return l && function(f, h, p) {
      try {
        return l.call(e, f, h, p);
      } catch (v) {
        if (!u(v)) throw v;
      }
    };
  }
  function a(l) {
    return l && function(f, h, p) {
      typeof h == "function" && (p = h, h = null);
      function v(g, y) {
        y && (y.uid < 0 && (y.uid += 4294967296), y.gid < 0 && (y.gid += 4294967296)), p && p.apply(this, arguments);
      }
      return h ? l.call(e, f, h, v) : l.call(e, f, v);
    };
  }
  function c(l) {
    return l && function(f, h) {
      var p = h ? l.call(e, f, h) : l.call(e, f);
      return p && (p.uid < 0 && (p.uid += 4294967296), p.gid < 0 && (p.gid += 4294967296)), p;
    };
  }
  function u(l) {
    if (!l || l.code === "ENOSYS")
      return !0;
    var f = !process.getuid || process.getuid() !== 0;
    return !!(f && (l.code === "EINVAL" || l.code === "EPERM"));
  }
}
var vg = Ho.Stream, rP = nP;
function nP(e) {
  return {
    ReadStream: t,
    WriteStream: r
  };
  function t(n, i) {
    if (!(this instanceof t)) return new t(n, i);
    vg.call(this);
    var s = this;
    this.path = n, this.fd = null, this.readable = !0, this.paused = !1, this.flags = "r", this.mode = 438, this.bufferSize = 64 * 1024, i = i || {};
    for (var o = Object.keys(i), a = 0, c = o.length; a < c; a++) {
      var u = o[a];
      this[u] = i[u];
    }
    if (this.encoding && this.setEncoding(this.encoding), this.start !== void 0) {
      if (typeof this.start != "number")
        throw TypeError("start must be a Number");
      if (this.end === void 0)
        this.end = 1 / 0;
      else if (typeof this.end != "number")
        throw TypeError("end must be a Number");
      if (this.start > this.end)
        throw new Error("start must be <= end");
      this.pos = this.start;
    }
    if (this.fd !== null) {
      process.nextTick(function() {
        s._read();
      });
      return;
    }
    e.open(this.path, this.flags, this.mode, function(l, f) {
      if (l) {
        s.emit("error", l), s.readable = !1;
        return;
      }
      s.fd = f, s.emit("open", f), s._read();
    });
  }
  function r(n, i) {
    if (!(this instanceof r)) return new r(n, i);
    vg.call(this), this.path = n, this.fd = null, this.writable = !0, this.flags = "w", this.encoding = "binary", this.mode = 438, this.bytesWritten = 0, i = i || {};
    for (var s = Object.keys(i), o = 0, a = s.length; o < a; o++) {
      var c = s[o];
      this[c] = i[c];
    }
    if (this.start !== void 0) {
      if (typeof this.start != "number")
        throw TypeError("start must be a Number");
      if (this.start < 0)
        throw new Error("start must be >= zero");
      this.pos = this.start;
    }
    this.busy = !1, this._queue = [], this.fd === null && (this._open = e.open, this._queue.push([this._open, this.path, this.flags, this.mode, void 0]), this.flush());
  }
}
var iP = oP, sP = Object.getPrototypeOf || function(e) {
  return e.__proto__;
};
function oP(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Object)
    var t = { __proto__: sP(e) };
  else
    var t = /* @__PURE__ */ Object.create(null);
  return Object.getOwnPropertyNames(e).forEach(function(r) {
    Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r));
  }), t;
}
var qe = Zt, aP = eP, cP = rP, lP = iP, ya = zc, ut, bc;
typeof Symbol == "function" && typeof Symbol.for == "function" ? (ut = Symbol.for("graceful-fs.queue"), bc = Symbol.for("graceful-fs.previous")) : (ut = "___graceful-fs.queue", bc = "___graceful-fs.previous");
function uP() {
}
function yv(e, t) {
  Object.defineProperty(e, ut, {
    get: function() {
      return t;
    }
  });
}
var gi = uP;
ya.debuglog ? gi = ya.debuglog("gfs4") : /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && (gi = function() {
  var e = ya.format.apply(ya, arguments);
  e = "GFS4: " + e.split(/\n/).join(`
GFS4: `), console.error(e);
});
if (!qe[ut]) {
  var fP = Dt[ut] || [];
  yv(qe, fP), qe.close = function(e) {
    function t(r, n) {
      return e.call(qe, r, function(i) {
        i || _g(), typeof n == "function" && n.apply(this, arguments);
      });
    }
    return Object.defineProperty(t, bc, {
      value: e
    }), t;
  }(qe.close), qe.closeSync = function(e) {
    function t(r) {
      e.apply(qe, arguments), _g();
    }
    return Object.defineProperty(t, bc, {
      value: e
    }), t;
  }(qe.closeSync), /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && process.on("exit", function() {
    gi(qe[ut]), ov.equal(qe[ut].length, 0);
  });
}
Dt[ut] || yv(Dt, qe[ut]);
var Lt = Fd(lP(qe));
process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !qe.__patched && (Lt = Fd(qe), qe.__patched = !0);
function Fd(e) {
  aP(e), e.gracefulify = Fd, e.createReadStream = C, e.createWriteStream = z;
  var t = e.readFile;
  e.readFile = r;
  function r(Q, I, W) {
    return typeof I == "function" && (W = I, I = null), X(Q, I, W);
    function X(ce, V, B, Y) {
      return t(ce, V, function(k) {
        k && (k.code === "EMFILE" || k.code === "ENFILE") ? Ni([X, [ce, V, B], k, Y || Date.now(), Date.now()]) : typeof B == "function" && B.apply(this, arguments);
      });
    }
  }
  var n = e.writeFile;
  e.writeFile = i;
  function i(Q, I, W, X) {
    return typeof W == "function" && (X = W, W = null), ce(Q, I, W, X);
    function ce(V, B, Y, k, j) {
      return n(V, B, Y, function(M) {
        M && (M.code === "EMFILE" || M.code === "ENFILE") ? Ni([ce, [V, B, Y, k], M, j || Date.now(), Date.now()]) : typeof k == "function" && k.apply(this, arguments);
      });
    }
  }
  var s = e.appendFile;
  s && (e.appendFile = o);
  function o(Q, I, W, X) {
    return typeof W == "function" && (X = W, W = null), ce(Q, I, W, X);
    function ce(V, B, Y, k, j) {
      return s(V, B, Y, function(M) {
        M && (M.code === "EMFILE" || M.code === "ENFILE") ? Ni([ce, [V, B, Y, k], M, j || Date.now(), Date.now()]) : typeof k == "function" && k.apply(this, arguments);
      });
    }
  }
  var a = e.copyFile;
  a && (e.copyFile = c);
  function c(Q, I, W, X) {
    return typeof W == "function" && (X = W, W = 0), ce(Q, I, W, X);
    function ce(V, B, Y, k, j) {
      return a(V, B, Y, function(M) {
        M && (M.code === "EMFILE" || M.code === "ENFILE") ? Ni([ce, [V, B, Y, k], M, j || Date.now(), Date.now()]) : typeof k == "function" && k.apply(this, arguments);
      });
    }
  }
  var u = e.readdir;
  e.readdir = f;
  var l = /^v[0-5]\./;
  function f(Q, I, W) {
    typeof I == "function" && (W = I, I = null);
    var X = l.test(process.version) ? function(B, Y, k, j) {
      return u(B, ce(
        B,
        Y,
        k,
        j
      ));
    } : function(B, Y, k, j) {
      return u(B, Y, ce(
        B,
        Y,
        k,
        j
      ));
    };
    return X(Q, I, W);
    function ce(V, B, Y, k) {
      return function(j, M) {
        j && (j.code === "EMFILE" || j.code === "ENFILE") ? Ni([
          X,
          [V, B, Y],
          j,
          k || Date.now(),
          Date.now()
        ]) : (M && M.sort && M.sort(), typeof Y == "function" && Y.call(this, j, M));
      };
    }
  }
  if (process.version.substr(0, 4) === "v0.8") {
    var h = cP(e);
    m = h.ReadStream, O = h.WriteStream;
  }
  var p = e.ReadStream;
  p && (m.prototype = Object.create(p.prototype), m.prototype.open = E);
  var v = e.WriteStream;
  v && (O.prototype = Object.create(v.prototype), O.prototype.open = N), Object.defineProperty(e, "ReadStream", {
    get: function() {
      return m;
    },
    set: function(Q) {
      m = Q;
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(e, "WriteStream", {
    get: function() {
      return O;
    },
    set: function(Q) {
      O = Q;
    },
    enumerable: !0,
    configurable: !0
  });
  var g = m;
  Object.defineProperty(e, "FileReadStream", {
    get: function() {
      return g;
    },
    set: function(Q) {
      g = Q;
    },
    enumerable: !0,
    configurable: !0
  });
  var y = O;
  Object.defineProperty(e, "FileWriteStream", {
    get: function() {
      return y;
    },
    set: function(Q) {
      y = Q;
    },
    enumerable: !0,
    configurable: !0
  });
  function m(Q, I) {
    return this instanceof m ? (p.apply(this, arguments), this) : m.apply(Object.create(m.prototype), arguments);
  }
  function E() {
    var Q = this;
    le(Q.path, Q.flags, Q.mode, function(I, W) {
      I ? (Q.autoClose && Q.destroy(), Q.emit("error", I)) : (Q.fd = W, Q.emit("open", W), Q.read());
    });
  }
  function O(Q, I) {
    return this instanceof O ? (v.apply(this, arguments), this) : O.apply(Object.create(O.prototype), arguments);
  }
  function N() {
    var Q = this;
    le(Q.path, Q.flags, Q.mode, function(I, W) {
      I ? (Q.destroy(), Q.emit("error", I)) : (Q.fd = W, Q.emit("open", W));
    });
  }
  function C(Q, I) {
    return new e.ReadStream(Q, I);
  }
  function z(Q, I) {
    return new e.WriteStream(Q, I);
  }
  var J = e.open;
  e.open = le;
  function le(Q, I, W, X) {
    return typeof W == "function" && (X = W, W = null), ce(Q, I, W, X);
    function ce(V, B, Y, k, j) {
      return J(V, B, Y, function(M, R) {
        M && (M.code === "EMFILE" || M.code === "ENFILE") ? Ni([ce, [V, B, Y, k], M, j || Date.now(), Date.now()]) : typeof k == "function" && k.apply(this, arguments);
      });
    }
  }
  return e;
}
function Ni(e) {
  gi("ENQUEUE", e[0].name, e[1]), qe[ut].push(e), Ld();
}
var $a;
function _g() {
  for (var e = Date.now(), t = 0; t < qe[ut].length; ++t)
    qe[ut][t].length > 2 && (qe[ut][t][3] = e, qe[ut][t][4] = e);
  Ld();
}
function Ld() {
  if (clearTimeout($a), $a = void 0, qe[ut].length !== 0) {
    var e = qe[ut].shift(), t = e[0], r = e[1], n = e[2], i = e[3], s = e[4];
    if (i === void 0)
      gi("RETRY", t.name, r), t.apply(null, r);
    else if (Date.now() - i >= 6e4) {
      gi("TIMEOUT", t.name, r);
      var o = r.pop();
      typeof o == "function" && o.call(null, n);
    } else {
      var a = Date.now() - s, c = Math.max(s - i, 1), u = Math.min(c * 1.2, 100);
      a >= u ? (gi("RETRY", t.name, r), t.apply(null, r.concat([i]))) : qe[ut].push(e);
    }
    $a === void 0 && ($a = setTimeout(Ld, 0));
  }
}
(function(e) {
  const t = Ft.fromCallback, r = Lt, n = [
    "access",
    "appendFile",
    "chmod",
    "chown",
    "close",
    "copyFile",
    "fchmod",
    "fchown",
    "fdatasync",
    "fstat",
    "fsync",
    "ftruncate",
    "futimes",
    "lchmod",
    "lchown",
    "link",
    "lstat",
    "mkdir",
    "mkdtemp",
    "open",
    "opendir",
    "readdir",
    "readFile",
    "readlink",
    "realpath",
    "rename",
    "rm",
    "rmdir",
    "stat",
    "symlink",
    "truncate",
    "unlink",
    "utimes",
    "writeFile"
  ].filter((i) => typeof r[i] == "function");
  Object.assign(e, r), n.forEach((i) => {
    e[i] = t(r[i]);
  }), e.exists = function(i, s) {
    return typeof s == "function" ? r.exists(i, s) : new Promise((o) => r.exists(i, o));
  }, e.read = function(i, s, o, a, c, u) {
    return typeof u == "function" ? r.read(i, s, o, a, c, u) : new Promise((l, f) => {
      r.read(i, s, o, a, c, (h, p, v) => {
        if (h) return f(h);
        l({ bytesRead: p, buffer: v });
      });
    });
  }, e.write = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.write(i, s, ...o) : new Promise((a, c) => {
      r.write(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffer: f });
      });
    });
  }, typeof r.writev == "function" && (e.writev = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.writev(i, s, ...o) : new Promise((a, c) => {
      r.writev(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffers: f });
      });
    });
  }), typeof r.realpath.native == "function" ? e.realpath.native = t(r.realpath.native) : process.emitWarning(
    "fs.realpath.native is not a function. Is fs being monkey-patched?",
    "Warning",
    "fs-extra-WARN0003"
  );
})(bi);
var jd = {}, $v = {};
const dP = Se;
$v.checkPath = function(t) {
  if (process.platform === "win32" && /[<>:"|?*]/.test(t.replace(dP.parse(t).root, ""))) {
    const n = new Error(`Path contains invalid characters: ${t}`);
    throw n.code = "EINVAL", n;
  }
};
const vv = bi, { checkPath: _v } = $v, Ev = (e) => {
  const t = { mode: 511 };
  return typeof e == "number" ? e : { ...t, ...e }.mode;
};
jd.makeDir = async (e, t) => (_v(e), vv.mkdir(e, {
  mode: Ev(t),
  recursive: !0
}));
jd.makeDirSync = (e, t) => (_v(e), vv.mkdirSync(e, {
  mode: Ev(t),
  recursive: !0
}));
const hP = Ft.fromPromise, { makeDir: pP, makeDirSync: Eu } = jd, wu = hP(pP);
var qr = {
  mkdirs: wu,
  mkdirsSync: Eu,
  // alias
  mkdirp: wu,
  mkdirpSync: Eu,
  ensureDir: wu,
  ensureDirSync: Eu
};
const mP = Ft.fromPromise, wv = bi;
function gP(e) {
  return wv.access(e).then(() => !0).catch(() => !1);
}
var Si = {
  pathExists: mP(gP),
  pathExistsSync: wv.existsSync
};
const is = Lt;
function yP(e, t, r, n) {
  is.open(e, "r+", (i, s) => {
    if (i) return n(i);
    is.futimes(s, t, r, (o) => {
      is.close(s, (a) => {
        n && n(o || a);
      });
    });
  });
}
function $P(e, t, r) {
  const n = is.openSync(e, "r+");
  return is.futimesSync(n, t, r), is.closeSync(n);
}
var bv = {
  utimesMillis: yP,
  utimesMillisSync: $P
};
const ps = bi, rt = Se, vP = zc;
function _P(e, t, r) {
  const n = r.dereference ? (i) => ps.stat(i, { bigint: !0 }) : (i) => ps.lstat(i, { bigint: !0 });
  return Promise.all([
    n(e),
    n(t).catch((i) => {
      if (i.code === "ENOENT") return null;
      throw i;
    })
  ]).then(([i, s]) => ({ srcStat: i, destStat: s }));
}
function EP(e, t, r) {
  let n;
  const i = r.dereference ? (o) => ps.statSync(o, { bigint: !0 }) : (o) => ps.lstatSync(o, { bigint: !0 }), s = i(e);
  try {
    n = i(t);
  } catch (o) {
    if (o.code === "ENOENT") return { srcStat: s, destStat: null };
    throw o;
  }
  return { srcStat: s, destStat: n };
}
function wP(e, t, r, n, i) {
  vP.callbackify(_P)(e, t, n, (s, o) => {
    if (s) return i(s);
    const { srcStat: a, destStat: c } = o;
    if (c) {
      if (zo(a, c)) {
        const u = rt.basename(e), l = rt.basename(t);
        return r === "move" && u !== l && u.toLowerCase() === l.toLowerCase() ? i(null, { srcStat: a, destStat: c, isChangingCase: !0 }) : i(new Error("Source and destination must not be the same."));
      }
      if (a.isDirectory() && !c.isDirectory())
        return i(new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`));
      if (!a.isDirectory() && c.isDirectory())
        return i(new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`));
    }
    return a.isDirectory() && Ud(e, t) ? i(new Error(Yc(e, t, r))) : i(null, { srcStat: a, destStat: c });
  });
}
function bP(e, t, r, n) {
  const { srcStat: i, destStat: s } = EP(e, t, n);
  if (s) {
    if (zo(i, s)) {
      const o = rt.basename(e), a = rt.basename(t);
      if (r === "move" && o !== a && o.toLowerCase() === a.toLowerCase())
        return { srcStat: i, destStat: s, isChangingCase: !0 };
      throw new Error("Source and destination must not be the same.");
    }
    if (i.isDirectory() && !s.isDirectory())
      throw new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`);
    if (!i.isDirectory() && s.isDirectory())
      throw new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`);
  }
  if (i.isDirectory() && Ud(e, t))
    throw new Error(Yc(e, t, r));
  return { srcStat: i, destStat: s };
}
function Sv(e, t, r, n, i) {
  const s = rt.resolve(rt.dirname(e)), o = rt.resolve(rt.dirname(r));
  if (o === s || o === rt.parse(o).root) return i();
  ps.stat(o, { bigint: !0 }, (a, c) => a ? a.code === "ENOENT" ? i() : i(a) : zo(t, c) ? i(new Error(Yc(e, r, n))) : Sv(e, t, o, n, i));
}
function Pv(e, t, r, n) {
  const i = rt.resolve(rt.dirname(e)), s = rt.resolve(rt.dirname(r));
  if (s === i || s === rt.parse(s).root) return;
  let o;
  try {
    o = ps.statSync(s, { bigint: !0 });
  } catch (a) {
    if (a.code === "ENOENT") return;
    throw a;
  }
  if (zo(t, o))
    throw new Error(Yc(e, r, n));
  return Pv(e, t, s, n);
}
function zo(e, t) {
  return t.ino && t.dev && t.ino === e.ino && t.dev === e.dev;
}
function Ud(e, t) {
  const r = rt.resolve(e).split(rt.sep).filter((i) => i), n = rt.resolve(t).split(rt.sep).filter((i) => i);
  return r.reduce((i, s, o) => i && n[o] === s, !0);
}
function Yc(e, t, r) {
  return `Cannot ${r} '${e}' to a subdirectory of itself, '${t}'.`;
}
var bs = {
  checkPaths: wP,
  checkPathsSync: bP,
  checkParentPaths: Sv,
  checkParentPathsSync: Pv,
  isSrcSubdir: Ud,
  areIdentical: zo
};
const zt = Lt, So = Se, SP = qr.mkdirs, PP = Si.pathExists, TP = bv.utimesMillis, Po = bs;
function AP(e, t, r, n) {
  typeof r == "function" && !n ? (n = r, r = {}) : typeof r == "function" && (r = { filter: r }), n = n || function() {
  }, r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0001"
  ), Po.checkPaths(e, t, "copy", r, (i, s) => {
    if (i) return n(i);
    const { srcStat: o, destStat: a } = s;
    Po.checkParentPaths(e, o, t, "copy", (c) => c ? n(c) : r.filter ? Tv(Eg, a, e, t, r, n) : Eg(a, e, t, r, n));
  });
}
function Eg(e, t, r, n, i) {
  const s = So.dirname(r);
  PP(s, (o, a) => {
    if (o) return i(o);
    if (a) return Sc(e, t, r, n, i);
    SP(s, (c) => c ? i(c) : Sc(e, t, r, n, i));
  });
}
function Tv(e, t, r, n, i, s) {
  Promise.resolve(i.filter(r, n)).then((o) => o ? e(t, r, n, i, s) : s(), (o) => s(o));
}
function OP(e, t, r, n, i) {
  return n.filter ? Tv(Sc, e, t, r, n, i) : Sc(e, t, r, n, i);
}
function Sc(e, t, r, n, i) {
  (n.dereference ? zt.stat : zt.lstat)(t, (o, a) => o ? i(o) : a.isDirectory() ? FP(a, e, t, r, n, i) : a.isFile() || a.isCharacterDevice() || a.isBlockDevice() ? RP(a, e, t, r, n, i) : a.isSymbolicLink() ? UP(e, t, r, n, i) : a.isSocket() ? i(new Error(`Cannot copy a socket file: ${t}`)) : a.isFIFO() ? i(new Error(`Cannot copy a FIFO pipe: ${t}`)) : i(new Error(`Unknown file: ${t}`)));
}
function RP(e, t, r, n, i, s) {
  return t ? NP(e, r, n, i, s) : Av(e, r, n, i, s);
}
function NP(e, t, r, n, i) {
  if (n.overwrite)
    zt.unlink(r, (s) => s ? i(s) : Av(e, t, r, n, i));
  else return n.errorOnExist ? i(new Error(`'${r}' already exists`)) : i();
}
function Av(e, t, r, n, i) {
  zt.copyFile(t, r, (s) => s ? i(s) : n.preserveTimestamps ? IP(e.mode, t, r, i) : Xc(r, e.mode, i));
}
function IP(e, t, r, n) {
  return CP(e) ? DP(r, e, (i) => i ? n(i) : wg(e, t, r, n)) : wg(e, t, r, n);
}
function CP(e) {
  return (e & 128) === 0;
}
function DP(e, t, r) {
  return Xc(e, t | 128, r);
}
function wg(e, t, r, n) {
  kP(t, r, (i) => i ? n(i) : Xc(r, e, n));
}
function Xc(e, t, r) {
  return zt.chmod(e, t, r);
}
function kP(e, t, r) {
  zt.stat(e, (n, i) => n ? r(n) : TP(t, i.atime, i.mtime, r));
}
function FP(e, t, r, n, i, s) {
  return t ? Ov(r, n, i, s) : LP(e.mode, r, n, i, s);
}
function LP(e, t, r, n, i) {
  zt.mkdir(r, (s) => {
    if (s) return i(s);
    Ov(t, r, n, (o) => o ? i(o) : Xc(r, e, i));
  });
}
function Ov(e, t, r, n) {
  zt.readdir(e, (i, s) => i ? n(i) : Rv(s, e, t, r, n));
}
function Rv(e, t, r, n, i) {
  const s = e.pop();
  return s ? jP(e, s, t, r, n, i) : i();
}
function jP(e, t, r, n, i, s) {
  const o = So.join(r, t), a = So.join(n, t);
  Po.checkPaths(o, a, "copy", i, (c, u) => {
    if (c) return s(c);
    const { destStat: l } = u;
    OP(l, o, a, i, (f) => f ? s(f) : Rv(e, r, n, i, s));
  });
}
function UP(e, t, r, n, i) {
  zt.readlink(t, (s, o) => {
    if (s) return i(s);
    if (n.dereference && (o = So.resolve(process.cwd(), o)), e)
      zt.readlink(r, (a, c) => a ? a.code === "EINVAL" || a.code === "UNKNOWN" ? zt.symlink(o, r, i) : i(a) : (n.dereference && (c = So.resolve(process.cwd(), c)), Po.isSrcSubdir(o, c) ? i(new Error(`Cannot copy '${o}' to a subdirectory of itself, '${c}'.`)) : e.isDirectory() && Po.isSrcSubdir(c, o) ? i(new Error(`Cannot overwrite '${c}' with '${o}'.`)) : MP(o, r, i)));
    else
      return zt.symlink(o, r, i);
  });
}
function MP(e, t, r) {
  zt.unlink(t, (n) => n ? r(n) : zt.symlink(e, t, r));
}
var xP = AP;
const bt = Lt, To = Se, VP = qr.mkdirsSync, qP = bv.utimesMillisSync, Ao = bs;
function BP(e, t, r) {
  typeof r == "function" && (r = { filter: r }), r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0002"
  );
  const { srcStat: n, destStat: i } = Ao.checkPathsSync(e, t, "copy", r);
  return Ao.checkParentPathsSync(e, n, t, "copy"), HP(i, e, t, r);
}
function HP(e, t, r, n) {
  if (n.filter && !n.filter(t, r)) return;
  const i = To.dirname(r);
  return bt.existsSync(i) || VP(i), Nv(e, t, r, n);
}
function GP(e, t, r, n) {
  if (!(n.filter && !n.filter(t, r)))
    return Nv(e, t, r, n);
}
function Nv(e, t, r, n) {
  const s = (n.dereference ? bt.statSync : bt.lstatSync)(t);
  if (s.isDirectory()) return QP(s, e, t, r, n);
  if (s.isFile() || s.isCharacterDevice() || s.isBlockDevice()) return zP(s, e, t, r, n);
  if (s.isSymbolicLink()) return tT(e, t, r, n);
  throw s.isSocket() ? new Error(`Cannot copy a socket file: ${t}`) : s.isFIFO() ? new Error(`Cannot copy a FIFO pipe: ${t}`) : new Error(`Unknown file: ${t}`);
}
function zP(e, t, r, n, i) {
  return t ? WP(e, r, n, i) : Iv(e, r, n, i);
}
function WP(e, t, r, n) {
  if (n.overwrite)
    return bt.unlinkSync(r), Iv(e, t, r, n);
  if (n.errorOnExist)
    throw new Error(`'${r}' already exists`);
}
function Iv(e, t, r, n) {
  return bt.copyFileSync(t, r), n.preserveTimestamps && KP(e.mode, t, r), Md(r, e.mode);
}
function KP(e, t, r) {
  return YP(e) && XP(r, e), JP(t, r);
}
function YP(e) {
  return (e & 128) === 0;
}
function XP(e, t) {
  return Md(e, t | 128);
}
function Md(e, t) {
  return bt.chmodSync(e, t);
}
function JP(e, t) {
  const r = bt.statSync(e);
  return qP(t, r.atime, r.mtime);
}
function QP(e, t, r, n, i) {
  return t ? Cv(r, n, i) : ZP(e.mode, r, n, i);
}
function ZP(e, t, r, n) {
  return bt.mkdirSync(r), Cv(t, r, n), Md(r, e);
}
function Cv(e, t, r) {
  bt.readdirSync(e).forEach((n) => eT(n, e, t, r));
}
function eT(e, t, r, n) {
  const i = To.join(t, e), s = To.join(r, e), { destStat: o } = Ao.checkPathsSync(i, s, "copy", n);
  return GP(o, i, s, n);
}
function tT(e, t, r, n) {
  let i = bt.readlinkSync(t);
  if (n.dereference && (i = To.resolve(process.cwd(), i)), e) {
    let s;
    try {
      s = bt.readlinkSync(r);
    } catch (o) {
      if (o.code === "EINVAL" || o.code === "UNKNOWN") return bt.symlinkSync(i, r);
      throw o;
    }
    if (n.dereference && (s = To.resolve(process.cwd(), s)), Ao.isSrcSubdir(i, s))
      throw new Error(`Cannot copy '${i}' to a subdirectory of itself, '${s}'.`);
    if (bt.statSync(r).isDirectory() && Ao.isSrcSubdir(s, i))
      throw new Error(`Cannot overwrite '${s}' with '${i}'.`);
    return rT(i, r);
  } else
    return bt.symlinkSync(i, r);
}
function rT(e, t) {
  return bt.unlinkSync(t), bt.symlinkSync(e, t);
}
var nT = BP;
const iT = Ft.fromCallback;
var xd = {
  copy: iT(xP),
  copySync: nT
};
const bg = Lt, Dv = Se, Ne = ov, Oo = process.platform === "win32";
function kv(e) {
  [
    "unlink",
    "chmod",
    "stat",
    "lstat",
    "rmdir",
    "readdir"
  ].forEach((r) => {
    e[r] = e[r] || bg[r], r = r + "Sync", e[r] = e[r] || bg[r];
  }), e.maxBusyTries = e.maxBusyTries || 3;
}
function Vd(e, t, r) {
  let n = 0;
  typeof t == "function" && (r = t, t = {}), Ne(e, "rimraf: missing path"), Ne.strictEqual(typeof e, "string", "rimraf: path should be a string"), Ne.strictEqual(typeof r, "function", "rimraf: callback function required"), Ne(t, "rimraf: invalid options argument provided"), Ne.strictEqual(typeof t, "object", "rimraf: options should be object"), kv(t), Sg(e, t, function i(s) {
    if (s) {
      if ((s.code === "EBUSY" || s.code === "ENOTEMPTY" || s.code === "EPERM") && n < t.maxBusyTries) {
        n++;
        const o = n * 100;
        return setTimeout(() => Sg(e, t, i), o);
      }
      s.code === "ENOENT" && (s = null);
    }
    r(s);
  });
}
function Sg(e, t, r) {
  Ne(e), Ne(t), Ne(typeof r == "function"), t.lstat(e, (n, i) => {
    if (n && n.code === "ENOENT")
      return r(null);
    if (n && n.code === "EPERM" && Oo)
      return Pg(e, t, n, r);
    if (i && i.isDirectory())
      return oc(e, t, n, r);
    t.unlink(e, (s) => {
      if (s) {
        if (s.code === "ENOENT")
          return r(null);
        if (s.code === "EPERM")
          return Oo ? Pg(e, t, s, r) : oc(e, t, s, r);
        if (s.code === "EISDIR")
          return oc(e, t, s, r);
      }
      return r(s);
    });
  });
}
function Pg(e, t, r, n) {
  Ne(e), Ne(t), Ne(typeof n == "function"), t.chmod(e, 438, (i) => {
    i ? n(i.code === "ENOENT" ? null : r) : t.stat(e, (s, o) => {
      s ? n(s.code === "ENOENT" ? null : r) : o.isDirectory() ? oc(e, t, r, n) : t.unlink(e, n);
    });
  });
}
function Tg(e, t, r) {
  let n;
  Ne(e), Ne(t);
  try {
    t.chmodSync(e, 438);
  } catch (i) {
    if (i.code === "ENOENT")
      return;
    throw r;
  }
  try {
    n = t.statSync(e);
  } catch (i) {
    if (i.code === "ENOENT")
      return;
    throw r;
  }
  n.isDirectory() ? ac(e, t, r) : t.unlinkSync(e);
}
function oc(e, t, r, n) {
  Ne(e), Ne(t), Ne(typeof n == "function"), t.rmdir(e, (i) => {
    i && (i.code === "ENOTEMPTY" || i.code === "EEXIST" || i.code === "EPERM") ? sT(e, t, n) : i && i.code === "ENOTDIR" ? n(r) : n(i);
  });
}
function sT(e, t, r) {
  Ne(e), Ne(t), Ne(typeof r == "function"), t.readdir(e, (n, i) => {
    if (n) return r(n);
    let s = i.length, o;
    if (s === 0) return t.rmdir(e, r);
    i.forEach((a) => {
      Vd(Dv.join(e, a), t, (c) => {
        if (!o) {
          if (c) return r(o = c);
          --s === 0 && t.rmdir(e, r);
        }
      });
    });
  });
}
function Fv(e, t) {
  let r;
  t = t || {}, kv(t), Ne(e, "rimraf: missing path"), Ne.strictEqual(typeof e, "string", "rimraf: path should be a string"), Ne(t, "rimraf: missing options"), Ne.strictEqual(typeof t, "object", "rimraf: options should be object");
  try {
    r = t.lstatSync(e);
  } catch (n) {
    if (n.code === "ENOENT")
      return;
    n.code === "EPERM" && Oo && Tg(e, t, n);
  }
  try {
    r && r.isDirectory() ? ac(e, t, null) : t.unlinkSync(e);
  } catch (n) {
    if (n.code === "ENOENT")
      return;
    if (n.code === "EPERM")
      return Oo ? Tg(e, t, n) : ac(e, t, n);
    if (n.code !== "EISDIR")
      throw n;
    ac(e, t, n);
  }
}
function ac(e, t, r) {
  Ne(e), Ne(t);
  try {
    t.rmdirSync(e);
  } catch (n) {
    if (n.code === "ENOTDIR")
      throw r;
    if (n.code === "ENOTEMPTY" || n.code === "EEXIST" || n.code === "EPERM")
      oT(e, t);
    else if (n.code !== "ENOENT")
      throw n;
  }
}
function oT(e, t) {
  if (Ne(e), Ne(t), t.readdirSync(e).forEach((r) => Fv(Dv.join(e, r), t)), Oo) {
    const r = Date.now();
    do
      try {
        return t.rmdirSync(e, t);
      } catch {
      }
    while (Date.now() - r < 500);
  } else
    return t.rmdirSync(e, t);
}
var aT = Vd;
Vd.sync = Fv;
const Pc = Lt, cT = Ft.fromCallback, Lv = aT;
function lT(e, t) {
  if (Pc.rm) return Pc.rm(e, { recursive: !0, force: !0 }, t);
  Lv(e, t);
}
function uT(e) {
  if (Pc.rmSync) return Pc.rmSync(e, { recursive: !0, force: !0 });
  Lv.sync(e);
}
var Jc = {
  remove: cT(lT),
  removeSync: uT
};
const fT = Ft.fromPromise, jv = bi, Uv = Se, Mv = qr, xv = Jc, Ag = fT(async function(t) {
  let r;
  try {
    r = await jv.readdir(t);
  } catch {
    return Mv.mkdirs(t);
  }
  return Promise.all(r.map((n) => xv.remove(Uv.join(t, n))));
});
function Og(e) {
  let t;
  try {
    t = jv.readdirSync(e);
  } catch {
    return Mv.mkdirsSync(e);
  }
  t.forEach((r) => {
    r = Uv.join(e, r), xv.removeSync(r);
  });
}
var dT = {
  emptyDirSync: Og,
  emptydirSync: Og,
  emptyDir: Ag,
  emptydir: Ag
};
const hT = Ft.fromCallback, Vv = Se, Nn = Lt, qv = qr;
function pT(e, t) {
  function r() {
    Nn.writeFile(e, "", (n) => {
      if (n) return t(n);
      t();
    });
  }
  Nn.stat(e, (n, i) => {
    if (!n && i.isFile()) return t();
    const s = Vv.dirname(e);
    Nn.stat(s, (o, a) => {
      if (o)
        return o.code === "ENOENT" ? qv.mkdirs(s, (c) => {
          if (c) return t(c);
          r();
        }) : t(o);
      a.isDirectory() ? r() : Nn.readdir(s, (c) => {
        if (c) return t(c);
      });
    });
  });
}
function mT(e) {
  let t;
  try {
    t = Nn.statSync(e);
  } catch {
  }
  if (t && t.isFile()) return;
  const r = Vv.dirname(e);
  try {
    Nn.statSync(r).isDirectory() || Nn.readdirSync(r);
  } catch (n) {
    if (n && n.code === "ENOENT") qv.mkdirsSync(r);
    else throw n;
  }
  Nn.writeFileSync(e, "");
}
var gT = {
  createFile: hT(pT),
  createFileSync: mT
};
const yT = Ft.fromCallback, Bv = Se, bn = Lt, Hv = qr, $T = Si.pathExists, { areIdentical: Gv } = bs;
function vT(e, t, r) {
  function n(i, s) {
    bn.link(i, s, (o) => {
      if (o) return r(o);
      r(null);
    });
  }
  bn.lstat(t, (i, s) => {
    bn.lstat(e, (o, a) => {
      if (o)
        return o.message = o.message.replace("lstat", "ensureLink"), r(o);
      if (s && Gv(a, s)) return r(null);
      const c = Bv.dirname(t);
      $T(c, (u, l) => {
        if (u) return r(u);
        if (l) return n(e, t);
        Hv.mkdirs(c, (f) => {
          if (f) return r(f);
          n(e, t);
        });
      });
    });
  });
}
function _T(e, t) {
  let r;
  try {
    r = bn.lstatSync(t);
  } catch {
  }
  try {
    const s = bn.lstatSync(e);
    if (r && Gv(s, r)) return;
  } catch (s) {
    throw s.message = s.message.replace("lstat", "ensureLink"), s;
  }
  const n = Bv.dirname(t);
  return bn.existsSync(n) || Hv.mkdirsSync(n), bn.linkSync(e, t);
}
var ET = {
  createLink: yT(vT),
  createLinkSync: _T
};
const In = Se, uo = Lt, wT = Si.pathExists;
function bT(e, t, r) {
  if (In.isAbsolute(e))
    return uo.lstat(e, (n) => n ? (n.message = n.message.replace("lstat", "ensureSymlink"), r(n)) : r(null, {
      toCwd: e,
      toDst: e
    }));
  {
    const n = In.dirname(t), i = In.join(n, e);
    return wT(i, (s, o) => s ? r(s) : o ? r(null, {
      toCwd: i,
      toDst: e
    }) : uo.lstat(e, (a) => a ? (a.message = a.message.replace("lstat", "ensureSymlink"), r(a)) : r(null, {
      toCwd: e,
      toDst: In.relative(n, e)
    })));
  }
}
function ST(e, t) {
  let r;
  if (In.isAbsolute(e)) {
    if (r = uo.existsSync(e), !r) throw new Error("absolute srcpath does not exist");
    return {
      toCwd: e,
      toDst: e
    };
  } else {
    const n = In.dirname(t), i = In.join(n, e);
    if (r = uo.existsSync(i), r)
      return {
        toCwd: i,
        toDst: e
      };
    if (r = uo.existsSync(e), !r) throw new Error("relative srcpath does not exist");
    return {
      toCwd: e,
      toDst: In.relative(n, e)
    };
  }
}
var PT = {
  symlinkPaths: bT,
  symlinkPathsSync: ST
};
const zv = Lt;
function TT(e, t, r) {
  if (r = typeof t == "function" ? t : r, t = typeof t == "function" ? !1 : t, t) return r(null, t);
  zv.lstat(e, (n, i) => {
    if (n) return r(null, "file");
    t = i && i.isDirectory() ? "dir" : "file", r(null, t);
  });
}
function AT(e, t) {
  let r;
  if (t) return t;
  try {
    r = zv.lstatSync(e);
  } catch {
    return "file";
  }
  return r && r.isDirectory() ? "dir" : "file";
}
var OT = {
  symlinkType: TT,
  symlinkTypeSync: AT
};
const RT = Ft.fromCallback, Wv = Se, $r = bi, Kv = qr, NT = Kv.mkdirs, IT = Kv.mkdirsSync, Yv = PT, CT = Yv.symlinkPaths, DT = Yv.symlinkPathsSync, Xv = OT, kT = Xv.symlinkType, FT = Xv.symlinkTypeSync, LT = Si.pathExists, { areIdentical: Jv } = bs;
function jT(e, t, r, n) {
  n = typeof r == "function" ? r : n, r = typeof r == "function" ? !1 : r, $r.lstat(t, (i, s) => {
    !i && s.isSymbolicLink() ? Promise.all([
      $r.stat(e),
      $r.stat(t)
    ]).then(([o, a]) => {
      if (Jv(o, a)) return n(null);
      Rg(e, t, r, n);
    }) : Rg(e, t, r, n);
  });
}
function Rg(e, t, r, n) {
  CT(e, t, (i, s) => {
    if (i) return n(i);
    e = s.toDst, kT(s.toCwd, r, (o, a) => {
      if (o) return n(o);
      const c = Wv.dirname(t);
      LT(c, (u, l) => {
        if (u) return n(u);
        if (l) return $r.symlink(e, t, a, n);
        NT(c, (f) => {
          if (f) return n(f);
          $r.symlink(e, t, a, n);
        });
      });
    });
  });
}
function UT(e, t, r) {
  let n;
  try {
    n = $r.lstatSync(t);
  } catch {
  }
  if (n && n.isSymbolicLink()) {
    const a = $r.statSync(e), c = $r.statSync(t);
    if (Jv(a, c)) return;
  }
  const i = DT(e, t);
  e = i.toDst, r = FT(i.toCwd, r);
  const s = Wv.dirname(t);
  return $r.existsSync(s) || IT(s), $r.symlinkSync(e, t, r);
}
var MT = {
  createSymlink: RT(jT),
  createSymlinkSync: UT
};
const { createFile: Ng, createFileSync: Ig } = gT, { createLink: Cg, createLinkSync: Dg } = ET, { createSymlink: kg, createSymlinkSync: Fg } = MT;
var xT = {
  // file
  createFile: Ng,
  createFileSync: Ig,
  ensureFile: Ng,
  ensureFileSync: Ig,
  // link
  createLink: Cg,
  createLinkSync: Dg,
  ensureLink: Cg,
  ensureLinkSync: Dg,
  // symlink
  createSymlink: kg,
  createSymlinkSync: Fg,
  ensureSymlink: kg,
  ensureSymlinkSync: Fg
};
function VT(e, { EOL: t = `
`, finalEOL: r = !0, replacer: n = null, spaces: i } = {}) {
  const s = r ? t : "", o = JSON.stringify(e, n, i);
  if (o === void 0)
    throw new TypeError(`Converting ${typeof e} value to JSON is not supported`);
  return o.replace(/\n/g, t) + s;
}
function qT(e) {
  return Buffer.isBuffer(e) && (e = e.toString("utf8")), e.replace(/^\uFEFF/, "");
}
var qd = { stringify: VT, stripBom: qT };
let ms;
try {
  ms = Lt;
} catch {
  ms = Zt;
}
const Qc = Ft, { stringify: Qv, stripBom: Zv } = qd;
async function BT(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const r = t.fs || ms, n = "throws" in t ? t.throws : !0;
  let i = await Qc.fromCallback(r.readFile)(e, t);
  i = Zv(i);
  let s;
  try {
    s = JSON.parse(i, t ? t.reviver : null);
  } catch (o) {
    if (n)
      throw o.message = `${e}: ${o.message}`, o;
    return null;
  }
  return s;
}
const HT = Qc.fromPromise(BT);
function GT(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const r = t.fs || ms, n = "throws" in t ? t.throws : !0;
  try {
    let i = r.readFileSync(e, t);
    return i = Zv(i), JSON.parse(i, t.reviver);
  } catch (i) {
    if (n)
      throw i.message = `${e}: ${i.message}`, i;
    return null;
  }
}
async function zT(e, t, r = {}) {
  const n = r.fs || ms, i = Qv(t, r);
  await Qc.fromCallback(n.writeFile)(e, i, r);
}
const WT = Qc.fromPromise(zT);
function KT(e, t, r = {}) {
  const n = r.fs || ms, i = Qv(t, r);
  return n.writeFileSync(e, i, r);
}
var YT = {
  readFile: HT,
  readFileSync: GT,
  writeFile: WT,
  writeFileSync: KT
};
const va = YT;
var XT = {
  // jsonfile exports
  readJson: va.readFile,
  readJsonSync: va.readFileSync,
  writeJson: va.writeFile,
  writeJsonSync: va.writeFileSync
};
const JT = Ft.fromCallback, fo = Lt, e_ = Se, t_ = qr, QT = Si.pathExists;
function ZT(e, t, r, n) {
  typeof r == "function" && (n = r, r = "utf8");
  const i = e_.dirname(e);
  QT(i, (s, o) => {
    if (s) return n(s);
    if (o) return fo.writeFile(e, t, r, n);
    t_.mkdirs(i, (a) => {
      if (a) return n(a);
      fo.writeFile(e, t, r, n);
    });
  });
}
function eA(e, ...t) {
  const r = e_.dirname(e);
  if (fo.existsSync(r))
    return fo.writeFileSync(e, ...t);
  t_.mkdirsSync(r), fo.writeFileSync(e, ...t);
}
var Bd = {
  outputFile: JT(ZT),
  outputFileSync: eA
};
const { stringify: tA } = qd, { outputFile: rA } = Bd;
async function nA(e, t, r = {}) {
  const n = tA(t, r);
  await rA(e, n, r);
}
var iA = nA;
const { stringify: sA } = qd, { outputFileSync: oA } = Bd;
function aA(e, t, r) {
  const n = sA(t, r);
  oA(e, n, r);
}
var cA = aA;
const lA = Ft.fromPromise, kt = XT;
kt.outputJson = lA(iA);
kt.outputJsonSync = cA;
kt.outputJSON = kt.outputJson;
kt.outputJSONSync = kt.outputJsonSync;
kt.writeJSON = kt.writeJson;
kt.writeJSONSync = kt.writeJsonSync;
kt.readJSON = kt.readJson;
kt.readJSONSync = kt.readJsonSync;
var uA = kt;
const fA = Lt, Nf = Se, dA = xd.copy, r_ = Jc.remove, hA = qr.mkdirp, pA = Si.pathExists, Lg = bs;
function mA(e, t, r, n) {
  typeof r == "function" && (n = r, r = {}), r = r || {};
  const i = r.overwrite || r.clobber || !1;
  Lg.checkPaths(e, t, "move", r, (s, o) => {
    if (s) return n(s);
    const { srcStat: a, isChangingCase: c = !1 } = o;
    Lg.checkParentPaths(e, a, t, "move", (u) => {
      if (u) return n(u);
      if (gA(t)) return jg(e, t, i, c, n);
      hA(Nf.dirname(t), (l) => l ? n(l) : jg(e, t, i, c, n));
    });
  });
}
function gA(e) {
  const t = Nf.dirname(e);
  return Nf.parse(t).root === t;
}
function jg(e, t, r, n, i) {
  if (n) return bu(e, t, r, i);
  if (r)
    return r_(t, (s) => s ? i(s) : bu(e, t, r, i));
  pA(t, (s, o) => s ? i(s) : o ? i(new Error("dest already exists.")) : bu(e, t, r, i));
}
function bu(e, t, r, n) {
  fA.rename(e, t, (i) => i ? i.code !== "EXDEV" ? n(i) : yA(e, t, r, n) : n());
}
function yA(e, t, r, n) {
  dA(e, t, {
    overwrite: r,
    errorOnExist: !0
  }, (s) => s ? n(s) : r_(e, n));
}
var $A = mA;
const n_ = Lt, If = Se, vA = xd.copySync, i_ = Jc.removeSync, _A = qr.mkdirpSync, Ug = bs;
function EA(e, t, r) {
  r = r || {};
  const n = r.overwrite || r.clobber || !1, { srcStat: i, isChangingCase: s = !1 } = Ug.checkPathsSync(e, t, "move", r);
  return Ug.checkParentPathsSync(e, i, t, "move"), wA(t) || _A(If.dirname(t)), bA(e, t, n, s);
}
function wA(e) {
  const t = If.dirname(e);
  return If.parse(t).root === t;
}
function bA(e, t, r, n) {
  if (n) return Su(e, t, r);
  if (r)
    return i_(t), Su(e, t, r);
  if (n_.existsSync(t)) throw new Error("dest already exists.");
  return Su(e, t, r);
}
function Su(e, t, r) {
  try {
    n_.renameSync(e, t);
  } catch (n) {
    if (n.code !== "EXDEV") throw n;
    return SA(e, t, r);
  }
}
function SA(e, t, r) {
  return vA(e, t, {
    overwrite: r,
    errorOnExist: !0
  }), i_(e);
}
var PA = EA;
const TA = Ft.fromCallback;
var AA = {
  move: TA($A),
  moveSync: PA
}, Hn = {
  // Export promiseified graceful-fs:
  ...bi,
  // Export extra methods:
  ...xd,
  ...dT,
  ...xT,
  ...uA,
  ...qr,
  ...AA,
  ...Bd,
  ...Si,
  ...Jc
}, Pi = {}, Un = {}, Ze = {}, Mn = {};
Object.defineProperty(Mn, "__esModule", { value: !0 });
Mn.CancellationError = Mn.CancellationToken = void 0;
const OA = Wc;
class RA extends OA.EventEmitter {
  get cancelled() {
    return this._cancelled || this._parent != null && this._parent.cancelled;
  }
  set parent(t) {
    this.removeParentCancelHandler(), this._parent = t, this.parentCancelHandler = () => this.cancel(), this._parent.onCancel(this.parentCancelHandler);
  }
  // babel cannot compile ... correctly for super calls
  constructor(t) {
    super(), this.parentCancelHandler = null, this._parent = null, this._cancelled = !1, t != null && (this.parent = t);
  }
  cancel() {
    this._cancelled = !0, this.emit("cancel");
  }
  onCancel(t) {
    this.cancelled ? t() : this.once("cancel", t);
  }
  createPromise(t) {
    if (this.cancelled)
      return Promise.reject(new Cf());
    const r = () => {
      if (n != null)
        try {
          this.removeListener("cancel", n), n = null;
        } catch {
        }
    };
    let n = null;
    return new Promise((i, s) => {
      let o = null;
      if (n = () => {
        try {
          o != null && (o(), o = null);
        } finally {
          s(new Cf());
        }
      }, this.cancelled) {
        n();
        return;
      }
      this.onCancel(n), t(i, s, (a) => {
        o = a;
      });
    }).then((i) => (r(), i)).catch((i) => {
      throw r(), i;
    });
  }
  removeParentCancelHandler() {
    const t = this._parent;
    t != null && this.parentCancelHandler != null && (t.removeListener("cancel", this.parentCancelHandler), this.parentCancelHandler = null);
  }
  dispose() {
    try {
      this.removeParentCancelHandler();
    } finally {
      this.removeAllListeners(), this._parent = null;
    }
  }
}
Mn.CancellationToken = RA;
class Cf extends Error {
  constructor() {
    super("cancelled");
  }
}
Mn.CancellationError = Cf;
var Ss = {};
Object.defineProperty(Ss, "__esModule", { value: !0 });
Ss.newError = NA;
function NA(e, t) {
  const r = new Error(e);
  return r.code = t, r;
}
var Qe = {}, Df = { exports: {} }, _a = { exports: {} }, Pu, Mg;
function IA() {
  if (Mg) return Pu;
  Mg = 1;
  var e = 1e3, t = e * 60, r = t * 60, n = r * 24, i = n * 7, s = n * 365.25;
  Pu = function(l, f) {
    f = f || {};
    var h = typeof l;
    if (h === "string" && l.length > 0)
      return o(l);
    if (h === "number" && isFinite(l))
      return f.long ? c(l) : a(l);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(l)
    );
  };
  function o(l) {
    if (l = String(l), !(l.length > 100)) {
      var f = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        l
      );
      if (f) {
        var h = parseFloat(f[1]), p = (f[2] || "ms").toLowerCase();
        switch (p) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return h * s;
          case "weeks":
          case "week":
          case "w":
            return h * i;
          case "days":
          case "day":
          case "d":
            return h * n;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return h * r;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return h * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return h * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return h;
          default:
            return;
        }
      }
    }
  }
  function a(l) {
    var f = Math.abs(l);
    return f >= n ? Math.round(l / n) + "d" : f >= r ? Math.round(l / r) + "h" : f >= t ? Math.round(l / t) + "m" : f >= e ? Math.round(l / e) + "s" : l + "ms";
  }
  function c(l) {
    var f = Math.abs(l);
    return f >= n ? u(l, f, n, "day") : f >= r ? u(l, f, r, "hour") : f >= t ? u(l, f, t, "minute") : f >= e ? u(l, f, e, "second") : l + " ms";
  }
  function u(l, f, h, p) {
    var v = f >= h * 1.5;
    return Math.round(l / h) + " " + p + (v ? "s" : "");
  }
  return Pu;
}
var Tu, xg;
function s_() {
  if (xg) return Tu;
  xg = 1;
  function e(t) {
    n.debug = n, n.default = n, n.coerce = u, n.disable = a, n.enable = s, n.enabled = c, n.humanize = IA(), n.destroy = l, Object.keys(t).forEach((f) => {
      n[f] = t[f];
    }), n.names = [], n.skips = [], n.formatters = {};
    function r(f) {
      let h = 0;
      for (let p = 0; p < f.length; p++)
        h = (h << 5) - h + f.charCodeAt(p), h |= 0;
      return n.colors[Math.abs(h) % n.colors.length];
    }
    n.selectColor = r;
    function n(f) {
      let h, p = null, v, g;
      function y(...m) {
        if (!y.enabled)
          return;
        const E = y, O = Number(/* @__PURE__ */ new Date()), N = O - (h || O);
        E.diff = N, E.prev = h, E.curr = O, h = O, m[0] = n.coerce(m[0]), typeof m[0] != "string" && m.unshift("%O");
        let C = 0;
        m[0] = m[0].replace(/%([a-zA-Z%])/g, (J, le) => {
          if (J === "%%")
            return "%";
          C++;
          const Q = n.formatters[le];
          if (typeof Q == "function") {
            const I = m[C];
            J = Q.call(E, I), m.splice(C, 1), C--;
          }
          return J;
        }), n.formatArgs.call(E, m), (E.log || n.log).apply(E, m);
      }
      return y.namespace = f, y.useColors = n.useColors(), y.color = n.selectColor(f), y.extend = i, y.destroy = n.destroy, Object.defineProperty(y, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => p !== null ? p : (v !== n.namespaces && (v = n.namespaces, g = n.enabled(f)), g),
        set: (m) => {
          p = m;
        }
      }), typeof n.init == "function" && n.init(y), y;
    }
    function i(f, h) {
      const p = n(this.namespace + (typeof h > "u" ? ":" : h) + f);
      return p.log = this.log, p;
    }
    function s(f) {
      n.save(f), n.namespaces = f, n.names = [], n.skips = [];
      const h = (typeof f == "string" ? f : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const p of h)
        p[0] === "-" ? n.skips.push(p.slice(1)) : n.names.push(p);
    }
    function o(f, h) {
      let p = 0, v = 0, g = -1, y = 0;
      for (; p < f.length; )
        if (v < h.length && (h[v] === f[p] || h[v] === "*"))
          h[v] === "*" ? (g = v, y = p, v++) : (p++, v++);
        else if (g !== -1)
          v = g + 1, y++, p = y;
        else
          return !1;
      for (; v < h.length && h[v] === "*"; )
        v++;
      return v === h.length;
    }
    function a() {
      const f = [
        ...n.names,
        ...n.skips.map((h) => "-" + h)
      ].join(",");
      return n.enable(""), f;
    }
    function c(f) {
      for (const h of n.skips)
        if (o(f, h))
          return !1;
      for (const h of n.names)
        if (o(f, h))
          return !0;
      return !1;
    }
    function u(f) {
      return f instanceof Error ? f.stack || f.message : f;
    }
    function l() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return n.enable(n.load()), n;
  }
  return Tu = e, Tu;
}
var Vg;
function CA() {
  return Vg || (Vg = 1, function(e, t) {
    t.formatArgs = n, t.save = i, t.load = s, t.useColors = r, t.storage = o(), t.destroy = /* @__PURE__ */ (() => {
      let c = !1;
      return () => {
        c || (c = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), t.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function r() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let c;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (c = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(c[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function n(c) {
      if (c[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + c[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors)
        return;
      const u = "color: " + this.color;
      c.splice(1, 0, u, "color: inherit");
      let l = 0, f = 0;
      c[0].replace(/%[a-zA-Z%]/g, (h) => {
        h !== "%%" && (l++, h === "%c" && (f = l));
      }), c.splice(f, 0, u);
    }
    t.log = console.debug || console.log || (() => {
    });
    function i(c) {
      try {
        c ? t.storage.setItem("debug", c) : t.storage.removeItem("debug");
      } catch {
      }
    }
    function s() {
      let c;
      try {
        c = t.storage.getItem("debug") || t.storage.getItem("DEBUG");
      } catch {
      }
      return !c && typeof process < "u" && "env" in process && (c = process.env.DEBUG), c;
    }
    function o() {
      try {
        return localStorage;
      } catch {
      }
    }
    e.exports = s_()(t);
    const { formatters: a } = e.exports;
    a.j = function(c) {
      try {
        return JSON.stringify(c);
      } catch (u) {
        return "[UnexpectedJSONParseError]: " + u.message;
      }
    };
  }(_a, _a.exports)), _a.exports;
}
var Ea = { exports: {} }, Au, qg;
function DA() {
  return qg || (qg = 1, Au = (e, t = process.argv) => {
    const r = e.startsWith("-") ? "" : e.length === 1 ? "-" : "--", n = t.indexOf(r + e), i = t.indexOf("--");
    return n !== -1 && (i === -1 || n < i);
  }), Au;
}
var Ou, Bg;
function kA() {
  if (Bg) return Ou;
  Bg = 1;
  const e = qn, t = av, r = DA(), { env: n } = process;
  let i;
  r("no-color") || r("no-colors") || r("color=false") || r("color=never") ? i = 0 : (r("color") || r("colors") || r("color=true") || r("color=always")) && (i = 1), "FORCE_COLOR" in n && (n.FORCE_COLOR === "true" ? i = 1 : n.FORCE_COLOR === "false" ? i = 0 : i = n.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(n.FORCE_COLOR, 10), 3));
  function s(c) {
    return c === 0 ? !1 : {
      level: c,
      hasBasic: !0,
      has256: c >= 2,
      has16m: c >= 3
    };
  }
  function o(c, u) {
    if (i === 0)
      return 0;
    if (r("color=16m") || r("color=full") || r("color=truecolor"))
      return 3;
    if (r("color=256"))
      return 2;
    if (c && !u && i === void 0)
      return 0;
    const l = i || 0;
    if (n.TERM === "dumb")
      return l;
    if (process.platform === "win32") {
      const f = e.release().split(".");
      return Number(f[0]) >= 10 && Number(f[2]) >= 10586 ? Number(f[2]) >= 14931 ? 3 : 2 : 1;
    }
    if ("CI" in n)
      return ["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((f) => f in n) || n.CI_NAME === "codeship" ? 1 : l;
    if ("TEAMCITY_VERSION" in n)
      return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(n.TEAMCITY_VERSION) ? 1 : 0;
    if (n.COLORTERM === "truecolor")
      return 3;
    if ("TERM_PROGRAM" in n) {
      const f = parseInt((n.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (n.TERM_PROGRAM) {
        case "iTerm.app":
          return f >= 3 ? 3 : 2;
        case "Apple_Terminal":
          return 2;
      }
    }
    return /-256(color)?$/i.test(n.TERM) ? 2 : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(n.TERM) || "COLORTERM" in n ? 1 : l;
  }
  function a(c) {
    const u = o(c, c && c.isTTY);
    return s(u);
  }
  return Ou = {
    supportsColor: a,
    stdout: s(o(!0, t.isatty(1))),
    stderr: s(o(!0, t.isatty(2)))
  }, Ou;
}
var Hg;
function FA() {
  return Hg || (Hg = 1, function(e, t) {
    const r = av, n = zc;
    t.init = l, t.log = a, t.formatArgs = s, t.save = c, t.load = u, t.useColors = i, t.destroy = n.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    ), t.colors = [6, 2, 3, 4, 5, 1];
    try {
      const h = kA();
      h && (h.stderr || h).level >= 2 && (t.colors = [
        20,
        21,
        26,
        27,
        32,
        33,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        56,
        57,
        62,
        63,
        68,
        69,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        92,
        93,
        98,
        99,
        112,
        113,
        128,
        129,
        134,
        135,
        148,
        149,
        160,
        161,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        171,
        172,
        173,
        178,
        179,
        184,
        185,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        203,
        204,
        205,
        206,
        207,
        208,
        209,
        214,
        215,
        220,
        221
      ]);
    } catch {
    }
    t.inspectOpts = Object.keys(process.env).filter((h) => /^debug_/i.test(h)).reduce((h, p) => {
      const v = p.substring(6).toLowerCase().replace(/_([a-z])/g, (y, m) => m.toUpperCase());
      let g = process.env[p];
      return /^(yes|on|true|enabled)$/i.test(g) ? g = !0 : /^(no|off|false|disabled)$/i.test(g) ? g = !1 : g === "null" ? g = null : g = Number(g), h[v] = g, h;
    }, {});
    function i() {
      return "colors" in t.inspectOpts ? !!t.inspectOpts.colors : r.isatty(process.stderr.fd);
    }
    function s(h) {
      const { namespace: p, useColors: v } = this;
      if (v) {
        const g = this.color, y = "\x1B[3" + (g < 8 ? g : "8;5;" + g), m = `  ${y};1m${p} \x1B[0m`;
        h[0] = m + h[0].split(`
`).join(`
` + m), h.push(y + "m+" + e.exports.humanize(this.diff) + "\x1B[0m");
      } else
        h[0] = o() + p + " " + h[0];
    }
    function o() {
      return t.inspectOpts.hideDate ? "" : (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function a(...h) {
      return process.stderr.write(n.formatWithOptions(t.inspectOpts, ...h) + `
`);
    }
    function c(h) {
      h ? process.env.DEBUG = h : delete process.env.DEBUG;
    }
    function u() {
      return process.env.DEBUG;
    }
    function l(h) {
      h.inspectOpts = {};
      const p = Object.keys(t.inspectOpts);
      for (let v = 0; v < p.length; v++)
        h.inspectOpts[p[v]] = t.inspectOpts[p[v]];
    }
    e.exports = s_()(t);
    const { formatters: f } = e.exports;
    f.o = function(h) {
      return this.inspectOpts.colors = this.useColors, n.inspect(h, this.inspectOpts).split(`
`).map((p) => p.trim()).join(" ");
    }, f.O = function(h) {
      return this.inspectOpts.colors = this.useColors, n.inspect(h, this.inspectOpts);
    };
  }(Ea, Ea.exports)), Ea.exports;
}
typeof process > "u" || process.type === "renderer" || process.browser === !0 || process.__nwjs ? Df.exports = CA() : Df.exports = FA();
var LA = Df.exports, Wo = {};
Object.defineProperty(Wo, "__esModule", { value: !0 });
Wo.ProgressCallbackTransform = void 0;
const jA = Ho;
class UA extends jA.Transform {
  constructor(t, r, n) {
    super(), this.total = t, this.cancellationToken = r, this.onProgress = n, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.nextUpdate = this.start + 1e3;
  }
  _transform(t, r, n) {
    if (this.cancellationToken.cancelled) {
      n(new Error("cancelled"), null);
      return;
    }
    this.transferred += t.length, this.delta += t.length;
    const i = Date.now();
    i >= this.nextUpdate && this.transferred !== this.total && (this.nextUpdate = i + 1e3, this.onProgress({
      total: this.total,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.total * 100,
      bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
    }), this.delta = 0), n(null, t);
  }
  _flush(t) {
    if (this.cancellationToken.cancelled) {
      t(new Error("cancelled"));
      return;
    }
    this.onProgress({
      total: this.total,
      delta: this.delta,
      transferred: this.total,
      percent: 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    }), this.delta = 0, t(null);
  }
}
Wo.ProgressCallbackTransform = UA;
Object.defineProperty(Qe, "__esModule", { value: !0 });
Qe.DigestTransform = Qe.HttpExecutor = Qe.HttpError = void 0;
Qe.addSensitiveRedirectHeader = GA;
Qe.addSensitiveFieldPattern = zA;
Qe.createHttpError = Ff;
Qe.parseJson = KA;
Qe.configureRequestOptionsFromUrl = u_;
Qe.configureRequestUrl = zd;
Qe.safeGetHeader = ss;
Qe.configureRequestOptions = Tc;
Qe.isSensitiveFieldName = f_;
Qe.hashSensitiveValue = d_;
Qe.safeStringifyJson = Ki;
const o_ = Go, MA = LA, xA = Zt, VA = Ho, kf = Bn, qA = Mn, Gg = Ss, BA = Wo, dn = (0, MA.default)("electron-builder"), Hd = (e) => e.toLowerCase().replace(/[-_]/g, ""), a_ = /* @__PURE__ */ new Set(["authorization", "proxyauthorization", "privatetoken", "xapikey", "xauthtoken", "xaccesstoken", "xgitlabtoken", "cookie", "xcsrftoken"]), c_ = ["token", "password", "secret", "authorization", "credential", "apikey", "passphrase", "auth"], HA = ["key"];
function GA(e) {
  a_.add(Hd(e));
}
function zA(e) {
  c_.push(e.toLowerCase().replace(/[-_]/g, ""));
}
function Ff(e, t = null) {
  return new Gd(e.statusCode || -1, `${e.statusCode} ${e.statusMessage}` + (t == null ? "" : `
` + JSON.stringify(t, null, "  ")) + `
Headers: ` + Ki(e.headers), t);
}
const WA = /* @__PURE__ */ new Map([
  [429, "Too many requests"],
  [400, "Bad request"],
  [403, "Forbidden"],
  [404, "Not found"],
  [405, "Method not allowed"],
  [406, "Not acceptable"],
  [408, "Request timeout"],
  [413, "Request entity too large"],
  [500, "Internal server error"],
  [502, "Bad gateway"],
  [503, "Service unavailable"],
  [504, "Gateway timeout"],
  [505, "HTTP version not supported"]
]);
class Gd extends Error {
  constructor(t, r = `HTTP error: ${WA.get(t) || t}`, n = null) {
    super(r), this.statusCode = t, this.description = n, this.name = "HttpError", this.code = `HTTP_ERROR_${t}`;
  }
  isServerError() {
    return this.statusCode >= 500 && this.statusCode <= 599;
  }
}
Qe.HttpError = Gd;
function KA(e) {
  return e.then((t) => t == null || t.length === 0 ? null : JSON.parse(t));
}
class Wi {
  constructor() {
    this.maxRedirects = 10;
  }
  request(t, r = new qA.CancellationToken(), n) {
    Tc(t);
    const i = n == null ? void 0 : JSON.stringify(n), s = i ? Buffer.from(i) : void 0;
    if (s != null) {
      dn.enabled && dn(Ki(n));
      const { headers: o, ...a } = t;
      t = {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": s.length,
          ...o
        },
        ...a
      };
    }
    return this.doApiRequest(t, r, (o) => o.end(s));
  }
  doApiRequest(t, r, n, i = 0) {
    if (dn.enabled) {
      const { headers: s, auth: o, ...a } = t;
      dn(`Request: ${Ki(a)}`);
    }
    return r.createPromise((s, o, a) => {
      const c = this.createRequest(t, (u) => {
        try {
          this.handleResponse(u, t, r, s, o, i, n);
        } catch (l) {
          o(l);
        }
      });
      this.addErrorAndTimeoutHandlers(c, o, t.timeout), this.addRedirectHandlers(c, t, o, i, (u) => {
        this.doApiRequest(u, r, n, i).then(s).catch(o);
      }), n(c, o), a(() => c.abort());
    });
  }
  // noinspection JSUnusedLocalSymbols
  // eslint-disable-next-line
  addRedirectHandlers(t, r, n, i, s) {
  }
  addErrorAndTimeoutHandlers(t, r, n = 60 * 1e3) {
    this.addTimeOutHandler(t, r, n), t.on("error", r), t.on("aborted", () => {
      r(new Error("Request has been aborted by the server"));
    });
  }
  handleResponse(t, r, n, i, s, o, a) {
    var c;
    if (dn.enabled) {
      const { headers: p, auth: v, ...g } = r;
      dn(`Response: ${t.statusCode} ${t.statusMessage}, request options: ${Ki(g)}`);
    }
    if (t.statusCode === 404) {
      s(Ff(t, `method: ${r.method || "GET"} url: ${r.protocol || "https:"}//${r.hostname}${r.port ? `:${r.port}` : ""}${r.path}

Please double check that your authentication token is correct. Due to security reasons, actual status maybe not reported, but 404.
`));
      return;
    } else if (t.statusCode === 204) {
      i();
      return;
    }
    const u = (c = t.statusCode) !== null && c !== void 0 ? c : 0, l = u >= 300 && u < 400, f = ss(t, "location");
    if (l && f != null) {
      if (o > this.maxRedirects) {
        s(this.createMaxRedirectError());
        return;
      }
      this.doApiRequest(Wi.prepareRedirectUrlOptions(f, r), n, a, o).then(i).catch(s);
      return;
    }
    t.setEncoding("utf8");
    let h = "";
    t.on("error", s), t.on("data", (p) => h += p), t.on("end", () => {
      try {
        if (t.statusCode != null && t.statusCode >= 400) {
          const p = ss(t, "content-type"), v = p != null && (Array.isArray(p) ? p.find((g) => g.includes("json")) != null : p.includes("json"));
          s(Ff(t, `method: ${r.method || "GET"} url: ${r.protocol || "https:"}//${r.hostname}${r.port ? `:${r.port}` : ""}${r.path}

          Data:
          ${v ? Ki(JSON.parse(h)) : h}
          `));
        } else
          i(h.length === 0 ? null : h);
      } catch (p) {
        s(p);
      }
    });
  }
  async downloadToBuffer(t, r) {
    return await r.cancellationToken.createPromise((n, i, s) => {
      const o = [], a = {
        headers: r.headers || void 0,
        // because PrivateGitHubProvider requires HttpExecutor.prepareRedirectUrlOptions logic, so, we need to redirect manually
        redirect: "manual"
      };
      zd(t, a), Tc(a), this.doDownload(a, {
        destination: null,
        options: r,
        onCancel: s,
        callback: (c) => {
          c == null ? n(Buffer.concat(o)) : i(c);
        },
        responseHandler: (c, u) => {
          let l = 0;
          c.on("data", (f) => {
            if (l += f.length, l > 524288e3) {
              u(new Error("Maximum allowed size is 500 MB"));
              return;
            }
            o.push(f);
          }), c.on("end", () => {
            u(null);
          });
        }
      }, 0);
    });
  }
  doDownload(t, r, n) {
    const i = this.createRequest(t, (s) => {
      if (s.statusCode >= 400) {
        r.callback(new Error(`Cannot download "${t.protocol || "https:"}//${t.hostname}${t.path}", status ${s.statusCode}: ${s.statusMessage}`));
        return;
      }
      s.on("error", r.callback);
      const o = ss(s, "location");
      if (o != null) {
        n < this.maxRedirects ? this.doDownload(Wi.prepareRedirectUrlOptions(o, t), r, n++) : r.callback(this.createMaxRedirectError());
        return;
      }
      r.responseHandler == null ? XA(r, s) : r.responseHandler(s, r.callback);
    });
    this.addErrorAndTimeoutHandlers(i, r.callback, t.timeout), this.addRedirectHandlers(i, t, r.callback, n, (s) => {
      this.doDownload(s, r, n++);
    }), i.end();
  }
  createMaxRedirectError() {
    return new Error(`Too many redirects (> ${this.maxRedirects})`);
  }
  addTimeOutHandler(t, r, n) {
    t.on("socket", (i) => {
      i.setTimeout(n, () => {
        t.abort(), r(new Error("Request timed out"));
      });
    });
  }
  static prepareRedirectUrlOptions(t, r) {
    const n = u_(t, { ...r }), i = n.headers;
    if (i == null)
      return n;
    const s = Wi.reconstructOriginalUrl(r), o = l_(t, r);
    if (Wi.isCrossOriginRedirect(s, o)) {
      dn.enabled && dn(`Cross-origin redirect (${s.host} → ${o.host}): stripping sensitive headers`);
      for (const a of Object.keys(i))
        a_.has(Hd(a)) && delete i[a];
    }
    return n;
  }
  static reconstructOriginalUrl(t) {
    const r = t.protocol || "https:";
    if (!t.hostname)
      throw new Error("Missing hostname in request options");
    const n = t.hostname, i = t.port ? `:${t.port}` : "", s = t.path || "/";
    return new kf.URL(`${r}//${n}${i}${s}`);
  }
  static isCrossOriginRedirect(t, r) {
    if (t.hostname.toLowerCase() !== r.hostname.toLowerCase())
      return !0;
    if (t.protocol === "http:" && // This can be replaced with `!originalUrl.port`, but for the sake of clarity.
    ["80", ""].includes(t.port) && r.protocol === "https:" && // This can be replaced with `!redirectUrl.port`, but for the sake of clarity.
    ["443", ""].includes(r.port))
      return !1;
    if (t.protocol !== r.protocol)
      return !0;
    const n = t.port, i = r.port;
    return n !== i;
  }
  static async retryOnServerError(t, r = 3) {
    for (let n = 0; ; n++)
      try {
        return await t();
      } catch (i) {
        if (n < r && (i instanceof Gd && i.isServerError() || i.code === "EPIPE")) {
          await new Promise((s) => setTimeout(s, 1e3 * (n + 1)));
          continue;
        }
        throw i;
      }
  }
}
Qe.HttpExecutor = Wi;
function l_(e, t) {
  try {
    return new kf.URL(e);
  } catch {
    const r = t.hostname, n = t.protocol || "https:", i = t.port ? `:${t.port}` : "", s = `${n}//${r}${i}`;
    return new kf.URL(e, s);
  }
}
function u_(e, t) {
  const r = Tc(t), n = l_(e, t);
  return zd(n, r), r;
}
function zd(e, t) {
  t.protocol = e.protocol, t.hostname = e.hostname, e.port ? t.port = e.port : t.port && delete t.port, t.path = e.pathname + e.search;
}
class Lf extends VA.Transform {
  // noinspection JSUnusedGlobalSymbols
  get actual() {
    return this._actual;
  }
  constructor(t, r = "sha512", n = "base64") {
    super(), this.expected = t, this.algorithm = r, this.encoding = n, this._actual = null, this.isValidateOnEnd = !0, this.digester = (0, o_.createHash)(r);
  }
  // noinspection JSUnusedGlobalSymbols
  _transform(t, r, n) {
    this.digester.update(t), n(null, t);
  }
  // noinspection JSUnusedGlobalSymbols
  _flush(t) {
    if (this._actual = this.digester.digest(this.encoding), this.isValidateOnEnd)
      try {
        this.validate();
      } catch (r) {
        t(r);
        return;
      }
    t(null);
  }
  validate() {
    if (this._actual == null)
      throw (0, Gg.newError)("Not finished yet", "ERR_STREAM_NOT_FINISHED");
    if (this._actual !== this.expected)
      throw (0, Gg.newError)(`${this.algorithm} checksum mismatch, expected ${this.expected}, got ${this._actual}`, "ERR_CHECKSUM_MISMATCH");
    return null;
  }
}
Qe.DigestTransform = Lf;
function YA(e, t, r) {
  return e != null && t != null && e !== t ? (r(new Error(`checksum mismatch: expected ${t} but got ${e} (X-Checksum-Sha2 header)`)), !1) : !0;
}
function ss(e, t) {
  const r = e.headers[t];
  return r == null ? null : Array.isArray(r) ? r.length === 0 ? null : r[r.length - 1] : r;
}
function XA(e, t) {
  if (!YA(ss(t, "X-Checksum-Sha2"), e.options.sha2, e.callback))
    return;
  const r = [];
  if (e.options.onProgress != null) {
    const o = ss(t, "content-length");
    o != null && r.push(new BA.ProgressCallbackTransform(parseInt(o, 10), e.options.cancellationToken, e.options.onProgress));
  }
  const n = e.options.sha512;
  n != null ? r.push(new Lf(n, "sha512", n.length === 128 && !n.includes("+") && !n.includes("Z") && !n.includes("=") ? "hex" : "base64")) : e.options.sha2 != null && r.push(new Lf(e.options.sha2, "sha256", "hex"));
  const i = (0, xA.createWriteStream)(e.destination);
  r.push(i);
  let s = t;
  for (const o of r)
    o.on("error", (a) => {
      i.close(), e.options.cancellationToken.cancelled || e.callback(a);
    }), s = s.pipe(o);
  i.on("finish", () => {
    i.close(e.callback);
  });
}
function Tc(e, t, r) {
  r != null && (e.method = r), e.headers = { ...e.headers };
  const n = e.headers;
  return t != null && (n.authorization = t.startsWith("Basic") || t.startsWith("Bearer") ? t : `token ${t}`), n["User-Agent"] == null && (n["User-Agent"] = "electron-builder"), (r == null || r === "GET" || n["Cache-Control"] == null) && (n["Cache-Control"] = "no-cache"), e.protocol == null && process.versions.electron != null && (e.protocol = "https:"), e;
}
function f_(e) {
  const t = Hd(e);
  return c_.some((r) => t.includes(r)) || HA.some((r) => t.endsWith(r));
}
function d_(e) {
  return `${(0, o_.createHash)("sha256").update(e).digest("hex")} (sha256 hash)`;
}
function Ki(e, t) {
  return JSON.stringify(e, (r, n) => f_(r) || t != null && t.has(r) ? typeof n == "string" ? d_(n) : "<stripped sensitive data>" : n, 2);
}
var Zc = {};
Object.defineProperty(Zc, "__esModule", { value: !0 });
Zc.MemoLazy = void 0;
class JA {
  constructor(t, r) {
    this.selector = t, this.creator = r, this.selected = void 0, this._value = void 0;
  }
  get hasValue() {
    return this._value !== void 0;
  }
  get value() {
    const t = this.selector();
    if (this._value !== void 0 && h_(this.selected, t))
      return this._value;
    this.selected = t;
    const r = this.creator(t);
    return this.value = r, r;
  }
  set value(t) {
    this._value = t;
  }
}
Zc.MemoLazy = JA;
function h_(e, t) {
  if (typeof e == "object" && e !== null && (typeof t == "object" && t !== null)) {
    const i = Object.keys(e), s = Object.keys(t);
    return i.length === s.length && i.every((o) => h_(e[o], t[o]));
  }
  return e === t;
}
var Ko = {};
Object.defineProperty(Ko, "__esModule", { value: !0 });
Ko.githubUrl = QA;
Ko.githubTagPrefix = ZA;
Ko.getS3LikeProviderBaseUrl = eO;
function QA(e, t = "github.com") {
  return `${e.protocol || "https"}://${e.host || t}`;
}
function ZA(e) {
  var t;
  return e.tagNamePrefix ? e.tagNamePrefix : !((t = e.vPrefixedTagName) !== null && t !== void 0) || t ? "v" : "";
}
function eO(e) {
  const t = e.provider;
  if (t === "s3")
    return tO(e);
  if (t === "spaces")
    return rO(e);
  throw new Error(`Not supported provider: ${t}`);
}
function tO(e) {
  let t;
  if (e.accelerate == !0)
    t = `https://${e.bucket}.s3-accelerate.amazonaws.com`;
  else if (e.endpoint != null)
    t = `${e.endpoint}/${e.bucket}`;
  else if (e.bucket.includes(".")) {
    if (e.region == null)
      throw new Error(`Bucket name "${e.bucket}" includes a dot, but S3 region is missing`);
    e.region === "us-east-1" ? t = `https://s3.amazonaws.com/${e.bucket}` : t = `https://s3-${e.region}.amazonaws.com/${e.bucket}`;
  } else e.region === "cn-north-1" ? t = `https://${e.bucket}.s3.${e.region}.amazonaws.com.cn` : t = `https://${e.bucket}.s3.amazonaws.com`;
  return p_(t, e.path);
}
function p_(e, t) {
  return t != null && t.length > 0 && (t.startsWith("/") || (e += "/"), e += t), e;
}
function rO(e) {
  if (e.name == null)
    throw new Error("name is missing");
  if (e.region == null)
    throw new Error("region is missing");
  return p_(`https://${e.name}.${e.region}.digitaloceanspaces.com`, e.path);
}
var Wd = {};
Object.defineProperty(Wd, "__esModule", { value: !0 });
Wd.retry = m_;
const nO = Mn;
async function m_(e, t) {
  var r;
  const { retries: n, interval: i, backoff: s = 0, attempt: o = 0, shouldRetry: a, cancellationToken: c = new nO.CancellationToken() } = t;
  try {
    return await e();
  } catch (u) {
    if (await Promise.resolve((r = a == null ? void 0 : a(u)) !== null && r !== void 0 ? r : !0) && n > 0 && !c.cancelled)
      return await new Promise((l) => setTimeout(l, i + s * o)), await m_(e, { ...t, retries: n - 1, attempt: o + 1 });
    throw u;
  }
}
var Kd = {};
Object.defineProperty(Kd, "__esModule", { value: !0 });
Kd.parseDn = iO;
function iO(e) {
  let t = !1, r = null, n = "", i = 0;
  e = e.trim();
  const s = /* @__PURE__ */ new Map();
  for (let o = 0; o <= e.length; o++) {
    if (o === e.length) {
      r !== null && s.set(r, n);
      break;
    }
    const a = e[o];
    if (t) {
      if (a === '"') {
        t = !1;
        continue;
      }
    } else {
      if (a === '"') {
        t = !0;
        continue;
      }
      if (a === "\\") {
        o++;
        const c = parseInt(e.slice(o, o + 2), 16);
        Number.isNaN(c) ? n += e[o] : (o++, n += String.fromCharCode(c));
        continue;
      }
      if (r === null && a === "=") {
        r = n, n = "";
        continue;
      }
      if (a === "," || a === ";" || a === "+") {
        r !== null && s.set(r, n), r = null, n = "";
        continue;
      }
    }
    if (a === " " && !t) {
      if (n.length === 0)
        continue;
      if (o > i) {
        let c = o;
        for (; e[c] === " "; )
          c++;
        i = c;
      }
      if (i >= e.length || e[i] === "," || e[i] === ";" || r === null && e[i] === "=" || r !== null && e[i] === "+") {
        o = i - 1;
        continue;
      }
    }
    n += a;
  }
  return s;
}
var gs = {};
Object.defineProperty(gs, "__esModule", { value: !0 });
gs.nil = gs.UUID = void 0;
const g_ = Go, y_ = Ss, sO = "options.name must be either a string or a Buffer", zg = (0, g_.randomBytes)(16);
zg[0] = zg[0] | 1;
const cc = {}, be = [];
for (let e = 0; e < 256; e++) {
  const t = (e + 256).toString(16).substr(1);
  cc[t] = e, be[e] = t;
}
class yi {
  constructor(t) {
    this.ascii = null, this.binary = null;
    const r = yi.check(t);
    if (!r)
      throw new Error("not a UUID");
    this.version = r.version, r.format === "ascii" ? this.ascii = t : this.binary = t;
  }
  static v5(t, r) {
    return oO(t, "sha1", 80, r);
  }
  toString() {
    return this.ascii == null && (this.ascii = aO(this.binary)), this.ascii;
  }
  inspect() {
    return `UUID v${this.version} ${this.toString()}`;
  }
  static check(t, r = 0) {
    if (typeof t == "string")
      return t = t.toLowerCase(), /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-([a-f0-9]{12})$/.test(t) ? t === "00000000-0000-0000-0000-000000000000" ? { version: void 0, variant: "nil", format: "ascii" } : {
        version: (cc[t[14] + t[15]] & 240) >> 4,
        variant: Wg((cc[t[19] + t[20]] & 224) >> 5),
        format: "ascii"
      } : !1;
    if (Buffer.isBuffer(t)) {
      if (t.length < r + 16)
        return !1;
      let n = 0;
      for (; n < 16 && t[r + n] === 0; n++)
        ;
      return n === 16 ? { version: void 0, variant: "nil", format: "binary" } : {
        version: (t[r + 6] & 240) >> 4,
        variant: Wg((t[r + 8] & 224) >> 5),
        format: "binary"
      };
    }
    throw (0, y_.newError)("Unknown type of uuid", "ERR_UNKNOWN_UUID_TYPE");
  }
  // read stringified uuid into a Buffer
  static parse(t) {
    const r = Buffer.allocUnsafe(16);
    let n = 0;
    for (let i = 0; i < 16; i++)
      r[i] = cc[t[n++] + t[n++]], (i === 3 || i === 5 || i === 7 || i === 9) && (n += 1);
    return r;
  }
}
gs.UUID = yi;
yi.OID = yi.parse("6ba7b812-9dad-11d1-80b4-00c04fd430c8");
function Wg(e) {
  switch (e) {
    case 0:
    case 1:
    case 3:
      return "ncs";
    case 4:
    case 5:
      return "rfc4122";
    case 6:
      return "microsoft";
    default:
      return "future";
  }
}
var ho;
(function(e) {
  e[e.ASCII = 0] = "ASCII", e[e.BINARY = 1] = "BINARY", e[e.OBJECT = 2] = "OBJECT";
})(ho || (ho = {}));
function oO(e, t, r, n, i = ho.ASCII) {
  const s = (0, g_.createHash)(t);
  if (typeof e != "string" && !Buffer.isBuffer(e))
    throw (0, y_.newError)(sO, "ERR_INVALID_UUID_NAME");
  s.update(n), s.update(e);
  const a = s.digest();
  let c;
  switch (i) {
    case ho.BINARY:
      a[6] = a[6] & 15 | r, a[8] = a[8] & 63 | 128, c = a;
      break;
    case ho.OBJECT:
      a[6] = a[6] & 15 | r, a[8] = a[8] & 63 | 128, c = new yi(a);
      break;
    default:
      c = be[a[0]] + be[a[1]] + be[a[2]] + be[a[3]] + "-" + be[a[4]] + be[a[5]] + "-" + be[a[6] & 15 | r] + be[a[7]] + "-" + be[a[8] & 63 | 128] + be[a[9]] + "-" + be[a[10]] + be[a[11]] + be[a[12]] + be[a[13]] + be[a[14]] + be[a[15]];
      break;
  }
  return c;
}
function aO(e) {
  return be[e[0]] + be[e[1]] + be[e[2]] + be[e[3]] + "-" + be[e[4]] + be[e[5]] + "-" + be[e[6]] + be[e[7]] + "-" + be[e[8]] + be[e[9]] + "-" + be[e[10]] + be[e[11]] + be[e[12]] + be[e[13]] + be[e[14]] + be[e[15]];
}
gs.nil = new yi("00000000-0000-0000-0000-000000000000");
var Yo = {}, $_ = {};
(function(e) {
  (function(t) {
    t.parser = function(S, _) {
      return new n(S, _);
    }, t.SAXParser = n, t.SAXStream = f, t.createStream = u, t.MAX_BUFFER_LENGTH = 64 * 1024;
    var r = [
      "comment",
      "sgmlDecl",
      "textNode",
      "tagName",
      "doctype",
      "procInstName",
      "procInstBody",
      "entity",
      "attribName",
      "attribValue",
      "cdata",
      "script"
    ];
    t.EVENTS = [
      "text",
      "processinginstruction",
      "sgmldeclaration",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "opencdata",
      "cdata",
      "closecdata",
      "error",
      "end",
      "ready",
      "script",
      "opennamespace",
      "closenamespace"
    ];
    function n(S, _) {
      if (!(this instanceof n))
        return new n(S, _);
      var U = this;
      s(U), U.q = U.c = "", U.received = 0, U.bufferCheckPosition = t.MAX_BUFFER_LENGTH, U.encoding = null, U.opt = _ || {}, U.opt.lowercase = U.opt.lowercase || U.opt.lowercasetags, U.looseCase = U.opt.lowercase ? "toLowerCase" : "toUpperCase", U.opt.maxEntityCount = U.opt.maxEntityCount || 512, U.opt.maxEntityDepth = U.opt.maxEntityDepth || 4, U.entityCount = U.entityDepth = 0, U.tags = [], U.openTagCounts = /* @__PURE__ */ Object.create(null), U.closed = U.closedRoot = U.sawRoot = !1, U.tag = U.error = null, U.strict = !!S, U.noscript = !!(S || U.opt.noscript), U.state = I.BEGIN, U.strictEntities = U.opt.strictEntities, U.ENTITIES = U.strictEntities ? Object.create(t.XML_ENTITIES) : Object.create(t.ENTITIES), U.attribList = [], U.opt.xmlns && (U.ns = Object.create(y)), U.opt.unquotedAttributeValues === void 0 && (U.opt.unquotedAttributeValues = !S), U.trackPosition = U.opt.position !== !1, U.trackPosition && (U.position = U.line = U.column = 0), X(U, "onready");
    }
    Object.create || (Object.create = function(S) {
      function _() {
      }
      _.prototype = S;
      var U = new _();
      return U;
    }), Object.keys || (Object.keys = function(S) {
      var _ = [];
      for (var U in S) S.hasOwnProperty(U) && _.push(U);
      return _;
    });
    function i(S) {
      for (var _ = Math.max(t.MAX_BUFFER_LENGTH, 10), U = 0, D = 0, ge = r.length; D < ge; D++) {
        var Pe = S[r[D]].length || 0;
        if (Pe > _)
          switch (r[D]) {
            case "textNode":
              j(S);
              break;
            case "cdata":
              k(S, "oncdata", S.cdata), S.cdata = "";
              break;
            case "script":
              k(S, "onscript", S.script), S.script = "";
              break;
            default:
              R(S, "Max buffer length exceeded: " + r[D]);
          }
        U = Math.max(U, Pe);
      }
      var Ue = t.MAX_BUFFER_LENGTH - U;
      S.bufferCheckPosition = Ue + S.received;
    }
    function s(S) {
      for (var _ = 0, U = r.length; _ < U; _++)
        S[r[_]] = "";
    }
    function o(S) {
      j(S), S.cdata !== "" && (k(S, "oncdata", S.cdata), S.cdata = ""), S.script !== "" && (k(S, "onscript", S.script), S.script = "");
    }
    n.prototype = {
      end: function() {
        P(this);
      },
      write: tr,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        o(this);
      }
    };
    var a;
    try {
      a = require("stream").Stream;
    } catch {
      a = function() {
      };
    }
    a || (a = function() {
    });
    var c = t.EVENTS.filter(function(S) {
      return S !== "error" && S !== "end";
    });
    function u(S, _) {
      return new f(S, _);
    }
    function l(S, _) {
      if (S.length >= 2) {
        if (S[0] === 255 && S[1] === 254)
          return "utf-16le";
        if (S[0] === 254 && S[1] === 255)
          return "utf-16be";
      }
      return S.length >= 3 && S[0] === 239 && S[1] === 187 && S[2] === 191 ? "utf8" : S.length >= 4 ? S[0] === 60 && S[1] === 0 && S[2] === 63 && S[3] === 0 ? "utf-16le" : S[0] === 0 && S[1] === 60 && S[2] === 0 && S[3] === 63 ? "utf-16be" : "utf8" : _ ? "utf8" : null;
    }
    function f(S, _) {
      if (!(this instanceof f))
        return new f(S, _);
      a.apply(this), this._parser = new n(S, _), this.writable = !0, this.readable = !0;
      var U = this;
      this._parser.onend = function() {
        U.emit("end");
      }, this._parser.onerror = function(D) {
        U.emit("error", D), U._parser.error = null;
      }, this._decoder = null, this._decoderBuffer = null, c.forEach(function(D) {
        Object.defineProperty(U, "on" + D, {
          get: function() {
            return U._parser["on" + D];
          },
          set: function(ge) {
            if (!ge)
              return U.removeAllListeners(D), U._parser["on" + D] = ge, ge;
            U.on(D, ge);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    f.prototype = Object.create(a.prototype, {
      constructor: {
        value: f
      }
    }), f.prototype._decodeBuffer = function(S, _) {
      if (this._decoderBuffer && (S = Buffer.concat([this._decoderBuffer, S]), this._decoderBuffer = null), !this._decoder) {
        var U = l(S, _);
        if (!U)
          return this._decoderBuffer = S, "";
        this._parser.encoding = U, this._decoder = new TextDecoder(U);
      }
      return this._decoder.decode(S, { stream: !_ });
    }, f.prototype.write = function(S) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(S))
        S = this._decodeBuffer(S, !1);
      else if (this._decoderBuffer) {
        var _ = this._decodeBuffer(Buffer.alloc(0), !0);
        _ && (this._parser.write(_), this.emit("data", _));
      }
      return this._parser.write(S.toString()), this.emit("data", S), !0;
    }, f.prototype.end = function(S) {
      if (S && S.length && this.write(S), this._decoderBuffer) {
        var _ = this._decodeBuffer(Buffer.alloc(0), !0);
        _ && (this._parser.write(_), this.emit("data", _));
      } else if (this._decoder) {
        var U = this._decoder.decode();
        U && (this._parser.write(U), this.emit("data", U));
      }
      return this._parser.end(), !0;
    }, f.prototype.on = function(S, _) {
      var U = this;
      return !U._parser["on" + S] && c.indexOf(S) !== -1 && (U._parser["on" + S] = function() {
        var D = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        D.splice(0, 0, S), U.emit.apply(U, D);
      }), a.prototype.on.call(U, S, _);
    };
    var h = /^\[CDATA\[$/i, p = /^DOCTYPE$/i, v = "http://www.w3.org/XML/1998/namespace", g = "http://www.w3.org/2000/xmlns/", y = { xml: v, xmlns: g }, m = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, E = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, O = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, N = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function C(S) {
      return S === " " || S === `
` || S === "\r" || S === "	";
    }
    function z(S) {
      return S === '"' || S === "'";
    }
    function J(S) {
      return S === ">" || C(S);
    }
    function le(S, _) {
      return S.test(_);
    }
    function Q(S, _) {
      return !le(S, _);
    }
    var I = 0;
    t.STATE = {
      BEGIN: I++,
      // leading byte order mark or whitespace
      BEGIN_WHITESPACE: I++,
      // leading whitespace
      TEXT: I++,
      // general stuff
      TEXT_ENTITY: I++,
      // &amp and such.
      OPEN_WAKA: I++,
      // <
      SGML_DECL: I++,
      // <!BLARG
      SGML_DECL_QUOTED: I++,
      // <!BLARG foo "bar
      DOCTYPE: I++,
      // <!DOCTYPE
      DOCTYPE_QUOTED: I++,
      // <!DOCTYPE "//blah
      DOCTYPE_DTD: I++,
      // <!DOCTYPE "//blah" [ ...
      DOCTYPE_DTD_QUOTED: I++,
      // <!DOCTYPE "//blah" [ "foo
      COMMENT_STARTING: I++,
      // <!-
      COMMENT: I++,
      // <!--
      COMMENT_ENDING: I++,
      // <!-- blah -
      COMMENT_ENDED: I++,
      // <!-- blah --
      CDATA: I++,
      // <![CDATA[ something
      CDATA_ENDING: I++,
      // ]
      CDATA_ENDING_2: I++,
      // ]]
      PROC_INST: I++,
      // <?hi
      PROC_INST_BODY: I++,
      // <?hi there
      PROC_INST_ENDING: I++,
      // <?hi "there" ?
      OPEN_TAG: I++,
      // <strong
      OPEN_TAG_SLASH: I++,
      // <strong /
      ATTRIB: I++,
      // <a
      ATTRIB_NAME: I++,
      // <a foo
      ATTRIB_NAME_SAW_WHITE: I++,
      // <a foo _
      ATTRIB_VALUE: I++,
      // <a foo=
      ATTRIB_VALUE_QUOTED: I++,
      // <a foo="bar
      ATTRIB_VALUE_CLOSED: I++,
      // <a foo="bar"
      ATTRIB_VALUE_UNQUOTED: I++,
      // <a foo=bar
      ATTRIB_VALUE_ENTITY_Q: I++,
      // <foo bar="&quot;"
      ATTRIB_VALUE_ENTITY_U: I++,
      // <foo bar=&quot
      CLOSE_TAG: I++,
      // </a
      CLOSE_TAG_SAW_WHITE: I++,
      // </a   >
      SCRIPT: I++,
      // <script> ...
      SCRIPT_ENDING: I++
      // <script> ... <
    }, t.XML_ENTITIES = Object.assign(/* @__PURE__ */ Object.create(null), {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }), t.ENTITIES = Object.assign(/* @__PURE__ */ Object.create(null), {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'",
      AElig: 198,
      Aacute: 193,
      Acirc: 194,
      Agrave: 192,
      Aring: 197,
      Atilde: 195,
      Auml: 196,
      Ccedil: 199,
      ETH: 208,
      Eacute: 201,
      Ecirc: 202,
      Egrave: 200,
      Euml: 203,
      Iacute: 205,
      Icirc: 206,
      Igrave: 204,
      Iuml: 207,
      Ntilde: 209,
      Oacute: 211,
      Ocirc: 212,
      Ograve: 210,
      Oslash: 216,
      Otilde: 213,
      Ouml: 214,
      THORN: 222,
      Uacute: 218,
      Ucirc: 219,
      Ugrave: 217,
      Uuml: 220,
      Yacute: 221,
      aacute: 225,
      acirc: 226,
      aelig: 230,
      agrave: 224,
      aring: 229,
      atilde: 227,
      auml: 228,
      ccedil: 231,
      eacute: 233,
      ecirc: 234,
      egrave: 232,
      eth: 240,
      euml: 235,
      iacute: 237,
      icirc: 238,
      igrave: 236,
      iuml: 239,
      ntilde: 241,
      oacute: 243,
      ocirc: 244,
      ograve: 242,
      oslash: 248,
      otilde: 245,
      ouml: 246,
      szlig: 223,
      thorn: 254,
      uacute: 250,
      ucirc: 251,
      ugrave: 249,
      uuml: 252,
      yacute: 253,
      yuml: 255,
      copy: 169,
      reg: 174,
      nbsp: 160,
      iexcl: 161,
      cent: 162,
      pound: 163,
      curren: 164,
      yen: 165,
      brvbar: 166,
      sect: 167,
      uml: 168,
      ordf: 170,
      laquo: 171,
      not: 172,
      shy: 173,
      macr: 175,
      deg: 176,
      plusmn: 177,
      sup1: 185,
      sup2: 178,
      sup3: 179,
      acute: 180,
      micro: 181,
      para: 182,
      middot: 183,
      cedil: 184,
      ordm: 186,
      raquo: 187,
      frac14: 188,
      frac12: 189,
      frac34: 190,
      iquest: 191,
      times: 215,
      divide: 247,
      OElig: 338,
      oelig: 339,
      Scaron: 352,
      scaron: 353,
      Yuml: 376,
      fnof: 402,
      circ: 710,
      tilde: 732,
      Alpha: 913,
      Beta: 914,
      Gamma: 915,
      Delta: 916,
      Epsilon: 917,
      Zeta: 918,
      Eta: 919,
      Theta: 920,
      Iota: 921,
      Kappa: 922,
      Lambda: 923,
      Mu: 924,
      Nu: 925,
      Xi: 926,
      Omicron: 927,
      Pi: 928,
      Rho: 929,
      Sigma: 931,
      Tau: 932,
      Upsilon: 933,
      Phi: 934,
      Chi: 935,
      Psi: 936,
      Omega: 937,
      alpha: 945,
      beta: 946,
      gamma: 947,
      delta: 948,
      epsilon: 949,
      zeta: 950,
      eta: 951,
      theta: 952,
      iota: 953,
      kappa: 954,
      lambda: 955,
      mu: 956,
      nu: 957,
      xi: 958,
      omicron: 959,
      pi: 960,
      rho: 961,
      sigmaf: 962,
      sigma: 963,
      tau: 964,
      upsilon: 965,
      phi: 966,
      chi: 967,
      psi: 968,
      omega: 969,
      thetasym: 977,
      upsih: 978,
      piv: 982,
      ensp: 8194,
      emsp: 8195,
      thinsp: 8201,
      zwnj: 8204,
      zwj: 8205,
      lrm: 8206,
      rlm: 8207,
      ndash: 8211,
      mdash: 8212,
      lsquo: 8216,
      rsquo: 8217,
      sbquo: 8218,
      ldquo: 8220,
      rdquo: 8221,
      bdquo: 8222,
      dagger: 8224,
      Dagger: 8225,
      bull: 8226,
      hellip: 8230,
      permil: 8240,
      prime: 8242,
      Prime: 8243,
      lsaquo: 8249,
      rsaquo: 8250,
      oline: 8254,
      frasl: 8260,
      euro: 8364,
      image: 8465,
      weierp: 8472,
      real: 8476,
      trade: 8482,
      alefsym: 8501,
      larr: 8592,
      uarr: 8593,
      rarr: 8594,
      darr: 8595,
      harr: 8596,
      crarr: 8629,
      lArr: 8656,
      uArr: 8657,
      rArr: 8658,
      dArr: 8659,
      hArr: 8660,
      forall: 8704,
      part: 8706,
      exist: 8707,
      empty: 8709,
      nabla: 8711,
      isin: 8712,
      notin: 8713,
      ni: 8715,
      prod: 8719,
      sum: 8721,
      minus: 8722,
      lowast: 8727,
      radic: 8730,
      prop: 8733,
      infin: 8734,
      ang: 8736,
      and: 8743,
      or: 8744,
      cap: 8745,
      cup: 8746,
      int: 8747,
      there4: 8756,
      sim: 8764,
      cong: 8773,
      asymp: 8776,
      ne: 8800,
      equiv: 8801,
      le: 8804,
      ge: 8805,
      sub: 8834,
      sup: 8835,
      nsub: 8836,
      sube: 8838,
      supe: 8839,
      oplus: 8853,
      otimes: 8855,
      perp: 8869,
      sdot: 8901,
      lceil: 8968,
      rceil: 8969,
      lfloor: 8970,
      rfloor: 8971,
      lang: 9001,
      rang: 9002,
      loz: 9674,
      spades: 9824,
      clubs: 9827,
      hearts: 9829,
      diams: 9830
    }), Object.keys(t.ENTITIES).forEach(function(S) {
      var _ = t.ENTITIES[S], U = typeof _ == "number" ? String.fromCharCode(_) : _;
      t.ENTITIES[S] = U;
    });
    for (var W in t.STATE)
      t.STATE[t.STATE[W]] = W;
    I = t.STATE;
    function X(S, _, U) {
      S[_] && S[_](U);
    }
    function ce(S) {
      var _ = S && S.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
      return _ ? _[2] : null;
    }
    function V(S) {
      return S ? S.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
    }
    function B(S, _) {
      const U = V(S), D = V(_);
      return !U || !D ? !0 : D === "utf16" ? U === "utf16le" || U === "utf16be" : U === D;
    }
    function Y(S, _) {
      if (!(!S.strict || !S.encoding || !_ || _.name !== "xml")) {
        var U = ce(_.body);
        U && !B(S.encoding, U) && w(
          S,
          "XML declaration encoding " + U + " does not match detected stream encoding " + S.encoding.toUpperCase()
        );
      }
    }
    function k(S, _, U) {
      S.textNode && j(S), X(S, _, U);
    }
    function j(S) {
      S.textNode = M(S.opt, S.textNode), S.textNode && X(S, "ontext", S.textNode), S.textNode = "";
    }
    function M(S, _) {
      return S.trim && (_ = _.trim()), S.normalize && (_ = _.replace(/\s+/g, " ")), _;
    }
    function R(S, _) {
      return j(S), S.trackPosition && (_ += `
Line: ` + S.line + `
Column: ` + S.column + `
Char: ` + S.c), _ = new Error(_), S.error = _, X(S, "onerror", _), S;
    }
    function b(S, _) {
      throw R(S, _), S.error = S.error || new Error(_), S.error;
    }
    function P(S) {
      return S.sawRoot && !S.closedRoot && w(S, "Unclosed root tag"), S.state !== I.BEGIN && S.state !== I.BEGIN_WHITESPACE && S.state !== I.TEXT && R(S, "Unexpected end"), j(S), S.c = "", S.closed = !0, X(S, "onend"), n.call(S, S.strict, S.opt), S;
    }
    function w(S, _) {
      if (typeof S != "object" || !(S instanceof n))
        throw new Error("bad call to strictFail");
      S.strict && R(S, _);
    }
    function d(S) {
      S.strict || (S.tagName = S.tagName[S.looseCase]());
      var _ = S.tags[S.tags.length - 1] || S, U = S.tag = { name: S.tagName, attributes: {} };
      S.opt.xmlns && (U.ns = _.ns), S.attribList.length = 0, k(S, "onopentagstart", U);
    }
    function $(S, _) {
      var U = S.indexOf(":"), D = U < 0 ? ["", S] : S.split(":"), ge = D[0], Pe = D[1];
      return _ && S === "xmlns" && (ge = "xmlns", Pe = ""), { prefix: ge, local: Pe };
    }
    function T(S, _, U) {
      _ === "__proto__" ? Object.defineProperty(S.attributes, _, {
        value: U,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : S.attributes[_] = U;
    }
    function q(S) {
      if (S.strict || (S.attribName = S.attribName[S.looseCase]()), Object.prototype.hasOwnProperty.call(
        S.tag.attributes,
        S.attribName
      )) {
        S.attribName = S.attribValue = "";
        return;
      }
      if (S.opt.xmlns) {
        var _ = $(S.attribName, !0), U = _.prefix, D = _.local;
        if (U === "xmlns")
          if (D === "xml" && S.attribValue !== v)
            w(
              S,
              "xml: prefix must be bound to " + v + `
Actual: ` + S.attribValue
            );
          else if (D === "xmlns" && S.attribValue !== g)
            w(
              S,
              "xmlns: prefix must be bound to " + g + `
Actual: ` + S.attribValue
            );
          else {
            var ge = S.tag, Pe = S.tags[S.tags.length - 1] || S;
            ge.ns === Pe.ns && (ge.ns = Object.create(Pe.ns)), ge.ns[D] = S.attribValue;
          }
        S.attribList.push([S.attribName, S.attribValue]), T(S.tag, S.attribName, S.attribValue);
      } else
        T(S.tag, S.attribName, S.attribValue), k(S, "onattribute", {
          name: S.attribName,
          value: S.attribValue
        });
      S.attribName = S.attribValue = "";
    }
    function x(S, _) {
      if (S.opt.xmlns) {
        var U = S.tag, D = $(S.tagName);
        U.prefix = D.prefix, U.local = D.local, U.uri = U.ns[D.prefix] || "", U.prefix && !U.uri && (w(
          S,
          "Unbound namespace prefix: " + JSON.stringify(S.tagName)
        ), U.uri = D.prefix);
        var ge = S.tags[S.tags.length - 1] || S;
        U.ns && ge.ns !== U.ns && Object.keys(U.ns).forEach(function(nt) {
          k(S, "onopennamespace", {
            prefix: nt,
            uri: U.ns[nt]
          });
        });
        for (var Pe = 0, Ue = S.attribList.length; Pe < Ue; Pe++) {
          var De = S.attribList[Pe], Ae = De[0], He = De[1], Ie = $(Ae, !0), Me = Ie.prefix, xt = Ie.local, rr = Me === "" ? "" : U.ns[Me] || "", nr = {
            name: Ae,
            value: He,
            prefix: Me,
            local: xt,
            uri: rr
          };
          Me && Me !== "xmlns" && !rr && (w(
            S,
            "Unbound namespace prefix: " + JSON.stringify(Me)
          ), nr.uri = Me), T(S.tag, Ae, nr), k(S, "onattribute", nr);
        }
        S.attribList.length = 0;
      }
      S.tag.isSelfClosing = !!_, S.sawRoot = !0, S.opt.maxTagDepth && S.tags.length >= S.opt.maxTagDepth && b(S, "Max tag depth exceeded"), S.tags.push(S.tag), S.openTagCounts[S.tag.name] = (S.openTagCounts[S.tag.name] || 0) + 1, k(S, "onopentag", S.tag), _ || (!S.noscript && S.tagName.toLowerCase() === "script" ? S.state = I.SCRIPT : S.state = I.TEXT, S.tag = null, S.tagName = ""), S.attribName = S.attribValue = "", S.attribList.length = 0;
    }
    function ee(S) {
      if (!S.tagName) {
        w(S, "Weird empty close tag."), S.textNode += "</>", S.state = I.TEXT;
        return;
      }
      if (S.script) {
        if (S.tagName !== "script") {
          S.script += "</" + S.tagName + ">", S.tagName = "", S.state = I.SCRIPT;
          return;
        }
        k(S, "onscript", S.script), S.script = "";
      }
      var _ = S.tags.length, U = S.tagName;
      S.strict || (U = U[S.looseCase]());
      var D = U;
      for (S.openTagCounts[D] || (_ > 0 && w(S, "Unexpected close tag"), _ = 0); _--; ) {
        var ge = S.tags[_];
        if (ge.name !== D)
          w(S, "Unexpected close tag");
        else
          break;
      }
      if (_ < 0) {
        w(S, "Unmatched closing tag: " + S.tagName), S.textNode += "</" + S.tagName + ">", S.state = I.TEXT;
        return;
      }
      S.tagName = U;
      for (var Pe = S.tags.length; Pe-- > _; ) {
        var Ue = S.tag = S.tags.pop();
        S.tagName = S.tag.name, S.openTagCounts[S.tagName]--, k(S, "onclosetag", S.tagName);
        var De = S.tags[S.tags.length - 1] || S;
        S.opt.xmlns && Ue.ns !== De.ns && Object.keys(Ue.ns).forEach(function(Ae) {
          var He = Ue.ns[Ae];
          k(S, "onclosenamespace", { prefix: Ae, uri: He });
        });
      }
      _ === 0 && (S.closedRoot = !0), S.tagName = S.attribValue = S.attribName = "", S.attribList.length = 0, S.state = I.TEXT;
    }
    function re(S) {
      var _ = S.entity, U = _.toLowerCase(), D, ge = "";
      return S.ENTITIES[_] ? S.ENTITIES[_] : S.ENTITIES[U] ? S.ENTITIES[U] : (_ = U, _.charAt(0) === "#" && (_.charAt(1) === "x" ? (_ = _.slice(2), D = parseInt(_, 16), ge = D.toString(16)) : (_ = _.slice(1), D = parseInt(_, 10), ge = D.toString(10))), _ = _.replace(/^0+/, ""), isNaN(D) || ge.toLowerCase() !== _ || D < 0 || D > 1114111 || !pe(D) ? (w(S, "Invalid character entity"), "&" + S.entity + ";") : String.fromCodePoint(D));
    }
    function pe(S) {
      return S === 9 || S === 10 || S === 13 || S >= 32 && S <= 55295 || S >= 57344 && S <= 65533 || S >= 65536 && S <= 1114111;
    }
    function We(S, _) {
      _ === "<" ? (S.state = I.OPEN_WAKA, S.startTagPosition = S.position) : C(_) || (w(S, "Non-whitespace before first tag."), S.textNode = _, S.state = I.TEXT);
    }
    function Mt(S, _) {
      var U = "";
      return _ < S.length && (U = S.charAt(_)), U;
    }
    function tr(S) {
      var _ = this;
      if (this.error)
        throw this.error;
      if (_.closed)
        return R(
          _,
          "Cannot write after close. Assign an onready handler."
        );
      if (S === null)
        return P(_);
      typeof S == "object" && (S = S.toString());
      for (var U = 0, D = "", ge = !1; D = Mt(S, U++), _.c = D, !!D; )
        switch (_.trackPosition && !ge && (_.position++, D === `
` ? (_.line++, _.column = 0) : _.column++), ge = !1, _.state) {
          case I.BEGIN:
            if (_.state = I.BEGIN_WHITESPACE, D === "\uFEFF")
              continue;
            We(_, D);
            continue;
          case I.BEGIN_WHITESPACE:
            We(_, D);
            continue;
          case I.TEXT:
            if (_.sawRoot && !_.closedRoot) {
              for (var Ue = U - 1; D && D !== "<" && D !== "&"; )
                D = Mt(S, U++), D && _.trackPosition && (_.position++, D === `
` ? (_.line++, _.column = 0) : _.column++);
              _.textNode += S.substring(Ue, U - 1);
            }
            D === "<" && !(_.sawRoot && _.closedRoot && !_.strict) ? (_.state = I.OPEN_WAKA, _.startTagPosition = _.position) : (!C(D) && (!_.sawRoot || _.closedRoot) && w(_, "Text data outside of root node."), D === "&" ? _.state = I.TEXT_ENTITY : _.textNode += D);
            continue;
          case I.SCRIPT:
            D === "<" ? _.state = I.SCRIPT_ENDING : _.script += D;
            continue;
          case I.SCRIPT_ENDING:
            D === "/" ? _.state = I.CLOSE_TAG : (_.script += "<" + D, _.state = I.SCRIPT);
            continue;
          case I.OPEN_WAKA:
            if (D === "!")
              _.state = I.SGML_DECL, _.sgmlDecl = "";
            else if (!C(D)) if (le(m, D))
              _.state = I.OPEN_TAG, _.tagName = D;
            else if (D === "/")
              _.state = I.CLOSE_TAG, _.tagName = "";
            else if (D === "?")
              _.state = I.PROC_INST, _.procInstName = _.procInstBody = "";
            else {
              if (w(_, "Unencoded <"), _.startTagPosition + 1 < _.position) {
                var Pe = _.position - _.startTagPosition;
                D = new Array(Pe).join(" ") + D;
              }
              _.textNode += "<" + D, _.state = I.TEXT;
            }
            continue;
          case I.SGML_DECL:
            if (_.sgmlDecl + D === "--") {
              _.state = I.COMMENT, _.comment = "", _.sgmlDecl = "";
              continue;
            }
            _.doctype && _.doctype !== !0 && _.sgmlDecl ? (_.state = I.DOCTYPE_DTD, _.doctype += "<!" + _.sgmlDecl + D, _.sgmlDecl = "") : _.sgmlDecl.length < 7 && h.test(_.sgmlDecl + D) ? ((!_.sawRoot || _.closedRoot) && w(_, "CDATA section outside of root node."), k(_, "onopencdata"), _.state = I.CDATA, _.sgmlDecl = "", _.cdata = "") : _.sgmlDecl.length < 7 && p.test(_.sgmlDecl + D) ? (_.state = I.DOCTYPE, (_.doctype || _.sawRoot) && w(
              _,
              "Inappropriately located doctype declaration"
            ), _.doctype = "", _.sgmlDecl = "") : D === ">" ? (k(_, "onsgmldeclaration", _.sgmlDecl), _.sgmlDecl = "", _.state = I.TEXT) : (z(D) && (_.state = I.SGML_DECL_QUOTED, _.q = D), _.sgmlDecl += D);
            continue;
          case I.SGML_DECL_QUOTED:
            D === _.q && (_.state = I.SGML_DECL, _.q = ""), _.sgmlDecl += D;
            continue;
          case I.DOCTYPE:
            D === ">" ? (_.state = I.TEXT, k(_, "ondoctype", _.doctype), _.doctype = !0) : (_.doctype += D, D === "[" ? _.state = I.DOCTYPE_DTD : z(D) && (_.state = I.DOCTYPE_QUOTED, _.q = D));
            continue;
          case I.DOCTYPE_QUOTED:
            _.doctype += D, D === _.q && (_.q = "", _.state = I.DOCTYPE);
            continue;
          case I.DOCTYPE_DTD:
            D === "]" ? (_.doctype += D, _.state = I.DOCTYPE) : D === "<" ? (_.state = I.OPEN_WAKA, _.startTagPosition = _.position) : z(D) ? (_.doctype += D, _.state = I.DOCTYPE_DTD_QUOTED, _.q = D) : _.doctype += D;
            continue;
          case I.DOCTYPE_DTD_QUOTED:
            _.doctype += D, D === _.q && (_.state = I.DOCTYPE_DTD, _.q = "");
            continue;
          case I.COMMENT:
            D === "-" ? _.state = I.COMMENT_ENDING : _.comment += D;
            continue;
          case I.COMMENT_ENDING:
            D === "-" ? (_.state = I.COMMENT_ENDED, _.comment = M(_.opt, _.comment), _.comment && k(_, "oncomment", _.comment), _.comment = "") : (_.comment += "-" + D, _.state = I.COMMENT);
            continue;
          case I.COMMENT_ENDED:
            D !== ">" ? (w(_, "Malformed comment"), _.comment += "--" + D, _.state = I.COMMENT) : _.doctype && _.doctype !== !0 ? _.state = I.DOCTYPE_DTD : _.state = I.TEXT;
            continue;
          case I.CDATA:
            for (var Ue = U - 1; D && D !== "]"; )
              D = Mt(S, U++), D && _.trackPosition && (_.position++, D === `
` ? (_.line++, _.column = 0) : _.column++);
            _.cdata += S.substring(Ue, U - 1), D === "]" && (_.state = I.CDATA_ENDING);
            continue;
          case I.CDATA_ENDING:
            D === "]" ? _.state = I.CDATA_ENDING_2 : (_.cdata += "]" + D, _.state = I.CDATA);
            continue;
          case I.CDATA_ENDING_2:
            D === ">" ? (_.cdata && k(_, "oncdata", _.cdata), k(_, "onclosecdata"), _.cdata = "", _.state = I.TEXT) : D === "]" ? _.cdata += "]" : (_.cdata += "]]" + D, _.state = I.CDATA);
            continue;
          case I.PROC_INST:
            D === "?" ? _.state = I.PROC_INST_ENDING : C(D) ? _.state = I.PROC_INST_BODY : _.procInstName += D;
            continue;
          case I.PROC_INST_BODY:
            if (!_.procInstBody && C(D))
              continue;
            D === "?" ? _.state = I.PROC_INST_ENDING : _.procInstBody += D;
            continue;
          case I.PROC_INST_ENDING:
            if (D === ">") {
              const Me = {
                name: _.procInstName,
                body: _.procInstBody
              };
              Y(_, Me), k(_, "onprocessinginstruction", Me), _.procInstName = _.procInstBody = "", _.doctype && _.doctype !== !0 ? _.state = I.DOCTYPE_DTD : _.state = I.TEXT;
            } else D === "?" ? _.procInstBody += "?" : (_.procInstBody += "?" + D, _.state = I.PROC_INST_BODY);
            continue;
          case I.OPEN_TAG:
            le(E, D) ? _.tagName += D : (d(_), D === ">" ? x(_) : D === "/" ? _.state = I.OPEN_TAG_SLASH : (C(D) || w(_, "Invalid character in tag name"), _.state = I.ATTRIB));
            continue;
          case I.OPEN_TAG_SLASH:
            D === ">" ? (x(_, !0), ee(_)) : (w(
              _,
              "Forward-slash in opening tag not followed by >"
            ), _.state = I.ATTRIB);
            continue;
          case I.ATTRIB:
            if (C(D))
              continue;
            D === ">" ? x(_) : D === "/" ? _.state = I.OPEN_TAG_SLASH : le(m, D) ? (_.attribName = D, _.attribValue = "", _.state = I.ATTRIB_NAME) : w(_, "Invalid attribute name");
            continue;
          case I.ATTRIB_NAME:
            D === "=" ? _.state = I.ATTRIB_VALUE : D === ">" ? (w(_, "Attribute without value"), _.attribValue = _.attribName, q(_), x(_)) : C(D) ? _.state = I.ATTRIB_NAME_SAW_WHITE : le(E, D) ? _.attribName += D : w(_, "Invalid attribute name");
            continue;
          case I.ATTRIB_NAME_SAW_WHITE:
            if (D === "=")
              _.state = I.ATTRIB_VALUE;
            else {
              if (C(D))
                continue;
              w(_, "Attribute without value"), T(_.tag, _.attribName, ""), _.attribValue = "", k(_, "onattribute", {
                name: _.attribName,
                value: ""
              }), _.attribName = "", D === ">" ? x(_) : le(m, D) ? (_.attribName = D, _.state = I.ATTRIB_NAME) : (w(_, "Invalid attribute name"), _.state = I.ATTRIB);
            }
            continue;
          case I.ATTRIB_VALUE:
            if (C(D))
              continue;
            z(D) ? (_.q = D, _.state = I.ATTRIB_VALUE_QUOTED) : (_.opt.unquotedAttributeValues || R(_, "Unquoted attribute value"), _.state = I.ATTRIB_VALUE_UNQUOTED, _.attribValue = D);
            continue;
          case I.ATTRIB_VALUE_QUOTED:
            if (D !== _.q) {
              D === "&" ? _.state = I.ATTRIB_VALUE_ENTITY_Q : _.attribValue += D;
              continue;
            }
            q(_), _.q = "", _.state = I.ATTRIB_VALUE_CLOSED;
            continue;
          case I.ATTRIB_VALUE_CLOSED:
            C(D) ? _.state = I.ATTRIB : D === ">" ? x(_) : D === "/" ? _.state = I.OPEN_TAG_SLASH : le(m, D) ? (w(_, "No whitespace between attributes"), _.attribName = D, _.attribValue = "", _.state = I.ATTRIB_NAME) : w(_, "Invalid attribute name");
            continue;
          case I.ATTRIB_VALUE_UNQUOTED:
            if (!J(D)) {
              D === "&" ? _.state = I.ATTRIB_VALUE_ENTITY_U : _.attribValue += D;
              continue;
            }
            q(_), D === ">" ? x(_) : _.state = I.ATTRIB;
            continue;
          case I.CLOSE_TAG:
            if (_.tagName)
              D === ">" ? ee(_) : le(E, D) ? _.tagName += D : _.script ? (_.script += "</" + _.tagName + D, _.tagName = "", _.state = I.SCRIPT) : (C(D) || w(_, "Invalid tagname in closing tag"), _.state = I.CLOSE_TAG_SAW_WHITE);
            else {
              if (C(D))
                continue;
              Q(m, D) ? _.script ? (_.script += "</" + D, _.state = I.SCRIPT) : w(_, "Invalid tagname in closing tag.") : _.tagName = D;
            }
            continue;
          case I.CLOSE_TAG_SAW_WHITE:
            if (C(D))
              continue;
            D === ">" ? ee(_) : w(_, "Invalid characters in closing tag");
            continue;
          case I.TEXT_ENTITY:
          case I.ATTRIB_VALUE_ENTITY_Q:
          case I.ATTRIB_VALUE_ENTITY_U:
            var De, Ae;
            switch (_.state) {
              case I.TEXT_ENTITY:
                De = I.TEXT, Ae = "textNode";
                break;
              case I.ATTRIB_VALUE_ENTITY_Q:
                De = I.ATTRIB_VALUE_QUOTED, Ae = "attribValue";
                break;
              case I.ATTRIB_VALUE_ENTITY_U:
                De = I.ATTRIB_VALUE_UNQUOTED, Ae = "attribValue";
                break;
            }
            if (D === ";") {
              var He = re(_), Ie = _.entity.charAt(0) === "#";
              if (_.opt.unparsedEntities && !Ie && // an unknown entity comes back as is, so it is text
              He !== "&" + _.entity + ";" && !Object.values(t.XML_ENTITIES).includes(He)) {
                _.entity = "", _.state = De, (_.entityCount += 1) > _.opt.maxEntityCount && b(
                  _,
                  "Parsed entity count exceeds max entity count"
                ), _.entityDepth >= _.opt.maxEntityDepth && b(
                  _,
                  "Parsed entity depth exceeds max entity depth"
                ), _.entityDepth += 1;
                try {
                  _.write(He);
                } finally {
                  _.entityDepth -= 1;
                }
              } else
                _[Ae] += He, _.entity = "", _.state = De;
            } else le(_.entity.length ? N : O, D) ? _.entity += D : (w(_, "Invalid character in entity name"), _[Ae] += "&" + _.entity, _.strict ? _[Ae] += D : (U--, ge = !0), _.entity = "", _.state = De);
            continue;
          default:
            throw new Error(_, "Unknown state: " + _.state);
        }
      return _.received += S.length, _.received >= _.bufferCheckPosition && i(_), _;
    }
    /*! http://mths.be/fromcodepoint v0.1.0 by @mathias */
    String.fromCodePoint || function() {
      var S = String.fromCharCode, _ = Math.floor, U = function() {
        var D = 16384, ge = [], Pe, Ue, De = -1, Ae = arguments.length;
        if (!Ae)
          return "";
        for (var He = ""; ++De < Ae; ) {
          var Ie = Number(arguments[De]);
          if (!isFinite(Ie) || // `NaN`, `+Infinity`, or `-Infinity`
          Ie < 0 || // not a valid Unicode code point
          Ie > 1114111 || // not a valid Unicode code point
          _(Ie) !== Ie)
            throw RangeError("Invalid code point: " + Ie);
          Ie <= 65535 ? ge.push(Ie) : (Ie -= 65536, Pe = (Ie >> 10) + 55296, Ue = Ie % 1024 + 56320, ge.push(Pe, Ue)), (De + 1 === Ae || ge.length > D) && (He += S.apply(null, ge), ge.length = 0);
        }
        return He;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: U,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = U;
    }();
  })(e);
})($_);
Object.defineProperty(Yo, "__esModule", { value: !0 });
Yo.XElement = void 0;
Yo.parseXml = fO;
const cO = $_, wa = Ss;
class v_ {
  constructor(t) {
    if (this.name = t, this.value = "", this.attributes = null, this.isCData = !1, this.elements = null, !t)
      throw (0, wa.newError)("Element name cannot be empty", "ERR_XML_ELEMENT_NAME_EMPTY");
    if (!uO(t))
      throw (0, wa.newError)(`Invalid element name: ${t}`, "ERR_XML_ELEMENT_INVALID_NAME");
  }
  attribute(t) {
    const r = this.attributes === null ? null : this.attributes[t];
    if (r == null)
      throw (0, wa.newError)(`No attribute "${t}"`, "ERR_XML_MISSED_ATTRIBUTE");
    return r;
  }
  removeAttribute(t) {
    this.attributes !== null && delete this.attributes[t];
  }
  element(t, r = !1, n = null) {
    const i = this.elementOrNull(t, r);
    if (i === null)
      throw (0, wa.newError)(n || `No element "${t}"`, "ERR_XML_MISSED_ELEMENT");
    return i;
  }
  elementOrNull(t, r = !1) {
    if (this.elements === null)
      return null;
    for (const n of this.elements)
      if (Kg(n, t, r))
        return n;
    return null;
  }
  getElements(t, r = !1) {
    return this.elements === null ? [] : this.elements.filter((n) => Kg(n, t, r));
  }
  elementValueOrEmpty(t, r = !1) {
    const n = this.elementOrNull(t, r);
    return n === null ? "" : n.value;
  }
}
Yo.XElement = v_;
const lO = new RegExp(/^[A-Za-z_][:A-Za-z0-9_-]*$/i);
function uO(e) {
  return lO.test(e);
}
function Kg(e, t, r) {
  const n = e.name;
  return n === t || r === !0 && n.length === t.length && n.toLowerCase() === t.toLowerCase();
}
function fO(e) {
  let t = null;
  const r = cO.parser(!0, {}), n = [];
  return r.onopentag = (i) => {
    const s = new v_(i.name);
    if (s.attributes = i.attributes, t === null)
      t = s;
    else {
      const o = n[n.length - 1];
      o.elements == null && (o.elements = []), o.elements.push(s);
    }
    n.push(s);
  }, r.onclosetag = () => {
    n.pop();
  }, r.ontext = (i) => {
    n.length > 0 && (n[n.length - 1].value = i);
  }, r.oncdata = (i) => {
    const s = n[n.length - 1];
    s.value = i, s.isCData = !0;
  }, r.onerror = (i) => {
    throw i;
  }, r.write(e), t;
}
var Ti = {};
Object.defineProperty(Ti, "__esModule", { value: !0 });
Ti.mapToObject = __;
Ti.isValidKey = el;
Ti.asArray = dO;
Ti.deepAssign = pO;
Ti.objectToArgs = yO;
function __(e) {
  const t = {};
  for (const [r, n] of e)
    el(r) && (n instanceof Map ? t[r] = __(n) : t[r] = n);
  return t;
}
function el(e) {
  return ["__proto__", "prototype", "constructor"].includes(e) ? !1 : ["string", "number", "symbol", "boolean"].includes(typeof e) || e === null;
}
function dO(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Yg(e) {
  if (Array.isArray(e))
    return !1;
  const t = typeof e;
  return t === "object" || t === "function";
}
function hO(e, t, r) {
  const n = t[r];
  if (n === void 0)
    return;
  const i = e[r];
  i == null || n == null || !Yg(i) || !Yg(n) ? Array.isArray(i) && Array.isArray(n) ? e[r] = Array.from(new Set(i.concat(n))) : e[r] = n : e[r] = E_(i, n);
}
function E_(e, t) {
  if (e !== t)
    for (const r of Object.getOwnPropertyNames(t))
      el(r) && hO(e, t, r);
  return e;
}
function pO(e, ...t) {
  for (const r of t)
    r != null && E_(e, r);
  return e;
}
const mO = /^[a-zA-Z][a-zA-Z0-9-]*$/, gO = /[\0\r\n]/;
function yO(e) {
  const t = Object.entries(e).reduce((r, [n, i]) => {
    if (!el(n) || i == null)
      return r;
    if (!mO.test(n))
      throw new Error(`objectToArgs: unsafe flag name rejected: ${JSON.stringify(n)}`);
    if (gO.test(i))
      throw new Error(`objectToArgs: value for --${n} contains a null byte or newline`);
    return r.concat([`--${n}`, i]);
  }, []);
  return Object.freeze(t);
}
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CURRENT_APP_PACKAGE_FILE_NAME = e.CURRENT_APP_INSTALLER_FILE_NAME = e.objectToArgs = e.deepAssign = e.asArray = e.mapToObject = e.isValidKey = e.XElement = e.parseXml = e.UUID = e.parseDn = e.retry = e.githubTagPrefix = e.githubUrl = e.getS3LikeProviderBaseUrl = e.ProgressCallbackTransform = e.MemoLazy = e.safeStringifyJson = e.safeGetHeader = e.parseJson = e.isSensitiveFieldName = e.HttpExecutor = e.hashSensitiveValue = e.HttpError = e.DigestTransform = e.createHttpError = e.configureRequestUrl = e.configureRequestOptionsFromUrl = e.configureRequestOptions = e.newError = e.CancellationToken = e.CancellationError = void 0;
  var t = Mn;
  Object.defineProperty(e, "CancellationError", { enumerable: !0, get: function() {
    return t.CancellationError;
  } }), Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
    return t.CancellationToken;
  } });
  var r = Ss;
  Object.defineProperty(e, "newError", { enumerable: !0, get: function() {
    return r.newError;
  } });
  var n = Qe;
  Object.defineProperty(e, "configureRequestOptions", { enumerable: !0, get: function() {
    return n.configureRequestOptions;
  } }), Object.defineProperty(e, "configureRequestOptionsFromUrl", { enumerable: !0, get: function() {
    return n.configureRequestOptionsFromUrl;
  } }), Object.defineProperty(e, "configureRequestUrl", { enumerable: !0, get: function() {
    return n.configureRequestUrl;
  } }), Object.defineProperty(e, "createHttpError", { enumerable: !0, get: function() {
    return n.createHttpError;
  } }), Object.defineProperty(e, "DigestTransform", { enumerable: !0, get: function() {
    return n.DigestTransform;
  } }), Object.defineProperty(e, "HttpError", { enumerable: !0, get: function() {
    return n.HttpError;
  } }), Object.defineProperty(e, "hashSensitiveValue", { enumerable: !0, get: function() {
    return n.hashSensitiveValue;
  } }), Object.defineProperty(e, "HttpExecutor", { enumerable: !0, get: function() {
    return n.HttpExecutor;
  } }), Object.defineProperty(e, "isSensitiveFieldName", { enumerable: !0, get: function() {
    return n.isSensitiveFieldName;
  } }), Object.defineProperty(e, "parseJson", { enumerable: !0, get: function() {
    return n.parseJson;
  } }), Object.defineProperty(e, "safeGetHeader", { enumerable: !0, get: function() {
    return n.safeGetHeader;
  } }), Object.defineProperty(e, "safeStringifyJson", { enumerable: !0, get: function() {
    return n.safeStringifyJson;
  } });
  var i = Zc;
  Object.defineProperty(e, "MemoLazy", { enumerable: !0, get: function() {
    return i.MemoLazy;
  } });
  var s = Wo;
  Object.defineProperty(e, "ProgressCallbackTransform", { enumerable: !0, get: function() {
    return s.ProgressCallbackTransform;
  } });
  var o = Ko;
  Object.defineProperty(e, "getS3LikeProviderBaseUrl", { enumerable: !0, get: function() {
    return o.getS3LikeProviderBaseUrl;
  } }), Object.defineProperty(e, "githubUrl", { enumerable: !0, get: function() {
    return o.githubUrl;
  } }), Object.defineProperty(e, "githubTagPrefix", { enumerable: !0, get: function() {
    return o.githubTagPrefix;
  } });
  var a = Wd;
  Object.defineProperty(e, "retry", { enumerable: !0, get: function() {
    return a.retry;
  } });
  var c = Kd;
  Object.defineProperty(e, "parseDn", { enumerable: !0, get: function() {
    return c.parseDn;
  } });
  var u = gs;
  Object.defineProperty(e, "UUID", { enumerable: !0, get: function() {
    return u.UUID;
  } });
  var l = Yo;
  Object.defineProperty(e, "parseXml", { enumerable: !0, get: function() {
    return l.parseXml;
  } }), Object.defineProperty(e, "XElement", { enumerable: !0, get: function() {
    return l.XElement;
  } });
  var f = Ti;
  Object.defineProperty(e, "isValidKey", { enumerable: !0, get: function() {
    return f.isValidKey;
  } }), Object.defineProperty(e, "mapToObject", { enumerable: !0, get: function() {
    return f.mapToObject;
  } }), Object.defineProperty(e, "asArray", { enumerable: !0, get: function() {
    return f.asArray;
  } }), Object.defineProperty(e, "deepAssign", { enumerable: !0, get: function() {
    return f.deepAssign;
  } }), Object.defineProperty(e, "objectToArgs", { enumerable: !0, get: function() {
    return f.objectToArgs;
  } }), e.CURRENT_APP_INSTALLER_FILE_NAME = "installer.exe", e.CURRENT_APP_PACKAGE_FILE_NAME = "package.7z";
})(Ze);
var ft = {}, Yd = {}, Sr = {};
function w_(e) {
  return typeof e > "u" || e === null;
}
function $O(e) {
  return typeof e == "object" && e !== null;
}
function vO(e) {
  return Array.isArray(e) ? e : w_(e) ? [] : [e];
}
function _O(e, t) {
  if (t) {
    const r = Object.keys(t);
    for (let n = 0, i = r.length; n < i; n += 1) {
      const s = r[n];
      e[s] = t[s];
    }
  }
  return e;
}
function EO(e, t) {
  let r = "";
  for (let n = 0; n < t; n += 1)
    r += e;
  return r;
}
function wO(e) {
  return e === 0 && Number.NEGATIVE_INFINITY === 1 / e;
}
Sr.isNothing = w_;
Sr.isObject = $O;
Sr.toArray = vO;
Sr.repeat = EO;
Sr.isNegativeZero = wO;
Sr.extend = _O;
function b_(e, t) {
  let r = "";
  const n = e.reason || "(unknown reason)";
  return e.mark ? (e.mark.name && (r += 'in "' + e.mark.name + '" '), r += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (r += `

` + e.mark.snippet), n + " " + r) : n;
}
function Ro(e, t) {
  Error.call(this), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = b_(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
}
Ro.prototype = Object.create(Error.prototype);
Ro.prototype.constructor = Ro;
Ro.prototype.toString = function(t) {
  return this.name + ": " + b_(this, t);
};
var Xo = Ro;
const Qs = Sr;
function Ru(e, t, r, n, i) {
  let s = "", o = "";
  const a = Math.floor(i / 2) - 1;
  return n - t > a && (s = " ... ", t = n - a + s.length), r - n > a && (o = " ...", r = n + a - o.length), {
    str: s + e.slice(t, r).replace(/\t/g, "→") + o,
    pos: n - t + s.length
    // relative position
  };
}
function Nu(e, t) {
  return Qs.repeat(" ", t - e.length) + e;
}
function bO(e, t) {
  if (t = Object.create(t || null), !e.buffer) return null;
  t.maxLength || (t.maxLength = 79), typeof t.indent != "number" && (t.indent = 1), typeof t.linesBefore != "number" && (t.linesBefore = 3), typeof t.linesAfter != "number" && (t.linesAfter = 2);
  const r = /\r?\n|\r|\0/g, n = [0], i = [];
  let s, o = -1;
  for (; s = r.exec(e.buffer); )
    i.push(s.index), n.push(s.index + s[0].length), e.position <= s.index && o < 0 && (o = n.length - 2);
  o < 0 && (o = n.length - 1);
  let a = "";
  const c = Math.min(e.line + t.linesAfter, i.length).toString().length, u = t.maxLength - (t.indent + c + 3);
  for (let f = 1; f <= t.linesBefore && !(o - f < 0); f++) {
    const h = Ru(
      e.buffer,
      n[o - f],
      i[o - f],
      e.position - (n[o] - n[o - f]),
      u
    );
    a = Qs.repeat(" ", t.indent) + Nu((e.line - f + 1).toString(), c) + " | " + h.str + `
` + a;
  }
  const l = Ru(e.buffer, n[o], i[o], e.position, u);
  a += Qs.repeat(" ", t.indent) + Nu((e.line + 1).toString(), c) + " | " + l.str + `
`, a += Qs.repeat("-", t.indent + c + 3 + l.pos) + `^
`;
  for (let f = 1; f <= t.linesAfter && !(o + f >= i.length); f++) {
    const h = Ru(
      e.buffer,
      n[o + f],
      i[o + f],
      e.position - (n[o] - n[o + f]),
      u
    );
    a += Qs.repeat(" ", t.indent) + Nu((e.line + f + 1).toString(), c) + " | " + h.str + `
`;
  }
  return a.replace(/\n$/, "");
}
var SO = bO;
const Xg = Xo, PO = [
  "kind",
  "multi",
  "resolve",
  "construct",
  "instanceOf",
  "predicate",
  "represent",
  "representName",
  "defaultStyle",
  "styleAliases"
], TO = [
  "scalar",
  "sequence",
  "mapping"
];
function AO(e) {
  const t = {};
  return e !== null && Object.keys(e).forEach(function(r) {
    e[r].forEach(function(n) {
      t[String(n)] = r;
    });
  }), t;
}
function OO(e, t) {
  if (t = t || {}, Object.keys(t).forEach(function(r) {
    if (PO.indexOf(r) === -1)
      throw new Xg('Unknown option "' + r + '" is met in definition of "' + e + '" YAML type.');
  }), this.options = t, this.tag = e, this.kind = t.kind || null, this.resolve = t.resolve || function() {
    return !0;
  }, this.construct = t.construct || function(r) {
    return r;
  }, this.instanceOf = t.instanceOf || null, this.predicate = t.predicate || null, this.represent = t.represent || null, this.representName = t.representName || null, this.defaultStyle = t.defaultStyle || null, this.multi = t.multi || !1, this.styleAliases = AO(t.styleAliases || null), TO.indexOf(this.kind) === -1)
    throw new Xg('Unknown kind "' + this.kind + '" is specified for "' + e + '" YAML type.');
}
var jt = OO;
const Bs = Xo, Iu = jt;
function Jg(e, t) {
  const r = [];
  return e[t].forEach(function(n) {
    let i = r.length;
    r.forEach(function(s, o) {
      s.tag === n.tag && s.kind === n.kind && s.multi === n.multi && (i = o);
    }), r[i] = n;
  }), r;
}
function RO() {
  const e = {
    scalar: {},
    sequence: {},
    mapping: {},
    fallback: {},
    multi: {
      scalar: [],
      sequence: [],
      mapping: [],
      fallback: []
    }
  };
  function t(r) {
    r.multi ? (e.multi[r.kind].push(r), e.multi.fallback.push(r)) : e[r.kind][r.tag] = e.fallback[r.tag] = r;
  }
  for (let r = 0, n = arguments.length; r < n; r += 1)
    arguments[r].forEach(t);
  return e;
}
function jf(e) {
  return this.extend(e);
}
jf.prototype.extend = function(t) {
  let r = [], n = [];
  if (t instanceof Iu)
    n.push(t);
  else if (Array.isArray(t))
    n = n.concat(t);
  else if (t && (Array.isArray(t.implicit) || Array.isArray(t.explicit)))
    t.implicit && (r = r.concat(t.implicit)), t.explicit && (n = n.concat(t.explicit));
  else
    throw new Bs("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
  r.forEach(function(s) {
    if (!(s instanceof Iu))
      throw new Bs("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    if (s.loadKind && s.loadKind !== "scalar")
      throw new Bs("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
    if (s.multi)
      throw new Bs("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
  }), n.forEach(function(s) {
    if (!(s instanceof Iu))
      throw new Bs("Specified list of YAML types (or a single Type object) contains a non-Type object.");
  });
  const i = Object.create(jf.prototype);
  return i.implicit = (this.implicit || []).concat(r), i.explicit = (this.explicit || []).concat(n), i.compiledImplicit = Jg(i, "implicit"), i.compiledExplicit = Jg(i, "explicit"), i.compiledTypeMap = RO(i.compiledImplicit, i.compiledExplicit), i;
};
var S_ = jf;
const NO = jt;
var P_ = new NO("tag:yaml.org,2002:str", {
  kind: "scalar",
  construct: function(e) {
    return e !== null ? e : "";
  }
});
const IO = jt;
var T_ = new IO("tag:yaml.org,2002:seq", {
  kind: "sequence",
  construct: function(e) {
    return e !== null ? e : [];
  }
});
const CO = jt;
var A_ = new CO("tag:yaml.org,2002:map", {
  kind: "mapping",
  construct: function(e) {
    return e !== null ? e : {};
  }
});
const DO = S_;
var O_ = new DO({
  explicit: [
    P_,
    T_,
    A_
  ]
});
const kO = jt;
function FO(e) {
  if (e === null) return !0;
  const t = e.length;
  return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
}
function LO() {
  return null;
}
function jO(e) {
  return e === null;
}
var R_ = new kO("tag:yaml.org,2002:null", {
  kind: "scalar",
  resolve: FO,
  construct: LO,
  predicate: jO,
  represent: {
    canonical: function() {
      return "~";
    },
    lowercase: function() {
      return "null";
    },
    uppercase: function() {
      return "NULL";
    },
    camelcase: function() {
      return "Null";
    },
    empty: function() {
      return "";
    }
  },
  defaultStyle: "lowercase"
});
const UO = jt;
function MO(e) {
  if (e === null) return !1;
  const t = e.length;
  return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
}
function xO(e) {
  return e === "true" || e === "True" || e === "TRUE";
}
function VO(e) {
  return Object.prototype.toString.call(e) === "[object Boolean]";
}
var N_ = new UO("tag:yaml.org,2002:bool", {
  kind: "scalar",
  resolve: MO,
  construct: xO,
  predicate: VO,
  represent: {
    lowercase: function(e) {
      return e ? "true" : "false";
    },
    uppercase: function(e) {
      return e ? "TRUE" : "FALSE";
    },
    camelcase: function(e) {
      return e ? "True" : "False";
    }
  },
  defaultStyle: "lowercase"
});
const qO = Sr, BO = jt;
function HO(e) {
  return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function GO(e) {
  return e >= 48 && e <= 55;
}
function zO(e) {
  return e >= 48 && e <= 57;
}
function WO(e) {
  if (e === null) return !1;
  const t = e.length;
  let r = 0, n = !1;
  if (!t) return !1;
  let i = e[r];
  if ((i === "-" || i === "+") && (i = e[++r]), i === "0") {
    if (r + 1 === t) return !0;
    if (i = e[++r], i === "b") {
      for (r++; r < t; r++) {
        if (i = e[r], i !== "0" && i !== "1") return !1;
        n = !0;
      }
      return n && isFinite(Zs(e));
    }
    if (i === "x") {
      for (r++; r < t; r++) {
        if (!HO(e.charCodeAt(r))) return !1;
        n = !0;
      }
      return n && isFinite(Zs(e));
    }
    if (i === "o") {
      for (r++; r < t; r++) {
        if (!GO(e.charCodeAt(r))) return !1;
        n = !0;
      }
      return n && isFinite(Zs(e));
    }
  }
  for (; r < t; r++) {
    if (!zO(e.charCodeAt(r)))
      return !1;
    n = !0;
  }
  return n ? isFinite(Zs(e)) : !1;
}
function Zs(e) {
  let t = e, r = 1, n = t[0];
  if ((n === "-" || n === "+") && (n === "-" && (r = -1), t = t.slice(1), n = t[0]), t === "0") return 0;
  if (n === "0") {
    if (t[1] === "b") return r * parseInt(t.slice(2), 2);
    if (t[1] === "x") return r * parseInt(t.slice(2), 16);
    if (t[1] === "o") return r * parseInt(t.slice(2), 8);
  }
  return r * parseInt(t, 10);
}
function KO(e) {
  return Zs(e);
}
function YO(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && e % 1 === 0 && !qO.isNegativeZero(e);
}
var I_ = new BO("tag:yaml.org,2002:int", {
  kind: "scalar",
  resolve: WO,
  construct: KO,
  predicate: YO,
  represent: {
    binary: function(e) {
      return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
    },
    octal: function(e) {
      return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
    },
    decimal: function(e) {
      return e.toString(10);
    },
    hexadecimal: function(e) {
      return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
    }
  },
  defaultStyle: "decimal",
  styleAliases: {
    binary: [2, "bin"],
    octal: [8, "oct"],
    decimal: [10, "dec"],
    hexadecimal: [16, "hex"]
  }
});
const C_ = Sr, XO = jt, JO = new RegExp(
  // 2.5e4, 2.5 and integers
  "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
), QO = new RegExp(
  "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
);
function ZO(e) {
  return e === null || !JO.test(e) ? !1 : isFinite(parseFloat(e, 10)) ? !0 : QO.test(e);
}
function eR(e) {
  let t = e.toLowerCase();
  const r = t[0] === "-" ? -1 : 1;
  return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? r === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : t === ".nan" ? NaN : r * parseFloat(t, 10);
}
const tR = /^[-+]?[0-9]+e/;
function rR(e, t) {
  if (isNaN(e))
    switch (t) {
      case "lowercase":
        return ".nan";
      case "uppercase":
        return ".NAN";
      case "camelcase":
        return ".NaN";
    }
  else if (Number.POSITIVE_INFINITY === e)
    switch (t) {
      case "lowercase":
        return ".inf";
      case "uppercase":
        return ".INF";
      case "camelcase":
        return ".Inf";
    }
  else if (Number.NEGATIVE_INFINITY === e)
    switch (t) {
      case "lowercase":
        return "-.inf";
      case "uppercase":
        return "-.INF";
      case "camelcase":
        return "-.Inf";
    }
  else if (C_.isNegativeZero(e))
    return "-0.0";
  const r = e.toString(10);
  return tR.test(r) ? r.replace("e", ".e") : r;
}
function nR(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && (e % 1 !== 0 || C_.isNegativeZero(e));
}
var D_ = new XO("tag:yaml.org,2002:float", {
  kind: "scalar",
  resolve: ZO,
  construct: eR,
  predicate: nR,
  represent: rR,
  defaultStyle: "lowercase"
}), k_ = O_.extend({
  implicit: [
    R_,
    N_,
    I_,
    D_
  ]
}), F_ = k_;
const iR = jt, L_ = new RegExp(
  "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
), j_ = new RegExp(
  "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
);
function sR(e) {
  return e === null ? !1 : L_.exec(e) !== null || j_.exec(e) !== null;
}
function oR(e) {
  let t = 0, r = null, n = L_.exec(e);
  if (n === null && (n = j_.exec(e)), n === null) throw new Error("Date resolve error");
  const i = +n[1], s = +n[2] - 1, o = +n[3];
  if (!n[4])
    return new Date(Date.UTC(i, s, o));
  const a = +n[4], c = +n[5], u = +n[6];
  if (n[7]) {
    for (t = n[7].slice(0, 3); t.length < 3; )
      t += "0";
    t = +t;
  }
  if (n[9]) {
    const f = +n[10], h = +(n[11] || 0);
    r = (f * 60 + h) * 6e4, n[9] === "-" && (r = -r);
  }
  const l = new Date(Date.UTC(i, s, o, a, c, u, t));
  return r && l.setTime(l.getTime() - r), l;
}
function aR(e) {
  return e.toISOString();
}
var U_ = new iR("tag:yaml.org,2002:timestamp", {
  kind: "scalar",
  resolve: sR,
  construct: oR,
  instanceOf: Date,
  represent: aR
});
const cR = jt;
function lR(e) {
  return e === "<<" || e === null;
}
var M_ = new cR("tag:yaml.org,2002:merge", {
  kind: "scalar",
  resolve: lR
});
const uR = jt, Xd = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
function fR(e) {
  if (e === null) return !1;
  let t = 0;
  const r = e.length, n = Xd;
  for (let i = 0; i < r; i++) {
    const s = n.indexOf(e.charAt(i));
    if (!(s > 64)) {
      if (s < 0) return !1;
      t += 6;
    }
  }
  return t % 8 === 0;
}
function dR(e) {
  const t = e.replace(/[\r\n=]/g, ""), r = t.length, n = Xd;
  let i = 0;
  const s = [];
  for (let a = 0; a < r; a++)
    a % 4 === 0 && a && (s.push(i >> 16 & 255), s.push(i >> 8 & 255), s.push(i & 255)), i = i << 6 | n.indexOf(t.charAt(a));
  const o = r % 4 * 6;
  return o === 0 ? (s.push(i >> 16 & 255), s.push(i >> 8 & 255), s.push(i & 255)) : o === 18 ? (s.push(i >> 10 & 255), s.push(i >> 2 & 255)) : o === 12 && s.push(i >> 4 & 255), new Uint8Array(s);
}
function hR(e) {
  let t = "", r = 0;
  const n = e.length, i = Xd;
  for (let o = 0; o < n; o++)
    o % 3 === 0 && o && (t += i[r >> 18 & 63], t += i[r >> 12 & 63], t += i[r >> 6 & 63], t += i[r & 63]), r = (r << 8) + e[o];
  const s = n % 3;
  return s === 0 ? (t += i[r >> 18 & 63], t += i[r >> 12 & 63], t += i[r >> 6 & 63], t += i[r & 63]) : s === 2 ? (t += i[r >> 10 & 63], t += i[r >> 4 & 63], t += i[r << 2 & 63], t += i[64]) : s === 1 && (t += i[r >> 2 & 63], t += i[r << 4 & 63], t += i[64], t += i[64]), t;
}
function pR(e) {
  return Object.prototype.toString.call(e) === "[object Uint8Array]";
}
var x_ = new uR("tag:yaml.org,2002:binary", {
  kind: "scalar",
  resolve: fR,
  construct: dR,
  predicate: pR,
  represent: hR
});
const mR = jt, Qg = Object.prototype.hasOwnProperty, gR = Object.prototype.toString;
function yR(e) {
  if (e === null) return !0;
  const t = {}, r = e;
  for (let n = 0, i = r.length; n < i; n += 1) {
    const s = r[n];
    let o = !1;
    if (gR.call(s) !== "[object Object]") return !1;
    let a;
    for (a in s)
      if (Qg.call(s, a))
        if (!o) o = !0;
        else return !1;
    if (!o || Qg.call(t, a)) return !1;
    Object.defineProperty(t, a, { value: !0 });
  }
  return !0;
}
function $R(e) {
  return e !== null ? e : [];
}
var V_ = new mR("tag:yaml.org,2002:omap", {
  kind: "sequence",
  resolve: yR,
  construct: $R
});
const vR = jt, _R = Object.prototype.toString;
function ER(e) {
  if (e === null) return !0;
  const t = e, r = new Array(t.length);
  for (let n = 0, i = t.length; n < i; n += 1) {
    const s = t[n];
    if (_R.call(s) !== "[object Object]") return !1;
    const o = Object.keys(s);
    if (o.length !== 1) return !1;
    r[n] = [o[0], s[o[0]]];
  }
  return !0;
}
function wR(e) {
  if (e === null) return [];
  const t = e, r = new Array(t.length);
  for (let n = 0, i = t.length; n < i; n += 1) {
    const s = t[n], o = Object.keys(s);
    r[n] = [o[0], s[o[0]]];
  }
  return r;
}
var q_ = new vR("tag:yaml.org,2002:pairs", {
  kind: "sequence",
  resolve: ER,
  construct: wR
});
const bR = jt, SR = Object.prototype.hasOwnProperty;
function PR(e) {
  if (e === null) return !0;
  const t = e;
  for (const r in t)
    if (SR.call(t, r) && t[r] !== null)
      return !1;
  return !0;
}
function TR(e) {
  return e !== null ? e : {};
}
var B_ = new bR("tag:yaml.org,2002:set", {
  kind: "mapping",
  resolve: PR,
  construct: TR
}), Jd = F_.extend({
  implicit: [
    U_,
    M_
  ],
  explicit: [
    x_,
    V_,
    q_,
    B_
  ]
});
const ii = Sr, H_ = Xo, AR = SO, OR = Jd, br = Object.prototype.hasOwnProperty, Ac = 1, G_ = 2, z_ = 3, Oc = 4, Cu = 1, RR = 2, Zg = 3, NR = 20, ey = 256, IR = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, CR = /[\x85\u2028\u2029]/, DR = /[,\[\]{}]/, W_ = /^(?:!|!!|![0-9A-Za-z-]+!)$/, K_ = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
function ty(e) {
  return Object.prototype.toString.call(e);
}
function xr(e) {
  return e === 10 || e === 13;
}
function Zr(e) {
  return e === 9 || e === 32;
}
function Wt(e) {
  return e === 9 || e === 32 || e === 10 || e === 13;
}
function Yi(e) {
  return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function kR(e) {
  if (e >= 48 && e <= 57)
    return e - 48;
  const t = e | 32;
  return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function FR(e) {
  return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function LR(e) {
  return e >= 48 && e <= 57 ? e - 48 : -1;
}
function ry(e) {
  switch (e) {
    case 48:
      return "\0";
    case 97:
      return "\x07";
    case 98:
      return "\b";
    case 116:
      return "	";
    case 9:
      return "	";
    case 110:
      return `
`;
    case 118:
      return "\v";
    case 102:
      return "\f";
    case 114:
      return "\r";
    case 101:
      return "\x1B";
    case 32:
      return " ";
    case 34:
      return '"';
    case 47:
      return "/";
    case 92:
      return "\\";
    case 78:
      return "";
    case 95:
      return " ";
    case 76:
      return "\u2028";
    case 80:
      return "\u2029";
    default:
      return "";
  }
}
function jR(e) {
  return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
    (e - 65536 >> 10) + 55296,
    (e - 65536 & 1023) + 56320
  );
}
function Y_(e, t, r) {
  t === "__proto__" ? Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    value: r
  }) : e[t] = r;
}
const X_ = new Array(256), J_ = new Array(256);
for (let e = 0; e < 256; e++)
  X_[e] = ry(e) ? 1 : 0, J_[e] = ry(e);
function UR(e, t) {
  this.input = e, this.filename = t.filename || null, this.schema = t.schema || OR, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = typeof t.maxDepth == "number" ? t.maxDepth : 100, this.maxTotalMergeKeys = typeof t.maxTotalMergeKeys == "number" ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
}
function Q_(e, t) {
  const r = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    // omit trailing \0
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart
  };
  return r.snippet = AR(r), new H_(t, r);
}
function se(e, t) {
  throw Q_(e, t);
}
function Rc(e, t) {
  e.onWarning && e.onWarning.call(null, Q_(e, t));
}
function di(e, t, r) {
  const n = e.anchorMapTransactions;
  if (n.length !== 0) {
    const i = n[n.length - 1];
    br.call(i, t) || (i[t] = {
      existed: br.call(e.anchorMap, t),
      value: e.anchorMap[t]
    });
  }
  e.anchorMap[t] = r;
}
function MR(e) {
  e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
}
function xR(e) {
  const t = e.anchorMapTransactions.pop(), r = e.anchorMapTransactions;
  if (r.length === 0) return;
  const n = r[r.length - 1], i = Object.keys(t);
  for (let s = 0, o = i.length; s < o; s += 1) {
    const a = i[s];
    br.call(n, a) || (n[a] = t[a]);
  }
}
function VR(e) {
  const t = e.anchorMapTransactions.pop(), r = Object.keys(t);
  for (let n = r.length - 1; n >= 0; n -= 1) {
    const i = t[r[n]];
    i.existed ? e.anchorMap[r[n]] = i.value : delete e.anchorMap[r[n]];
  }
}
function Z_(e) {
  return {
    position: e.position,
    line: e.line,
    lineStart: e.lineStart,
    lineIndent: e.lineIndent,
    firstTabInLine: e.firstTabInLine,
    tag: e.tag,
    anchor: e.anchor,
    kind: e.kind,
    result: e.result
  };
}
function ny(e, t) {
  e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.tag = t.tag, e.anchor = t.anchor, e.kind = t.kind, e.result = t.result;
}
const iy = {
  YAML: function(t, r, n) {
    t.version !== null && se(t, "duplication of %YAML directive"), n.length !== 1 && se(t, "YAML directive accepts exactly one argument");
    const i = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
    i === null && se(t, "ill-formed argument of the YAML directive");
    const s = parseInt(i[1], 10), o = parseInt(i[2], 10);
    s !== 1 && se(t, "unacceptable YAML version of the document"), t.version = n[0], t.checkLineBreaks = o < 2, o !== 1 && o !== 2 && Rc(t, "unsupported YAML version of the document");
  },
  TAG: function(t, r, n) {
    let i;
    n.length !== 2 && se(t, "TAG directive accepts exactly two arguments");
    const s = n[0];
    i = n[1], W_.test(s) || se(t, "ill-formed tag handle (first argument) of the TAG directive"), br.call(t.tagMap, s) && se(t, 'there is a previously declared suffix for "' + s + '" tag handle'), K_.test(i) || se(t, "ill-formed tag prefix (second argument) of the TAG directive");
    try {
      i = decodeURIComponent(i);
    } catch {
      se(t, "tag prefix is malformed: " + i);
    }
    t.tagMap[s] = i;
  }
};
function kn(e, t, r, n) {
  if (t < r) {
    const i = e.input.slice(t, r);
    if (n)
      for (let s = 0, o = i.length; s < o; s += 1) {
        const a = i.charCodeAt(s);
        a === 9 || a >= 32 && a <= 1114111 || se(e, "expected valid JSON character");
      }
    else IR.test(i) && se(e, "the stream contains non-printable characters");
    e.result += i;
  }
}
function sy(e) {
  e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && se(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
}
function oy(e, t, r, n) {
  ii.isObject(r) || se(e, "cannot merge mappings; the provided source object is unacceptable"), sy(e);
  const i = Object.keys(r);
  for (let s = 0, o = i.length; s < o; s += 1) {
    const a = i[s];
    sy(e), br.call(t, a) || (Y_(t, a, r[a]), n[a] = !0);
  }
}
function qR(e) {
  if (Array.isArray(e)) {
    let t = "";
    for (let r = 0; r < e.length; r++) {
      if (r === NR || t.length === ey) return t + "...";
      let n = e[r];
      if (Array.isArray(n)) return null;
      r > 0 && (t += ",");
      const i = ey - t.length;
      if (n == null)
        n = "";
      else if (typeof n == "object") {
        const o = ty(n);
        o === "[object Object]" ? n = "[object Object]" : o === "[object Uint8Array]" && (n = "[Binary]");
      }
      const s = String(n);
      if (s.length > i) return t + s.slice(0, i) + "...";
      t += s;
    }
    return t;
  }
  if (typeof e == "object" && e !== null) {
    const t = ty(e);
    if (t === "[object Object]") return "[object Object]";
    if (t === "[object Uint8Array]") return null;
  }
  return String(e);
}
function Xi(e, t, r, n, i, s, o, a, c) {
  const u = qR(i);
  if (u === null && se(e, Array.isArray(i) ? "nested arrays are not supported inside keys" : "binary keys are not supported"), i = u, t === null && (t = {}), n === "tag:yaml.org,2002:merge")
    if (Array.isArray(s)) {
      s.length > 100 && se(e, "abnormal merge sequence size");
      for (let l = 0, f = s.length; l < f; l += 1)
        oy(e, t, s[l], r);
    } else
      oy(e, t, s, r);
  else
    !e.json && !br.call(r, i) && br.call(t, i) && (e.line = o || e.line, e.lineStart = a || e.lineStart, e.position = c || e.position, se(e, "duplicated mapping key")), Y_(t, i, s), delete r[i];
  return t;
}
function Qd(e) {
  const t = e.input.charCodeAt(e.position);
  t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : se(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
}
function Ke(e, t, r) {
  let n = 0, i = e.input.charCodeAt(e.position);
  for (; i !== 0; ) {
    for (; Zr(i); )
      i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
    if (t && i === 35)
      do
        i = e.input.charCodeAt(++e.position);
      while (i !== 10 && i !== 13 && i !== 0);
    if (xr(i))
      for (Qd(e), i = e.input.charCodeAt(e.position), n++, e.lineIndent = 0; i === 32; )
        e.lineIndent++, i = e.input.charCodeAt(++e.position);
    else
      break;
  }
  return r !== -1 && n !== 0 && e.lineIndent < r && Rc(e, "deficient indentation"), n;
}
function tl(e) {
  let t = e.position, r = e.input.charCodeAt(t);
  return !!((r === 45 || r === 46) && r === e.input.charCodeAt(t + 1) && r === e.input.charCodeAt(t + 2) && (t += 3, r = e.input.charCodeAt(t), r === 0 || Wt(r)));
}
function Zd(e, t) {
  t === 1 ? e.result += " " : t > 1 && (e.result += ii.repeat(`
`, t - 1));
}
function BR(e, t, r) {
  let n, i, s, o, a, c;
  const u = e.kind, l = e.result;
  let f = e.input.charCodeAt(e.position);
  if (Wt(f) || Yi(f) || f === 35 || f === 38 || f === 42 || f === 33 || f === 124 || f === 62 || f === 39 || f === 34 || f === 37 || f === 64 || f === 96)
    return !1;
  if (f === 63 || f === 45) {
    const h = e.input.charCodeAt(e.position + 1);
    if (Wt(h) || r && Yi(h))
      return !1;
  }
  for (e.kind = "scalar", e.result = "", n = i = e.position, s = !1; f !== 0; ) {
    if (f === 58) {
      const h = e.input.charCodeAt(e.position + 1);
      if (Wt(h) || r && Yi(h))
        break;
    } else if (f === 35) {
      const h = e.input.charCodeAt(e.position - 1);
      if (Wt(h))
        break;
    } else {
      if (e.position === e.lineStart && tl(e) || r && Yi(f))
        break;
      if (xr(f))
        if (o = e.line, a = e.lineStart, c = e.lineIndent, Ke(e, !1, -1), e.lineIndent >= t) {
          s = !0, f = e.input.charCodeAt(e.position);
          continue;
        } else {
          e.position = i, e.line = o, e.lineStart = a, e.lineIndent = c;
          break;
        }
    }
    s && (kn(e, n, i, !1), Zd(e, e.line - o), n = i = e.position, s = !1), Zr(f) || (i = e.position + 1), f = e.input.charCodeAt(++e.position);
  }
  return kn(e, n, i, !1), e.result ? !0 : (e.kind = u, e.result = l, !1);
}
function HR(e, t) {
  let r, n, i = e.input.charCodeAt(e.position);
  if (i !== 39)
    return !1;
  for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; (i = e.input.charCodeAt(e.position)) !== 0; )
    if (i === 39)
      if (kn(e, r, e.position, !0), i = e.input.charCodeAt(++e.position), i === 39)
        r = e.position, e.position++, n = e.position;
      else
        return !0;
    else xr(i) ? (kn(e, r, n, !0), Zd(e, Ke(e, !1, t)), r = n = e.position) : e.position === e.lineStart && tl(e) ? se(e, "unexpected end of the document within a single quoted scalar") : (e.position++, Zr(i) || (n = e.position));
  se(e, "unexpected end of the stream within a single quoted scalar");
}
function GR(e, t) {
  let r, n, i, s = e.input.charCodeAt(e.position);
  if (s !== 34)
    return !1;
  for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; (s = e.input.charCodeAt(e.position)) !== 0; ) {
    if (s === 34)
      return kn(e, r, e.position, !0), e.position++, !0;
    if (s === 92) {
      if (kn(e, r, e.position, !0), s = e.input.charCodeAt(++e.position), xr(s))
        Ke(e, !1, t);
      else if (s < 256 && X_[s])
        e.result += J_[s], e.position++;
      else if ((i = FR(s)) > 0) {
        let o = i, a = 0;
        for (; o > 0; o--)
          s = e.input.charCodeAt(++e.position), (i = kR(s)) >= 0 ? a = (a << 4) + i : se(e, "expected hexadecimal character");
        e.result += jR(a), e.position++;
      } else
        se(e, "unknown escape sequence");
      r = n = e.position;
    } else xr(s) ? (kn(e, r, n, !0), Zd(e, Ke(e, !1, t)), r = n = e.position) : e.position === e.lineStart && tl(e) ? se(e, "unexpected end of the document within a double quoted scalar") : (e.position++, Zr(s) || (n = e.position));
  }
  se(e, "unexpected end of the stream within a double quoted scalar");
}
function zR(e, t) {
  let r = !0, n, i, s;
  const o = e.tag;
  let a;
  const c = e.anchor;
  let u, l, f, h;
  const p = /* @__PURE__ */ Object.create(null);
  let v, g, y, m = e.input.charCodeAt(e.position);
  if (m === 91)
    u = 93, h = !1, a = [];
  else if (m === 123)
    u = 125, h = !0, a = {};
  else
    return !1;
  for (e.anchor !== null && di(e, e.anchor, a), m = e.input.charCodeAt(++e.position); m !== 0; ) {
    if (Ke(e, !0, t), m = e.input.charCodeAt(e.position), m === u)
      return e.position++, e.tag = o, e.anchor = c, e.kind = h ? "mapping" : "sequence", e.result = a, !0;
    if (r ? m === 44 && se(e, "expected the node content, but found ','") : se(e, "missed comma between flow collection entries"), g = v = y = null, l = f = !1, m === 63) {
      const E = e.input.charCodeAt(e.position + 1);
      Wt(E) && (l = f = !0, e.position++, Ke(e, !0, t));
    }
    n = e.line, i = e.lineStart, s = e.position, ys(e, t, Ac, !1, !0), g = e.tag, v = e.result, Ke(e, !0, t), m = e.input.charCodeAt(e.position), (f || e.line === n) && m === 58 && (l = !0, m = e.input.charCodeAt(++e.position), Ke(e, !0, t), ys(e, t, Ac, !1, !0), y = e.result), h ? Xi(e, a, p, g, v, y, n, i, s) : l ? a.push(Xi(e, null, p, g, v, y, n, i, s)) : a.push(v), Ke(e, !0, t), m = e.input.charCodeAt(e.position), m === 44 ? (r = !0, m = e.input.charCodeAt(++e.position)) : r = !1;
  }
  se(e, "unexpected end of the stream within a flow collection");
}
function WR(e, t) {
  let r, n = Cu, i = !1, s = !1, o = t, a = 0, c = !1, u, l = e.input.charCodeAt(e.position);
  if (l === 124)
    r = !1;
  else if (l === 62)
    r = !0;
  else
    return !1;
  for (e.kind = "scalar", e.result = ""; l !== 0; )
    if (l = e.input.charCodeAt(++e.position), l === 43 || l === 45)
      Cu === n ? n = l === 43 ? Zg : RR : se(e, "repeat of a chomping mode identifier");
    else if ((u = LR(l)) >= 0)
      u === 0 ? se(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : s ? se(e, "repeat of an indentation width identifier") : (o = t + u - 1, s = !0);
    else
      break;
  if (Zr(l)) {
    do
      l = e.input.charCodeAt(++e.position);
    while (Zr(l));
    if (l === 35)
      do
        l = e.input.charCodeAt(++e.position);
      while (!xr(l) && l !== 0);
  }
  for (; l !== 0; ) {
    for (Qd(e), e.lineIndent = 0, l = e.input.charCodeAt(e.position); (!s || e.lineIndent < o) && l === 32; )
      e.lineIndent++, l = e.input.charCodeAt(++e.position);
    if (!s && e.lineIndent > o && (o = e.lineIndent), xr(l)) {
      a++;
      continue;
    }
    if (!s && o === 0 && se(e, "missing indentation for block scalar"), e.lineIndent < o) {
      n === Zg ? e.result += ii.repeat(`
`, i ? 1 + a : a) : n === Cu && i && (e.result += `
`);
      break;
    }
    r ? Zr(l) ? (c = !0, e.result += ii.repeat(`
`, i ? 1 + a : a)) : c ? (c = !1, e.result += ii.repeat(`
`, a + 1)) : a === 0 ? i && (e.result += " ") : e.result += ii.repeat(`
`, a) : e.result += ii.repeat(`
`, i ? 1 + a : a), i = !0, s = !0, a = 0;
    const f = e.position;
    for (; !xr(l) && l !== 0; )
      l = e.input.charCodeAt(++e.position);
    kn(e, f, e.position, !1);
  }
  return !0;
}
function ay(e, t) {
  const r = e.tag, n = e.anchor, i = [];
  let s = !1;
  if (e.firstTabInLine !== -1) return !1;
  e.anchor !== null && di(e, e.anchor, i);
  let o = e.input.charCodeAt(e.position);
  for (; o !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, se(e, "tab characters must not be used in indentation")), o === 45); ) {
    const a = e.input.charCodeAt(e.position + 1);
    if (!Wt(a))
      break;
    if (s = !0, e.position++, Ke(e, !0, -1) && e.lineIndent <= t) {
      i.push(null), o = e.input.charCodeAt(e.position);
      continue;
    }
    const c = e.line;
    if (ys(e, t, z_, !1, !0), i.push(e.result), Ke(e, !0, -1), o = e.input.charCodeAt(e.position), (e.line === c || e.lineIndent > t) && o !== 0)
      se(e, "bad indentation of a sequence entry");
    else if (e.lineIndent < t)
      break;
  }
  return s ? (e.tag = r, e.anchor = n, e.kind = "sequence", e.result = i, !0) : !1;
}
function eE(e, t, r) {
  let n, i, s, o;
  const a = e.tag, c = e.anchor, u = {}, l = /* @__PURE__ */ Object.create(null);
  let f = null, h = null, p = null, v = !1, g = !1;
  if (e.firstTabInLine !== -1) return !1;
  e.anchor !== null && di(e, e.anchor, u);
  let y = e.input.charCodeAt(e.position);
  for (; y !== 0; ) {
    !v && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, se(e, "tab characters must not be used in indentation"));
    const m = e.input.charCodeAt(e.position + 1), E = e.line;
    if ((y === 63 || y === 58) && Wt(m))
      y === 63 ? (v && (Xi(e, u, l, f, h, null, i, s, o), f = h = p = null), g = !0, v = !0, n = !0) : v ? (v = !1, n = !0) : se(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, y = m;
    else {
      if (i = e.line, s = e.lineStart, o = e.position, !ys(e, r, G_, !1, !0))
        break;
      if (e.line === E) {
        for (y = e.input.charCodeAt(e.position); Zr(y); )
          y = e.input.charCodeAt(++e.position);
        if (y === 58)
          y = e.input.charCodeAt(++e.position), Wt(y) || se(e, "a whitespace character is expected after the key-value separator within a block mapping"), v && (Xi(e, u, l, f, h, null, i, s, o), f = h = p = null), g = !0, v = !1, n = !1, f = e.tag, h = e.result;
        else if (g)
          se(e, "can not read an implicit mapping pair; a colon is missed");
        else
          return e.tag = a, e.anchor = c, !0;
      } else if (g)
        se(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
      else
        return e.tag = a, e.anchor = c, !0;
    }
    if ((e.line === E || e.lineIndent > t) && (v && (i = e.line, s = e.lineStart, o = e.position), ys(e, t, Oc, !0, n) && (v ? h = e.result : p = e.result), v || (Xi(e, u, l, f, h, p, i, s, o), f = h = p = null), Ke(e, !0, -1), y = e.input.charCodeAt(e.position)), (e.line === E || e.lineIndent > t) && y !== 0)
      se(e, "bad indentation of a mapping entry");
    else if (e.lineIndent < t)
      break;
  }
  return v && Xi(e, u, l, f, h, null, i, s, o), g && (e.tag = a, e.anchor = c, e.kind = "mapping", e.result = u), g;
}
function KR(e) {
  let t = !1, r = !1, n, i, s = e.input.charCodeAt(e.position);
  if (s !== 33) return !1;
  e.tag !== null && se(e, "duplication of a tag property"), s = e.input.charCodeAt(++e.position), s === 60 ? (t = !0, s = e.input.charCodeAt(++e.position)) : s === 33 ? (r = !0, n = "!!", s = e.input.charCodeAt(++e.position)) : n = "!";
  let o = e.position;
  if (t) {
    do
      s = e.input.charCodeAt(++e.position);
    while (s !== 0 && s !== 62);
    e.position < e.length ? (i = e.input.slice(o, e.position), s = e.input.charCodeAt(++e.position)) : se(e, "unexpected end of the stream within a verbatim tag");
  } else {
    for (; s !== 0 && !Wt(s); )
      s === 33 && (r ? se(e, "tag suffix cannot contain exclamation marks") : (n = e.input.slice(o - 1, e.position + 1), W_.test(n) || se(e, "named tag handle cannot contain such characters"), r = !0, o = e.position + 1)), s = e.input.charCodeAt(++e.position);
    i = e.input.slice(o, e.position), DR.test(i) && se(e, "tag suffix cannot contain flow indicator characters");
  }
  i && !K_.test(i) && se(e, "tag name cannot contain such characters: " + i);
  try {
    i = decodeURIComponent(i);
  } catch {
    se(e, "tag name is malformed: " + i);
  }
  return t ? e.tag = i : br.call(e.tagMap, n) ? e.tag = e.tagMap[n] + i : n === "!" ? e.tag = "!" + i : n === "!!" ? e.tag = "tag:yaml.org,2002:" + i : se(e, 'undeclared tag handle "' + n + '"'), !0;
}
function YR(e) {
  let t = e.input.charCodeAt(e.position);
  if (t !== 38) return !1;
  e.anchor !== null && se(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
  const r = e.position;
  for (; t !== 0 && !Wt(t) && !Yi(t); )
    t = e.input.charCodeAt(++e.position);
  return e.position === r && se(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(r, e.position), !0;
}
function XR(e) {
  let t = e.input.charCodeAt(e.position);
  if (t !== 42) return !1;
  t = e.input.charCodeAt(++e.position);
  const r = e.position;
  for (; t !== 0 && !Wt(t) && !Yi(t); )
    t = e.input.charCodeAt(++e.position);
  e.position === r && se(e, "name of an alias node must contain at least one character");
  const n = e.input.slice(r, e.position);
  return br.call(e.anchorMap, n) || se(e, 'unidentified alias "' + n + '"'), e.result = e.anchorMap[n], Ke(e, !0, -1), !0;
}
function JR(e, t, r, n) {
  const i = Z_(e);
  return MR(e), ny(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, eE(e, r, n) && e.kind === "mapping" ? (xR(e), !0) : (VR(e), ny(e, i), !1);
}
function ys(e, t, r, n, i) {
  let s, o, a = 1, c = !1, u = !1, l = null, f, h, p;
  e.depth >= e.maxDepth && se(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
  const v = s = o = Oc === r || z_ === r;
  if (n && Ke(e, !0, -1) && (c = !0, e.lineIndent > t ? a = 1 : e.lineIndent === t ? a = 0 : e.lineIndent < t && (a = -1)), a === 1)
    for (; ; ) {
      const g = e.input.charCodeAt(e.position), y = Z_(e);
      if (c && (g === 33 && e.tag !== null || g === 38 && e.anchor !== null) || !KR(e) && !YR(e))
        break;
      l === null && (l = y), Ke(e, !0, -1) ? (c = !0, o = v, e.lineIndent > t ? a = 1 : e.lineIndent === t ? a = 0 : e.lineIndent < t && (a = -1)) : o = !1;
    }
  if (o && (o = c || i), a === 1 || Oc === r)
    if (Ac === r || G_ === r ? h = t : h = t + 1, p = e.position - e.lineStart, a === 1)
      if (o && (ay(e, p) || eE(e, p, h)) || zR(e, h))
        u = !0;
      else {
        const g = e.input.charCodeAt(e.position);
        l !== null && v && !o && g !== 124 && g !== 62 && JR(
          e,
          l,
          l.position - l.lineStart,
          h
        ) || s && WR(e, h) || HR(e, h) || GR(e, h) ? u = !0 : XR(e) ? (u = !0, (e.tag !== null || e.anchor !== null) && se(e, "alias node should not have any properties")) : BR(e, h, Ac === r) && (u = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && di(e, e.anchor, e.result);
      }
    else a === 0 && (u = o && ay(e, p));
  if (e.tag === null)
    e.anchor !== null && di(e, e.anchor, e.result);
  else if (e.tag === "?") {
    e.result !== null && e.kind !== "scalar" && se(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"');
    for (let g = 0, y = e.implicitTypes.length; g < y; g += 1)
      if (f = e.implicitTypes[g], f.resolve(e.result)) {
        e.result = f.construct(e.result), e.tag = f.tag, e.anchor !== null && di(e, e.anchor, e.result);
        break;
      }
  } else if (e.tag !== "!") {
    if (br.call(e.typeMap[e.kind || "fallback"], e.tag))
      f = e.typeMap[e.kind || "fallback"][e.tag];
    else {
      f = null;
      const g = e.typeMap.multi[e.kind || "fallback"];
      for (let y = 0, m = g.length; y < m; y += 1)
        if (e.tag.slice(0, g[y].tag.length) === g[y].tag) {
          f = g[y];
          break;
        }
    }
    f || se(e, "unknown tag !<" + e.tag + ">"), e.result !== null && f.kind !== e.kind && se(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + f.kind + '", not "' + e.kind + '"'), f.resolve(e.result, e.tag) ? (e.result = f.construct(e.result, e.tag), e.anchor !== null && di(e, e.anchor, e.result)) : se(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
  }
  return e.listener !== null && e.listener("close", e), e.depth -= 1, e.tag !== null || e.anchor !== null || u;
}
function QR(e) {
  const t = e.position;
  let r = !1, n;
  for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (n = e.input.charCodeAt(e.position)) !== 0 && (Ke(e, !0, -1), n = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || n !== 37)); ) {
    r = !0, n = e.input.charCodeAt(++e.position);
    let i = e.position;
    for (; n !== 0 && !Wt(n); )
      n = e.input.charCodeAt(++e.position);
    const s = e.input.slice(i, e.position), o = [];
    for (s.length < 1 && se(e, "directive name must not be less than one character in length"); n !== 0; ) {
      for (; Zr(n); )
        n = e.input.charCodeAt(++e.position);
      if (n === 35) {
        do
          n = e.input.charCodeAt(++e.position);
        while (n !== 0 && !xr(n));
        break;
      }
      if (xr(n)) break;
      for (i = e.position; n !== 0 && !Wt(n); )
        n = e.input.charCodeAt(++e.position);
      o.push(e.input.slice(i, e.position));
    }
    n !== 0 && Qd(e), br.call(iy, s) ? iy[s](e, s, o) : Rc(e, 'unknown document directive "' + s + '"');
  }
  if (Ke(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, Ke(e, !0, -1)) : r && se(e, "directives end mark is expected"), ys(e, e.lineIndent - 1, Oc, !1, !0), Ke(e, !0, -1), e.checkLineBreaks && CR.test(e.input.slice(t, e.position)) && Rc(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && tl(e)) {
    e.input.charCodeAt(e.position) === 46 && (e.position += 3, Ke(e, !0, -1));
    return;
  }
  e.position < e.length - 1 && se(e, "end of the stream or a document separator is expected");
}
function tE(e, t) {
  e = String(e), t = t || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
  const r = new UR(e, t), n = e.indexOf("\0");
  for (n !== -1 && (r.position = n, se(r, "null byte is not allowed in input")), r.input += "\0"; r.input.charCodeAt(r.position) === 32; )
    r.lineIndent += 1, r.position += 1;
  for (; r.position < r.length - 1; )
    QR(r);
  return r.documents;
}
function ZR(e, t, r) {
  t !== null && typeof t == "object" && typeof r > "u" && (r = t, t = null);
  const n = tE(e, r);
  if (typeof t != "function")
    return n;
  for (let i = 0, s = n.length; i < s; i += 1)
    t(n[i]);
}
function eN(e, t) {
  const r = tE(e, t);
  if (r.length !== 0) {
    if (r.length === 1)
      return r[0];
    throw new H_("expected a single document in the stream, but found more");
  }
}
Yd.loadAll = ZR;
Yd.load = eN;
var rE = {};
const rl = Sr, Jo = Xo, tN = Jd, nE = Object.prototype.toString, iE = Object.prototype.hasOwnProperty, eh = 65279, rN = 9, No = 10, nN = 13, iN = 32, sN = 33, oN = 34, Uf = 35, aN = 37, cN = 38, lN = 39, uN = 42, sE = 44, fN = 45, Nc = 58, dN = 61, hN = 62, pN = 63, mN = 64, oE = 91, aE = 93, gN = 96, cE = 123, yN = 124, lE = 125, Pt = {};
Pt[0] = "\\0";
Pt[7] = "\\a";
Pt[8] = "\\b";
Pt[9] = "\\t";
Pt[10] = "\\n";
Pt[11] = "\\v";
Pt[12] = "\\f";
Pt[13] = "\\r";
Pt[27] = "\\e";
Pt[34] = '\\"';
Pt[92] = "\\\\";
Pt[133] = "\\N";
Pt[160] = "\\_";
Pt[8232] = "\\L";
Pt[8233] = "\\P";
const $N = [
  "y",
  "Y",
  "yes",
  "Yes",
  "YES",
  "on",
  "On",
  "ON",
  "n",
  "N",
  "no",
  "No",
  "NO",
  "off",
  "Off",
  "OFF"
], vN = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function _N(e, t) {
  if (t === null) return {};
  const r = {}, n = Object.keys(t);
  for (let i = 0, s = n.length; i < s; i += 1) {
    let o = n[i], a = String(t[o]);
    o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2));
    const c = e.compiledTypeMap.fallback[o];
    c && iE.call(c.styleAliases, a) && (a = c.styleAliases[a]), r[o] = a;
  }
  return r;
}
function EN(e) {
  let t, r;
  const n = e.toString(16).toUpperCase();
  if (e <= 255)
    t = "x", r = 2;
  else if (e <= 65535)
    t = "u", r = 4;
  else if (e <= 4294967295)
    t = "U", r = 8;
  else
    throw new Jo("code point within a string may not be greater than 0xFFFFFFFF");
  return "\\" + t + rl.repeat("0", r - n.length) + n;
}
const wN = 1, Io = 2;
function bN(e) {
  this.schema = e.schema || tN, this.indent = Math.max(1, e.indent || 2), this.noArrayIndent = e.noArrayIndent || !1, this.skipInvalid = e.skipInvalid || !1, this.flowLevel = rl.isNothing(e.flowLevel) ? -1 : e.flowLevel, this.styleMap = _N(this.schema, e.styles || null), this.sortKeys = e.sortKeys || !1, this.lineWidth = e.lineWidth || 80, this.noRefs = e.noRefs || !1, this.noCompatMode = e.noCompatMode || !1, this.condenseFlow = e.condenseFlow || !1, this.quotingType = e.quotingType === '"' ? Io : wN, this.forceQuotes = e.forceQuotes || !1, this.replacer = typeof e.replacer == "function" ? e.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
}
function cy(e, t) {
  const r = rl.repeat(" ", t);
  let n = 0, i = "";
  const s = e.length;
  for (; n < s; ) {
    let o;
    const a = e.indexOf(`
`, n);
    a === -1 ? (o = e.slice(n), n = s) : (o = e.slice(n, a + 1), n = a + 1), o.length && o !== `
` && (i += r), i += o;
  }
  return i;
}
function Mf(e, t) {
  return `
` + rl.repeat(" ", e.indent * t);
}
function SN(e, t) {
  for (let r = 0, n = e.implicitTypes.length; r < n; r += 1)
    if (e.implicitTypes[r].resolve(t))
      return !0;
  return !1;
}
function Ic(e) {
  return e === iN || e === rN;
}
function Co(e) {
  return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && e !== 8232 && e !== 8233 || e >= 57344 && e <= 65533 && e !== eh || e >= 65536 && e <= 1114111;
}
function ly(e) {
  return Co(e) && e !== eh && // - b-char
  e !== nN && e !== No;
}
function uy(e, t, r) {
  const n = ly(e), i = n && !Ic(e);
  return (
    // ns-plain-safe
    (r ? n : n && // - c-flow-indicator
    e !== sE && e !== oE && e !== aE && e !== cE && e !== lE) && // ns-plain-char
    e !== Uf && // false on '#'
    !(t === Nc && !i) || // false on ': '
    ly(t) && !Ic(t) && e === Uf || // change to true on '[^ ]#'
    t === Nc && i
  );
}
function PN(e) {
  return Co(e) && e !== eh && !Ic(e) && // - s-white
  // - (c-indicator ::=
  // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
  e !== fN && e !== pN && e !== Nc && e !== sE && e !== oE && e !== aE && e !== cE && e !== lE && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
  e !== Uf && e !== cN && e !== uN && e !== sN && e !== yN && e !== dN && e !== hN && e !== lN && e !== oN && // | “%” | “@” | “`”)
  e !== aN && e !== mN && e !== gN;
}
function TN(e) {
  return !Ic(e) && e !== Nc;
}
function eo(e, t) {
  const r = e.charCodeAt(t);
  let n;
  return r >= 55296 && r <= 56319 && t + 1 < e.length && (n = e.charCodeAt(t + 1), n >= 56320 && n <= 57343) ? (r - 55296) * 1024 + n - 56320 + 65536 : r;
}
function uE(e) {
  return /^\n* /.test(e);
}
const fE = 1, xf = 2, dE = 3, hE = 4, Vi = 5;
function AN(e, t, r, n, i, s, o, a) {
  let c, u = 0, l = null, f = !1, h = !1;
  const p = n !== -1;
  let v = -1, g = PN(eo(e, 0)) && TN(eo(e, e.length - 1));
  if (t || o)
    for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
      if (u = eo(e, c), !Co(u))
        return Vi;
      g = g && uy(u, l, a), l = u;
    }
  else {
    for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
      if (u = eo(e, c), u === No)
        f = !0, p && (h = h || // Foldable line = too long, and not more-indented.
        c - v - 1 > n && e[v + 1] !== " ", v = c);
      else if (!Co(u))
        return Vi;
      g = g && uy(u, l, a), l = u;
    }
    h = h || p && c - v - 1 > n && e[v + 1] !== " ";
  }
  return !f && !h ? g && !o && !i(e) ? fE : s === Io ? Vi : xf : r > 9 && uE(e) ? Vi : o ? s === Io ? Vi : xf : h ? hE : dE;
}
function ON(e, t, r, n, i) {
  e.dump = function() {
    if (t.length === 0)
      return e.quotingType === Io ? '""' : "''";
    if (!e.noCompatMode && ($N.indexOf(t) !== -1 || vN.test(t)))
      return e.quotingType === Io ? '"' + t + '"' : "'" + t + "'";
    const s = e.indent * Math.max(1, r), o = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s), a = n || // No block styles in flow mode.
    e.flowLevel > -1 && r >= e.flowLevel;
    function c(u) {
      return SN(e, u);
    }
    switch (AN(
      t,
      a,
      e.indent,
      o,
      c,
      e.quotingType,
      e.forceQuotes && !n,
      i
    )) {
      case fE:
        return t;
      case xf:
        return "'" + t.replace(/'/g, "''") + "'";
      case dE:
        return "|" + fy(t, e.indent) + dy(cy(t, s));
      case hE:
        return ">" + fy(t, e.indent) + dy(cy(RN(t, o), s));
      case Vi:
        return '"' + NN(t) + '"';
      default:
        throw new Jo("impossible error: invalid scalar style");
    }
  }();
}
function fy(e, t) {
  const r = uE(e) ? String(t) : "", n = e[e.length - 1] === `
`, s = n && (e[e.length - 2] === `
` || e === `
`) ? "+" : n ? "" : "-";
  return r + s + `
`;
}
function dy(e) {
  return e[e.length - 1] === `
` ? e.slice(0, -1) : e;
}
function RN(e, t) {
  const r = /(\n+)([^\n]*)/g;
  let n = function() {
    let a = e.indexOf(`
`);
    return a = a !== -1 ? a : e.length, r.lastIndex = a, hy(e.slice(0, a), t);
  }(), i = e[0] === `
` || e[0] === " ", s, o;
  for (; o = r.exec(e); ) {
    const a = o[1], c = o[2];
    s = c[0] === " ", n += a + (!i && !s && c !== "" ? `
` : "") + hy(c, t), i = s;
  }
  return n;
}
function hy(e, t) {
  if (e === "" || e[0] === " ") return e;
  const r = / [^ ]/g;
  let n, i = 0, s, o = 0, a = 0, c = "";
  for (; n = r.exec(e); )
    a = n.index, a - i > t && (s = o > i ? o : a, c += `
` + e.slice(i, s), i = s + 1), o = a;
  return c += `
`, e.length - i > t && o > i ? c += e.slice(i, o) + `
` + e.slice(o + 1) : c += e.slice(i), c.slice(1);
}
function NN(e) {
  let t = "", r = 0;
  for (let n = 0; n < e.length; r >= 65536 ? n += 2 : n++) {
    r = eo(e, n);
    const i = Pt[r];
    !i && Co(r) ? (t += e[n], r >= 65536 && (t += e[n + 1])) : t += i || EN(r);
  }
  return t;
}
function IN(e, t, r) {
  let n = "";
  const i = e.tag;
  for (let s = 0, o = r.length; s < o; s += 1) {
    let a = r[s];
    e.replacer && (a = e.replacer.call(r, String(s), a)), (sn(e, t, a, !1, !1) || typeof a > "u" && sn(e, t, null, !1, !1)) && (n !== "" && (n += "," + (e.condenseFlow ? "" : " ")), n += e.dump);
  }
  e.tag = i, e.dump = "[" + n + "]";
}
function py(e, t, r, n) {
  let i = "";
  const s = e.tag;
  for (let o = 0, a = r.length; o < a; o += 1) {
    let c = r[o];
    e.replacer && (c = e.replacer.call(r, String(o), c)), (sn(e, t + 1, c, !0, !0, !1, !0) || typeof c > "u" && sn(e, t + 1, null, !0, !0, !1, !0)) && ((!n || i !== "") && (i += Mf(e, t)), e.dump && No === e.dump.charCodeAt(0) ? i += "-" : i += "- ", i += e.dump);
  }
  e.tag = s, e.dump = i || "[]";
}
function CN(e, t, r) {
  let n = "";
  const i = e.tag, s = Object.keys(r);
  for (let o = 0, a = s.length; o < a; o += 1) {
    let c = "";
    n !== "" && (c += ", "), e.condenseFlow && (c += '"');
    const u = s[o];
    let l = r[u];
    e.replacer && (l = e.replacer.call(r, u, l)), sn(e, t, u, !1, !1) && (e.dump.length > 1024 && (c += "? "), c += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), sn(e, t, l, !1, !1) && (c += e.dump, n += c));
  }
  e.tag = i, e.dump = "{" + n + "}";
}
function DN(e, t, r, n) {
  let i = "";
  const s = e.tag, o = Object.keys(r);
  if (e.sortKeys === !0)
    o.sort();
  else if (typeof e.sortKeys == "function")
    o.sort(e.sortKeys);
  else if (e.sortKeys)
    throw new Jo("sortKeys must be a boolean or a function");
  for (let a = 0, c = o.length; a < c; a += 1) {
    let u = "";
    (!n || i !== "") && (u += Mf(e, t));
    const l = o[a];
    let f = r[l];
    if (e.replacer && (f = e.replacer.call(r, l, f)), !sn(e, t + 1, l, !0, !0, !0))
      continue;
    const h = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024;
    h && (e.dump && No === e.dump.charCodeAt(0) ? u += "?" : u += "? "), u += e.dump, h && (u += Mf(e, t)), sn(e, t + 1, f, !0, h) && (e.dump && No === e.dump.charCodeAt(0) ? u += ":" : u += ": ", u += e.dump, i += u);
  }
  e.tag = s, e.dump = i || "{}";
}
function my(e, t, r) {
  const n = r ? e.explicitTypes : e.implicitTypes;
  for (let i = 0, s = n.length; i < s; i += 1) {
    const o = n[i];
    if ((o.instanceOf || o.predicate) && (!o.instanceOf || typeof t == "object" && t instanceof o.instanceOf) && (!o.predicate || o.predicate(t))) {
      if (r ? o.multi && o.representName ? e.tag = o.representName(t) : e.tag = o.tag : e.tag = "?", o.represent) {
        const a = e.styleMap[o.tag] || o.defaultStyle;
        let c;
        if (nE.call(o.represent) === "[object Function]")
          c = o.represent(t, a);
        else if (iE.call(o.represent, a))
          c = o.represent[a](t, a);
        else
          throw new Jo("!<" + o.tag + '> tag resolver accepts not "' + a + '" style');
        e.dump = c;
      }
      return !0;
    }
  }
  return !1;
}
function sn(e, t, r, n, i, s, o) {
  e.tag = null, e.dump = r, my(e, r, !1) || my(e, r, !0);
  const a = nE.call(e.dump), c = n;
  n && (n = e.flowLevel < 0 || e.flowLevel > t);
  const u = a === "[object Object]" || a === "[object Array]";
  let l, f;
  if (u && (l = e.duplicates.indexOf(r), f = l !== -1), (e.tag !== null && e.tag !== "?" || f || e.indent !== 2 && t > 0) && (i = !1), f && e.usedDuplicates[l])
    e.dump = "*ref_" + l;
  else {
    if (u && f && !e.usedDuplicates[l] && (e.usedDuplicates[l] = !0), a === "[object Object]")
      n && Object.keys(e.dump).length !== 0 ? (DN(e, t, e.dump, i), f && (e.dump = "&ref_" + l + e.dump)) : (CN(e, t, e.dump), f && (e.dump = "&ref_" + l + " " + e.dump));
    else if (a === "[object Array]")
      n && e.dump.length !== 0 ? (e.noArrayIndent && !o && t > 0 ? py(e, t - 1, e.dump, i) : py(e, t, e.dump, i), f && (e.dump = "&ref_" + l + e.dump)) : (IN(e, t, e.dump), f && (e.dump = "&ref_" + l + " " + e.dump));
    else if (a === "[object String]")
      e.tag !== "?" && ON(e, e.dump, t, s, c);
    else {
      if (a === "[object Undefined]")
        return !1;
      if (e.skipInvalid) return !1;
      throw new Jo("unacceptable kind of an object to dump " + a);
    }
    if (e.tag !== null && e.tag !== "?") {
      let h = encodeURI(
        e.tag[0] === "!" ? e.tag.slice(1) : e.tag
      ).replace(/!/g, "%21");
      e.tag[0] === "!" ? h = "!" + h : h.slice(0, 18) === "tag:yaml.org,2002:" ? h = "!!" + h.slice(18) : h = "!<" + h + ">", e.dump = h + " " + e.dump;
    }
  }
  return !0;
}
function kN(e, t) {
  const r = [], n = [];
  Vf(e, r, n);
  const i = n.length;
  for (let s = 0; s < i; s += 1)
    t.duplicates.push(r[n[s]]);
  t.usedDuplicates = new Array(i);
}
function Vf(e, t, r) {
  if (e !== null && typeof e == "object") {
    const n = t.indexOf(e);
    if (n !== -1)
      r.indexOf(n) === -1 && r.push(n);
    else if (t.push(e), Array.isArray(e))
      for (let i = 0, s = e.length; i < s; i += 1)
        Vf(e[i], t, r);
    else {
      const i = Object.keys(e);
      for (let s = 0, o = i.length; s < o; s += 1)
        Vf(e[i[s]], t, r);
    }
  }
}
function FN(e, t) {
  t = t || {};
  const r = new bN(t);
  r.noRefs || kN(e, r);
  let n = e;
  return r.replacer && (n = r.replacer.call({ "": n }, "", n)), sn(r, 0, n, !0, !0) ? r.dump + `
` : "";
}
rE.dump = FN;
const pE = Yd, LN = rE;
function th(e, t) {
  return function() {
    throw new Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
  };
}
ft.Type = jt;
ft.Schema = S_;
ft.FAILSAFE_SCHEMA = O_;
ft.JSON_SCHEMA = k_;
ft.CORE_SCHEMA = F_;
ft.DEFAULT_SCHEMA = Jd;
ft.load = pE.load;
ft.loadAll = pE.loadAll;
ft.dump = LN.dump;
ft.YAMLException = Xo;
ft.types = {
  binary: x_,
  float: D_,
  map: A_,
  null: R_,
  pairs: q_,
  set: B_,
  timestamp: U_,
  bool: N_,
  int: I_,
  merge: M_,
  omap: V_,
  seq: T_,
  str: P_
};
ft.safeLoad = th("safeLoad", "load");
ft.safeLoadAll = th("safeLoadAll", "loadAll");
ft.safeDump = th("safeDump", "dump");
var nl = {};
Object.defineProperty(nl, "__esModule", { value: !0 });
nl.Lazy = void 0;
class jN {
  constructor(t) {
    this._value = null, this.creator = t;
  }
  get hasValue() {
    return this.creator == null;
  }
  get value() {
    if (this.creator == null)
      return this._value;
    const t = this.creator();
    return this.value = t, t;
  }
  set value(t) {
    this._value = t, this.creator = null;
  }
}
nl.Lazy = jN;
var qf = { exports: {} };
const UN = "2.0.0", mE = 256, MN = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
9007199254740991, xN = 16, VN = mE - 6, qN = [
  "major",
  "premajor",
  "minor",
  "preminor",
  "patch",
  "prepatch",
  "prerelease"
];
var il = {
  MAX_LENGTH: mE,
  MAX_SAFE_COMPONENT_LENGTH: xN,
  MAX_SAFE_BUILD_LENGTH: VN,
  MAX_SAFE_INTEGER: MN,
  RELEASE_TYPES: qN,
  SEMVER_SPEC_VERSION: UN,
  FLAG_INCLUDE_PRERELEASE: 1,
  FLAG_LOOSE: 2
};
const BN = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {
};
var sl = BN;
(function(e, t) {
  const {
    MAX_SAFE_COMPONENT_LENGTH: r,
    MAX_SAFE_BUILD_LENGTH: n,
    MAX_LENGTH: i
  } = il, s = sl;
  t = e.exports = {};
  const o = t.re = [], a = t.safeRe = [], c = t.src = [], u = t.safeSrc = [], l = t.t = {};
  let f = 0;
  const h = "[a-zA-Z0-9-]", p = [
    ["\\s", 1],
    ["\\d", i],
    [h, n]
  ], v = (y) => {
    for (const [m, E] of p)
      y = y.split(`${m}*`).join(`${m}{0,${E}}`).split(`${m}+`).join(`${m}{1,${E}}`);
    return y;
  }, g = (y, m, E) => {
    const O = v(m), N = f++;
    s(y, N, m), l[y] = N, c[N] = m, u[N] = O, o[N] = new RegExp(m, E ? "g" : void 0), a[N] = new RegExp(O, E ? "g" : void 0);
  };
  g("NUMERICIDENTIFIER", "0|[1-9]\\d*"), g("NUMERICIDENTIFIERLOOSE", "\\d+"), g("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${h}*`), g("MAINVERSION", `(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})`), g("MAINVERSIONLOOSE", `(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})`), g("PRERELEASEIDENTIFIER", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIER]})`), g("PRERELEASEIDENTIFIERLOOSE", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIERLOOSE]})`), g("PRERELEASE", `(?:-(${c[l.PRERELEASEIDENTIFIER]}(?:\\.${c[l.PRERELEASEIDENTIFIER]})*))`), g("PRERELEASELOOSE", `(?:-?(${c[l.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[l.PRERELEASEIDENTIFIERLOOSE]})*))`), g("BUILDIDENTIFIER", `${h}+`), g("BUILD", `(?:\\+(${c[l.BUILDIDENTIFIER]}(?:\\.${c[l.BUILDIDENTIFIER]})*))`), g("FULLPLAIN", `v?${c[l.MAINVERSION]}${c[l.PRERELEASE]}?${c[l.BUILD]}?`), g("FULL", `^${c[l.FULLPLAIN]}$`), g("LOOSEPLAIN", `[v=\\s]*${c[l.MAINVERSIONLOOSE]}${c[l.PRERELEASELOOSE]}?${c[l.BUILD]}?`), g("LOOSE", `^${c[l.LOOSEPLAIN]}$`), g("GTLT", "((?:<|>)?=?)"), g("XRANGEIDENTIFIERLOOSE", `${c[l.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), g("XRANGEIDENTIFIER", `${c[l.NUMERICIDENTIFIER]}|x|X|\\*`), g("XRANGEPLAIN", `[v=\\s]*(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:${c[l.PRERELEASE]})?${c[l.BUILD]}?)?)?`), g("XRANGEPLAINLOOSE", `[v=\\s]*(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:${c[l.PRERELEASELOOSE]})?${c[l.BUILD]}?)?)?`), g("XRANGE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAIN]}$`), g("XRANGELOOSE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAINLOOSE]}$`), g("COERCEPLAIN", `(^|[^\\d])(\\d{1,${r}})(?:\\.(\\d{1,${r}}))?(?:\\.(\\d{1,${r}}))?`), g("COERCE", `${c[l.COERCEPLAIN]}(?:$|[^\\d])`), g("COERCEFULL", c[l.COERCEPLAIN] + `(?:${c[l.PRERELEASE]})?(?:${c[l.BUILD]})?(?:$|[^\\d])`), g("COERCERTL", c[l.COERCE], !0), g("COERCERTLFULL", c[l.COERCEFULL], !0), g("LONETILDE", "(?:~>?)"), g("TILDETRIM", `(\\s*)${c[l.LONETILDE]}\\s+`, !0), t.tildeTrimReplace = "$1~", g("TILDE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAIN]}$`), g("TILDELOOSE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAINLOOSE]}$`), g("LONECARET", "(?:\\^)"), g("CARETTRIM", `(\\s*)${c[l.LONECARET]}\\s+`, !0), t.caretTrimReplace = "$1^", g("CARET", `^${c[l.LONECARET]}${c[l.XRANGEPLAIN]}$`), g("CARETLOOSE", `^${c[l.LONECARET]}${c[l.XRANGEPLAINLOOSE]}$`), g("COMPARATORLOOSE", `^${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]})$|^$`), g("COMPARATOR", `^${c[l.GTLT]}\\s*(${c[l.FULLPLAIN]})$|^$`), g("COMPARATORTRIM", `(\\s*)${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]}|${c[l.XRANGEPLAIN]})`, !0), t.comparatorTrimReplace = "$1$2$3", g("HYPHENRANGE", `^\\s*(${c[l.XRANGEPLAIN]})\\s+-\\s+(${c[l.XRANGEPLAIN]})\\s*$`), g("HYPHENRANGELOOSE", `^\\s*(${c[l.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[l.XRANGEPLAINLOOSE]})\\s*$`), g("STAR", "(<|>)?=?\\s*\\*"), g("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), g("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})(qf, qf.exports);
var Qo = qf.exports;
const HN = Object.freeze({ loose: !0 }), GN = Object.freeze({}), zN = (e) => e ? typeof e != "object" ? HN : e : GN;
var rh = zN;
const gy = /^[0-9]+$/, gE = (e, t) => {
  if (typeof e == "number" && typeof t == "number")
    return e === t ? 0 : e < t ? -1 : 1;
  const r = gy.test(e), n = gy.test(t);
  return r && n && (e = +e, t = +t), e === t ? 0 : r && !n ? -1 : n && !r ? 1 : e < t ? -1 : 1;
}, WN = (e, t) => gE(t, e);
var yE = {
  compareIdentifiers: gE,
  rcompareIdentifiers: WN
};
const ba = sl, { MAX_LENGTH: yy, MAX_SAFE_INTEGER: Sa } = il, { safeRe: Pa, t: Ta } = Qo, KN = rh, { compareIdentifiers: Du } = yE;
let YN = class Nr {
  constructor(t, r) {
    if (r = KN(r), t instanceof Nr) {
      if (t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease)
        return t;
      t = t.version;
    } else if (typeof t != "string")
      throw new TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
    if (t.length > yy)
      throw new TypeError(
        `version is longer than ${yy} characters`
      );
    ba("SemVer", t, r), this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease;
    const n = t.trim().match(r.loose ? Pa[Ta.LOOSE] : Pa[Ta.FULL]);
    if (!n)
      throw new TypeError(`Invalid Version: ${t}`);
    if (this.raw = t, this.major = +n[1], this.minor = +n[2], this.patch = +n[3], this.major > Sa || this.major < 0)
      throw new TypeError("Invalid major version");
    if (this.minor > Sa || this.minor < 0)
      throw new TypeError("Invalid minor version");
    if (this.patch > Sa || this.patch < 0)
      throw new TypeError("Invalid patch version");
    n[4] ? this.prerelease = n[4].split(".").map((i) => {
      if (/^[0-9]+$/.test(i)) {
        const s = +i;
        if (s >= 0 && s < Sa)
          return s;
      }
      return i;
    }) : this.prerelease = [], this.build = n[5] ? n[5].split(".") : [], this.format();
  }
  format() {
    return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
  }
  toString() {
    return this.version;
  }
  compare(t) {
    if (ba("SemVer.compare", this.version, this.options, t), !(t instanceof Nr)) {
      if (typeof t == "string" && t === this.version)
        return 0;
      t = new Nr(t, this.options);
    }
    return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
  }
  compareMain(t) {
    return t instanceof Nr || (t = new Nr(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : this.patch > t.patch ? 1 : 0;
  }
  comparePre(t) {
    if (t instanceof Nr || (t = new Nr(t, this.options)), this.prerelease.length && !t.prerelease.length)
      return -1;
    if (!this.prerelease.length && t.prerelease.length)
      return 1;
    if (!this.prerelease.length && !t.prerelease.length)
      return 0;
    let r = 0;
    do {
      const n = this.prerelease[r], i = t.prerelease[r];
      if (ba("prerelease compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return Du(n, i);
    } while (++r);
  }
  compareBuild(t) {
    t instanceof Nr || (t = new Nr(t, this.options));
    let r = 0;
    do {
      const n = this.build[r], i = t.build[r];
      if (ba("build compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return Du(n, i);
    } while (++r);
  }
  // preminor will bump the version up to the next minor release, and immediately
  // down to pre-release. premajor and prepatch work the same way.
  inc(t, r, n) {
    if (t.startsWith("pre")) {
      if (!r && n === !1)
        throw new Error("invalid increment argument: identifier is empty");
      if (r) {
        const i = `-${r}`.match(this.options.loose ? Pa[Ta.PRERELEASELOOSE] : Pa[Ta.PRERELEASE]);
        if (!i || i[1] !== r)
          throw new Error(`invalid identifier: ${r}`);
      }
    }
    switch (t) {
      case "premajor":
        this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", r, n);
        break;
      case "preminor":
        this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", r, n);
        break;
      case "prepatch":
        this.prerelease.length = 0, this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "prerelease":
        this.prerelease.length === 0 && this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "release":
        if (this.prerelease.length === 0)
          throw new Error(`version ${this.raw} is not a prerelease`);
        this.prerelease.length = 0;
        break;
      case "major":
        (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
        break;
      case "minor":
        (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
        break;
      case "patch":
        this.prerelease.length === 0 && this.patch++, this.prerelease = [];
        break;
      case "pre": {
        const i = Number(n) ? 1 : 0;
        if (this.prerelease.length === 0)
          this.prerelease = [i];
        else {
          let s = this.prerelease.length;
          for (; --s >= 0; )
            typeof this.prerelease[s] == "number" && (this.prerelease[s]++, s = -2);
          if (s === -1) {
            if (r === this.prerelease.join(".") && n === !1)
              throw new Error("invalid increment argument: identifier already exists");
            this.prerelease.push(i);
          }
        }
        if (r) {
          let s = [r, i];
          n === !1 && (s = [r]), Du(this.prerelease[0], r) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = s) : this.prerelease = s;
        }
        break;
      }
      default:
        throw new Error(`invalid increment argument: ${t}`);
    }
    return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
  }
};
var Ut = YN;
const $y = Ut, XN = (e, t, r = !1) => {
  if (e instanceof $y)
    return e;
  try {
    return new $y(e, t);
  } catch (n) {
    if (!r)
      return null;
    throw n;
  }
};
var Ps = XN;
const JN = Ps, QN = (e, t) => {
  const r = JN(e, t);
  return r ? r.version : null;
};
var ZN = QN;
const eI = Ps, tI = (e, t) => {
  const r = eI(e.trim().replace(/^[=v]+/, ""), t);
  return r ? r.version : null;
};
var rI = tI;
const vy = Ut, nI = (e, t, r, n, i) => {
  typeof r == "string" && (i = n, n = r, r = void 0);
  try {
    return new vy(
      e instanceof vy ? e.version : e,
      r
    ).inc(t, n, i).version;
  } catch {
    return null;
  }
};
var iI = nI;
const _y = Ps, sI = (e, t) => {
  const r = _y(e, null, !0), n = _y(t, null, !0), i = r.compare(n);
  if (i === 0)
    return null;
  const s = i > 0, o = s ? r : n, a = s ? n : r, c = !!o.prerelease.length;
  if (!!a.prerelease.length && !c) {
    if (!a.patch && !a.minor)
      return "major";
    if (a.compareMain(o) === 0)
      return a.minor && !a.patch ? "minor" : "patch";
  }
  const l = c ? "pre" : "";
  return r.major !== n.major ? l + "major" : r.minor !== n.minor ? l + "minor" : r.patch !== n.patch ? l + "patch" : "prerelease";
};
var oI = sI;
const aI = Ut, cI = (e, t) => new aI(e, t).major;
var lI = cI;
const uI = Ut, fI = (e, t) => new uI(e, t).minor;
var dI = fI;
const hI = Ut, pI = (e, t) => new hI(e, t).patch;
var mI = pI;
const gI = Ps, yI = (e, t) => {
  const r = gI(e, t);
  return r && r.prerelease.length ? r.prerelease : null;
};
var $I = yI;
const Ey = Ut, vI = (e, t, r) => new Ey(e, r).compare(new Ey(t, r));
var Pr = vI;
const _I = Pr, EI = (e, t, r) => _I(t, e, r);
var wI = EI;
const bI = Pr, SI = (e, t) => bI(e, t, !0);
var PI = SI;
const wy = Ut, TI = (e, t, r) => {
  const n = new wy(e, r), i = new wy(t, r);
  return n.compare(i) || n.compareBuild(i);
};
var nh = TI;
const AI = nh, OI = (e, t) => e.sort((r, n) => AI(r, n, t));
var RI = OI;
const NI = nh, II = (e, t) => e.sort((r, n) => NI(n, r, t));
var CI = II;
const DI = Pr, kI = (e, t, r) => DI(e, t, r) > 0;
var ol = kI;
const FI = Pr, LI = (e, t, r) => FI(e, t, r) < 0;
var ih = LI;
const jI = Pr, UI = (e, t, r) => jI(e, t, r) === 0;
var $E = UI;
const MI = Pr, xI = (e, t, r) => MI(e, t, r) !== 0;
var vE = xI;
const VI = Pr, qI = (e, t, r) => VI(e, t, r) >= 0;
var sh = qI;
const BI = Pr, HI = (e, t, r) => BI(e, t, r) <= 0;
var oh = HI;
const GI = $E, zI = vE, WI = ol, KI = sh, YI = ih, XI = oh, JI = (e, t, r, n) => {
  switch (t) {
    case "===":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e === r;
    case "!==":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e !== r;
    case "":
    case "=":
    case "==":
      return GI(e, r, n);
    case "!=":
      return zI(e, r, n);
    case ">":
      return WI(e, r, n);
    case ">=":
      return KI(e, r, n);
    case "<":
      return YI(e, r, n);
    case "<=":
      return XI(e, r, n);
    default:
      throw new TypeError(`Invalid operator: ${t}`);
  }
};
var _E = JI;
const QI = Ut, ZI = Ps, { safeRe: Aa, t: Oa } = Qo, eC = (e, t) => {
  if (e instanceof QI)
    return e;
  if (typeof e == "number" && (e = String(e)), typeof e != "string")
    return null;
  t = t || {};
  let r = null;
  if (!t.rtl)
    r = e.match(t.includePrerelease ? Aa[Oa.COERCEFULL] : Aa[Oa.COERCE]);
  else {
    const c = t.includePrerelease ? Aa[Oa.COERCERTLFULL] : Aa[Oa.COERCERTL];
    let u;
    for (; (u = c.exec(e)) && (!r || r.index + r[0].length !== e.length); )
      (!r || u.index + u[0].length !== r.index + r[0].length) && (r = u), c.lastIndex = u.index + u[1].length + u[2].length;
    c.lastIndex = -1;
  }
  if (r === null)
    return null;
  const n = r[2], i = r[3] || "0", s = r[4] || "0", o = t.includePrerelease && r[5] ? `-${r[5]}` : "", a = t.includePrerelease && r[6] ? `+${r[6]}` : "";
  return ZI(`${n}.${i}.${s}${o}${a}`, t);
};
var tC = eC;
let rC = class {
  constructor() {
    this.max = 1e3, this.map = /* @__PURE__ */ new Map();
  }
  get(t) {
    const r = this.map.get(t);
    if (r !== void 0)
      return this.map.delete(t), this.map.set(t, r), r;
  }
  delete(t) {
    return this.map.delete(t);
  }
  set(t, r) {
    if (!this.delete(t) && r !== void 0) {
      if (this.map.size >= this.max) {
        const i = this.map.keys().next().value;
        this.delete(i);
      }
      this.map.set(t, r);
    }
    return this;
  }
};
var nC = rC, ku, by;
function Tr() {
  if (by) return ku;
  by = 1;
  const e = /\s+/g;
  class t {
    constructor(B, Y) {
      if (Y = i(Y), B instanceof t)
        return B.loose === !!Y.loose && B.includePrerelease === !!Y.includePrerelease ? B : new t(B.raw, Y);
      if (B instanceof s)
        return this.raw = B.value, this.set = [[B]], this.formatted = void 0, this;
      if (this.options = Y, this.loose = !!Y.loose, this.includePrerelease = !!Y.includePrerelease, this.raw = B.trim().replace(e, " "), this.set = this.raw.split("||").map((k) => this.parseRange(k.trim())).filter((k) => k.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const k = this.set[0];
        if (this.set = this.set.filter((j) => !g(j[0])), this.set.length === 0)
          this.set = [k];
        else if (this.set.length > 1) {
          for (const j of this.set)
            if (j.length === 1 && y(j[0])) {
              this.set = [j];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let B = 0; B < this.set.length; B++) {
          B > 0 && (this.formatted += "||");
          const Y = this.set[B];
          for (let k = 0; k < Y.length; k++)
            k > 0 && (this.formatted += " "), this.formatted += Y[k].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(B) {
      const k = ((this.options.includePrerelease && p) | (this.options.loose && v)) + ":" + B, j = n.get(k);
      if (j)
        return j;
      const M = this.options.loose, R = M ? c[u.HYPHENRANGELOOSE] : c[u.HYPHENRANGE];
      B = B.replace(R, X(this.options.includePrerelease)), o("hyphen replace", B), B = B.replace(c[u.COMPARATORTRIM], l), o("comparator trim", B), B = B.replace(c[u.TILDETRIM], f), o("tilde trim", B), B = B.replace(c[u.CARETTRIM], h), o("caret trim", B);
      let b = B.split(" ").map(($) => E($, this.options)).join(" ").split(/\s+/).map(($) => W($, this.options));
      M && (b = b.filter(($) => (o("loose invalid filter", $, this.options), !!$.match(c[u.COMPARATORLOOSE])))), o("range list", b);
      const P = /* @__PURE__ */ new Map(), w = b.map(($) => new s($, this.options));
      for (const $ of w) {
        if (g($))
          return [$];
        P.set($.value, $);
      }
      P.size > 1 && P.has("") && P.delete("");
      const d = [...P.values()];
      return n.set(k, d), d;
    }
    intersects(B, Y) {
      if (!(B instanceof t))
        throw new TypeError("a Range is required");
      return this.set.some((k) => m(k, Y) && B.set.some((j) => m(j, Y) && k.every((M) => j.every((R) => M.intersects(R, Y)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(B) {
      if (!B)
        return !1;
      if (typeof B == "string")
        try {
          B = new a(B, this.options);
        } catch {
          return !1;
        }
      for (let Y = 0; Y < this.set.length; Y++)
        if (ce(this.set[Y], B, this.options))
          return !0;
      return !1;
    }
  }
  ku = t;
  const r = nC, n = new r(), i = rh, s = al(), o = sl, a = Ut, {
    safeRe: c,
    t: u,
    comparatorTrimReplace: l,
    tildeTrimReplace: f,
    caretTrimReplace: h
  } = Qo, { FLAG_INCLUDE_PRERELEASE: p, FLAG_LOOSE: v } = il, g = (V) => V.value === "<0.0.0-0", y = (V) => V.value === "", m = (V, B) => {
    let Y = !0;
    const k = V.slice();
    let j = k.pop();
    for (; Y && k.length; )
      Y = k.every((M) => j.intersects(M, B)), j = k.pop();
    return Y;
  }, E = (V, B) => (V = V.replace(c[u.BUILD], ""), o("comp", V, B), V = z(V, B), o("caret", V), V = N(V, B), o("tildes", V), V = le(V, B), o("xrange", V), V = I(V, B), o("stars", V), V), O = (V) => !V || V.toLowerCase() === "x" || V === "*", N = (V, B) => V.trim().split(/\s+/).map((Y) => C(Y, B)).join(" "), C = (V, B) => {
    const Y = B.loose ? c[u.TILDELOOSE] : c[u.TILDE];
    return V.replace(Y, (k, j, M, R, b) => {
      o("tilde", V, k, j, M, R, b);
      let P;
      return O(j) ? P = "" : O(M) ? P = `>=${j}.0.0 <${+j + 1}.0.0-0` : O(R) ? P = `>=${j}.${M}.0 <${j}.${+M + 1}.0-0` : b ? (o("replaceTilde pr", b), P = `>=${j}.${M}.${R}-${b} <${j}.${+M + 1}.0-0`) : P = `>=${j}.${M}.${R} <${j}.${+M + 1}.0-0`, o("tilde return", P), P;
    });
  }, z = (V, B) => V.trim().split(/\s+/).map((Y) => J(Y, B)).join(" "), J = (V, B) => {
    o("caret", V, B);
    const Y = B.loose ? c[u.CARETLOOSE] : c[u.CARET], k = B.includePrerelease ? "-0" : "";
    return V.replace(Y, (j, M, R, b, P) => {
      o("caret", V, j, M, R, b, P);
      let w;
      return O(M) ? w = "" : O(R) ? w = `>=${M}.0.0${k} <${+M + 1}.0.0-0` : O(b) ? M === "0" ? w = `>=${M}.${R}.0${k} <${M}.${+R + 1}.0-0` : w = `>=${M}.${R}.0${k} <${+M + 1}.0.0-0` : P ? (o("replaceCaret pr", P), M === "0" ? R === "0" ? w = `>=${M}.${R}.${b}-${P} <${M}.${R}.${+b + 1}-0` : w = `>=${M}.${R}.${b}-${P} <${M}.${+R + 1}.0-0` : w = `>=${M}.${R}.${b}-${P} <${+M + 1}.0.0-0`) : (o("no pr"), M === "0" ? R === "0" ? w = `>=${M}.${R}.${b}${k} <${M}.${R}.${+b + 1}-0` : w = `>=${M}.${R}.${b}${k} <${M}.${+R + 1}.0-0` : w = `>=${M}.${R}.${b} <${+M + 1}.0.0-0`), o("caret return", w), w;
    });
  }, le = (V, B) => (o("replaceXRanges", V, B), V.split(/\s+/).map((Y) => Q(Y, B)).join(" ")), Q = (V, B) => {
    V = V.trim();
    const Y = B.loose ? c[u.XRANGELOOSE] : c[u.XRANGE];
    return V.replace(Y, (k, j, M, R, b, P) => {
      o("xRange", V, k, j, M, R, b, P);
      const w = O(M), d = w || O(R), $ = d || O(b), T = $;
      return j === "=" && T && (j = ""), P = B.includePrerelease ? "-0" : "", w ? j === ">" || j === "<" ? k = "<0.0.0-0" : k = "*" : j && T ? (d && (R = 0), b = 0, j === ">" ? (j = ">=", d ? (M = +M + 1, R = 0, b = 0) : (R = +R + 1, b = 0)) : j === "<=" && (j = "<", d ? M = +M + 1 : R = +R + 1), j === "<" && (P = "-0"), k = `${j + M}.${R}.${b}${P}`) : d ? k = `>=${M}.0.0${P} <${+M + 1}.0.0-0` : $ && (k = `>=${M}.${R}.0${P} <${M}.${+R + 1}.0-0`), o("xRange return", k), k;
    });
  }, I = (V, B) => (o("replaceStars", V, B), V.trim().replace(c[u.STAR], "")), W = (V, B) => (o("replaceGTE0", V, B), V.trim().replace(c[B.includePrerelease ? u.GTE0PRE : u.GTE0], "")), X = (V) => (B, Y, k, j, M, R, b, P, w, d, $, T) => (O(k) ? Y = "" : O(j) ? Y = `>=${k}.0.0${V ? "-0" : ""}` : O(M) ? Y = `>=${k}.${j}.0${V ? "-0" : ""}` : R ? Y = `>=${Y}` : Y = `>=${Y}${V ? "-0" : ""}`, O(w) ? P = "" : O(d) ? P = `<${+w + 1}.0.0-0` : O($) ? P = `<${w}.${+d + 1}.0-0` : T ? P = `<=${w}.${d}.${$}-${T}` : V ? P = `<${w}.${d}.${+$ + 1}-0` : P = `<=${P}`, `${Y} ${P}`.trim()), ce = (V, B, Y) => {
    for (let k = 0; k < V.length; k++)
      if (!V[k].test(B))
        return !1;
    if (B.prerelease.length && !Y.includePrerelease) {
      for (let k = 0; k < V.length; k++)
        if (o(V[k].semver), V[k].semver !== s.ANY && V[k].semver.prerelease.length > 0) {
          const j = V[k].semver;
          if (j.major === B.major && j.minor === B.minor && j.patch === B.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return ku;
}
var Fu, Sy;
function al() {
  if (Sy) return Fu;
  Sy = 1;
  const e = Symbol("SemVer ANY");
  class t {
    static get ANY() {
      return e;
    }
    constructor(l, f) {
      if (f = r(f), l instanceof t) {
        if (l.loose === !!f.loose)
          return l;
        l = l.value;
      }
      l = l.trim().split(/\s+/).join(" "), o("comparator", l, f), this.options = f, this.loose = !!f.loose, this.parse(l), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, o("comp", this);
    }
    parse(l) {
      const f = this.options.loose ? n[i.COMPARATORLOOSE] : n[i.COMPARATOR], h = l.match(f);
      if (!h)
        throw new TypeError(`Invalid comparator: ${l}`);
      this.operator = h[1] !== void 0 ? h[1] : "", this.operator === "=" && (this.operator = ""), h[2] ? this.semver = new a(h[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(l) {
      if (o("Comparator.test", l, this.options.loose), this.semver === e || l === e)
        return !0;
      if (typeof l == "string")
        try {
          l = new a(l, this.options);
        } catch {
          return !1;
        }
      return s(l, this.operator, this.semver, this.options);
    }
    intersects(l, f) {
      if (!(l instanceof t))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new c(l.value, f).test(this.value) : l.operator === "" ? l.value === "" ? !0 : new c(this.value, f).test(l.semver) : (f = r(f), f.includePrerelease && (this.value === "<0.0.0-0" || l.value === "<0.0.0-0") || !f.includePrerelease && (this.value.startsWith("<0.0.0") || l.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && l.operator.startsWith(">") || this.operator.startsWith("<") && l.operator.startsWith("<") || this.semver.version === l.semver.version && this.operator.includes("=") && l.operator.includes("=") || s(this.semver, "<", l.semver, f) && this.operator.startsWith(">") && l.operator.startsWith("<") || s(this.semver, ">", l.semver, f) && this.operator.startsWith("<") && l.operator.startsWith(">")));
    }
  }
  Fu = t;
  const r = rh, { safeRe: n, t: i } = Qo, s = _E, o = sl, a = Ut, c = Tr();
  return Fu;
}
const iC = Tr(), sC = (e, t, r) => {
  try {
    t = new iC(t, r);
  } catch {
    return !1;
  }
  return t.test(e);
};
var cl = sC;
const oC = Tr(), aC = (e, t) => new oC(e, t).set.map((r) => r.map((n) => n.value).join(" ").trim().split(" "));
var cC = aC;
const lC = Ut, uC = Tr(), fC = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new uC(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === -1) && (n = o, i = new lC(n, r));
  }), n;
};
var dC = fC;
const hC = Ut, pC = Tr(), mC = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new pC(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === 1) && (n = o, i = new hC(n, r));
  }), n;
};
var gC = mC;
const Lu = Ut, yC = Tr(), Py = ol, $C = (e, t) => {
  e = new yC(e, t);
  let r = new Lu("0.0.0");
  if (e.test(r) || (r = new Lu("0.0.0-0"), e.test(r)))
    return r;
  r = null;
  for (let n = 0; n < e.set.length; ++n) {
    const i = e.set[n];
    let s = null;
    i.forEach((o) => {
      const a = new Lu(o.semver.version);
      switch (o.operator) {
        case ">":
          a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
        case "":
        case ">=":
          (!s || Py(a, s)) && (s = a);
          break;
        case "<":
        case "<=":
          break;
        default:
          throw new Error(`Unexpected operation: ${o.operator}`);
      }
    }), s && (!r || Py(r, s)) && (r = s);
  }
  return r && e.test(r) ? r : null;
};
var vC = $C;
const _C = Tr(), EC = (e, t) => {
  try {
    return new _C(e, t).range || "*";
  } catch {
    return null;
  }
};
var wC = EC;
const bC = Ut, EE = al(), { ANY: SC } = EE, PC = Tr(), TC = cl, Ty = ol, Ay = ih, AC = oh, OC = sh, RC = (e, t, r, n) => {
  e = new bC(e, n), t = new PC(t, n);
  let i, s, o, a, c;
  switch (r) {
    case ">":
      i = Ty, s = AC, o = Ay, a = ">", c = ">=";
      break;
    case "<":
      i = Ay, s = OC, o = Ty, a = "<", c = "<=";
      break;
    default:
      throw new TypeError('Must provide a hilo val of "<" or ">"');
  }
  if (TC(e, t, n))
    return !1;
  for (let u = 0; u < t.set.length; ++u) {
    const l = t.set[u];
    let f = null, h = null;
    if (l.forEach((p) => {
      p.semver === SC && (p = new EE(">=0.0.0")), f = f || p, h = h || p, i(p.semver, f.semver, n) ? f = p : o(p.semver, h.semver, n) && (h = p);
    }), f.operator === a || f.operator === c || (!h.operator || h.operator === a) && s(e, h.semver))
      return !1;
    if (h.operator === c && o(e, h.semver))
      return !1;
  }
  return !0;
};
var ah = RC;
const NC = ah, IC = (e, t, r) => NC(e, t, ">", r);
var CC = IC;
const DC = ah, kC = (e, t, r) => DC(e, t, "<", r);
var FC = kC;
const Oy = Tr(), LC = (e, t, r) => (e = new Oy(e, r), t = new Oy(t, r), e.intersects(t, r));
var jC = LC;
const UC = cl, MC = Pr;
var xC = (e, t, r) => {
  const n = [];
  let i = null, s = null;
  const o = e.sort((l, f) => MC(l, f, r));
  for (const l of o)
    UC(l, t, r) ? (s = l, i || (i = l)) : (s && n.push([i, s]), s = null, i = null);
  i && n.push([i, null]);
  const a = [];
  for (const [l, f] of n)
    l === f ? a.push(l) : !f && l === o[0] ? a.push("*") : f ? l === o[0] ? a.push(`<=${f}`) : a.push(`${l} - ${f}`) : a.push(`>=${l}`);
  const c = a.join(" || "), u = typeof t.raw == "string" ? t.raw : String(t);
  return c.length < u.length ? c : t;
};
const Ry = Tr(), ch = al(), { ANY: ju } = ch, Hs = cl, lh = Pr, VC = (e, t, r = {}) => {
  if (e === t)
    return !0;
  e = new Ry(e, r), t = new Ry(t, r);
  let n = !1;
  e: for (const i of e.set) {
    for (const s of t.set) {
      const o = BC(i, s, r);
      if (n = n || o !== null, o)
        continue e;
    }
    if (n)
      return !1;
  }
  return !0;
}, qC = [new ch(">=0.0.0-0")], Ny = [new ch(">=0.0.0")], BC = (e, t, r) => {
  if (e === t)
    return !0;
  if (e.length === 1 && e[0].semver === ju) {
    if (t.length === 1 && t[0].semver === ju)
      return !0;
    r.includePrerelease ? e = qC : e = Ny;
  }
  if (t.length === 1 && t[0].semver === ju) {
    if (r.includePrerelease)
      return !0;
    t = Ny;
  }
  const n = /* @__PURE__ */ new Set();
  let i, s;
  for (const p of e)
    p.operator === ">" || p.operator === ">=" ? i = Iy(i, p, r) : p.operator === "<" || p.operator === "<=" ? s = Cy(s, p, r) : n.add(p.semver);
  if (n.size > 1)
    return null;
  let o;
  if (i && s) {
    if (o = lh(i.semver, s.semver, r), o > 0)
      return null;
    if (o === 0 && (i.operator !== ">=" || s.operator !== "<="))
      return null;
  }
  for (const p of n) {
    if (i && !Hs(p, String(i), r) || s && !Hs(p, String(s), r))
      return null;
    for (const v of t)
      if (!Hs(p, String(v), r))
        return !1;
    return !0;
  }
  let a, c, u, l, f = s && !r.includePrerelease && s.semver.prerelease.length ? s.semver : !1, h = i && !r.includePrerelease && i.semver.prerelease.length ? i.semver : !1;
  f && f.prerelease.length === 1 && s.operator === "<" && f.prerelease[0] === 0 && (f = !1);
  for (const p of t) {
    if (l = l || p.operator === ">" || p.operator === ">=", u = u || p.operator === "<" || p.operator === "<=", i) {
      if (h && p.semver.prerelease && p.semver.prerelease.length && p.semver.major === h.major && p.semver.minor === h.minor && p.semver.patch === h.patch && (h = !1), p.operator === ">" || p.operator === ">=") {
        if (a = Iy(i, p, r), a === p && a !== i)
          return !1;
      } else if (i.operator === ">=" && !Hs(i.semver, String(p), r))
        return !1;
    }
    if (s) {
      if (f && p.semver.prerelease && p.semver.prerelease.length && p.semver.major === f.major && p.semver.minor === f.minor && p.semver.patch === f.patch && (f = !1), p.operator === "<" || p.operator === "<=") {
        if (c = Cy(s, p, r), c === p && c !== s)
          return !1;
      } else if (s.operator === "<=" && !Hs(s.semver, String(p), r))
        return !1;
    }
    if (!p.operator && (s || i) && o !== 0)
      return !1;
  }
  return !(i && u && !s && o !== 0 || s && l && !i && o !== 0 || h || f);
}, Iy = (e, t, r) => {
  if (!e)
    return t;
  const n = lh(e.semver, t.semver, r);
  return n > 0 ? e : n < 0 || t.operator === ">" && e.operator === ">=" ? t : e;
}, Cy = (e, t, r) => {
  if (!e)
    return t;
  const n = lh(e.semver, t.semver, r);
  return n < 0 ? e : n > 0 || t.operator === "<" && e.operator === "<=" ? t : e;
};
var HC = VC;
const Uu = Qo, Dy = il, GC = Ut, ky = yE, zC = Ps, WC = ZN, KC = rI, YC = iI, XC = oI, JC = lI, QC = dI, ZC = mI, eD = $I, tD = Pr, rD = wI, nD = PI, iD = nh, sD = RI, oD = CI, aD = ol, cD = ih, lD = $E, uD = vE, fD = sh, dD = oh, hD = _E, pD = tC, mD = al(), gD = Tr(), yD = cl, $D = cC, vD = dC, _D = gC, ED = vC, wD = wC, bD = ah, SD = CC, PD = FC, TD = jC, AD = xC, OD = HC;
var wE = {
  parse: zC,
  valid: WC,
  clean: KC,
  inc: YC,
  diff: XC,
  major: JC,
  minor: QC,
  patch: ZC,
  prerelease: eD,
  compare: tD,
  rcompare: rD,
  compareLoose: nD,
  compareBuild: iD,
  sort: sD,
  rsort: oD,
  gt: aD,
  lt: cD,
  eq: lD,
  neq: uD,
  gte: fD,
  lte: dD,
  cmp: hD,
  coerce: pD,
  Comparator: mD,
  Range: gD,
  satisfies: yD,
  toComparators: $D,
  maxSatisfying: vD,
  minSatisfying: _D,
  minVersion: ED,
  validRange: wD,
  outside: bD,
  gtr: SD,
  ltr: PD,
  intersects: TD,
  simplifyRange: AD,
  subset: OD,
  SemVer: GC,
  re: Uu.re,
  src: Uu.src,
  tokens: Uu.t,
  SEMVER_SPEC_VERSION: Dy.SEMVER_SPEC_VERSION,
  RELEASE_TYPES: Dy.RELEASE_TYPES,
  compareIdentifiers: ky.compareIdentifiers,
  rcompareIdentifiers: ky.rcompareIdentifiers
}, Zo = {}, Cc = { exports: {} };
Cc.exports;
(function(e, t) {
  var r = 200, n = "__lodash_hash_undefined__", i = 1, s = 2, o = 9007199254740991, a = "[object Arguments]", c = "[object Array]", u = "[object AsyncFunction]", l = "[object Boolean]", f = "[object Date]", h = "[object Error]", p = "[object Function]", v = "[object GeneratorFunction]", g = "[object Map]", y = "[object Number]", m = "[object Null]", E = "[object Object]", O = "[object Promise]", N = "[object Proxy]", C = "[object RegExp]", z = "[object Set]", J = "[object String]", le = "[object Symbol]", Q = "[object Undefined]", I = "[object WeakMap]", W = "[object ArrayBuffer]", X = "[object DataView]", ce = "[object Float32Array]", V = "[object Float64Array]", B = "[object Int8Array]", Y = "[object Int16Array]", k = "[object Int32Array]", j = "[object Uint8Array]", M = "[object Uint8ClampedArray]", R = "[object Uint16Array]", b = "[object Uint32Array]", P = /[\\^$.*+?()[\]{}|]/g, w = /^\[object .+?Constructor\]$/, d = /^(?:0|[1-9]\d*)$/, $ = {};
  $[ce] = $[V] = $[B] = $[Y] = $[k] = $[j] = $[M] = $[R] = $[b] = !0, $[a] = $[c] = $[W] = $[l] = $[X] = $[f] = $[h] = $[p] = $[g] = $[y] = $[E] = $[C] = $[z] = $[J] = $[I] = !1;
  var T = typeof Dt == "object" && Dt && Dt.Object === Object && Dt, q = typeof self == "object" && self && self.Object === Object && self, x = T || q || Function("return this")(), ee = t && !t.nodeType && t, re = ee && !0 && e && !e.nodeType && e, pe = re && re.exports === ee, We = pe && T.process, Mt = function() {
    try {
      return We && We.binding && We.binding("util");
    } catch {
    }
  }(), tr = Mt && Mt.isTypedArray;
  function S(A, F) {
    for (var G = -1, ne = A == null ? 0 : A.length, ke = 0, ye = []; ++G < ne; ) {
      var Be = A[G];
      F(Be, G, A) && (ye[ke++] = Be);
    }
    return ye;
  }
  function _(A, F) {
    for (var G = -1, ne = F.length, ke = A.length; ++G < ne; )
      A[ke + G] = F[G];
    return A;
  }
  function U(A, F) {
    for (var G = -1, ne = A == null ? 0 : A.length; ++G < ne; )
      if (F(A[G], G, A))
        return !0;
    return !1;
  }
  function D(A, F) {
    for (var G = -1, ne = Array(A); ++G < A; )
      ne[G] = F(G);
    return ne;
  }
  function ge(A) {
    return function(F) {
      return A(F);
    };
  }
  function Pe(A, F) {
    return A.has(F);
  }
  function Ue(A, F) {
    return A == null ? void 0 : A[F];
  }
  function De(A) {
    var F = -1, G = Array(A.size);
    return A.forEach(function(ne, ke) {
      G[++F] = [ke, ne];
    }), G;
  }
  function Ae(A, F) {
    return function(G) {
      return A(F(G));
    };
  }
  function He(A) {
    var F = -1, G = Array(A.size);
    return A.forEach(function(ne) {
      G[++F] = ne;
    }), G;
  }
  var Ie = Array.prototype, Me = Function.prototype, xt = Object.prototype, rr = x["__core-js_shared__"], nr = Me.toString, nt = xt.hasOwnProperty, Tm = function() {
    var A = /[^.]+$/.exec(rr && rr.keys && rr.keys.IE_PROTO || "");
    return A ? "Symbol(src)_1." + A : "";
  }(), Am = xt.toString, wS = RegExp(
    "^" + nr.call(nt).replace(P, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Om = pe ? x.Buffer : void 0, ua = x.Symbol, Rm = x.Uint8Array, Nm = xt.propertyIsEnumerable, bS = Ie.splice, zn = ua ? ua.toStringTag : void 0, Im = Object.getOwnPropertySymbols, SS = Om ? Om.isBuffer : void 0, PS = Ae(Object.keys, Object), Ul = Ri(x, "DataView"), Us = Ri(x, "Map"), Ml = Ri(x, "Promise"), xl = Ri(x, "Set"), Vl = Ri(x, "WeakMap"), Ms = Ri(Object, "create"), TS = Yn(Ul), AS = Yn(Us), OS = Yn(Ml), RS = Yn(xl), NS = Yn(Vl), Cm = ua ? ua.prototype : void 0, ql = Cm ? Cm.valueOf : void 0;
  function Wn(A) {
    var F = -1, G = A == null ? 0 : A.length;
    for (this.clear(); ++F < G; ) {
      var ne = A[F];
      this.set(ne[0], ne[1]);
    }
  }
  function IS() {
    this.__data__ = Ms ? Ms(null) : {}, this.size = 0;
  }
  function CS(A) {
    var F = this.has(A) && delete this.__data__[A];
    return this.size -= F ? 1 : 0, F;
  }
  function DS(A) {
    var F = this.__data__;
    if (Ms) {
      var G = F[A];
      return G === n ? void 0 : G;
    }
    return nt.call(F, A) ? F[A] : void 0;
  }
  function kS(A) {
    var F = this.__data__;
    return Ms ? F[A] !== void 0 : nt.call(F, A);
  }
  function FS(A, F) {
    var G = this.__data__;
    return this.size += this.has(A) ? 0 : 1, G[A] = Ms && F === void 0 ? n : F, this;
  }
  Wn.prototype.clear = IS, Wn.prototype.delete = CS, Wn.prototype.get = DS, Wn.prototype.has = kS, Wn.prototype.set = FS;
  function Hr(A) {
    var F = -1, G = A == null ? 0 : A.length;
    for (this.clear(); ++F < G; ) {
      var ne = A[F];
      this.set(ne[0], ne[1]);
    }
  }
  function LS() {
    this.__data__ = [], this.size = 0;
  }
  function jS(A) {
    var F = this.__data__, G = da(F, A);
    if (G < 0)
      return !1;
    var ne = F.length - 1;
    return G == ne ? F.pop() : bS.call(F, G, 1), --this.size, !0;
  }
  function US(A) {
    var F = this.__data__, G = da(F, A);
    return G < 0 ? void 0 : F[G][1];
  }
  function MS(A) {
    return da(this.__data__, A) > -1;
  }
  function xS(A, F) {
    var G = this.__data__, ne = da(G, A);
    return ne < 0 ? (++this.size, G.push([A, F])) : G[ne][1] = F, this;
  }
  Hr.prototype.clear = LS, Hr.prototype.delete = jS, Hr.prototype.get = US, Hr.prototype.has = MS, Hr.prototype.set = xS;
  function Kn(A) {
    var F = -1, G = A == null ? 0 : A.length;
    for (this.clear(); ++F < G; ) {
      var ne = A[F];
      this.set(ne[0], ne[1]);
    }
  }
  function VS() {
    this.size = 0, this.__data__ = {
      hash: new Wn(),
      map: new (Us || Hr)(),
      string: new Wn()
    };
  }
  function qS(A) {
    var F = ha(this, A).delete(A);
    return this.size -= F ? 1 : 0, F;
  }
  function BS(A) {
    return ha(this, A).get(A);
  }
  function HS(A) {
    return ha(this, A).has(A);
  }
  function GS(A, F) {
    var G = ha(this, A), ne = G.size;
    return G.set(A, F), this.size += G.size == ne ? 0 : 1, this;
  }
  Kn.prototype.clear = VS, Kn.prototype.delete = qS, Kn.prototype.get = BS, Kn.prototype.has = HS, Kn.prototype.set = GS;
  function fa(A) {
    var F = -1, G = A == null ? 0 : A.length;
    for (this.__data__ = new Kn(); ++F < G; )
      this.add(A[F]);
  }
  function zS(A) {
    return this.__data__.set(A, n), this;
  }
  function WS(A) {
    return this.__data__.has(A);
  }
  fa.prototype.add = fa.prototype.push = zS, fa.prototype.has = WS;
  function an(A) {
    var F = this.__data__ = new Hr(A);
    this.size = F.size;
  }
  function KS() {
    this.__data__ = new Hr(), this.size = 0;
  }
  function YS(A) {
    var F = this.__data__, G = F.delete(A);
    return this.size = F.size, G;
  }
  function XS(A) {
    return this.__data__.get(A);
  }
  function JS(A) {
    return this.__data__.has(A);
  }
  function QS(A, F) {
    var G = this.__data__;
    if (G instanceof Hr) {
      var ne = G.__data__;
      if (!Us || ne.length < r - 1)
        return ne.push([A, F]), this.size = ++G.size, this;
      G = this.__data__ = new Kn(ne);
    }
    return G.set(A, F), this.size = G.size, this;
  }
  an.prototype.clear = KS, an.prototype.delete = YS, an.prototype.get = XS, an.prototype.has = JS, an.prototype.set = QS;
  function ZS(A, F) {
    var G = pa(A), ne = !G && p1(A), ke = !G && !ne && Bl(A), ye = !G && !ne && !ke && Vm(A), Be = G || ne || ke || ye, et = Be ? D(A.length, String) : [], it = et.length;
    for (var Ve in A)
      nt.call(A, Ve) && !(Be && // Safari 9 has enumerable `arguments.length` in strict mode.
      (Ve == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      ke && (Ve == "offset" || Ve == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      ye && (Ve == "buffer" || Ve == "byteLength" || Ve == "byteOffset") || // Skip index properties.
      l1(Ve, it))) && et.push(Ve);
    return et;
  }
  function da(A, F) {
    for (var G = A.length; G--; )
      if (jm(A[G][0], F))
        return G;
    return -1;
  }
  function e1(A, F, G) {
    var ne = F(A);
    return pa(A) ? ne : _(ne, G(A));
  }
  function xs(A) {
    return A == null ? A === void 0 ? Q : m : zn && zn in Object(A) ? a1(A) : h1(A);
  }
  function Dm(A) {
    return Vs(A) && xs(A) == a;
  }
  function km(A, F, G, ne, ke) {
    return A === F ? !0 : A == null || F == null || !Vs(A) && !Vs(F) ? A !== A && F !== F : t1(A, F, G, ne, km, ke);
  }
  function t1(A, F, G, ne, ke, ye) {
    var Be = pa(A), et = pa(F), it = Be ? c : cn(A), Ve = et ? c : cn(F);
    it = it == a ? E : it, Ve = Ve == a ? E : Ve;
    var Kt = it == E, fr = Ve == E, dt = it == Ve;
    if (dt && Bl(A)) {
      if (!Bl(F))
        return !1;
      Be = !0, Kt = !1;
    }
    if (dt && !Kt)
      return ye || (ye = new an()), Be || Vm(A) ? Fm(A, F, G, ne, ke, ye) : s1(A, F, it, G, ne, ke, ye);
    if (!(G & i)) {
      var ir = Kt && nt.call(A, "__wrapped__"), sr = fr && nt.call(F, "__wrapped__");
      if (ir || sr) {
        var ln = ir ? A.value() : A, Gr = sr ? F.value() : F;
        return ye || (ye = new an()), ke(ln, Gr, G, ne, ye);
      }
    }
    return dt ? (ye || (ye = new an()), o1(A, F, G, ne, ke, ye)) : !1;
  }
  function r1(A) {
    if (!xm(A) || f1(A))
      return !1;
    var F = Um(A) ? wS : w;
    return F.test(Yn(A));
  }
  function n1(A) {
    return Vs(A) && Mm(A.length) && !!$[xs(A)];
  }
  function i1(A) {
    if (!d1(A))
      return PS(A);
    var F = [];
    for (var G in Object(A))
      nt.call(A, G) && G != "constructor" && F.push(G);
    return F;
  }
  function Fm(A, F, G, ne, ke, ye) {
    var Be = G & i, et = A.length, it = F.length;
    if (et != it && !(Be && it > et))
      return !1;
    var Ve = ye.get(A);
    if (Ve && ye.get(F))
      return Ve == F;
    var Kt = -1, fr = !0, dt = G & s ? new fa() : void 0;
    for (ye.set(A, F), ye.set(F, A); ++Kt < et; ) {
      var ir = A[Kt], sr = F[Kt];
      if (ne)
        var ln = Be ? ne(sr, ir, Kt, F, A, ye) : ne(ir, sr, Kt, A, F, ye);
      if (ln !== void 0) {
        if (ln)
          continue;
        fr = !1;
        break;
      }
      if (dt) {
        if (!U(F, function(Gr, Xn) {
          if (!Pe(dt, Xn) && (ir === Gr || ke(ir, Gr, G, ne, ye)))
            return dt.push(Xn);
        })) {
          fr = !1;
          break;
        }
      } else if (!(ir === sr || ke(ir, sr, G, ne, ye))) {
        fr = !1;
        break;
      }
    }
    return ye.delete(A), ye.delete(F), fr;
  }
  function s1(A, F, G, ne, ke, ye, Be) {
    switch (G) {
      case X:
        if (A.byteLength != F.byteLength || A.byteOffset != F.byteOffset)
          return !1;
        A = A.buffer, F = F.buffer;
      case W:
        return !(A.byteLength != F.byteLength || !ye(new Rm(A), new Rm(F)));
      case l:
      case f:
      case y:
        return jm(+A, +F);
      case h:
        return A.name == F.name && A.message == F.message;
      case C:
      case J:
        return A == F + "";
      case g:
        var et = De;
      case z:
        var it = ne & i;
        if (et || (et = He), A.size != F.size && !it)
          return !1;
        var Ve = Be.get(A);
        if (Ve)
          return Ve == F;
        ne |= s, Be.set(A, F);
        var Kt = Fm(et(A), et(F), ne, ke, ye, Be);
        return Be.delete(A), Kt;
      case le:
        if (ql)
          return ql.call(A) == ql.call(F);
    }
    return !1;
  }
  function o1(A, F, G, ne, ke, ye) {
    var Be = G & i, et = Lm(A), it = et.length, Ve = Lm(F), Kt = Ve.length;
    if (it != Kt && !Be)
      return !1;
    for (var fr = it; fr--; ) {
      var dt = et[fr];
      if (!(Be ? dt in F : nt.call(F, dt)))
        return !1;
    }
    var ir = ye.get(A);
    if (ir && ye.get(F))
      return ir == F;
    var sr = !0;
    ye.set(A, F), ye.set(F, A);
    for (var ln = Be; ++fr < it; ) {
      dt = et[fr];
      var Gr = A[dt], Xn = F[dt];
      if (ne)
        var qm = Be ? ne(Xn, Gr, dt, F, A, ye) : ne(Gr, Xn, dt, A, F, ye);
      if (!(qm === void 0 ? Gr === Xn || ke(Gr, Xn, G, ne, ye) : qm)) {
        sr = !1;
        break;
      }
      ln || (ln = dt == "constructor");
    }
    if (sr && !ln) {
      var ma = A.constructor, ga = F.constructor;
      ma != ga && "constructor" in A && "constructor" in F && !(typeof ma == "function" && ma instanceof ma && typeof ga == "function" && ga instanceof ga) && (sr = !1);
    }
    return ye.delete(A), ye.delete(F), sr;
  }
  function Lm(A) {
    return e1(A, y1, c1);
  }
  function ha(A, F) {
    var G = A.__data__;
    return u1(F) ? G[typeof F == "string" ? "string" : "hash"] : G.map;
  }
  function Ri(A, F) {
    var G = Ue(A, F);
    return r1(G) ? G : void 0;
  }
  function a1(A) {
    var F = nt.call(A, zn), G = A[zn];
    try {
      A[zn] = void 0;
      var ne = !0;
    } catch {
    }
    var ke = Am.call(A);
    return ne && (F ? A[zn] = G : delete A[zn]), ke;
  }
  var c1 = Im ? function(A) {
    return A == null ? [] : (A = Object(A), S(Im(A), function(F) {
      return Nm.call(A, F);
    }));
  } : $1, cn = xs;
  (Ul && cn(new Ul(new ArrayBuffer(1))) != X || Us && cn(new Us()) != g || Ml && cn(Ml.resolve()) != O || xl && cn(new xl()) != z || Vl && cn(new Vl()) != I) && (cn = function(A) {
    var F = xs(A), G = F == E ? A.constructor : void 0, ne = G ? Yn(G) : "";
    if (ne)
      switch (ne) {
        case TS:
          return X;
        case AS:
          return g;
        case OS:
          return O;
        case RS:
          return z;
        case NS:
          return I;
      }
    return F;
  });
  function l1(A, F) {
    return F = F ?? o, !!F && (typeof A == "number" || d.test(A)) && A > -1 && A % 1 == 0 && A < F;
  }
  function u1(A) {
    var F = typeof A;
    return F == "string" || F == "number" || F == "symbol" || F == "boolean" ? A !== "__proto__" : A === null;
  }
  function f1(A) {
    return !!Tm && Tm in A;
  }
  function d1(A) {
    var F = A && A.constructor, G = typeof F == "function" && F.prototype || xt;
    return A === G;
  }
  function h1(A) {
    return Am.call(A);
  }
  function Yn(A) {
    if (A != null) {
      try {
        return nr.call(A);
      } catch {
      }
      try {
        return A + "";
      } catch {
      }
    }
    return "";
  }
  function jm(A, F) {
    return A === F || A !== A && F !== F;
  }
  var p1 = Dm(/* @__PURE__ */ function() {
    return arguments;
  }()) ? Dm : function(A) {
    return Vs(A) && nt.call(A, "callee") && !Nm.call(A, "callee");
  }, pa = Array.isArray;
  function m1(A) {
    return A != null && Mm(A.length) && !Um(A);
  }
  var Bl = SS || v1;
  function g1(A, F) {
    return km(A, F);
  }
  function Um(A) {
    if (!xm(A))
      return !1;
    var F = xs(A);
    return F == p || F == v || F == u || F == N;
  }
  function Mm(A) {
    return typeof A == "number" && A > -1 && A % 1 == 0 && A <= o;
  }
  function xm(A) {
    var F = typeof A;
    return A != null && (F == "object" || F == "function");
  }
  function Vs(A) {
    return A != null && typeof A == "object";
  }
  var Vm = tr ? ge(tr) : n1;
  function y1(A) {
    return m1(A) ? ZS(A) : i1(A);
  }
  function $1() {
    return [];
  }
  function v1() {
    return !1;
  }
  e.exports = g1;
})(Cc, Cc.exports);
var RD = Cc.exports;
Object.defineProperty(Zo, "__esModule", { value: !0 });
Zo.DownloadedUpdateHelper = void 0;
Zo.createTempUpdateFile = kD;
const ND = Go, ID = Zt, Fy = RD, ei = Hn, Ji = Se;
class CD {
  constructor(t) {
    this.cacheDir = t, this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, this._downloadedFileInfo = null;
  }
  get downloadedFileInfo() {
    return this._downloadedFileInfo;
  }
  get file() {
    return this._file;
  }
  get packageFile() {
    return this._packageFile;
  }
  get cacheDirForPendingUpdate() {
    return Ji.join(this.cacheDir, "pending");
  }
  async validateDownloadedPath(t, r, n, i) {
    if (this.versionInfo != null && this.file === t && this.fileInfo != null)
      return Fy(this.versionInfo, r) && Fy(this.fileInfo.info, n.info) && await (0, ei.pathExists)(t) ? t : null;
    const s = await this.getValidCachedUpdateFile(n, i);
    return s === null ? null : (i.info(`Update has already been downloaded to ${t}).`), this._file = s, s);
  }
  async setDownloadedFile(t, r, n, i, s, o) {
    this._file = t, this._packageFile = r, this.versionInfo = n, this.fileInfo = i, this._downloadedFileInfo = {
      fileName: s,
      sha512: i.info.sha512,
      isAdminRightsRequired: i.info.isAdminRightsRequired === !0
    }, o && await (0, ei.outputJson)(this.getUpdateInfoFile(), this._downloadedFileInfo);
  }
  async clear() {
    this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, await this.cleanCacheDirForPendingUpdate();
  }
  async cleanCacheDirForPendingUpdate() {
    try {
      await (0, ei.emptyDir)(this.cacheDirForPendingUpdate);
    } catch {
    }
  }
  /**
   * Returns "update-info.json" which is created in the update cache directory's "pending" subfolder after the first update is downloaded.  If the update file does not exist then the cache is cleared and recreated.  If the update file exists then its properties are validated.
   * @param fileInfo
   * @param logger
   */
  async getValidCachedUpdateFile(t, r) {
    const n = this.getUpdateInfoFile();
    if (!await (0, ei.pathExists)(n))
      return null;
    let s;
    try {
      s = await (0, ei.readJson)(n);
    } catch (l) {
      let f = "No cached update info available";
      return l.code !== "ENOENT" && (await this.cleanCacheDirForPendingUpdate(), f += ` (error on read: ${l.message})`), r.info(f), null;
    }
    const o = s == null ? void 0 : s.fileName;
    if (!(typeof o == "string" && o.length > 0 && Ji.basename(o) === o))
      return r.warn("Cached update info is corrupted: invalid fileName, directory for cached update will be cleaned"), await this.cleanCacheDirForPendingUpdate(), null;
    if (t.info.sha512 !== s.sha512)
      return r.info(`Cached update sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${s.sha512}, expected: ${t.info.sha512}. Directory for cached update will be cleaned`), await this.cleanCacheDirForPendingUpdate(), null;
    const c = Ji.join(this.cacheDirForPendingUpdate, o);
    if (!await (0, ei.pathExists)(c))
      return r.info("Cached update file doesn't exist"), null;
    const u = await DD(c);
    return t.info.sha512 !== u ? (r.warn(`Sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${u}, expected: ${t.info.sha512}`), await this.cleanCacheDirForPendingUpdate(), null) : (this._downloadedFileInfo = s, c);
  }
  getUpdateInfoFile() {
    return Ji.join(this.cacheDirForPendingUpdate, "update-info.json");
  }
}
Zo.DownloadedUpdateHelper = CD;
function DD(e, t = "sha512", r = "base64", n) {
  return new Promise((i, s) => {
    const o = (0, ND.createHash)(t);
    o.on("error", s).setEncoding(r), (0, ID.createReadStream)(e, {
      ...n,
      highWaterMark: 1024 * 1024
      /* better to use more memory but hash faster */
    }).on("error", s).on("end", () => {
      o.end(), i(o.read());
    }).pipe(o, { end: !1 });
  });
}
async function kD(e, t, r) {
  let n = 0, i = Ji.join(t, e);
  for (let s = 0; s < 3; s++)
    try {
      return await (0, ei.unlink)(i), i;
    } catch (o) {
      if (o.code === "ENOENT")
        return i;
      r.warn(`Error on remove temp update file: ${o}`), i = Ji.join(t, `${n++}-${e}`);
    }
  return i;
}
var ll = {}, uh = {};
Object.defineProperty(uh, "__esModule", { value: !0 });
uh.getAppCacheDir = LD;
const Mu = Se, FD = qn;
function LD() {
  const e = (0, FD.homedir)();
  let t;
  return process.platform === "win32" ? t = process.env.LOCALAPPDATA || Mu.join(e, "AppData", "Local") : process.platform === "darwin" ? t = Mu.join(e, "Library", "Caches") : t = process.env.XDG_CACHE_HOME || Mu.join(e, ".cache"), t;
}
Object.defineProperty(ll, "__esModule", { value: !0 });
ll.ElectronAppAdapter = void 0;
const Ly = Se, jD = uh;
class UD {
  constructor(t = Vr.app) {
    this.app = t;
  }
  whenReady() {
    return this.app.whenReady();
  }
  get version() {
    return this.app.getVersion();
  }
  get name() {
    return this.app.getName();
  }
  get isPackaged() {
    return this.app.isPackaged === !0;
  }
  get appUpdateConfigPath() {
    return this.isPackaged ? Ly.join(process.resourcesPath, "app-update.yml") : Ly.join(this.app.getAppPath(), "dev-app-update.yml");
  }
  get userDataPath() {
    return this.app.getPath("userData");
  }
  get baseCachePath() {
    return (0, jD.getAppCacheDir)();
  }
  quit() {
    this.app.quit();
  }
  relaunch() {
    this.app.relaunch();
  }
  onQuit(t) {
    this.app.once("quit", (r, n) => t(n));
  }
}
ll.ElectronAppAdapter = UD;
var bE = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ElectronHttpExecutor = e.NET_SESSION_NAME = void 0, e.getNetSession = r;
  const t = Ze;
  e.NET_SESSION_NAME = "electron-updater";
  function r() {
    return Vr.session.fromPartition(e.NET_SESSION_NAME, {
      cache: !1
    });
  }
  class n extends t.HttpExecutor {
    constructor(s) {
      super(), this.proxyLoginCallback = s, this.cachedSession = null;
    }
    async download(s, o, a) {
      return await a.cancellationToken.createPromise((c, u, l) => {
        const f = {
          headers: a.headers || void 0,
          redirect: "manual"
        };
        (0, t.configureRequestUrl)(s, f), (0, t.configureRequestOptions)(f), this.doDownload(f, {
          destination: o,
          options: a,
          onCancel: l,
          callback: (h) => {
            h == null ? c(o) : u(h);
          },
          responseHandler: null
        }, 0);
      });
    }
    createRequest(s, o) {
      s.headers && s.headers.Host && (s.host = s.headers.Host, delete s.headers.Host), this.cachedSession == null && (this.cachedSession = r());
      const a = Vr.net.request({
        ...s,
        session: this.cachedSession
      });
      return a.on("response", o), this.proxyLoginCallback != null && a.on("login", this.proxyLoginCallback), a;
    }
    addRedirectHandlers(s, o, a, c, u) {
      s.on("redirect", (l, f, h) => {
        s.abort(), c > this.maxRedirects ? a(this.createMaxRedirectError()) : u(t.HttpExecutor.prepareRedirectUrlOptions(h, o));
      });
    }
  }
  e.ElectronHttpExecutor = n;
})(bE);
var ea = {}, Ar = {};
Object.defineProperty(Ar, "__esModule", { value: !0 });
Ar.newBaseUrl = MD;
Ar.newUrlFromBase = xD;
Ar.getChannelFilename = VD;
const SE = Bn;
function MD(e) {
  const t = new SE.URL(e);
  return t.pathname.endsWith("/") || (t.pathname += "/"), t;
}
function xD(e, t, r = !1) {
  const n = new SE.URL(e, t), i = t.search;
  return i != null && i.length !== 0 ? n.search = i : r && (n.search = `noCache=${Date.now().toString(32)}`), n;
}
function VD(e) {
  return `${e}.yml`;
}
var Ye = {}, qD = "[object Symbol]", PE = /[\\^$.*+?()[\]{}|]/g, BD = RegExp(PE.source), HD = typeof Dt == "object" && Dt && Dt.Object === Object && Dt, GD = typeof self == "object" && self && self.Object === Object && self, zD = HD || GD || Function("return this")(), WD = Object.prototype, KD = WD.toString, jy = zD.Symbol, Uy = jy ? jy.prototype : void 0, My = Uy ? Uy.toString : void 0;
function YD(e) {
  if (typeof e == "string")
    return e;
  if (JD(e))
    return My ? My.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function XD(e) {
  return !!e && typeof e == "object";
}
function JD(e) {
  return typeof e == "symbol" || XD(e) && KD.call(e) == qD;
}
function QD(e) {
  return e == null ? "" : YD(e);
}
function ZD(e) {
  return e = QD(e), e && BD.test(e) ? e.replace(PE, "\\$&") : e;
}
var TE = ZD;
Object.defineProperty(Ye, "__esModule", { value: !0 });
Ye.Provider = void 0;
Ye.findFile = ik;
Ye.parseUpdateInfo = sk;
Ye.getFileList = AE;
Ye.resolveFiles = ok;
const xn = Ze, ek = ft, tk = Bn, Dc = Ar, rk = TE;
class nk {
  constructor(t) {
    this.runtimeOptions = t, this.requestHeaders = null, this.executor = t.executor;
  }
  // By default, the blockmap file is in the same directory as the main file
  // But some providers may have a different blockmap file, so we need to override this method
  getBlockMapFiles(t, r, n, i = null) {
    const s = (0, Dc.newUrlFromBase)(`${t.pathname}.blockmap`, t);
    return [(0, Dc.newUrlFromBase)(`${t.pathname.replace(new RegExp(rk(n), "g"), r)}.blockmap`, i ? new tk.URL(i) : t), s];
  }
  get isUseMultipleRangeRequest() {
    return this.runtimeOptions.isUseMultipleRangeRequest !== !1;
  }
  getChannelFilePrefix() {
    if (this.runtimeOptions.platform === "linux") {
      const t = process.env.TEST_UPDATER_ARCH || process.arch;
      return "-linux" + (t === "x64" ? "" : `-${t}`);
    } else
      return this.runtimeOptions.platform === "darwin" ? "-mac" : "";
  }
  // due to historical reasons for windows we use channel name without platform specifier
  getDefaultChannelName() {
    return this.getCustomChannelName("latest");
  }
  getCustomChannelName(t) {
    return `${t}${this.getChannelFilePrefix()}`;
  }
  get fileExtraDownloadHeaders() {
    return null;
  }
  setRequestHeaders(t) {
    this.requestHeaders = t;
  }
  /**
   * Method to perform API request only to resolve update info, but not to download update.
   */
  httpRequest(t, r, n) {
    return this.executor.request(this.createRequestOptions(t, r), n);
  }
  createRequestOptions(t, r) {
    const n = {};
    return this.requestHeaders == null ? r != null && (n.headers = r) : n.headers = r == null ? this.requestHeaders : { ...this.requestHeaders, ...r }, (0, xn.configureRequestUrl)(t, n), n;
  }
}
Ye.Provider = nk;
function ik(e, t, r) {
  var n;
  if (e.length === 0)
    throw (0, xn.newError)("No files provided", "ERR_UPDATER_NO_FILES_PROVIDED");
  const i = e.filter((o) => o.url.pathname.toLowerCase().endsWith(`.${t.toLowerCase()}`)), s = (n = i.find((o) => [o.url.pathname, o.info.url].some((a) => a.includes(process.arch)))) !== null && n !== void 0 ? n : i.shift();
  return s || (r == null ? e[0] : e.find((o) => !r.some((a) => o.url.pathname.toLowerCase().endsWith(`.${a.toLowerCase()}`))));
}
function sk(e, t, r) {
  if (e == null)
    throw (0, xn.newError)(`Cannot parse update info from ${t} in the latest release artifacts (${r}): rawData: null`, "ERR_UPDATER_INVALID_UPDATE_INFO");
  let n;
  try {
    n = (0, ek.load)(e);
  } catch (i) {
    throw (0, xn.newError)(`Cannot parse update info from ${t} in the latest release artifacts (${r}): ${i.stack || i.message}, rawData: ${e}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
  }
  return n;
}
function AE(e) {
  const t = e.files;
  if (t != null && t.length > 0)
    return t;
  if (e.path != null)
    return [
      {
        url: e.path,
        sha2: e.sha2,
        sha512: e.sha512
      }
    ];
  throw (0, xn.newError)(`No files provided: ${(0, xn.safeStringifyJson)(e)}`, "ERR_UPDATER_NO_FILES_PROVIDED");
}
function ok(e, t, r = (n) => n) {
  const i = AE(e).map((a) => {
    if (a.sha2 == null && a.sha512 == null)
      throw (0, xn.newError)(`Update info doesn't contain nor sha256 neither sha512 checksum: ${(0, xn.safeStringifyJson)(a)}`, "ERR_UPDATER_NO_CHECKSUM");
    return {
      url: (0, Dc.newUrlFromBase)(r(a.url), t),
      info: a
    };
  }), s = e.packages, o = s == null ? null : s[process.arch] || s.ia32;
  return o != null && (i[0].packageInfo = {
    ...o,
    path: (0, Dc.newUrlFromBase)(r(o.path), t).href
  }), i;
}
Object.defineProperty(ea, "__esModule", { value: !0 });
ea.GenericProvider = void 0;
const xy = Ze, xu = Ar, Vu = Ye;
class ak extends Vu.Provider {
  constructor(t, r, n) {
    super(n), this.configuration = t, this.updater = r, this.baseUrl = (0, xu.newBaseUrl)(this.configuration.url);
  }
  get channel() {
    const t = this.updater.channel || this.configuration.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    const t = (0, xu.getChannelFilename)(this.channel), r = (0, xu.newUrlFromBase)(t, this.baseUrl, this.updater.isAddNoCacheQuery);
    for (let n = 0; ; n++)
      try {
        return (0, Vu.parseUpdateInfo)(await this.httpRequest(r), t, r);
      } catch (i) {
        if (i instanceof xy.HttpError && i.statusCode === 404)
          throw (0, xy.newError)(`Cannot find channel "${t}" update info: ${i.stack || i.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
        if (i.code === "ECONNREFUSED" && n < 3) {
          await new Promise((s, o) => {
            try {
              setTimeout(s, 1e3 * n);
            } catch (a) {
              o(a);
            }
          });
          continue;
        }
        throw i;
      }
  }
  resolveFiles(t) {
    return (0, Vu.resolveFiles)(t, this.baseUrl);
  }
}
ea.GenericProvider = ak;
var ul = {}, fl = {};
Object.defineProperty(fl, "__esModule", { value: !0 });
fl.BitbucketProvider = void 0;
const Vy = Ze, qu = Ar, Bu = Ye;
class ck extends Bu.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      isUseMultipleRangeRequest: !1
    }), this.configuration = t, this.updater = r;
    const { owner: i, slug: s } = t;
    this.baseUrl = (0, qu.newBaseUrl)(`https://api.bitbucket.org/2.0/repositories/${i}/${s}/downloads`);
  }
  get channel() {
    return this.updater.channel || this.configuration.channel || "latest";
  }
  async getLatestVersion() {
    const t = new Vy.CancellationToken(), r = (0, qu.getChannelFilename)(this.getCustomChannelName(this.channel)), n = (0, qu.newUrlFromBase)(r, this.baseUrl, this.updater.isAddNoCacheQuery);
    try {
      const i = await this.httpRequest(n, void 0, t);
      return (0, Bu.parseUpdateInfo)(i, r, n);
    } catch (i) {
      throw (0, Vy.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  resolveFiles(t) {
    return (0, Bu.resolveFiles)(t, this.baseUrl);
  }
  toString() {
    const { owner: t, slug: r } = this.configuration;
    return `Bitbucket (owner: ${t}, slug: ${r}, channel: ${this.channel})`;
  }
}
fl.BitbucketProvider = ck;
var Vn = {};
Object.defineProperty(Vn, "__esModule", { value: !0 });
Vn.GitHubProvider = Vn.BaseGitHubProvider = void 0;
Vn.computeReleaseNotes = RE;
const Yr = Ze, kr = wE, lk = Bn, Qi = Ar, Bf = Ye, Hu = /\/tag\/(v?[^/]+)$/;
class OE extends Bf.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      /* because GitHib uses S3 */
      isUseMultipleRangeRequest: !1
    }), this.options = t, this.baseUrl = (0, Qi.newBaseUrl)((0, Yr.githubUrl)(t, r));
    const i = r === "github.com" ? "api.github.com" : r;
    this.baseApiUrl = (0, Qi.newBaseUrl)((0, Yr.githubUrl)(t, i));
  }
  computeGithubBasePath(t) {
    const r = this.options.host;
    return r && !["github.com", "api.github.com"].includes(r) ? `/api/v3${t}` : t;
  }
}
Vn.BaseGitHubProvider = OE;
class uk extends OE {
  constructor(t, r, n) {
    super(t, "github.com", n), this.options = t, this.updater = r;
  }
  get channel() {
    const t = this.updater.channel || this.options.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    var t, r, n, i, s;
    const o = new Yr.CancellationToken(), a = await this.httpRequest((0, Qi.newUrlFromBase)(`${this.basePath}.atom`, this.baseUrl), {
      accept: "application/xml, application/atom+xml, text/xml, */*"
    }, o), c = (0, Yr.parseXml)(a);
    let u = c.element("entry", !1, "No published versions on GitHub"), l = null;
    try {
      if (this.updater.allowPrerelease) {
        const y = ((t = this.updater) === null || t === void 0 ? void 0 : t.channel) || ((r = kr.prerelease(this.updater.currentVersion)) === null || r === void 0 ? void 0 : r[0]) || null;
        if (y === null)
          l = Hu.exec(u.element("link").attribute("href"))[1];
        else
          for (const m of c.getElements("entry")) {
            const E = Hu.exec(m.element("link").attribute("href"));
            if (E === null)
              continue;
            const O = E[1];
            if (!kr.valid(O))
              continue;
            const N = ((n = kr.prerelease(O)) === null || n === void 0 ? void 0 : n[0]) || null, C = !y || ["alpha", "beta"].includes(y), z = N !== null && !["alpha", "beta"].includes(String(N));
            if (C && !z && !(y === "beta" && N === "alpha")) {
              l = O, u = m;
              break;
            }
            if (N && N === y) {
              l = O, u = m;
              break;
            }
          }
      } else {
        l = await this.getLatestTagName(o);
        for (const y of c.getElements("entry")) {
          const m = Hu.exec(y.element("link").attribute("href"));
          if (m != null && m[1] === l) {
            u = y;
            break;
          }
        }
      }
    } catch (y) {
      throw (0, Yr.newError)(`Cannot parse releases feed: ${y.stack || y.message},
XML:
${a}`, "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    if (l == null)
      throw (0, Yr.newError)("No published versions on GitHub", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
    let f, h = "", p = "";
    const v = async (y) => {
      h = (0, Qi.getChannelFilename)(y), p = (0, Qi.newUrlFromBase)(this.getBaseDownloadPath(String(l), h), this.baseUrl);
      const m = this.createRequestOptions(p);
      try {
        return await this.executor.request(m, o);
      } catch (E) {
        throw E instanceof Yr.HttpError && E.statusCode === 404 ? (0, Yr.newError)(`Cannot find ${h} in the latest release artifacts (${p}): ${E.stack || E.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : E;
      }
    };
    try {
      let y = this.channel;
      this.updater.allowPrerelease && (!((i = kr.prerelease(l)) === null || i === void 0) && i[0]) && (y = this.getCustomChannelName(String((s = kr.prerelease(l)) === null || s === void 0 ? void 0 : s[0]))), f = await v(y);
    } catch (y) {
      if (this.updater.allowPrerelease)
        f = await v(this.getDefaultChannelName());
      else
        throw y;
    }
    const g = (0, Bf.parseUpdateInfo)(f, h, p);
    return g.releaseName == null && (g.releaseName = u.elementValueOrEmpty("title")), g.releaseNotes == null && (g.releaseNotes = RE(this.updater.currentVersion, this.updater.fullChangelog, c, u)), {
      tag: l,
      ...g
    };
  }
  async getLatestTagName(t) {
    const r = this.options, n = r.host == null || r.host === "github.com" ? (0, Qi.newUrlFromBase)(`${this.basePath}/latest`, this.baseUrl) : new lk.URL(`${this.computeGithubBasePath(`/repos/${r.owner}/${r.repo}/releases`)}/latest`, this.baseApiUrl);
    try {
      const i = await this.httpRequest(n, { Accept: "application/json" }, t);
      return i == null ? null : JSON.parse(i).tag_name;
    } catch (i) {
      throw (0, Yr.newError)(`Unable to find latest version on GitHub (${n}), please ensure a production release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  get basePath() {
    return `/${this.options.owner}/${this.options.repo}/releases`;
  }
  resolveFiles(t) {
    return (0, Bf.resolveFiles)(t, this.baseUrl, (r) => this.getBaseDownloadPath(t.tag, r.replace(/ /g, "-")));
  }
  getBaseDownloadPath(t, r) {
    return `${this.basePath}/download/${t}/${r}`;
  }
}
Vn.GitHubProvider = uk;
function qy(e) {
  const t = e.elementValueOrEmpty("content");
  return t === "No content." ? "" : t;
}
function RE(e, t, r, n) {
  if (!t)
    return qy(n);
  const i = /\/tag\/v?([^/]+)$/;
  let s;
  try {
    s = i.exec(n.element("link").attribute("href"))[1], s = kr.valid(s) ? s : void 0;
  } catch {
  }
  if (s == null)
    return null;
  const o = [];
  for (const a of r.getElements("entry")) {
    let c;
    try {
      const f = i.exec(a.element("link").attribute("href"));
      if (!f)
        continue;
      c = f[1];
    } catch {
      continue;
    }
    if (!kr.valid(c))
      continue;
    const u = kr.gt(c, e.raw), l = kr.lte(c, s);
    u && l && o.push({
      version: c,
      note: qy(a)
    });
  }
  return o.sort((a, c) => kr.rcompare(a.version, c.version));
}
var dl = {};
Object.defineProperty(dl, "__esModule", { value: !0 });
dl.GitLabProvider = void 0;
const st = Ze, Gu = Bn, fk = TE, Ra = Ar, zu = Ye;
class dk extends zu.Provider {
  /**
   * Normalizes filenames by replacing spaces and underscores with dashes.
   *
   * This is a workaround to handle filename formatting differences between tools:
   * - electron-builder formats filenames like "test file.txt" as "test-file.txt"
   * - GitLab may provide asset URLs using underscores, such as "test_file.txt"
   *
   * Because of this mismatch, we can't reliably extract the correct filename from
   * the asset path without normalization. This function ensures consistent matching
   * across different filename formats by converting all spaces and underscores to dashes.
   *
   * @param filename The filename to normalize
   * @returns The normalized filename with spaces and underscores replaced by dashes
   */
  normalizeFilename(t) {
    return t.replace(/ |_/g, "-");
  }
  constructor(t, r, n) {
    super({
      ...n,
      // GitLab might not support multiple range requests efficiently
      isUseMultipleRangeRequest: !1
    }), this.options = t, this.updater = r, this.cachedLatestVersion = null;
    const s = t.host || "gitlab.com";
    this.baseApiUrl = (0, Ra.newBaseUrl)(`https://${s}/api/v4`);
  }
  createRequestOptions(t, r) {
    const n = super.createRequestOptions(t, r);
    return n.redirect = "manual", n;
  }
  get channel() {
    const t = this.updater.channel || this.options.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    const t = new st.CancellationToken(), r = (0, Ra.newUrlFromBase)(`projects/${this.options.projectId}/releases/permalink/latest`, this.baseApiUrl), n = { Accept: "application/json", ...this.setAuthHeaderForToken(this.options.token || null) };
    let i;
    try {
      i = await this.httpRequest(r, n, t);
    } catch (p) {
      throw (0, st.newError)(`Unable to find latest release on GitLab (${r}): ${p.stack || p.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
    if (!i)
      throw (0, st.newError)("No published releases on GitLab", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
    let s;
    try {
      s = JSON.parse(i);
    } catch (p) {
      throw (0, st.newError)(`Unable to parse latest release response from GitLab (${r}): response was not valid JSON: ${p.stack || p.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
    if (s.upcoming_release)
      throw (0, st.newError)("Latest GitLab release is scheduled but not yet published", "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    const o = s.tag_name;
    let a = null, c = "", u = null;
    const l = async (p) => {
      c = (0, Ra.getChannelFilename)(p);
      const v = s.assets.links.find((m) => m.name === c);
      if (!v)
        throw (0, st.newError)(`Cannot find ${c} in the latest release assets`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
      u = new Gu.URL(v.direct_asset_url);
      const g = this.setAuthHeaderForToken(this.options.token || null), y = Object.keys(g).length ? g : void 0;
      try {
        const m = await this.httpRequest(u, y, t);
        if (!m)
          throw (0, st.newError)(`Empty response from ${u}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
        return m;
      } catch (m) {
        throw m instanceof st.HttpError && m.statusCode === 404 ? (0, st.newError)(`Cannot find ${c} in the latest release artifacts (${u}): ${m.stack || m.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : m;
      }
    };
    try {
      a = await l(this.channel);
    } catch (p) {
      if (this.channel !== this.getDefaultChannelName())
        a = await l(this.getDefaultChannelName());
      else
        throw p;
    }
    if (!a)
      throw (0, st.newError)(`Unable to parse channel data from ${c}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
    const f = (0, zu.parseUpdateInfo)(a, c, u);
    f.releaseName == null && (f.releaseName = s.name), f.releaseNotes == null && (f.releaseNotes = s.description || null);
    const h = {
      tag: o,
      assets: this.convertAssetsToMap(s.assets),
      ...f
    };
    return this.cachedLatestVersion = h, h;
  }
  /**
   * Utility function to convert GitlabReleaseAsset to Map<string, string>
   * Maps asset names to their download URLs
   */
  convertAssetsToMap(t) {
    const r = /* @__PURE__ */ new Map();
    for (const n of t.links)
      r.set(this.normalizeFilename(n.name), n.direct_asset_url);
    return r;
  }
  /**
   * Find blockmap file URL in assets map for a specific filename
   */
  findBlockMapInAssets(t, r) {
    const n = [`${r}.blockmap`, `${this.normalizeFilename(r)}.blockmap`];
    for (const i of n) {
      const s = t.get(i);
      if (s)
        return new Gu.URL(s);
    }
    return null;
  }
  async fetchReleaseInfoByVersion(t) {
    const r = new st.CancellationToken(), n = [`v${t}`, t];
    for (const i of n) {
      const s = (0, Ra.newUrlFromBase)(`projects/${this.options.projectId}/releases/${encodeURIComponent(i)}`, this.baseApiUrl);
      try {
        const o = { Accept: "application/json", ...this.setAuthHeaderForToken(this.options.token || null) }, a = await this.httpRequest(s, o, r);
        if (a)
          return JSON.parse(a);
      } catch (o) {
        if (o instanceof st.HttpError && o.statusCode === 404)
          continue;
        throw (0, st.newError)(`Unable to find release ${i} on GitLab (${s}): ${o.stack || o.message}`, "ERR_UPDATER_RELEASE_NOT_FOUND");
      }
    }
    throw (0, st.newError)(`Unable to find release with version ${t} (tried: ${n.join(", ")}) on GitLab`, "ERR_UPDATER_RELEASE_NOT_FOUND");
  }
  setAuthHeaderForToken(t) {
    const r = {};
    return t != null && (t.startsWith("Bearer") ? r.authorization = t : r["PRIVATE-TOKEN"] = t), r;
  }
  /**
   * Get version info for blockmap files, using cache when possible
   */
  async getVersionInfoForBlockMap(t) {
    if (this.cachedLatestVersion && this.cachedLatestVersion.version === t)
      return this.cachedLatestVersion.assets;
    const r = await this.fetchReleaseInfoByVersion(t);
    return r && r.assets ? this.convertAssetsToMap(r.assets) : null;
  }
  /**
   * Find blockmap URLs from version assets
   */
  async findBlockMapUrlsFromAssets(t, r, n) {
    let i = null, s = null;
    const o = await this.getVersionInfoForBlockMap(r);
    o && (i = this.findBlockMapInAssets(o, n));
    const a = await this.getVersionInfoForBlockMap(t);
    if (a) {
      const c = n.replace(new RegExp(fk(r), "g"), t);
      s = this.findBlockMapInAssets(a, c);
    }
    return [s, i];
  }
  async getBlockMapFiles(t, r, n, i = null) {
    if (this.options.uploadTarget === "project_upload") {
      const s = t.pathname.split("/").pop() || "", [o, a] = await this.findBlockMapUrlsFromAssets(r, n, s);
      if (!a)
        throw (0, st.newError)(`Cannot find blockmap file for ${n} in GitLab assets`, "ERR_UPDATER_BLOCKMAP_FILE_NOT_FOUND");
      if (!o)
        throw (0, st.newError)(`Cannot find blockmap file for ${r} in GitLab assets`, "ERR_UPDATER_BLOCKMAP_FILE_NOT_FOUND");
      return [o, a];
    } else
      return super.getBlockMapFiles(t, r, n, i);
  }
  resolveFiles(t) {
    return (0, zu.getFileList)(t).map((r) => {
      const i = [
        r.url,
        // Original filename
        this.normalizeFilename(r.url)
        // Normalized filename (spaces/underscores → dashes)
      ].find((o) => t.assets.has(o)), s = i ? t.assets.get(i) : void 0;
      if (!s)
        throw (0, st.newError)(`Cannot find asset "${r.url}" in GitLab release assets. Available assets: ${Array.from(t.assets.keys()).join(", ")}`, "ERR_UPDATER_ASSET_NOT_FOUND");
      return {
        url: new Gu.URL(s),
        info: r
      };
    });
  }
  toString() {
    return `GitLab (projectId: ${this.options.projectId}, channel: ${this.channel})`;
  }
}
dl.GitLabProvider = dk;
var hl = {};
Object.defineProperty(hl, "__esModule", { value: !0 });
hl.KeygenProvider = void 0;
const By = Ze, Wu = Ar, Ku = Ye;
class hk extends Ku.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      isUseMultipleRangeRequest: !1
    }), this.configuration = t, this.updater = r, this.defaultHostname = "api.keygen.sh";
    const i = this.configuration.host || this.defaultHostname;
    this.baseUrl = (0, Wu.newBaseUrl)(`https://${i}/v1/accounts/${this.configuration.account}/artifacts?product=${this.configuration.product}`);
  }
  get channel() {
    return this.updater.channel || this.configuration.channel || "stable";
  }
  async getLatestVersion() {
    const t = new By.CancellationToken(), r = (0, Wu.getChannelFilename)(this.getCustomChannelName(this.channel)), n = (0, Wu.newUrlFromBase)(r, this.baseUrl, this.updater.isAddNoCacheQuery);
    try {
      const i = await this.httpRequest(n, {
        Accept: "application/vnd.api+json",
        "Keygen-Version": "1.1"
      }, t);
      return (0, Ku.parseUpdateInfo)(i, r, n);
    } catch (i) {
      throw (0, By.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  resolveFiles(t) {
    return (0, Ku.resolveFiles)(t, this.baseUrl);
  }
  toString() {
    const { account: t, product: r, platform: n } = this.configuration;
    return `Keygen (account: ${t}, product: ${r}, platform: ${n}, channel: ${this.channel})`;
  }
}
hl.KeygenProvider = hk;
var pl = {};
Object.defineProperty(pl, "__esModule", { value: !0 });
pl.PrivateGitHubProvider = void 0;
const Ii = Ze, pk = ft, mk = Se, Hy = Bn, Gy = Ar, gk = Vn, yk = Ye;
class $k extends gk.BaseGitHubProvider {
  constructor(t, r, n, i) {
    super(t, "api.github.com", i), this.updater = r, this.token = n;
  }
  createRequestOptions(t, r) {
    const n = super.createRequestOptions(t, r);
    return n.redirect = "manual", n;
  }
  async getLatestVersion() {
    const t = new Ii.CancellationToken(), r = (0, Gy.getChannelFilename)(this.getDefaultChannelName()), n = await this.getLatestVersionInfo(t), i = n.assets.find((a) => a.name === r);
    if (i == null)
      throw (0, Ii.newError)(`Cannot find ${r} in the release ${n.html_url || n.name}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
    const s = new Hy.URL(i.url);
    let o;
    try {
      o = (0, pk.load)(await this.httpRequest(s, this.configureHeaders("application/octet-stream"), t));
    } catch (a) {
      throw a instanceof Ii.HttpError && a.statusCode === 404 ? (0, Ii.newError)(`Cannot find ${r} in the latest release artifacts (${s}): ${a.stack || a.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : a;
    }
    return o.assets = n.assets, o;
  }
  get fileExtraDownloadHeaders() {
    return this.configureHeaders("application/octet-stream");
  }
  configureHeaders(t) {
    return {
      accept: t,
      authorization: `token ${this.token}`
    };
  }
  async getLatestVersionInfo(t) {
    const r = this.updater.allowPrerelease;
    let n = this.basePath;
    r || (n = `${n}/latest`);
    const i = (0, Gy.newUrlFromBase)(n, this.baseUrl);
    try {
      const s = JSON.parse(await this.httpRequest(i, this.configureHeaders("application/vnd.github.v3+json"), t));
      if (r) {
        const o = s.filter((a) => !a.draft);
        return o.find((a) => a.prerelease) || o[0];
      } else
        return s;
    } catch (s) {
      throw (0, Ii.newError)(`Unable to find latest version on GitHub (${i}), please ensure a production release exists: ${s.stack || s.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  get basePath() {
    return this.computeGithubBasePath(`/repos/${this.options.owner}/${this.options.repo}/releases`);
  }
  resolveFiles(t) {
    return (0, yk.getFileList)(t).map((r) => {
      const n = mk.posix.basename(r.url).replace(/ /g, "-"), i = t.assets.find((s) => s != null && s.name === n);
      if (i == null)
        throw (0, Ii.newError)(`Cannot find asset "${n}" in: ${JSON.stringify(t.assets, null, 2)}`, "ERR_UPDATER_ASSET_NOT_FOUND");
      return {
        url: new Hy.URL(i.url),
        info: r
      };
    });
  }
}
pl.PrivateGitHubProvider = $k;
Object.defineProperty(ul, "__esModule", { value: !0 });
ul.isUrlProbablySupportMultiRangeRequests = NE;
ul.createClient = Sk;
const Na = Ze, vk = fl, zy = ea, _k = Vn, Ek = dl, wk = hl, bk = pl;
function NE(e) {
  return !e.includes("s3.amazonaws.com");
}
function Sk(e, t, r) {
  if (typeof e == "string")
    throw (0, Na.newError)("Please pass PublishConfiguration object", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
  const n = e.provider;
  switch (n) {
    case "github": {
      const i = e, s = (i.private ? process.env.GH_TOKEN || process.env.GITHUB_TOKEN : null) || i.token;
      return s == null ? new _k.GitHubProvider(i, t, r) : new bk.PrivateGitHubProvider(i, t, s, r);
    }
    case "bitbucket":
      return new vk.BitbucketProvider(e, t, r);
    case "gitlab":
      return new Ek.GitLabProvider(e, t, r);
    case "keygen":
      return new wk.KeygenProvider(e, t, r);
    case "s3":
    case "spaces":
      return new zy.GenericProvider({
        provider: "generic",
        url: (0, Na.getS3LikeProviderBaseUrl)(e),
        channel: e.channel || null
      }, t, {
        ...r,
        // https://github.com/minio/minio/issues/5285#issuecomment-350428955
        isUseMultipleRangeRequest: !1
      });
    case "generic": {
      const i = e;
      return new zy.GenericProvider(i, t, {
        ...r,
        isUseMultipleRangeRequest: i.useMultipleRangeRequest !== !1 && NE(i.url)
      });
    }
    case "custom": {
      const i = e, s = i.updateProvider;
      if (!s)
        throw (0, Na.newError)("Custom provider not specified", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
      return new s(i, t, r);
    }
    default:
      throw (0, Na.newError)(`Unsupported provider: ${n}`, "ERR_UPDATER_UNSUPPORTED_PROVIDER");
  }
}
var ml = {}, ta = {}, Ts = {}, Ai = {};
Object.defineProperty(Ai, "__esModule", { value: !0 });
Ai.OperationKind = void 0;
Ai.computeOperations = Pk;
var hi;
(function(e) {
  e[e.COPY = 0] = "COPY", e[e.DOWNLOAD = 1] = "DOWNLOAD";
})(hi || (Ai.OperationKind = hi = {}));
function Pk(e, t, r) {
  const n = Ky(e.files), i = Ky(t.files);
  let s = null;
  const o = t.files[0], a = [], c = o.name, u = n.get(c);
  if (u == null)
    throw new Error(`no file ${c} in old blockmap`);
  const l = i.get(c);
  let f = 0;
  const { checksumToOffset: h, checksumToOldSize: p } = Ak(n.get(c), u.offset, r);
  let v = o.offset;
  for (let g = 0; g < l.checksums.length; v += l.sizes[g], g++) {
    const y = l.sizes[g], m = l.checksums[g];
    let E = h.get(m);
    E != null && p.get(m) !== y && (r.warn(`Checksum ("${m}") matches, but size differs (old: ${p.get(m)}, new: ${y})`), E = void 0), E === void 0 ? (f++, s != null && s.kind === hi.DOWNLOAD && s.end === v ? s.end += y : (s = {
      kind: hi.DOWNLOAD,
      start: v,
      end: v + y
      // oldBlocks: null,
    }, Wy(s, a, m, g))) : s != null && s.kind === hi.COPY && s.end === E ? s.end += y : (s = {
      kind: hi.COPY,
      start: E,
      end: E + y
      // oldBlocks: [checksum]
    }, Wy(s, a, m, g));
  }
  return f > 0 && r.info(`File${o.name === "file" ? "" : " " + o.name} has ${f} changed blocks`), a;
}
const Tk = process.env.DIFFERENTIAL_DOWNLOAD_PLAN_BUILDER_VALIDATE_RANGES === "true";
function Wy(e, t, r, n) {
  if (Tk && t.length !== 0) {
    const i = t[t.length - 1];
    if (i.kind === e.kind && e.start < i.end && e.start > i.start) {
      const s = [i.start, i.end, e.start, e.end].reduce((o, a) => o < a ? o : a);
      throw new Error(`operation (block index: ${n}, checksum: ${r}, kind: ${hi[e.kind]}) overlaps previous operation (checksum: ${r}):
abs: ${i.start} until ${i.end} and ${e.start} until ${e.end}
rel: ${i.start - s} until ${i.end - s} and ${e.start - s} until ${e.end - s}`);
    }
  }
  t.push(e);
}
function Ak(e, t, r) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  let s = t;
  for (let o = 0; o < e.checksums.length; o++) {
    const a = e.checksums[o], c = e.sizes[o], u = i.get(a);
    if (u === void 0)
      n.set(a, s), i.set(a, c);
    else if (r.debug != null) {
      const l = u === c ? "(same size)" : `(size: ${u}, this size: ${c})`;
      r.debug(`${a} duplicated in blockmap ${l}, it doesn't lead to broken differential downloader, just corresponding block will be skipped)`);
    }
    s += c;
  }
  return { checksumToOffset: n, checksumToOldSize: i };
}
function Ky(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.set(r.name, r);
  return t;
}
Object.defineProperty(Ts, "__esModule", { value: !0 });
Ts.DataSplitter = void 0;
Ts.copyData = IE;
const Ia = Ze, Ok = Zt, Rk = Ho, Nk = Ai, Hf = Buffer.from(`\r
\r
`), Yy = Buffer.from(`

`), Ik = Hf.length - 1, Ck = 4, Dk = 3;
function kk(e) {
  const t = e.indexOf(Hf), r = e.indexOf(Yy);
  return r !== -1 && (t === -1 || r < t) ? { end: r + Yy.length, lineFeedOnly: !0 } : t !== -1 ? { end: t + Hf.length, lineFeedOnly: !1 } : null;
}
var wn;
(function(e) {
  e[e.INIT = 0] = "INIT", e[e.HEADER = 1] = "HEADER", e[e.BODY = 2] = "BODY";
})(wn || (wn = {}));
function IE(e, t, r, n, i) {
  const s = (0, Ok.createReadStream)("", {
    fd: r,
    autoClose: !1,
    start: e.start,
    // end is inclusive
    end: e.end - 1
  });
  s.on("error", n), s.once("end", i), s.pipe(t, {
    end: !1
  });
}
class Fk extends Rk.Writable {
  constructor(t, r, n, i, s, o, a, c) {
    super(), this.out = t, this.options = r, this.partIndexToTaskIndex = n, this.partIndexToLength = s, this.finishHandler = o, this.grandTotalBytes = a, this.onProgress = c, this.start = Date.now(), this.nextUpdate = this.start + 1e3, this.transferred = 0, this.delta = 0, this.partIndex = -1, this.headerListTail = null, this.readState = wn.INIT, this.ignoreByteCount = 0, this.remainingPartDataCount = 0, this.actualPartLength = 0, this.boundaryTextLength = i.length, this.boundaryLength = i.length + 4, this.ignoreByteCount = this.boundaryLength - 2;
  }
  get isFinished() {
    return this.partIndex === this.partIndexToLength.length;
  }
  // noinspection JSUnusedGlobalSymbols
  _write(t, r, n) {
    if (this.isFinished) {
      console.error(`Trailing ignored data: ${t.length} bytes`);
      return;
    }
    this.handleData(t).then(() => {
      if (this.onProgress) {
        const i = Date.now();
        (i >= this.nextUpdate || this.transferred === this.grandTotalBytes) && this.grandTotalBytes && (i - this.start) / 1e3 && (this.nextUpdate = i + 1e3, this.onProgress({
          total: this.grandTotalBytes,
          delta: this.delta,
          transferred: this.transferred,
          percent: this.transferred / this.grandTotalBytes * 100,
          bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
        }), this.delta = 0);
      }
      n();
    }).catch(n);
  }
  async handleData(t) {
    let r = 0;
    if (this.ignoreByteCount !== 0 && this.remainingPartDataCount !== 0)
      throw (0, Ia.newError)("Internal error", "ERR_DATA_SPLITTER_BYTE_COUNT_MISMATCH");
    if (this.ignoreByteCount > 0) {
      const n = Math.min(this.ignoreByteCount, t.length);
      this.ignoreByteCount -= n, r = n;
    } else if (this.remainingPartDataCount > 0) {
      const n = Math.min(this.remainingPartDataCount, t.length);
      this.remainingPartDataCount -= n, await this.processPartData(t, 0, n), r = n;
    }
    if (r !== t.length) {
      if (this.readState === wn.HEADER) {
        const n = this.searchHeaderListEnd(t, r);
        if (n === -1)
          return;
        r = n, this.readState = wn.BODY;
      }
      for (; ; ) {
        if (this.readState === wn.BODY)
          this.readState = wn.INIT;
        else {
          this.partIndex++;
          let o = this.partIndexToTaskIndex.get(this.partIndex);
          if (o == null)
            if (this.isFinished)
              o = this.options.end;
            else
              throw (0, Ia.newError)("taskIndex is null", "ERR_DATA_SPLITTER_TASK_INDEX_IS_NULL");
          const a = this.partIndex === 0 ? this.options.start : this.partIndexToTaskIndex.get(this.partIndex - 1) + 1;
          if (a < o)
            await this.copyExistingData(a, o);
          else if (a > o)
            throw (0, Ia.newError)("prevTaskIndex must be < taskIndex", "ERR_DATA_SPLITTER_TASK_INDEX_ASSERT_FAILED");
          if (this.isFinished) {
            this.onPartEnd(), this.finishHandler();
            return;
          }
          if (r = this.searchHeaderListEnd(t, r), r === -1) {
            this.readState = wn.HEADER;
            return;
          }
        }
        const n = this.partIndexToLength[this.partIndex], i = r + n, s = Math.min(i, t.length);
        if (await this.processPartStarted(t, r, s), this.remainingPartDataCount = n - (s - r), this.remainingPartDataCount > 0)
          return;
        if (r = i + this.boundaryLength, r >= t.length) {
          this.ignoreByteCount = this.boundaryLength - (t.length - i);
          return;
        }
      }
    }
  }
  copyExistingData(t, r) {
    return new Promise((n, i) => {
      const s = () => {
        if (t === r) {
          n();
          return;
        }
        const o = this.options.tasks[t];
        if (o.kind !== Nk.OperationKind.COPY) {
          i(new Error("Task kind must be COPY"));
          return;
        }
        IE(o, this.out, this.options.oldFileFd, i, () => {
          t++, s();
        });
      };
      s();
    });
  }
  searchHeaderListEnd(t, r) {
    const n = this.headerListTail, i = n == null ? 0 : n.length, s = n == null ? t.subarray(r) : Buffer.concat([n, t.subarray(r)]), o = kk(s);
    return o != null ? (this.headerListTail = null, this.boundaryLength = this.boundaryTextLength + (o.lineFeedOnly ? Dk : Ck), r + o.end - i) : (this.headerListTail = Buffer.from(s.subarray(Math.max(0, s.length - Ik))), -1);
  }
  onPartEnd() {
    const t = this.partIndexToLength[this.partIndex - 1];
    if (this.actualPartLength !== t)
      throw (0, Ia.newError)(`Expected length: ${t} differs from actual: ${this.actualPartLength}`, "ERR_DATA_SPLITTER_LENGTH_MISMATCH");
    this.actualPartLength = 0;
  }
  processPartStarted(t, r, n) {
    return this.partIndex !== 0 && this.onPartEnd(), this.processPartData(t, r, n);
  }
  processPartData(t, r, n) {
    this.actualPartLength += n - r, this.transferred += n - r, this.delta += n - r;
    const i = this.out;
    return i.write(r === 0 && t.length === n ? t : t.slice(r, n)) ? Promise.resolve() : new Promise((s, o) => {
      i.on("error", o), i.once("drain", () => {
        i.removeListener("error", o), s();
      });
    });
  }
}
Ts.DataSplitter = Fk;
var gl = {};
Object.defineProperty(gl, "__esModule", { value: !0 });
gl.executeTasksUsingMultipleRangeRequests = Lk;
gl.checkIsRangesSupported = zf;
const Gf = Ze, Xy = Ts, Jy = Ai;
function Lk(e, t, r, n, i) {
  const s = (o) => {
    if (o >= t.length) {
      e.fileMetadataBuffer != null && r.write(e.fileMetadataBuffer), r.end();
      return;
    }
    const a = o + 1e3;
    jk(e, {
      tasks: t,
      start: o,
      end: Math.min(t.length, a),
      oldFileFd: n
    }, r, () => s(a), i);
  };
  return s;
}
function jk(e, t, r, n, i) {
  let s = "bytes=", o = 0, a = 0;
  const c = /* @__PURE__ */ new Map(), u = [];
  for (let h = t.start; h < t.end; h++) {
    const p = t.tasks[h];
    p.kind === Jy.OperationKind.DOWNLOAD && (s += `${p.start}-${p.end - 1}, `, c.set(o, h), o++, u.push(p.end - p.start), a += p.end - p.start);
  }
  if (o <= 1) {
    const h = (p) => {
      if (p >= t.end) {
        n();
        return;
      }
      const v = t.tasks[p++];
      if (v.kind === Jy.OperationKind.COPY)
        (0, Xy.copyData)(v, r, t.oldFileFd, i, () => h(p));
      else {
        const g = e.createRequestOptions();
        g.headers.Range = `bytes=${v.start}-${v.end - 1}`;
        const y = e.httpExecutor.createRequest(g, (m) => {
          m.on("error", i), zf(m, i) && (m.pipe(r, {
            end: !1
          }), m.once("end", () => h(p)));
        });
        e.httpExecutor.addErrorAndTimeoutHandlers(y, i), y.end();
      }
    };
    h(t.start);
    return;
  }
  const l = e.createRequestOptions();
  l.headers.Range = s.substring(0, s.length - 2);
  const f = e.httpExecutor.createRequest(l, (h) => {
    if (!zf(h, i))
      return;
    const p = (0, Gf.safeGetHeader)(h, "content-type"), v = /^multipart\/.+?\s*;\s*boundary=(?:"([^"]+)"|([^\s";]+))\s*$/i.exec(p);
    if (v == null) {
      i(new Error(`Content-Type "multipart/byteranges" is expected, but got "${p}"`));
      return;
    }
    let g = !1, y = null;
    const m = () => {
      g = !0, y != null && (clearTimeout(y), y = null), n();
    }, E = new Xy.DataSplitter(r, t, c, v[1] || v[2], u, m, a, e.options.onProgress);
    E.on("error", i), h.pipe(E), h.on("end", () => {
      g || (y = setTimeout(() => {
        y = null, !g && (f.abort(), i(new Error("Response ends without calling any handlers")));
      }, 1e4));
    });
  });
  e.httpExecutor.addErrorAndTimeoutHandlers(f, i), f.end();
}
function zf(e, t) {
  if (e.statusCode >= 400)
    return t((0, Gf.createHttpError)(e)), !1;
  if (e.statusCode !== 206) {
    const r = (0, Gf.safeGetHeader)(e, "accept-ranges");
    if (r == null || r === "none")
      return t(new Error(`Server doesn't support Accept-Ranges (response code ${e.statusCode})`)), !1;
  }
  return !0;
}
var yl = {};
Object.defineProperty(yl, "__esModule", { value: !0 });
yl.ProgressDifferentialDownloadCallbackTransform = void 0;
const Uk = Ho;
var Zi;
(function(e) {
  e[e.COPY = 0] = "COPY", e[e.DOWNLOAD = 1] = "DOWNLOAD";
})(Zi || (Zi = {}));
class Mk extends Uk.Transform {
  constructor(t, r, n) {
    super(), this.progressDifferentialDownloadInfo = t, this.cancellationToken = r, this.onProgress = n, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.expectedBytes = 0, this.index = 0, this.operationType = Zi.COPY, this.nextUpdate = this.start + 1e3;
  }
  _transform(t, r, n) {
    if (this.cancellationToken.cancelled) {
      n(new Error("cancelled"), null);
      return;
    }
    if (this.operationType == Zi.COPY) {
      n(null, t);
      return;
    }
    this.transferred += t.length, this.delta += t.length;
    const i = Date.now();
    i >= this.nextUpdate && this.transferred !== this.expectedBytes && this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && (this.nextUpdate = i + 1e3, this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
      bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
    }), this.delta = 0), n(null, t);
  }
  beginFileCopy() {
    this.operationType = Zi.COPY;
  }
  beginRangeDownload() {
    this.operationType = Zi.DOWNLOAD, this.expectedBytes += this.progressDifferentialDownloadInfo.expectedByteCounts[this.index++];
  }
  endRangeDownload() {
    this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    });
  }
  // Called when we are 100% done with the connection/download
  _flush(t) {
    if (this.cancellationToken.cancelled) {
      t(new Error("cancelled"));
      return;
    }
    this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    }), this.delta = 0, this.transferred = 0, t(null);
  }
}
yl.ProgressDifferentialDownloadCallbackTransform = Mk;
Object.defineProperty(ta, "__esModule", { value: !0 });
ta.DifferentialDownloader = void 0;
const Gs = Ze, Yu = Hn, xk = Zt, Vk = Ts, qk = Bn, Ca = Ai, Qy = gl, Bk = yl;
class Hk {
  // noinspection TypeScriptAbstractClassConstructorCanBeMadeProtected
  constructor(t, r, n) {
    this.blockAwareFileInfo = t, this.httpExecutor = r, this.options = n, this.fileMetadataBuffer = null, this.logger = n.logger;
  }
  createRequestOptions() {
    const t = {
      headers: {
        ...this.options.requestHeaders,
        accept: "*/*"
      }
    };
    return (0, Gs.configureRequestUrl)(this.options.newUrl, t), (0, Gs.configureRequestOptions)(t), t;
  }
  doDownload(t, r) {
    if (t.version !== r.version)
      throw new Error(`version is different (${t.version} - ${r.version}), full download is required`);
    const n = this.logger, i = (0, Ca.computeOperations)(t, r, n);
    n.debug != null && n.debug(JSON.stringify(i, null, 2));
    let s = 0, o = 0;
    for (const c of i) {
      const u = c.end - c.start;
      c.kind === Ca.OperationKind.DOWNLOAD ? s += u : o += u;
    }
    const a = this.blockAwareFileInfo.size;
    if (s + o + (this.fileMetadataBuffer == null ? 0 : this.fileMetadataBuffer.length) !== a)
      throw new Error(`Internal error, size mismatch: downloadSize: ${s}, copySize: ${o}, newSize: ${a}`);
    return n.info(`Full: ${Zy(a)}, To download: ${Zy(s)} (${Math.round(s / (a / 100))}%)`), this.downloadFile(i);
  }
  downloadFile(t) {
    const r = [], n = () => Promise.all(r.map((i) => (0, Yu.close)(i.descriptor).catch((s) => {
      this.logger.error(`cannot close file "${i.path}": ${s}`);
    })));
    return this.doDownloadFile(t, r).then(n).catch((i) => n().catch((s) => {
      try {
        this.logger.error(`cannot close files: ${s}`);
      } catch (o) {
        try {
          console.error(o);
        } catch {
        }
      }
      throw i;
    }).then(() => {
      throw i;
    }));
  }
  async doDownloadFile(t, r) {
    const n = await (0, Yu.open)(this.options.oldFile, "r");
    r.push({ descriptor: n, path: this.options.oldFile });
    const i = await (0, Yu.open)(this.options.newFile, "w");
    r.push({ descriptor: i, path: this.options.newFile });
    const s = (0, xk.createWriteStream)(this.options.newFile, { fd: i });
    await new Promise((o, a) => {
      const c = [];
      let u;
      if (!this.options.isUseMultipleRangeRequest && this.options.onProgress) {
        const m = [];
        let E = 0;
        for (const N of t)
          N.kind === Ca.OperationKind.DOWNLOAD && (m.push(N.end - N.start), E += N.end - N.start);
        const O = {
          expectedByteCounts: m,
          grandTotal: E
        };
        u = new Bk.ProgressDifferentialDownloadCallbackTransform(O, this.options.cancellationToken, this.options.onProgress), c.push(u);
      }
      const l = new Gs.DigestTransform(this.blockAwareFileInfo.sha512);
      l.isValidateOnEnd = !1, c.push(l), s.on("finish", () => {
        s.close(() => {
          r.splice(1, 1);
          try {
            l.validate();
          } catch (m) {
            a(m);
            return;
          }
          o(void 0);
        });
      }), c.push(s);
      let f = null;
      for (const m of c)
        m.on("error", a), f == null ? f = m : f = f.pipe(m);
      const h = c[0];
      let p;
      if (this.options.isUseMultipleRangeRequest) {
        p = (0, Qy.executeTasksUsingMultipleRangeRequests)(this, t, h, n, a), p(0);
        return;
      }
      let v = 0, g = null;
      this.logger.info(`Differential download: ${this.options.newUrl}`);
      const y = this.createRequestOptions();
      y.redirect = "manual", p = (m) => {
        var E, O;
        if (m >= t.length) {
          this.fileMetadataBuffer != null && h.write(this.fileMetadataBuffer), h.end();
          return;
        }
        const N = t[m++];
        if (N.kind === Ca.OperationKind.COPY) {
          u && u.beginFileCopy(), (0, Vk.copyData)(N, h, n, a, () => p(m));
          return;
        }
        const C = `bytes=${N.start}-${N.end - 1}`;
        y.headers.range = C, (O = (E = this.logger) === null || E === void 0 ? void 0 : E.debug) === null || O === void 0 || O.call(E, `download range: ${C}`), u && u.beginRangeDownload();
        const z = this.httpExecutor.createRequest(y, (J) => {
          J.on("error", a), J.on("aborted", () => {
            a(new Error("response has been aborted by the server"));
          }), J.statusCode >= 400 && a((0, Gs.createHttpError)(J)), J.pipe(h, {
            end: !1
          }), J.once("end", () => {
            u && u.endRangeDownload(), ++v === 100 ? (v = 0, setTimeout(() => p(m), 1e3)) : p(m);
          });
        });
        z.on("redirect", (J, le, Q) => {
          this.logger.info(`Redirect to ${Gk(Q)}`), g = Q, (0, Gs.configureRequestUrl)(new qk.URL(g), y), z.followRedirect();
        }), this.httpExecutor.addErrorAndTimeoutHandlers(z, a), z.end();
      }, p(0);
    });
  }
  async readRemoteBytes(t, r) {
    const n = Buffer.allocUnsafe(r + 1 - t), i = this.createRequestOptions();
    i.headers.range = `bytes=${t}-${r}`;
    let s = 0;
    if (await this.request(i, (o) => {
      o.copy(n, s), s += o.length;
    }), s !== n.length)
      throw new Error(`Received data length ${s} is not equal to expected ${n.length}`);
    return n;
  }
  request(t, r) {
    return new Promise((n, i) => {
      const s = this.httpExecutor.createRequest(t, (o) => {
        (0, Qy.checkIsRangesSupported)(o, i) && (o.on("error", i), o.on("aborted", () => {
          i(new Error("response has been aborted by the server"));
        }), o.on("data", r), o.on("end", () => n()));
      });
      this.httpExecutor.addErrorAndTimeoutHandlers(s, i), s.end();
    });
  }
}
ta.DifferentialDownloader = Hk;
function Zy(e, t = " KB") {
  return new Intl.NumberFormat("en").format((e / 1024).toFixed(2)) + t;
}
function Gk(e) {
  const t = e.indexOf("?");
  return t < 0 ? e : e.substring(0, t);
}
Object.defineProperty(ml, "__esModule", { value: !0 });
ml.GenericDifferentialDownloader = void 0;
const zk = ta;
class Wk extends zk.DifferentialDownloader {
  download(t, r) {
    return this.doDownload(t, r);
  }
}
ml.GenericDifferentialDownloader = Wk;
var Gn = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.UpdaterSignal = e.UPDATE_DOWNLOADED = e.DOWNLOAD_PROGRESS = e.CancellationToken = void 0, e.addHandler = n;
  const t = Ze;
  Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
    return t.CancellationToken;
  } }), e.DOWNLOAD_PROGRESS = "download-progress", e.UPDATE_DOWNLOADED = "update-downloaded";
  class r {
    constructor(s) {
      this.emitter = s;
    }
    /**
     * Emitted when an authenticating proxy is [asking for user credentials](https://github.com/electron/electron/blob/master/docs/api/client-request.md#event-login).
     */
    login(s) {
      n(this.emitter, "login", s);
    }
    progress(s) {
      n(this.emitter, e.DOWNLOAD_PROGRESS, s);
    }
    updateDownloaded(s) {
      n(this.emitter, e.UPDATE_DOWNLOADED, s);
    }
    updateCancelled(s) {
      n(this.emitter, "update-cancelled", s);
    }
  }
  e.UpdaterSignal = r;
  function n(i, s, o) {
    i.on(s, o);
  }
})(Gn);
Object.defineProperty(Un, "__esModule", { value: !0 });
Un.NoOpLogger = Un.AppUpdater = void 0;
const At = Ze, Kk = Go, Yk = qn, Xk = Wc, Yt = Hn, Jk = ft, Xu = nl, or = Se, ti = wE, e0 = Zo, Qk = ll, t0 = bE, Zk = ea, Ju = ul, Qu = cv, eF = ml, Ci = Gn;
class fh extends Xk.EventEmitter {
  /**
   * Get the update channel. Doesn't return `channel` from the update configuration, only if was previously set.
   */
  get channel() {
    return this._channel;
  }
  /**
   * Set the update channel. Overrides `channel` in the update configuration.
   *
   * `allowDowngrade` will be automatically set to `true`. If this behavior is not suitable for you, simple set `allowDowngrade` explicitly after.
   */
  set channel(t) {
    if (this._channel != null) {
      if (typeof t != "string")
        throw (0, At.newError)(`Channel must be a string, but got: ${t}`, "ERR_UPDATER_INVALID_CHANNEL");
      if (t.length === 0)
        throw (0, At.newError)("Channel must be not an empty string", "ERR_UPDATER_INVALID_CHANNEL");
    }
    this._channel = t, this.allowDowngrade = !0;
  }
  /**
   *  Shortcut for explicitly adding auth tokens to request headers
   */
  addAuthHeader(t) {
    this.requestHeaders = Object.assign({}, this.requestHeaders, {
      authorization: t
    });
  }
  // noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
  get netSession() {
    return (0, t0.getNetSession)();
  }
  /**
   * The logger. You can pass [electron-log](https://github.com/megahertz/electron-log), [winston](https://github.com/winstonjs/winston) or another logger with the following interface: `{ info(), warn(), error() }`.
   * Set it to `null` if you would like to disable a logging feature.
   */
  get logger() {
    return this._logger;
  }
  set logger(t) {
    this._logger = t ?? new CE();
  }
  // noinspection JSUnusedGlobalSymbols
  /**
   * test only
   * @private
   */
  set updateConfigPath(t) {
    this.clientPromise = null, this._appUpdateConfigPath = t, this.configOnDisk = new Xu.Lazy(() => this.loadUpdateConfig());
  }
  /**
   * Allows developer to override default logic for determining if an update is supported.
   * The default logic compares the `UpdateInfo` minimum system version against the `os.release()` with `semver` package
   */
  get isUpdateSupported() {
    return this._isUpdateSupported;
  }
  set isUpdateSupported(t) {
    t && (this._isUpdateSupported = t);
  }
  /**
   * Allows developer to override default logic for determining if the user is below the rollout threshold.
   * The default logic compares the staging percentage with numerical representation of user ID.
   * An override can define custom logic, or bypass it if needed.
   */
  get isUserWithinRollout() {
    return this._isUserWithinRollout;
  }
  set isUserWithinRollout(t) {
    t && (this._isUserWithinRollout = t);
  }
  constructor(t, r) {
    super(), this.autoDownload = !0, this.autoInstallOnAppQuit = !0, this.autoRunAppAfterInstall = !0, this.allowPrerelease = !1, this.fullChangelog = !1, this.allowDowngrade = !1, this.disableWebInstaller = !1, this.disableDifferentialDownload = !1, this.forceDevUpdateConfig = !1, this.previousBlockmapBaseUrlOverride = null, this._channel = null, this.downloadedUpdateHelper = null, this.requestHeaders = null, this._logger = console, this.signals = new Ci.UpdaterSignal(this), this._appUpdateConfigPath = null, this._isUpdateSupported = (s) => this.checkIfUpdateSupported(s), this._isUserWithinRollout = (s) => this.isStagingMatch(s), this.clientPromise = null, this.stagingUserIdPromise = new Xu.Lazy(() => this.getOrCreateStagingUserId()), this.configOnDisk = new Xu.Lazy(() => this.loadUpdateConfig()), this.checkForUpdatesPromise = null, this.downloadPromise = null, this.updateInfoAndProvider = null, this._testOnlyOptions = null, this.on("error", (s) => {
      this._logger.error(`Error: ${s.stack || s.message}`);
    }), r == null ? (this.app = new Qk.ElectronAppAdapter(), this.httpExecutor = new t0.ElectronHttpExecutor((s, o) => this.emit("login", s, o))) : (this.app = r, this.httpExecutor = null);
    const n = this.app.version, i = (0, ti.parse)(n);
    if (i == null)
      throw (0, At.newError)(`App version is not a valid semver version: "${n}"`, "ERR_UPDATER_INVALID_VERSION");
    this.currentVersion = i, this.allowPrerelease = tF(i), t != null && (this.setFeedURL(t), typeof t != "string" && t.requestHeaders && (this.requestHeaders = t.requestHeaders));
  }
  //noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
  getFeedURL() {
    return "Deprecated. Do not use it.";
  }
  /**
   * Configure update provider. If value is `string`, [GenericServerOptions](https://www.electron.build/publish#genericserveroptions) will be set with value as `url`.
   * @param options If you want to override configuration in the `app-update.yml`.
   */
  setFeedURL(t) {
    const r = this.createProviderRuntimeOptions();
    let n;
    typeof t == "string" ? n = new Zk.GenericProvider({ provider: "generic", url: t }, this, {
      ...r,
      isUseMultipleRangeRequest: (0, Ju.isUrlProbablySupportMultiRangeRequests)(t)
    }) : n = (0, Ju.createClient)(t, this, r), this.clientPromise = Promise.resolve(n);
  }
  /**
   * Asks the server whether there is an update.
   * @returns null if the updater is disabled, otherwise info about the latest version
   */
  checkForUpdates() {
    if (!this.isUpdaterActive())
      return Promise.resolve(null);
    let t = this.checkForUpdatesPromise;
    if (t != null)
      return this._logger.info("Checking for update (already in progress)"), t;
    const r = () => this.checkForUpdatesPromise = null;
    return this._logger.info("Checking for update"), t = this.doCheckForUpdates().then((n) => (r(), n)).catch((n) => {
      throw r(), this.emit("error", n, `Cannot check for updates: ${(n.stack || n).toString()}`), n;
    }), this.checkForUpdatesPromise = t, t;
  }
  isUpdaterActive() {
    return this.app.isPackaged || this.forceDevUpdateConfig ? !0 : (this._logger.info("Skip checkForUpdates because application is not packed and dev update config is not forced"), !1);
  }
  // noinspection JSUnusedGlobalSymbols
  checkForUpdatesAndNotify(t) {
    return this.checkForUpdates().then((r) => r != null && r.downloadPromise ? (r.downloadPromise.then(() => {
      const n = fh.formatDownloadNotification(r.updateInfo.version, this.app.name, t);
      new Vr.Notification(n).show();
    }), r) : (this._logger.debug != null && this._logger.debug("checkForUpdatesAndNotify called, downloadPromise is null"), r));
  }
  static formatDownloadNotification(t, r, n) {
    return n == null && (n = {
      title: "A new update is ready to install",
      body: "{appName} version {version} has been downloaded and will be automatically installed on exit"
    }), n = {
      title: n.title.replace("{appName}", r).replace("{version}", t),
      body: n.body.replace("{appName}", r).replace("{version}", t)
    }, n;
  }
  async isStagingMatch(t) {
    const r = t.stagingPercentage;
    let n = r;
    if (n == null)
      return !0;
    if (n = parseInt(n, 10), isNaN(n))
      return this._logger.warn(`Staging percentage is NaN: ${r}`), !0;
    n = n / 100;
    const i = await this.stagingUserIdPromise.value, o = At.UUID.parse(i).readUInt32BE(12) / 4294967295;
    return this._logger.info(`Staging percentage: ${n}, percentage: ${o}, user id: ${i}`), o < n;
  }
  computeFinalHeaders(t) {
    return this.requestHeaders != null && Object.assign(t, this.requestHeaders), t;
  }
  async isUpdateAvailable(t) {
    const r = (0, ti.parse)(t.version);
    if (r == null)
      throw (0, At.newError)(`This file could not be downloaded, or the latest version (from update server) does not have a valid semver version: "${t.version}"`, "ERR_UPDATER_INVALID_VERSION");
    const n = this.currentVersion;
    if ((0, ti.eq)(r, n) || !await Promise.resolve(this.isUpdateSupported(t)) || !await Promise.resolve(this.isUserWithinRollout(t)))
      return !1;
    const s = (0, ti.gt)(r, n), o = (0, ti.lt)(r, n);
    return s ? !0 : this.allowDowngrade && o;
  }
  checkIfUpdateSupported(t) {
    const r = t == null ? void 0 : t.minimumSystemVersion, n = (0, Yk.release)();
    if (r)
      try {
        if ((0, ti.lt)(n, r))
          return this._logger.info(`Current OS version ${n} is less than the minimum OS version required ${r} for version ${n}`), !1;
      } catch (i) {
        this._logger.warn(`Failed to compare current OS version(${n}) with minimum OS version(${r}): ${(i.message || i).toString()}`);
      }
    return !0;
  }
  async getUpdateInfoAndProvider() {
    await this.app.whenReady(), this.clientPromise == null && (this.clientPromise = this.configOnDisk.value.then((n) => (0, Ju.createClient)(n, this, this.createProviderRuntimeOptions())));
    const t = await this.clientPromise, r = await this.stagingUserIdPromise.value;
    return t.setRequestHeaders(this.computeFinalHeaders({ "x-user-staging-id": r })), {
      info: await t.getLatestVersion(),
      provider: t
    };
  }
  createProviderRuntimeOptions() {
    return {
      isUseMultipleRangeRequest: !0,
      platform: this._testOnlyOptions == null ? process.platform : this._testOnlyOptions.platform,
      executor: this.httpExecutor
    };
  }
  async doCheckForUpdates() {
    this.emit("checking-for-update");
    const t = await this.getUpdateInfoAndProvider(), r = t.info;
    if (!await this.isUpdateAvailable(r))
      return this._logger.info(`Update for version ${this.currentVersion.format()} is not available (latest version: ${r.version}, downgrade is ${this.allowDowngrade ? "allowed" : "disallowed"}).`), this.emit("update-not-available", r), {
        isUpdateAvailable: !1,
        versionInfo: r,
        updateInfo: r
      };
    this.updateInfoAndProvider = t, this.onUpdateAvailable(r);
    const n = new At.CancellationToken();
    return {
      isUpdateAvailable: !0,
      versionInfo: r,
      updateInfo: r,
      cancellationToken: n,
      downloadPromise: this.autoDownload ? this.downloadUpdate(n) : null
    };
  }
  onUpdateAvailable(t) {
    this._logger.info(`Found version ${t.version} (url: ${(0, At.asArray)(t.files).map((r) => r.url).join(", ")})`), this.emit("update-available", t);
  }
  /**
   * Start downloading update manually. You can use this method if `autoDownload` option is set to `false`.
   * @returns {Promise<Array<string>>} Paths to downloaded files.
   */
  downloadUpdate(t = new At.CancellationToken()) {
    const r = this.updateInfoAndProvider;
    if (r == null) {
      const i = new Error("Please check update first");
      return this.dispatchError(i), Promise.reject(i);
    }
    if (this.downloadPromise != null)
      return this._logger.info("Downloading update (already in progress)"), this.downloadPromise.then(r0);
    this._logger.info(`Downloading update from ${(0, At.asArray)(r.info.files).map((i) => i.url).join(", ")}`);
    const n = (i) => {
      if (!(i instanceof At.CancellationError))
        try {
          this.dispatchError(i);
        } catch (s) {
          this._logger.warn(`Cannot dispatch error event: ${s.stack || s}`);
        }
      return i;
    };
    return this.downloadPromise = this.doDownloadUpdate({
      updateInfoAndProvider: r,
      requestHeaders: this.computeRequestHeaders(r.provider),
      cancellationToken: t,
      disableWebInstaller: this.disableWebInstaller,
      disableDifferentialDownload: this.disableDifferentialDownload
    }).catch((i) => {
      throw n(i);
    }).finally(() => {
      this.downloadPromise = null;
    }), this.downloadPromise.then(r0);
  }
  dispatchError(t) {
    this.emit("error", t, (t.stack || t).toString());
  }
  dispatchUpdateDownloaded(t) {
    this.emit(Ci.UPDATE_DOWNLOADED, t);
  }
  async loadUpdateConfig() {
    return this._appUpdateConfigPath == null && (this._appUpdateConfigPath = this.app.appUpdateConfigPath), (0, Jk.load)(await (0, Yt.readFile)(this._appUpdateConfigPath, "utf-8"));
  }
  computeRequestHeaders(t) {
    const r = t.fileExtraDownloadHeaders;
    if (r != null) {
      const n = this.requestHeaders;
      return n == null ? r : {
        ...r,
        ...n
      };
    }
    return this.computeFinalHeaders({ accept: "*/*" });
  }
  async getOrCreateStagingUserId() {
    const t = or.join(this.app.userDataPath, ".updaterId");
    try {
      const n = await (0, Yt.readFile)(t, "utf-8");
      if (At.UUID.check(n))
        return n;
      this._logger.warn(`Staging user id file exists, but content was invalid: ${n}`);
    } catch (n) {
      n.code !== "ENOENT" && this._logger.warn(`Couldn't read staging user ID, creating a blank one: ${n}`);
    }
    const r = At.UUID.v5((0, Kk.randomBytes)(4096), At.UUID.OID);
    this._logger.info(`Generated new staging user ID: ${r}`);
    try {
      await (0, Yt.outputFile)(t, r);
    } catch (n) {
      this._logger.warn(`Couldn't write out staging user ID: ${n}`);
    }
    return r;
  }
  /** @internal */
  get isAddNoCacheQuery() {
    const t = this.requestHeaders;
    if (t == null)
      return !0;
    for (const r of Object.keys(t)) {
      const n = r.toLowerCase();
      if (n === "authorization" || n === "private-token")
        return !1;
    }
    return !0;
  }
  async getOrCreateDownloadHelper() {
    let t = this.downloadedUpdateHelper;
    if (t == null) {
      const r = (await this.configOnDisk.value).updaterCacheDirName, n = this._logger;
      r == null && n.error("updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?");
      const i = or.join(this.app.baseCachePath, r || this.app.name);
      n.debug != null && n.debug(`updater cache dir: ${i}`), t = new e0.DownloadedUpdateHelper(i), this.downloadedUpdateHelper = t;
    }
    return t;
  }
  async executeDownload(t) {
    const r = t.fileInfo, n = {
      headers: t.downloadUpdateOptions.requestHeaders,
      cancellationToken: t.downloadUpdateOptions.cancellationToken,
      sha2: r.info.sha2,
      sha512: r.info.sha512
    };
    this.listenerCount(Ci.DOWNLOAD_PROGRESS) > 0 && (n.onProgress = (N) => this.emit(Ci.DOWNLOAD_PROGRESS, N));
    const i = t.downloadUpdateOptions.updateInfoAndProvider.info, s = i.version, o = r.packageInfo;
    function a() {
      const N = decodeURIComponent(t.fileInfo.url.pathname);
      return N.toLowerCase().endsWith(`.${t.fileExtension.toLowerCase()}`) ? or.basename(N) : or.basename(t.fileInfo.info.url);
    }
    const c = await this.getOrCreateDownloadHelper(), u = c.cacheDirForPendingUpdate;
    await (0, Yt.mkdir)(u, { recursive: !0 });
    const l = a();
    let f = or.join(u, l);
    const h = o == null ? null : or.join(u, `package-${s}${or.extname(o.path) || ".7z"}`), p = or.join(u, "current.blockmap"), v = or.join(c.cacheDir, "current.blockmap"), g = async (N) => (await c.setDownloadedFile(f, h, i, r, l, N), await t.done({
      ...i,
      downloadedFile: f
    }), await (0, Yt.pathExists)(p) ? await (0, Yt.copyFile)(p, v) : t.downloadUpdateOptions.disableDifferentialDownload || await (0, Yt.remove)(v), h == null ? { updateFile: f } : { updateFile: f, packageFile: h }), y = this._logger, m = await c.validateDownloadedPath(f, i, r, y);
    if (m != null)
      return f = m, await g(!1);
    const E = async () => (await c.clear().catch(() => {
    }), await (0, Yt.unlink)(f).catch(() => {
    }));
    await (0, Yt.remove)(p);
    const O = await (0, e0.createTempUpdateFile)(`temp-${l}`, u, y);
    try {
      await t.task(O, n, h, E), await (0, At.retry)(() => (0, Yt.rename)(O, f), {
        retries: 60,
        interval: 500,
        shouldRetry: (N) => N instanceof Error && /^EBUSY:/.test(N.message) ? !0 : (y.warn(`Cannot rename temp file to final file: ${N.message || N.stack}`), !1)
      });
    } catch (N) {
      throw await E(), N instanceof At.CancellationError ? (y.info("cancelled"), this.emit("update-cancelled", i)) : N.code === "ERR_CHECKSUM_MISMATCH" && y.warn(`sha512 checksum mismatch after full download of ${l}: the downloaded file is corrupted or the published update metadata does not match the uploaded file`), N;
    }
    return y.info(`New version ${s} has been downloaded to ${f}`), await g(!0);
  }
  async differentialDownloadInstaller(t, r, n, i, s) {
    let o = !1;
    try {
      if (this._testOnlyOptions != null && !this._testOnlyOptions.isUseDifferentialDownload)
        return !0;
      const a = r.updateInfoAndProvider.provider, c = await a.getBlockMapFiles(t.url, this.app.version, r.updateInfoAndProvider.info.version, this.previousBlockmapBaseUrlOverride);
      this._logger.info(`Download block maps (old: "${c[0]}", new: ${c[1]})`);
      const u = async (g) => {
        const y = await this.httpExecutor.downloadToBuffer(g, {
          headers: r.requestHeaders,
          cancellationToken: r.cancellationToken
        });
        if (y == null || y.length === 0)
          throw new Error(`Blockmap "${g.href}" is empty`);
        try {
          return JSON.parse((0, Qu.gunzipSync)(y).toString());
        } catch (m) {
          throw new Error(`Cannot parse blockmap "${g.href}", error: ${m}`);
        }
      }, l = {
        newUrl: t.url,
        oldFile: or.join(this.downloadedUpdateHelper.cacheDir, s),
        logger: this._logger,
        newFile: n,
        isUseMultipleRangeRequest: a.isUseMultipleRangeRequest,
        requestHeaders: r.requestHeaders,
        cancellationToken: r.cancellationToken
      };
      this.listenerCount(Ci.DOWNLOAD_PROGRESS) > 0 && (l.onProgress = (g) => this.emit(Ci.DOWNLOAD_PROGRESS, g));
      const f = async (g, y) => {
        const m = or.join(y, "current.blockmap");
        await (0, Yt.outputFile)(m, (0, Qu.gzipSync)(JSON.stringify(g)));
      }, h = async (g) => {
        const y = or.join(g, "current.blockmap");
        try {
          if (await (0, Yt.pathExists)(y))
            return JSON.parse((0, Qu.gunzipSync)(await (0, Yt.readFile)(y)).toString());
        } catch (m) {
          this._logger.warn(`Cannot parse blockmap "${y}", error: ${m}`);
        }
        return null;
      }, p = await u(c[1]);
      await f(p, this.downloadedUpdateHelper.cacheDirForPendingUpdate);
      let v = await h(this.downloadedUpdateHelper.cacheDir);
      return o = v != null, v == null && (this._logger.info(`No cached blockmap for the old installer, downloading it from "${c[0]}"`), v = await u(c[0])), await new eF.GenericDifferentialDownloader(t.info, this.httpExecutor, l).download(v, p), !1;
    } catch (a) {
      if (a.code === "ERR_CHECKSUM_MISMATCH" && this._logger.warn(`sha512 checksum mismatch after differential download (old blockmap ${o ? "was read from the local cache" : "was downloaded from the server"}): cached "${s}" is likely out of sync with the old blockmap, e.g. because one of them was replaced or evicted independently of the other`), this._logger.error(`Cannot download differentially, fallback to full download: ${a.stack || a}`), this._testOnlyOptions != null)
        throw a;
      return !0;
    }
  }
}
Un.AppUpdater = fh;
function tF(e) {
  const t = (0, ti.prerelease)(e);
  return t != null && t.length > 0;
}
class CE {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  info(t) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  warn(t) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  error(t) {
  }
}
Un.NoOpLogger = CE;
function r0({ updateFile: e, packageFile: t }) {
  return t == null ? [e] : [e, t];
}
Object.defineProperty(Pi, "__esModule", { value: !0 });
Pi.BaseUpdater = void 0;
const n0 = Bo, Zu = Se, rF = Un;
class nF extends rF.AppUpdater {
  constructor(t, r) {
    super(t, r), this.quitAndInstallCalled = !1, this.quitHandlerAdded = !1;
  }
  quitAndInstall(t = !1, r = !1) {
    this._logger.info("Install on explicit quitAndInstall"), this.install(t, t ? r : this.autoRunAppAfterInstall) ? setImmediate(() => {
      Vr.autoUpdater.emit("before-quit-for-update"), this.app.quit();
    }) : this.quitAndInstallCalled = !1;
  }
  executeDownload(t) {
    return super.executeDownload({
      ...t,
      done: (r) => (this.dispatchUpdateDownloaded(r), this.addQuitHandler(), Promise.resolve())
    });
  }
  get installerPath() {
    return this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.file;
  }
  // must be sync (because quit even handler is not async)
  install(t = !1, r = !1) {
    if (this.quitAndInstallCalled)
      return this._logger.warn("install call ignored: quitAndInstallCalled is set to true"), !1;
    const n = this.downloadedUpdateHelper, i = this.installerPath, s = n == null ? null : n.downloadedFileInfo;
    if (i == null || s == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    this.quitAndInstallCalled = !0;
    try {
      return this._logger.info(`Install: isSilent: ${t}, isForceRunAfter: ${r}`), this.doInstall({
        isSilent: t,
        isForceRunAfter: r,
        isAdminRightsRequired: s.isAdminRightsRequired
      });
    } catch (o) {
      return this.dispatchError(o), !1;
    }
  }
  addQuitHandler() {
    this.quitHandlerAdded || !this.autoInstallOnAppQuit || (this.quitHandlerAdded = !0, this.app.onQuit((t) => {
      if (this.quitAndInstallCalled) {
        this._logger.info("Update installer has already been triggered. Quitting application.");
        return;
      }
      if (!this.autoInstallOnAppQuit) {
        this._logger.info("Update will not be installed on quit because autoInstallOnAppQuit is set to false.");
        return;
      }
      if (t !== 0) {
        this._logger.info(`Update will be not installed on quit because application is quitting with exit code ${t}`);
        return;
      }
      this._logger.info("Auto install update on quit"), this.install(!0, !1);
    }));
  }
  /**
   * Strips relative-path entries from a PATH string.
   * Prevents PATH-poisoning where a writable directory earlier in PATH shadows
   * a trusted package manager binary.
   */
  sanitizeEnvPath(t) {
    return t.split(Zu.delimiter).filter((r) => Zu.isAbsolute(r)).join(Zu.delimiter);
  }
  spawnSyncLog(t, r = [], n = {}) {
    var i;
    this._logger.info(`Executing: ${t} with args: ${r}`);
    const s = { ...process.env, ...n }, o = (0, n0.spawnSync)(t, r, {
      env: { ...s, PATH: this.sanitizeEnvPath((i = s.PATH) !== null && i !== void 0 ? i : "") },
      encoding: "utf-8",
      shell: !0
    }), { error: a, status: c, stdout: u, stderr: l } = o;
    if (a != null)
      throw this._logger.error(l), a;
    if (c != null && c !== 0)
      throw this._logger.error(l), new Error(`Command ${t} exited with code ${c}`);
    return u.trim();
  }
  /**
   * This handles both node 8 and node 10 way of emitting error when spawning a process
   *   - node 8: Throws the error
   *   - node 10: Emit the error(Need to listen with on)
   */
  // https://github.com/electron-userland/electron-builder/issues/1129
  // Node 8 sends errors: https://nodejs.org/dist/latest-v8.x/docs/api/errors.html#errors_common_system_errors
  async spawnLog(t, r = [], n = void 0, i = "ignore") {
    return this._logger.info(`Executing: ${t} with args: ${r}`), new Promise((s, o) => {
      try {
        const a = { stdio: i, env: n, detached: !0 }, c = (0, n0.spawn)(t, r, a);
        c.on("error", (u) => {
          o(u);
        }), c.unref(), c.pid !== void 0 && s(!0);
      } catch (a) {
        o(a);
      }
    });
  }
}
Pi.BaseUpdater = nF;
var Do = {}, ra = {};
Object.defineProperty(ra, "__esModule", { value: !0 });
ra.FileWithEmbeddedBlockMapDifferentialDownloader = void 0;
const Di = Hn, iF = ta, sF = cv;
class oF extends iF.DifferentialDownloader {
  async download() {
    const t = this.blockAwareFileInfo, r = t.size, n = r - (t.blockMapSize + 4);
    this.fileMetadataBuffer = await this.readRemoteBytes(n, r - 1);
    const i = DE(this.fileMetadataBuffer.slice(0, this.fileMetadataBuffer.length - 4));
    await this.doDownload(await aF(this.options.oldFile), i);
  }
}
ra.FileWithEmbeddedBlockMapDifferentialDownloader = oF;
function DE(e) {
  return JSON.parse((0, sF.inflateRawSync)(e).toString());
}
async function aF(e) {
  const t = await (0, Di.open)(e, "r");
  try {
    const r = (await (0, Di.fstat)(t)).size, n = Buffer.allocUnsafe(4);
    await (0, Di.read)(t, n, 0, n.length, r - n.length);
    const i = Buffer.allocUnsafe(n.readUInt32BE(0));
    return await (0, Di.read)(t, i, 0, i.length, r - n.length - i.length), await (0, Di.close)(t), DE(i);
  } catch (r) {
    throw await (0, Di.close)(t), r;
  }
}
Object.defineProperty(Do, "__esModule", { value: !0 });
Do.AppImageUpdater = void 0;
const ef = Ze, i0 = Bo, cF = Hn, lF = Zt, ki = Se, uF = Pi, fF = ra, dF = Ye, s0 = Gn;
class hF extends uF.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  isUpdaterActive() {
    return process.env.APPIMAGE == null && !this.forceDevUpdateConfig ? (process.env.SNAP == null ? this._logger.warn("APPIMAGE env is not defined, current application is not an AppImage") : this._logger.info("SNAP env is defined, updater is disabled"), !1) : super.isUpdaterActive();
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, dF.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "AppImage", ["rpm", "deb", "pacman"]);
    return this.executeDownload({
      fileExtension: "AppImage",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        const o = process.env.APPIMAGE;
        if (o == null)
          throw (0, ef.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
        (t.disableDifferentialDownload || await this.downloadDifferential(n, o, i, r, t)) && await this.httpExecutor.download(n.url, i, s), await (0, cF.chmod)(i, 493);
      }
    });
  }
  async downloadDifferential(t, r, n, i, s) {
    try {
      const o = {
        newUrl: t.url,
        oldFile: r,
        logger: this._logger,
        newFile: n,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        requestHeaders: s.requestHeaders,
        cancellationToken: s.cancellationToken
      };
      return this.listenerCount(s0.DOWNLOAD_PROGRESS) > 0 && (o.onProgress = (a) => this.emit(s0.DOWNLOAD_PROGRESS, a)), await new fF.FileWithEmbeddedBlockMapDifferentialDownloader(t.info, this.httpExecutor, o).download(), !1;
    } catch (o) {
      return this._logger.error(`Cannot download differentially, fallback to full download: ${o.stack || o}`), process.platform === "linux";
    }
  }
  doInstall(t) {
    const r = process.env.APPIMAGE;
    if (r == null)
      throw (0, ef.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
    if (!ki.isAbsolute(r) || r.includes("\0"))
      throw (0, ef.newError)(`APPIMAGE env is not a valid absolute path: "${r}"`, "ERR_UPDATER_OLD_FILE_NOT_FOUND");
    (0, lF.unlinkSync)(r);
    let n;
    const i = ki.basename(r), s = this.installerPath;
    if (s == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    ki.basename(s) === i || !/\d+\.\d+\.\d+/.test(i) ? n = r : n = ki.join(ki.dirname(r), ki.basename(s)), (0, i0.execFileSync)("mv", ["-f", s, n]), n !== r && this.emit("appimage-filename-updated", n);
    const o = {
      ...process.env,
      APPIMAGE_SILENT_INSTALL: "true"
    };
    return t.isForceRunAfter ? this.spawnLog(n, [], o) : (o.APPIMAGE_EXIT_AFTER_INSTALL = "true", (0, i0.execFileSync)(n, [], { env: o })), !0;
  }
}
Do.AppImageUpdater = hF;
var ko = {}, As = {};
Object.defineProperty(As, "__esModule", { value: !0 });
As.LinuxUpdater = void 0;
const pF = Pi, mF = /^[a-zA-Z0-9_-]+$/;
class gF extends pF.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /**
   * Returns true if the current process is running as root.
   */
  isRunningAsRoot() {
    var t;
    return ((t = process.getuid) === null || t === void 0 ? void 0 : t.call(process)) === 0;
  }
  /**
   * Sanitizes the installer path for use with shell:true spawn calls.
   * Backslash-escapes metacharacters that have special meaning in POSIX shell.
   * Note: paths containing single-quotes (') are not supported.
   */
  get installerPath() {
    const t = super.installerPath;
    return t == null ? null : t.replace(/\\/g, "\\\\").replace(/([`$!" ;|&()<>])/g, "\\$1").replace(/[\n\r]/g, "");
  }
  runCommandWithSudoIfNeeded(t) {
    if (this.isRunningAsRoot())
      return this._logger.info("Running as root, no need to use sudo"), this.spawnSyncLog(t[0], t.slice(1));
    const { name: r } = this.app, i = `"${r.replace(/["`$\\!\n\r;|&<>(){}*?[\]#~]/g, "")} would like to update"`, s = this.sudoWithArgs(i);
    this._logger.info(`Running as non-root user, using sudo to install: ${s}`);
    let o = '"';
    return (/pkexec/i.test(s[0]) || s[0] === "sudo") && (o = ""), this.spawnSyncLog(s[0], [...s.length > 1 ? s.slice(1) : [], `${o}/bin/bash`, "-c", `'${t.join(" ")}'${o}`]);
  }
  sudoWithArgs(t) {
    const r = this.determineSudoCommand(), n = [r];
    return /kdesudo/i.test(r) ? (n.push("--comment", t), n.push("-c")) : /gksudo/i.test(r) ? n.push("--message", t) : /pkexec/i.test(r) && n.push("--disable-internal-agent"), n;
  }
  hasCommand(t) {
    try {
      return this.spawnSyncLog("command", ["-v", t]), !0;
    } catch {
      return !1;
    }
  }
  determineSudoCommand() {
    const t = ["gksudo", "kdesudo", "pkexec", "beesu"];
    for (const r of t)
      if (this.hasCommand(r))
        return r;
    return "sudo";
  }
  /**
   * Detects the package manager to use based on the available commands.
   * Allows overriding the default behavior by setting the ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER environment variable.
   * If the environment variable is set, it will be used directly. (This is useful for testing each package manager logic path.)
   * Otherwise, it checks for the presence of the specified package manager commands in the order provided.
   * @param pms - An array of package manager commands to check for, in priority order.
   * @returns The detected package manager command or "unknown" if none are found.
   */
  detectPackageManager(t) {
    var r;
    let n = t;
    const i = (r = process.env.ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER) === null || r === void 0 ? void 0 : r.trim();
    i && (mF.test(i) ? n = [i] : this._logger.warn(`ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER "${i}" contains unsafe characters. Ignoring override.`));
    for (const a of n)
      if (this.hasCommand(a))
        return a;
    const s = i ? `ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER override "${i}", ` : "", o = t[0];
    return this._logger.warn(`No package manager found in the list: ${s}${t.join(", ")}. Utilizing default: ${o}`), o;
  }
}
As.LinuxUpdater = gF;
Object.defineProperty(ko, "__esModule", { value: !0 });
ko.DebUpdater = void 0;
const yF = Ye, o0 = Gn, $F = As;
class dh extends $F.LinuxUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, yF.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "deb", ["AppImage", "rpm", "pacman"]);
    return this.executeDownload({
      fileExtension: "deb",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(o0.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(o0.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    if (!this.hasCommand("dpkg") && !this.hasCommand("apt"))
      return this.dispatchError(new Error("Neither dpkg nor apt command found. Cannot install .deb package.")), !1;
    const n = ["dpkg", "apt"], i = this.detectPackageManager(n);
    try {
      dh.installWithCommandRunner(i, r, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
    } catch (s) {
      return this.dispatchError(s), !1;
    }
    return t.isForceRunAfter && this.app.relaunch(), !0;
  }
  static installWithCommandRunner(t, r, n, i) {
    var s;
    if (t === "dpkg")
      try {
        n(["dpkg", "-i", r]);
      } catch (o) {
        i.warn((s = o.message) !== null && s !== void 0 ? s : o), i.warn("dpkg installation failed, trying to fix broken dependencies with apt-get"), n(["apt-get", "install", "-f", "-y"]);
      }
    else if (t === "apt")
      i.warn("Using apt to install a local .deb. This may fail for unsigned packages unless properly configured."), n([
        "apt",
        "install",
        "-y",
        "--allow-unauthenticated",
        // needed for unsigned .debs
        "--allow-downgrades",
        // allow lower version installs
        "--allow-change-held-packages",
        r
      ]);
    else
      throw new Error(`Package manager ${t} not supported`);
  }
}
ko.DebUpdater = dh;
var Fo = {};
Object.defineProperty(Fo, "__esModule", { value: !0 });
Fo.PacmanUpdater = void 0;
const a0 = Gn, vF = Ye, _F = As;
class hh extends _F.LinuxUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, vF.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "pacman", ["AppImage", "deb", "rpm"]);
    return this.executeDownload({
      fileExtension: "pacman",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(a0.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(a0.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    try {
      hh.installWithCommandRunner(r, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
    } catch (n) {
      return this.dispatchError(n), !1;
    }
    return t.isForceRunAfter && this.app.relaunch(), !0;
  }
  static installWithCommandRunner(t, r, n) {
    var i;
    try {
      r(["pacman", "-U", "--noconfirm", t]);
    } catch (s) {
      n.warn((i = s.message) !== null && i !== void 0 ? i : s), n.warn("pacman installation failed, attempting to update package database and retry");
      try {
        r(["pacman", "-Sy", "--noconfirm"]), r(["pacman", "-U", "--noconfirm", t]);
      } catch (o) {
        throw n.error("Retry after pacman -Sy failed"), o;
      }
    }
  }
}
Fo.PacmanUpdater = hh;
var Lo = {};
Object.defineProperty(Lo, "__esModule", { value: !0 });
Lo.RpmUpdater = void 0;
const c0 = Gn, EF = Ye, wF = As;
class ph extends wF.LinuxUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, EF.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "rpm", ["AppImage", "deb", "pacman"]);
    return this.executeDownload({
      fileExtension: "rpm",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(c0.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(c0.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    const n = ["zypper", "dnf", "yum", "rpm"], i = this.detectPackageManager(n);
    try {
      ph.installWithCommandRunner(i, r, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
    } catch (s) {
      return this.dispatchError(s), !1;
    }
    return t.isForceRunAfter && this.app.relaunch(), !0;
  }
  static installWithCommandRunner(t, r, n, i) {
    if (t === "zypper")
      return n(["zypper", "--non-interactive", "--no-refresh", "install", "--allow-unsigned-rpm", "-f", r]);
    if (t === "dnf")
      return n(["dnf", "install", "--nogpgcheck", "-y", r]);
    if (t === "yum")
      return n(["yum", "install", "--nogpgcheck", "-y", r]);
    if (t === "rpm")
      return i.warn("Installing with rpm only (no dependency resolution)."), n(["rpm", "-Uvh", "--replacepkgs", "--replacefiles", "--nodeps", r]);
    throw new Error(`Package manager ${t} not supported`);
  }
}
Lo.RpmUpdater = ph;
var jo = {};
Object.defineProperty(jo, "__esModule", { value: !0 });
jo.MacUpdater = void 0;
const l0 = Ze, tf = Hn, bF = Zt, u0 = Se, SF = sv, PF = Un, TF = Ye, f0 = Bo, d0 = Go;
class mh extends PF.AppUpdater {
  constructor(t, r) {
    super(t, r), this.nativeUpdater = Vr.autoUpdater, this.squirrelDownloadedUpdate = !1, this.nativeUpdater.on("error", (n) => {
      this._logger.warn(n), this.emit("error", n);
    }), this.nativeUpdater.on("update-downloaded", () => {
      this.squirrelDownloadedUpdate = !0, this.debug("nativeUpdater.update-downloaded");
    });
  }
  /** Filters update files to the appropriate architecture.
   * On arm64 Macs (including Rosetta), arm64 files are preferred when available.
   * On x64 Macs, arm64 files are excluded. */
  static filterFilesForArch(t, r) {
    const n = (i) => {
      var s;
      return i.url.pathname.includes("arm64") || ((s = i.info.url) === null || s === void 0 ? void 0 : s.includes("arm64"));
    };
    return r && t.some(n) ? t.filter((i) => r === n(i)) : t.filter((i) => !n(i));
  }
  debug(t) {
    this._logger.debug != null && this._logger.debug(t);
  }
  closeServerIfExists() {
    this.server && (this.debug("Closing proxy server"), this.server.close((t) => {
      t && this.debug("proxy server wasn't already open, probably attempted closing again as a safety check before quit");
    }));
  }
  async doDownloadUpdate(t) {
    let r = t.updateInfoAndProvider.provider.resolveFiles(t.updateInfoAndProvider.info);
    const n = this._logger, i = "sysctl.proc_translated";
    let s = !1;
    try {
      this.debug("Checking for macOS Rosetta environment"), s = (0, f0.execFileSync)("sysctl", [i], { encoding: "utf8" }).includes(`${i}: 1`), n.info(`Checked for macOS Rosetta environment (isRosetta=${s})`);
    } catch (l) {
      n.warn(`sysctl shell command to check for macOS Rosetta environment failed: ${l}`);
    }
    let o = !1;
    try {
      this.debug("Checking for arm64 in uname");
      const f = (0, f0.execFileSync)("uname", ["-a"], { encoding: "utf8" }).includes("ARM");
      n.info(`Checked 'uname -a': arm64=${f}`), o = o || f;
    } catch (l) {
      n.warn(`uname shell command to check for arm64 failed: ${l}`);
    }
    o = o || process.arch === "arm64" || s, r = mh.filterFilesForArch(r, o);
    const a = (0, TF.findFile)(r, "zip", ["pkg", "dmg"]);
    if (a == null)
      throw (0, l0.newError)(`ZIP file not provided: ${(0, l0.safeStringifyJson)(r)}`, "ERR_UPDATER_ZIP_FILE_NOT_FOUND");
    const c = t.updateInfoAndProvider.provider, u = "update.zip";
    return this.executeDownload({
      fileExtension: "zip",
      fileInfo: a,
      downloadUpdateOptions: t,
      task: async (l, f) => {
        const h = u0.join(this.downloadedUpdateHelper.cacheDir, u), p = () => (0, tf.pathExistsSync)(h) ? !t.disableDifferentialDownload : (n.info("Unable to locate previous update.zip for differential download (is this first install?), falling back to full download"), !1);
        let v = !0;
        p() && (v = await this.differentialDownloadInstaller(a, t, l, c, u)), v && await this.httpExecutor.download(a.url, l, f);
      },
      done: async (l) => {
        if (!t.disableDifferentialDownload)
          try {
            const f = u0.join(this.downloadedUpdateHelper.cacheDir, u);
            await (0, tf.copyFile)(l.downloadedFile, f);
          } catch (f) {
            this._logger.warn(`Unable to copy file for caching for future differential downloads: ${f.message}`);
          }
        return this.updateDownloaded(a, l);
      }
    });
  }
  async updateDownloaded(t, r) {
    var n;
    const i = r.downloadedFile, s = (n = t.info.size) !== null && n !== void 0 ? n : (await (0, tf.stat)(i)).size, o = this._logger, a = `fileToProxy=${t.url.href}`;
    this.closeServerIfExists(), this.debug(`Creating proxy server for native Squirrel.Mac (${a})`), this.server = (0, SF.createServer)(), this.debug(`Proxy server for native Squirrel.Mac is created (${a})`), this.server.on("close", () => {
      o.info(`Proxy server for native Squirrel.Mac is closed (${a})`);
    });
    const c = (u) => {
      const l = u.address();
      return typeof l == "string" ? l : `http://127.0.0.1:${l == null ? void 0 : l.port}`;
    };
    return await new Promise((u, l) => {
      const f = (0, d0.randomBytes)(64).toString("base64").replace(/\//g, "_").replace(/\+/g, "-"), h = Buffer.from(`autoupdater:${f}`, "ascii"), p = `/${(0, d0.randomBytes)(64).toString("hex")}.zip`;
      this.server.on("request", (v, g) => {
        const y = v.url;
        if (o.info(`${y} requested`), y === "/") {
          if (!v.headers.authorization || v.headers.authorization.indexOf("Basic ") === -1) {
            g.statusCode = 401, g.statusMessage = "Invalid Authentication Credentials", g.end(), o.warn("No authenthication info");
            return;
          }
          const O = v.headers.authorization.split(" ")[1], N = Buffer.from(O, "base64").toString("ascii"), [C, z] = N.split(":");
          if (C !== "autoupdater" || z !== f) {
            g.statusCode = 401, g.statusMessage = "Invalid Authentication Credentials", g.end(), o.warn("Invalid authenthication credentials");
            return;
          }
          const J = Buffer.from(`{ "url": "${c(this.server)}${p}" }`);
          g.writeHead(200, { "Content-Type": "application/json", "Content-Length": J.length }), g.end(J);
          return;
        }
        if (!y.startsWith(p)) {
          o.warn(`${y} requested, but not supported`), g.writeHead(404), g.end();
          return;
        }
        o.info(`${p} requested by Squirrel.Mac, pipe ${i}`);
        let m = !1;
        g.on("finish", () => {
          m || (this.nativeUpdater.removeListener("error", l), u([]));
        });
        const E = (0, bF.createReadStream)(i);
        E.on("error", (O) => {
          try {
            g.end();
          } catch (N) {
            o.warn(`cannot end response: ${N}`);
          }
          m = !0, this.nativeUpdater.removeListener("error", l), l(new Error(`Cannot pipe "${i}": ${O}`));
        }), g.writeHead(200, {
          "Content-Type": "application/zip",
          "Content-Length": s
        }), E.pipe(g);
      }), this.debug(`Proxy server for native Squirrel.Mac is starting to listen (${a})`), this.server.listen(0, "127.0.0.1", () => {
        this.debug(`Proxy server for native Squirrel.Mac is listening (address=${c(this.server)}, ${a})`), this.nativeUpdater.setFeedURL({
          url: c(this.server),
          headers: {
            "Cache-Control": "no-cache",
            Authorization: `Basic ${h.toString("base64")}`
          }
        }), this.dispatchUpdateDownloaded(r), this.autoInstallOnAppQuit ? (this.nativeUpdater.once("error", l), this.nativeUpdater.checkForUpdates()) : u([]);
      });
    });
  }
  handleUpdateDownloaded() {
    this.autoRunAppAfterInstall ? this.nativeUpdater.quitAndInstall() : this.app.quit(), this.closeServerIfExists();
  }
  quitAndInstall() {
    this.squirrelDownloadedUpdate ? this.handleUpdateDownloaded() : (this.nativeUpdater.on("update-downloaded", () => this.handleUpdateDownloaded()), this.autoInstallOnAppQuit || this.nativeUpdater.checkForUpdates());
  }
}
jo.MacUpdater = mh;
var Uo = {}, gh = {};
Object.defineProperty(gh, "__esModule", { value: !0 });
gh.verifySignature = OF;
const h0 = Ze, kE = Bo, AF = qn, p0 = Se;
function FE(e, t) {
  return ['set "PSModulePath=" & chcp 65001 >NUL & powershell.exe', ["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", e], {
    shell: !0,
    timeout: t
  }];
}
function OF(e, t, r) {
  return new Promise((n, i) => {
    const s = t.replace(/'/g, "''");
    r.info(`Verifying signature ${s}`), (0, kE.execFile)(...FE(`"Get-AuthenticodeSignature -LiteralPath '${s}' | ConvertTo-Json -Compress"`, 20 * 1e3), (o, a, c) => {
      var u;
      try {
        if (o != null || c) {
          rf(r, o, c, i), n(null);
          return;
        }
        const l = RF(a);
        if (l.Status === 0) {
          try {
            const v = p0.normalize(l.Path), g = p0.normalize(t);
            if (r.info(`LiteralPath: ${v}. Update Path: ${g}`), v !== g) {
              rf(r, new Error(`LiteralPath of ${v} is different than ${g}`), c, i), n(null);
              return;
            }
          } catch (v) {
            r.warn(`Unable to verify LiteralPath of update asset due to missing data.Path. Skipping this step of validation. Message: ${(u = v.message) !== null && u !== void 0 ? u : v.stack}`);
          }
          const h = (0, h0.parseDn)(l.SignerCertificate.Subject);
          let p = !1;
          for (const v of e) {
            const g = (0, h0.parseDn)(v);
            if (g.size ? p = Array.from(g.keys()).every((m) => g.get(m) === h.get(m)) : v === h.get("CN") && (r.warn(`Signature validated using only CN ${v}. Please add your full Distinguished Name (DN) to publisherNames configuration`), p = !0), p) {
              n(null);
              return;
            }
          }
        }
        const f = `publisherNames: ${e.join(" | ")}, raw info: ` + JSON.stringify(l, (h, p) => h === "RawData" ? void 0 : p, 2);
        r.warn(`Sign verification failed, installer signed with incorrect certificate: ${f}`), n(f);
      } catch (l) {
        rf(r, l, null, i), n(null);
        return;
      }
    });
  });
}
function RF(e) {
  const t = JSON.parse(e);
  delete t.PrivateKey, delete t.IsOSBinary, delete t.SignatureType;
  const r = t.SignerCertificate;
  return r != null && (delete r.Archived, delete r.Extensions, delete r.Handle, delete r.HasPrivateKey, delete r.SubjectName), t;
}
function rf(e, t, r, n) {
  if (NF()) {
    e.warn(`Cannot execute Get-AuthenticodeSignature: ${t || r}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
    return;
  }
  try {
    (0, kE.execFileSync)(...FE("ConvertTo-Json test", 10 * 1e3));
  } catch (i) {
    e.warn(`Cannot execute ConvertTo-Json: ${i.message}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
    return;
  }
  t != null && n(t), r && n(new Error(`Cannot execute Get-AuthenticodeSignature, stderr: ${r}. Failing signature validation due to unknown stderr.`));
}
function NF() {
  const e = AF.release();
  return e.startsWith("6.") && !e.startsWith("6.3");
}
Object.defineProperty(Uo, "__esModule", { value: !0 });
Uo.NsisUpdater = void 0;
const Da = Ze, m0 = Se, IF = Pi, CF = ra, g0 = Gn, DF = Ye, kF = Hn, FF = gh, y0 = Bn;
class LF extends IF.BaseUpdater {
  constructor(t, r) {
    super(t, r), this._verifyUpdateCodeSignature = (n, i) => (0, FF.verifySignature)(n, i, this._logger);
  }
  /**
   * The verifyUpdateCodeSignature. You can pass [win-verify-signature](https://github.com/beyondkmp/win-verify-trust) or another custom verify function: ` (publisherName: string[], path: string) => Promise<string | null>`.
   * The default verify function uses [windowsExecutableCodeSignatureVerifier](https://github.com/electron-userland/electron-builder/blob/master/packages/electron-updater/src/windowsExecutableCodeSignatureVerifier.ts)
   */
  get verifyUpdateCodeSignature() {
    return this._verifyUpdateCodeSignature;
  }
  set verifyUpdateCodeSignature(t) {
    t && (this._verifyUpdateCodeSignature = t);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, DF.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "exe");
    return this.executeDownload({
      fileExtension: "exe",
      downloadUpdateOptions: t,
      fileInfo: n,
      task: async (i, s, o, a) => {
        const c = n.packageInfo, u = c != null && o != null;
        if (u && t.disableWebInstaller)
          throw (0, Da.newError)(`Unable to download new version ${t.updateInfoAndProvider.info.version}. Web Installers are disabled`, "ERR_UPDATER_WEB_INSTALLER_DISABLED");
        !u && !t.disableWebInstaller && this._logger.warn("disableWebInstaller is set to false, you should set it to true if you do not plan on using a web installer. This will default to true in a future version."), (u || t.disableDifferentialDownload || await this.differentialDownloadInstaller(n, t, i, r, Da.CURRENT_APP_INSTALLER_FILE_NAME)) && await this.httpExecutor.download(n.url, i, s);
        const l = await this.verifySignature(i);
        if (l != null)
          throw await a(), (0, Da.newError)(`New version ${t.updateInfoAndProvider.info.version} is not signed by the application owner: ${l}`, "ERR_UPDATER_INVALID_SIGNATURE");
        if (u && await this.differentialDownloadWebPackage(t, c, o, r))
          try {
            await this.httpExecutor.download(new y0.URL(c.path), o, {
              headers: t.requestHeaders,
              cancellationToken: t.cancellationToken,
              sha512: c.sha512
            });
          } catch (f) {
            try {
              await (0, kF.unlink)(o);
            } catch {
            }
            throw f;
          }
      }
    });
  }
  // $certificateInfo = (Get-AuthenticodeSignature 'xxx\yyy.exe'
  // | where {$_.Status.Equals([System.Management.Automation.SignatureStatus]::Valid) -and $_.SignerCertificate.Subject.Contains("CN=siemens.com")})
  // | Out-String ; if ($certificateInfo) { exit 0 } else { exit 1 }
  async verifySignature(t) {
    let r;
    try {
      if (r = (await this.configOnDisk.value).publisherName, r == null)
        return null;
    } catch (n) {
      if (n.code === "ENOENT")
        return null;
      throw n;
    }
    return await this._verifyUpdateCodeSignature(Array.isArray(r) ? r : [r], t);
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    const n = ["--updated"];
    t.isSilent && n.push("/S"), t.isForceRunAfter && n.push("--force-run"), this.installDirectory && n.push(`/D=${this.installDirectory}`);
    const i = this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.packageFile;
    i != null && n.push(`--package-file=${i}`);
    const s = () => {
      this.spawnLog(m0.join(process.resourcesPath, "elevate.exe"), [r].concat(n)).catch((o) => this.dispatchError(o));
    };
    return t.isAdminRightsRequired ? (this._logger.info("isAdminRightsRequired is set to true, run installer using elevate.exe"), s(), !0) : (this.spawnLog(r, n).catch((o) => {
      const a = o.code;
      this._logger.info(`Cannot run installer: error code: ${a}, error message: "${o.message}", will be executed again using elevate if EACCES, and will try to use electron.shell.openItem if ENOENT`), a === "UNKNOWN" || a === "EACCES" ? s() : a === "ENOENT" ? Vr.shell.openPath(r).catch((c) => this.dispatchError(c)) : this.dispatchError(o);
    }), !0);
  }
  async differentialDownloadWebPackage(t, r, n, i) {
    if (r.blockMapSize == null)
      return !0;
    try {
      const s = {
        newUrl: new y0.URL(r.path),
        oldFile: m0.join(this.downloadedUpdateHelper.cacheDir, Da.CURRENT_APP_PACKAGE_FILE_NAME),
        logger: this._logger,
        newFile: n,
        requestHeaders: this.requestHeaders,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        cancellationToken: t.cancellationToken
      };
      this.listenerCount(g0.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(g0.DOWNLOAD_PROGRESS, o)), await new CF.FileWithEmbeddedBlockMapDifferentialDownloader(r, this.httpExecutor, s).download();
    } catch (s) {
      return this._logger.error(`Cannot download differentially, fallback to full download: ${s.stack || s}`), process.platform === "win32";
    }
    return !1;
  }
}
Uo.NsisUpdater = LF;
(function(e) {
  var t = Dt && Dt.__createBinding || (Object.create ? function(y, m, E, O) {
    O === void 0 && (O = E);
    var N = Object.getOwnPropertyDescriptor(m, E);
    (!N || ("get" in N ? !m.__esModule : N.writable || N.configurable)) && (N = { enumerable: !0, get: function() {
      return m[E];
    } }), Object.defineProperty(y, O, N);
  } : function(y, m, E, O) {
    O === void 0 && (O = E), y[O] = m[E];
  }), r = Dt && Dt.__exportStar || function(y, m) {
    for (var E in y) E !== "default" && !Object.prototype.hasOwnProperty.call(m, E) && t(m, y, E);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), e.NsisUpdater = e.MacUpdater = e.RpmUpdater = e.PacmanUpdater = e.DebUpdater = e.AppImageUpdater = e.Provider = e.NoOpLogger = e.AppUpdater = e.BaseUpdater = void 0;
  const n = Hn, i = Se;
  var s = Pi;
  Object.defineProperty(e, "BaseUpdater", { enumerable: !0, get: function() {
    return s.BaseUpdater;
  } });
  var o = Un;
  Object.defineProperty(e, "AppUpdater", { enumerable: !0, get: function() {
    return o.AppUpdater;
  } }), Object.defineProperty(e, "NoOpLogger", { enumerable: !0, get: function() {
    return o.NoOpLogger;
  } });
  var a = Ye;
  Object.defineProperty(e, "Provider", { enumerable: !0, get: function() {
    return a.Provider;
  } });
  var c = Do;
  Object.defineProperty(e, "AppImageUpdater", { enumerable: !0, get: function() {
    return c.AppImageUpdater;
  } });
  var u = ko;
  Object.defineProperty(e, "DebUpdater", { enumerable: !0, get: function() {
    return u.DebUpdater;
  } });
  var l = Fo;
  Object.defineProperty(e, "PacmanUpdater", { enumerable: !0, get: function() {
    return l.PacmanUpdater;
  } });
  var f = Lo;
  Object.defineProperty(e, "RpmUpdater", { enumerable: !0, get: function() {
    return f.RpmUpdater;
  } });
  var h = jo;
  Object.defineProperty(e, "MacUpdater", { enumerable: !0, get: function() {
    return h.MacUpdater;
  } });
  var p = Uo;
  Object.defineProperty(e, "NsisUpdater", { enumerable: !0, get: function() {
    return p.NsisUpdater;
  } }), r(Gn, e);
  let v;
  function g() {
    if (process.platform === "win32")
      v = new Uo.NsisUpdater();
    else if (process.platform === "darwin")
      v = new jo.MacUpdater();
    else {
      v = new Do.AppImageUpdater();
      try {
        const y = i.join(process.resourcesPath, "package-type");
        if (!(0, n.existsSync)(y))
          return v;
        switch ((0, n.readFileSync)(y).toString().trim()) {
          case "deb":
            v = new ko.DebUpdater();
            break;
          case "rpm":
            v = new Lo.RpmUpdater();
            break;
          case "pacman":
            v = new Fo.PacmanUpdater();
            break;
          default:
            break;
        }
      } catch (y) {
        console.warn("Unable to detect 'package-type' for autoUpdater (rpm/deb/pacman support). If you'd like to expand support, please consider contributing to electron-builder", y.message);
      }
    }
    return v;
  }
  Object.defineProperty(e, "autoUpdater", {
    enumerable: !0,
    get: () => v || g()
  });
})(Jt);
class jF {
  constructor() {
    Jt.autoUpdater.autoDownload = !1, Jt.autoUpdater.forceDevUpdateConfig = !0, un.transports.file.level = "debug", Jt.autoUpdater.logger = un, Jt.autoUpdater.on("checking-for-update", () => {
      var t;
      un.info("Checking for update..."), (t = Xr.windowConfigs.updater.window) == null || t.webContents.send("checking");
    }), Jt.autoUpdater.on("update-available", (t) => {
      var r;
      un.info("Update available."), (r = Xr.windowConfigs.updater.window) == null || r.webContents.send("available", t);
    }), Jt.autoUpdater.on("update-not-available", () => {
      var t;
      un.info("No update available."), (t = Xr.windowConfigs.updater.window) == null || t.webContents.send("not-available");
    }), Jt.autoUpdater.on("error", (t) => {
      var r;
      un.error("Error occurred while checking for updates."), (r = Xr.windowConfigs.updater.window) == null || r.webContents.send("error", t.message);
    }), Jt.autoUpdater.on("download-progress", (t) => {
      var r;
      un.info(`Download progress: ${t.percent}%`), (r = Xr.windowConfigs.updater.window) == null || r.webContents.send("download-progress", t);
    }), Jt.autoUpdater.on("update-downloaded", (t) => {
      var r;
      un.info("Update downloaded."), (r = Xr.windowConfigs.updater.window) == null || r.webContents.send("update-downloaded", t), Jt.autoUpdater.quitAndInstall();
    });
  }
  checkForUpdates() {
    Jt.autoUpdater.checkForUpdates();
  }
  downloadUpdate() {
    Jt.autoUpdater.downloadUpdate();
  }
  registerIPC() {
    Cr.on("check-for-update", (t) => {
      this.checkForUpdates();
    }), Cr.on("download-update", (t) => {
      this.downloadUpdate();
    });
  }
}
const UF = new jF();
Array.from({ length: 10 }).map((e, t) => (2024 + t).toString() + "/" + (2025 + t).toString());
const nf = {
  firstCA: 20,
  secondCA: 20,
  exam: 60
}, MF = [
  {
    name: "1st Term"
  },
  {
    name: "2nd Term"
  },
  {
    name: "3rd Term"
  }
], LE = [
  { id: "nursery1", name: "Nursery 1" },
  { id: "nursery2", name: "Nursery 2" },
  { id: "nursery3", name: "Nursery 3" },
  { id: "primary1", name: "Primary 1" },
  { id: "primary2", name: "Primary 2" },
  { id: "primary3", name: "Primary 3" },
  { id: "primary4", name: "Primary 4" },
  { id: "primary5", name: "Primary 5" },
  { id: "primary6", name: "Primary 6" },
  { id: "jss1", name: "JSS 1" },
  { id: "jss2", name: "JSS 2" },
  { id: "jss3", name: "JSS 3" },
  { id: "ss1", name: "SS 1" },
  { id: "ss2", name: "SS 2" },
  { id: "ss3", name: "SS 3" }
], $l = (e) => LE.filter((t) => t.id.startsWith(e)).map((t) => t.id), dr = $l("nursery"), pt = $l("primary"), mt = $l("jss"), Te = $l("ss"), xF = [
  // Shared across more than one level
  { name: "English Language", eligibleClasses: [...dr, ...pt, ...Te], isTrade: !1 },
  { name: "Mathematics", eligibleClasses: [...pt, ...mt], isTrade: !1 },
  { name: "Social Studies", eligibleClasses: [...dr, ...pt], isTrade: !1 },
  { name: "Computer Science", eligibleClasses: [...dr, ...pt], isTrade: !1 },
  { name: "General Science", eligibleClasses: [...dr, ...pt], isTrade: !1 },
  { name: "Hand Writing", eligibleClasses: [...dr, ...pt], isTrade: !1 },
  { name: "Christian Religious Studies", eligibleClasses: [...mt, ...Te], isTrade: !1 },
  { name: "Nigerian History", eligibleClasses: [...mt, ...Te], isTrade: !1 },
  { name: "Digital Technologies", eligibleClasses: [...mt, ...Te], isTrade: !1 },
  // Nursery only
  { name: "Mathematics (Numerics)", eligibleClasses: dr, isTrade: !1 },
  { name: "Creative Art", eligibleClasses: dr, isTrade: !1 },
  { name: "Health Science", eligibleClasses: dr, isTrade: !1 },
  { name: "Music", eligibleClasses: dr, isTrade: !1 },
  { name: "Rhymes", eligibleClasses: dr, isTrade: !1 },
  { name: "C.R.S.", eligibleClasses: dr, isTrade: !1 },
  // Primary only
  { name: "Quantitative Reasoning", eligibleClasses: pt, isTrade: !1 },
  { name: "C.R.K.", eligibleClasses: pt, isTrade: !1 },
  { name: "Home Economics", eligibleClasses: pt, isTrade: !1 },
  { name: "Basic Science/Technology", eligibleClasses: pt, isTrade: !1 },
  { name: "P.H.E.", eligibleClasses: pt, isTrade: !1 },
  { name: "Agricultural Science", eligibleClasses: pt, isTrade: !1 },
  { name: "Verbal Reasoning", eligibleClasses: pt, isTrade: !1 },
  { name: "Civic Education", eligibleClasses: pt, isTrade: !1 },
  { name: "Literature", eligibleClasses: pt, isTrade: !1 },
  { name: "Culture and Creative Art", eligibleClasses: pt, isTrade: !1 },
  // Junior secondary only
  { name: "English Studies", eligibleClasses: mt, isTrade: !1 },
  { name: "Physical and Health Education", eligibleClasses: mt, isTrade: !1 },
  { name: "Islamic Studies", eligibleClasses: mt, isTrade: !1 },
  { name: "Social and Citizenship Studies", eligibleClasses: mt, isTrade: !1 },
  { name: "Cultural and Creative Arts (CCA)", eligibleClasses: mt, isTrade: !1 },
  { name: "French", eligibleClasses: mt, isTrade: !1 },
  { name: "Intermediate Science", eligibleClasses: mt, isTrade: !1 },
  { name: "Business Studies", eligibleClasses: mt, isTrade: !1 },
  { name: "Trade Subjects", eligibleClasses: mt, isTrade: !0 },
  { name: "Basic Science and Technology", eligibleClasses: mt, isTrade: !1 },
  { name: "Pre-Vocational Studies", eligibleClasses: mt, isTrade: !1 },
  { name: "National Values", eligibleClasses: mt, isTrade: !1 },
  // Senior secondary only
  { name: "General Mathematics", eligibleClasses: Te, isTrade: !1 },
  { name: "Citizenship and Heritage Studies", eligibleClasses: Te, isTrade: !1 },
  { name: "Biology", eligibleClasses: Te, isTrade: !1 },
  { name: "Chemistry", eligibleClasses: Te, isTrade: !1 },
  { name: "Physics", eligibleClasses: Te, isTrade: !1 },
  { name: "Agriculture", eligibleClasses: Te, isTrade: !1 },
  { name: "Further Mathematics", eligibleClasses: Te, isTrade: !1 },
  { name: "Foods & Nutrition", eligibleClasses: Te, isTrade: !1 },
  { name: "Geography", eligibleClasses: Te, isTrade: !1 },
  { name: "Technical Drawing", eligibleClasses: Te, isTrade: !1 },
  { name: "Government", eligibleClasses: Te, isTrade: !1 },
  { name: "Visual Arts", eligibleClasses: Te, isTrade: !1 },
  { name: "Literature in English", eligibleClasses: Te, isTrade: !1 },
  { name: "Catering Craft", eligibleClasses: Te, isTrade: !1 },
  { name: "Accounting", eligibleClasses: Te, isTrade: !1 },
  { name: "Commerce", eligibleClasses: Te, isTrade: !1 },
  { name: "Marketing", eligibleClasses: Te, isTrade: !1 },
  { name: "Economics", eligibleClasses: Te, isTrade: !1 },
  // Senior secondary trade subjects (students choose one)
  { name: "Solar Photovoltaic Installation and Maintenance", eligibleClasses: Te, isTrade: !0 },
  { name: "Fashion Design and Garment Making", eligibleClasses: Te, isTrade: !0 },
  { name: "Livestock Farming", eligibleClasses: Te, isTrade: !0 },
  { name: "Beauty and Cosmetology", eligibleClasses: Te, isTrade: !0 },
  { name: "Computer Hardware and GSM Repairs", eligibleClasses: Te, isTrade: !0 },
  { name: "Horticulture and Crop Production", eligibleClasses: Te, isTrade: !0 }
], yh = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), VF = Math.max(...[...yh].map((e) => e.length)), jE = 1e6, qF = (e) => e >= "0" && e <= "9";
function BF(e) {
  if (e === "0")
    return !0;
  if (/^[1-9]\d*$/.test(e)) {
    const t = Number.parseInt(e, 10);
    return t <= Number.MAX_SAFE_INTEGER && t <= jE;
  }
  return !1;
}
function sf(e, t) {
  return yh.has(e) ? !1 : (e && BF(e) ? t.push(Number.parseInt(e, 10)) : t.push(e), !0);
}
function UE(e) {
  if (typeof e != "string")
    throw new TypeError(`Expected a string, got ${typeof e}`);
  const t = [];
  let r = "", n = "", i = !1, s = "start", o = !1, a = 0;
  for (const c of e) {
    if (a++, o) {
      r += c, o = !1;
      continue;
    }
    if (c === "\\") {
      if (s === "index")
        throw new Error(`Invalid character '${c}' in an index at position ${a}`);
      if (s === "indexEnd")
        throw new Error(`Invalid character '${c}' after an index at position ${a}`);
      o = !0, s = s === "start" ? "property" : s;
      continue;
    }
    switch (c) {
      case ".": {
        if (s === "index")
          throw new Error(`Invalid character '${c}' in an index at position ${a}`);
        if (s === "indexEnd") {
          s = "property";
          break;
        }
        if (!sf(r, t))
          return [];
        r = "", s = "property";
        break;
      }
      case "[": {
        if (s === "index")
          throw new Error(`Invalid character '${c}' in an index at position ${a}`);
        if (s === "indexEnd") {
          s = "index";
          break;
        }
        if (s === "property" && r.length <= VF && yh.has(r))
          return [];
        i = s === "property", s = "index";
        break;
      }
      case "]": {
        if (s === "indexEnd")
          throw new Error(`Invalid character '${c}' after an index at position ${a}`);
        if (s !== "index") {
          s === "start" && (s = "property"), r += c;
          break;
        }
        if (n === "") {
          r += "[]", s = "property";
          break;
        }
        if ((r !== "" || i) && !sf(r, t))
          return [];
        r = "", i = !1;
        const u = Number.parseInt(n, 10), l = u <= jE && n === String(u);
        t.push(l ? u : n), n = "", s = "indexEnd";
        break;
      }
      default: {
        if (s === "index") {
          if (!qF(c))
            throw new Error(`Invalid character '${c}' in an index at position ${a}`);
          n += c;
          break;
        }
        if (s === "indexEnd")
          throw new Error(`Invalid character '${c}' after an index at position ${a}`);
        s === "start" && (s = "property"), r += c;
      }
    }
  }
  switch (o && (r += "\\"), s) {
    case "property": {
      if (!sf(r, t))
        return [];
      break;
    }
    case "index":
      throw new Error("Index was not closed");
    case "start": {
      t.push("");
      break;
    }
  }
  return t;
}
function HF(e) {
  if (typeof e != "string")
    return !1;
  const t = e.trim();
  return t !== "" && t !== "." && t !== ".." && !e.includes("/") && !e.includes("\\") && !e.includes("\0");
}
function $0(e) {
  if (typeof e != "string")
    throw new TypeError("Expected a string");
  if (!HF(e))
    throw new Error(`Unsafe filename: ${JSON.stringify(e)}`);
}
const Sn = lv.homedir(), $h = lv.tmpdir(), { env: es } = Fe, GF = (e) => {
  const t = ue.join(Sn, "Library");
  return {
    data: ue.join(t, "Application Support", e),
    config: ue.join(t, "Preferences", e),
    cache: ue.join(t, "Caches", e),
    log: ue.join(t, "Logs", e),
    temp: ue.join($h, e)
  };
}, zF = (e) => {
  const t = es.APPDATA || ue.join(Sn, "AppData", "Roaming"), r = es.LOCALAPPDATA || ue.join(Sn, "AppData", "Local");
  return {
    // Data/config/cache/log are invented by me as Windows isn't opinionated about this
    data: ue.join(r, e, "Data"),
    config: ue.join(t, e, "Config"),
    cache: ue.join(r, e, "Cache"),
    log: ue.join(r, e, "Log"),
    temp: ue.join($h, e)
  };
}, WF = (e) => {
  const t = ue.basename(Sn);
  return {
    data: ue.join(es.XDG_DATA_HOME || ue.join(Sn, ".local", "share"), e),
    config: ue.join(es.XDG_CONFIG_HOME || ue.join(Sn, ".config"), e),
    cache: ue.join(es.XDG_CACHE_HOME || ue.join(Sn, ".cache"), e),
    // https://wiki.debian.org/XDGBaseDirectorySpecification#state
    log: ue.join(es.XDG_STATE_HOME || ue.join(Sn, ".local", "state"), e),
    temp: ue.join($h, t, e)
  };
};
function KF(e, { suffix: t = "nodejs" } = {}) {
  return $0(e), t && (e += `-${t}`), $0(e), Fe.platform === "darwin" ? GF(e) : Fe.platform === "win32" ? zF(e) : WF(e);
}
const hn = (e, t) => {
  const { onError: r } = t;
  return function(...i) {
    return e.apply(void 0, i).catch(r);
  };
}, zr = (e, t) => {
  const { onError: r } = t;
  return function(...i) {
    try {
      return e.apply(void 0, i);
    } catch (s) {
      return r(s);
    }
  };
}, YF = 250, pn = (e, t) => {
  const { isRetriable: r } = t;
  return function(i) {
    const { timeout: s } = i, o = i.interval ?? YF, a = Date.now() + s;
    return function c(...u) {
      return e.apply(void 0, u).catch((l) => {
        if (!r(l) || Date.now() >= a)
          throw l;
        const f = Math.round(o * Math.random());
        return f > 0 ? new Promise((p) => setTimeout(p, f)).then(() => c.apply(void 0, u)) : c.apply(void 0, u);
      });
    };
  };
}, mn = (e, t) => {
  const { isRetriable: r } = t;
  return function(i) {
    const { timeout: s } = i, o = Date.now() + s;
    return function(...c) {
      for (; ; )
        try {
          return e.apply(void 0, c);
        } catch (u) {
          if (!r(u) || Date.now() >= o)
            throw u;
          continue;
        }
    };
  };
}, ts = {
  /* API */
  isChangeErrorOk: (e) => {
    if (!ts.isNodeError(e))
      return !1;
    const { code: t } = e;
    return t === "ENOSYS" || !XF && (t === "EINVAL" || t === "EPERM");
  },
  isNodeError: (e) => e instanceof Error,
  isRetriableError: (e) => {
    if (!ts.isNodeError(e))
      return !1;
    const { code: t } = e;
    return t === "EMFILE" || t === "ENFILE" || t === "EAGAIN" || t === "EBUSY" || t === "EACCESS" || t === "EACCES" || t === "EACCS" || t === "EPERM";
  },
  onChangeError: (e) => {
    if (!ts.isNodeError(e))
      throw e;
    if (!ts.isChangeErrorOk(e))
      throw e;
  }
}, ka = {
  onError: ts.onChangeError
}, Xt = {
  onError: () => {
  }
}, XF = Fe.getuid ? !Fe.getuid() : !1, gt = {
  isRetriable: ts.isRetriableError
}, Et = {
  attempt: {
    /* ASYNC */
    chmod: hn(ht(ie.chmod), ka),
    chown: hn(ht(ie.chown), ka),
    close: hn(ht(ie.close), Xt),
    fsync: hn(ht(ie.fsync), Xt),
    mkdir: hn(ht(ie.mkdir), Xt),
    realpath: hn(ht(ie.realpath), Xt),
    stat: hn(ht(ie.stat), Xt),
    unlink: hn(ht(ie.unlink), Xt),
    /* SYNC */
    chmodSync: zr(ie.chmodSync, ka),
    chownSync: zr(ie.chownSync, ka),
    closeSync: zr(ie.closeSync, Xt),
    existsSync: zr(ie.existsSync, Xt),
    fsyncSync: zr(ie.fsync, Xt),
    mkdirSync: zr(ie.mkdirSync, Xt),
    realpathSync: zr(ie.realpathSync, Xt),
    statSync: zr(ie.statSync, Xt),
    unlinkSync: zr(ie.unlinkSync, Xt)
  },
  retry: {
    /* ASYNC */
    close: pn(ht(ie.close), gt),
    fsync: pn(ht(ie.fsync), gt),
    open: pn(ht(ie.open), gt),
    readFile: pn(ht(ie.readFile), gt),
    rename: pn(ht(ie.rename), gt),
    stat: pn(ht(ie.stat), gt),
    write: pn(ht(ie.write), gt),
    writeFile: pn(ht(ie.writeFile), gt),
    /* SYNC */
    closeSync: mn(ie.closeSync, gt),
    fsyncSync: mn(ie.fsyncSync, gt),
    openSync: mn(ie.openSync, gt),
    readFileSync: mn(ie.readFileSync, gt),
    renameSync: mn(ie.renameSync, gt),
    statSync: mn(ie.statSync, gt),
    writeSync: mn(ie.writeSync, gt),
    writeFileSync: mn(ie.writeFileSync, gt)
  }
}, JF = "utf8", v0 = 438, QF = 511, ZF = {}, eL = Fe.geteuid ? Fe.geteuid() : -1, tL = Fe.getegid ? Fe.getegid() : -1, rL = 1e3, nL = !!Fe.getuid;
Fe.getuid && Fe.getuid();
const _0 = 128, iL = (e) => e instanceof Error && "code" in e, E0 = (e) => typeof e == "string", of = (e) => e === void 0, sL = Fe.platform === "linux", ME = Fe.platform === "win32", vh = ["SIGHUP", "SIGINT", "SIGTERM"];
ME || vh.push("SIGALRM", "SIGABRT", "SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
sL && vh.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT");
class oL {
  /* CONSTRUCTOR */
  constructor() {
    this.callbacks = /* @__PURE__ */ new Set(), this.exited = !1, this.exit = (t) => {
      if (!this.exited) {
        this.exited = !0;
        for (const r of this.callbacks)
          r();
        t && (ME && t !== "SIGINT" && t !== "SIGTERM" && t !== "SIGKILL" ? Fe.kill(Fe.pid, "SIGTERM") : Fe.kill(Fe.pid, t));
      }
    }, this.hook = () => {
      Fe.once("exit", () => this.exit());
      for (const t of vh)
        try {
          Fe.once(t, () => this.exit(t));
        } catch {
        }
    }, this.register = (t) => (this.callbacks.add(t), () => {
      this.callbacks.delete(t);
    }), this.hook();
  }
}
const aL = new oL(), cL = aL.register, wt = {
  /* VARIABLES */
  store: {},
  // filePath => purge
  /* API */
  create: (e) => {
    const t = `000000${Math.floor(Math.random() * 16777215).toString(16)}`.slice(-6), i = `.tmp-${Date.now().toString().slice(-10)}${t}`;
    return `${e}${i}`;
  },
  get: (e, t, r = !0) => {
    const n = wt.truncate(t(e));
    return n in wt.store ? wt.get(e, t, r) : (wt.store[n] = r, [n, () => delete wt.store[n]]);
  },
  purge: (e) => {
    wt.store[e] && (delete wt.store[e], Et.attempt.unlink(e));
  },
  purgeSync: (e) => {
    wt.store[e] && (delete wt.store[e], Et.attempt.unlinkSync(e));
  },
  purgeSyncAll: () => {
    for (const e in wt.store)
      wt.purgeSync(e);
  },
  truncate: (e) => {
    const t = ue.basename(e);
    if (t.length <= _0)
      return e;
    const r = /^(\.?)(.*?)((?:\.[^.]+)?(?:\.tmp-\d{10}[a-f0-9]{6})?)$/.exec(t);
    if (!r)
      return e;
    const n = t.length - _0;
    return `${e.slice(0, -t.length)}${r[1]}${r[2].slice(0, -n)}${r[3]}`;
  }
};
cL(wt.purgeSyncAll);
function xE(e, t, r = ZF) {
  if (E0(r))
    return xE(e, t, { encoding: r });
  const i = { timeout: r.timeout ?? rL };
  let s = null, o = null, a = null;
  try {
    const c = Et.attempt.realpathSync(e), u = !!c;
    e = c || e, [o, s] = wt.get(e, r.tmpCreate || wt.create, r.tmpPurge !== !1);
    const l = nL && of(r.chown), f = of(r.mode);
    if (u && (l || f)) {
      const h = Et.attempt.statSync(e);
      h && (r = { ...r }, l && (r.chown = { uid: h.uid, gid: h.gid }), f && (r.mode = h.mode));
    }
    if (!u) {
      const h = ue.dirname(e);
      Et.attempt.mkdirSync(h, {
        mode: QF,
        recursive: !0
      });
    }
    a = Et.retry.openSync(i)(o, "w", r.mode || v0), r.tmpCreated && r.tmpCreated(o), E0(t) ? Et.retry.writeSync(i)(a, t, 0, r.encoding || JF) : of(t) || Et.retry.writeSync(i)(a, t, 0, t.length, 0), r.fsync !== !1 && (r.fsyncWait !== !1 ? Et.retry.fsyncSync(i)(a) : Et.attempt.fsync(a)), Et.retry.closeSync(i)(a), a = null, r.chown && (r.chown.uid !== eL || r.chown.gid !== tL) && Et.attempt.chownSync(o, r.chown.uid, r.chown.gid), r.mode && r.mode !== v0 && Et.attempt.chmodSync(o, r.mode);
    try {
      Et.retry.renameSync(i)(o, e);
    } catch (h) {
      if (!iL(h) || h.code !== "ENAMETOOLONG")
        throw h;
      Et.retry.renameSync(i)(o, wt.truncate(e));
    }
    s(), o = null;
  } finally {
    a && Et.attempt.closeSync(a), o && wt.purge(o);
  }
}
var Wf = { exports: {} }, VE = {}, Er = {}, $s = {}, na = {}, me = {}, Mo = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
  class t {
  }
  e._CodeOrName = t, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
  class r extends t {
    constructor(E) {
      if (super(), !e.IDENTIFIER.test(E))
        throw new Error("CodeGen: name must be a valid identifier");
      this.str = E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return !1;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  e.Name = r;
  class n extends t {
    constructor(E) {
      super(), this._items = typeof E == "string" ? [E] : E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return !1;
      const E = this._items[0];
      return E === "" || E === '""';
    }
    get str() {
      var E;
      return (E = this._str) !== null && E !== void 0 ? E : this._str = this._items.reduce((O, N) => `${O}${N}`, "");
    }
    get names() {
      var E;
      return (E = this._names) !== null && E !== void 0 ? E : this._names = this._items.reduce((O, N) => (N instanceof r && (O[N.str] = (O[N.str] || 0) + 1), O), {});
    }
  }
  e._Code = n, e.nil = new n("");
  function i(m, ...E) {
    const O = [m[0]];
    let N = 0;
    for (; N < E.length; )
      a(O, E[N]), O.push(m[++N]);
    return new n(O);
  }
  e._ = i;
  const s = new n("+");
  function o(m, ...E) {
    const O = [p(m[0])];
    let N = 0;
    for (; N < E.length; )
      O.push(s), a(O, E[N]), O.push(s, p(m[++N]));
    return c(O), new n(O);
  }
  e.str = o;
  function a(m, E) {
    E instanceof n ? m.push(...E._items) : E instanceof r ? m.push(E) : m.push(f(E));
  }
  e.addCodeArg = a;
  function c(m) {
    let E = 1;
    for (; E < m.length - 1; ) {
      if (m[E] === s) {
        const O = u(m[E - 1], m[E + 1]);
        if (O !== void 0) {
          m.splice(E - 1, 3, O);
          continue;
        }
        m[E++] = "+";
      }
      E++;
    }
  }
  function u(m, E) {
    if (E === '""')
      return m;
    if (m === '""')
      return E;
    if (typeof m == "string")
      return E instanceof r || m[m.length - 1] !== '"' ? void 0 : typeof E != "string" ? `${m.slice(0, -1)}${E}"` : E[0] === '"' ? m.slice(0, -1) + E.slice(1) : void 0;
    if (typeof E == "string" && E[0] === '"' && !(m instanceof r))
      return `"${m}${E.slice(1)}`;
  }
  function l(m, E) {
    return E.emptyStr() ? m : m.emptyStr() ? E : o`${m}${E}`;
  }
  e.strConcat = l;
  function f(m) {
    return typeof m == "number" || typeof m == "boolean" || m === null ? m : p(Array.isArray(m) ? m.join(",") : m);
  }
  function h(m) {
    return new n(p(m));
  }
  e.stringify = h;
  function p(m) {
    return JSON.stringify(m).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  e.safeStringify = p;
  function v(m) {
    return typeof m == "string" && e.IDENTIFIER.test(m) ? new n(`.${m}`) : i`[${m}]`;
  }
  e.getProperty = v;
  function g(m) {
    if (typeof m == "string" && e.IDENTIFIER.test(m))
      return new n(`${m}`);
    throw new Error(`CodeGen: invalid export name: ${m}, use explicit $id name mapping`);
  }
  e.getEsmExportName = g;
  function y(m) {
    return new n(m.toString());
  }
  e.regexpCode = y;
})(Mo);
var Kf = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
  const t = Mo;
  class r extends Error {
    constructor(u) {
      super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
    }
  }
  var n;
  (function(c) {
    c[c.Started = 0] = "Started", c[c.Completed = 1] = "Completed";
  })(n || (e.UsedValueState = n = {})), e.varKinds = {
    const: new t.Name("const"),
    let: new t.Name("let"),
    var: new t.Name("var")
  };
  class i {
    constructor({ prefixes: u, parent: l } = {}) {
      this._names = {}, this._prefixes = u, this._parent = l;
    }
    toName(u) {
      return u instanceof t.Name ? u : this.name(u);
    }
    name(u) {
      return new t.Name(this._newName(u));
    }
    _newName(u) {
      const l = this._names[u] || this._nameGroup(u);
      return `${u}${l.index++}`;
    }
    _nameGroup(u) {
      var l, f;
      if (!((f = (l = this._parent) === null || l === void 0 ? void 0 : l._prefixes) === null || f === void 0) && f.has(u) || this._prefixes && !this._prefixes.has(u))
        throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
      return this._names[u] = { prefix: u, index: 0 };
    }
  }
  e.Scope = i;
  class s extends t.Name {
    constructor(u, l) {
      super(l), this.prefix = u;
    }
    setValue(u, { property: l, itemIndex: f }) {
      this.value = u, this.scopePath = (0, t._)`.${new t.Name(l)}[${f}]`;
    }
  }
  e.ValueScopeName = s;
  const o = (0, t._)`\n`;
  class a extends i {
    constructor(u) {
      super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? o : t.nil };
    }
    get() {
      return this._scope;
    }
    name(u) {
      return new s(u, this._newName(u));
    }
    value(u, l) {
      var f;
      if (l.ref === void 0)
        throw new Error("CodeGen: ref must be passed in value");
      const h = this.toName(u), { prefix: p } = h, v = (f = l.key) !== null && f !== void 0 ? f : l.ref;
      let g = this._values[p];
      if (g) {
        const E = g.get(v);
        if (E)
          return E;
      } else
        g = this._values[p] = /* @__PURE__ */ new Map();
      g.set(v, h);
      const y = this._scope[p] || (this._scope[p] = []), m = y.length;
      return y[m] = l.ref, h.setValue(l, { property: p, itemIndex: m }), h;
    }
    getValue(u, l) {
      const f = this._values[u];
      if (f)
        return f.get(l);
    }
    scopeRefs(u, l = this._values) {
      return this._reduceValues(l, (f) => {
        if (f.scopePath === void 0)
          throw new Error(`CodeGen: name "${f}" has no value`);
        return (0, t._)`${u}${f.scopePath}`;
      });
    }
    scopeCode(u = this._values, l, f) {
      return this._reduceValues(u, (h) => {
        if (h.value === void 0)
          throw new Error(`CodeGen: name "${h}" has no value`);
        return h.value.code;
      }, l, f);
    }
    _reduceValues(u, l, f = {}, h) {
      let p = t.nil;
      for (const v in u) {
        const g = u[v];
        if (!g)
          continue;
        const y = f[v] = f[v] || /* @__PURE__ */ new Map();
        g.forEach((m) => {
          if (y.has(m))
            return;
          y.set(m, n.Started);
          let E = l(m);
          if (E) {
            const O = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
            p = (0, t._)`${p}${O} ${m} = ${E};${this.opts._n}`;
          } else if (E = h == null ? void 0 : h(m))
            p = (0, t._)`${p}${E}${this.opts._n}`;
          else
            throw new r(m);
          y.set(m, n.Completed);
        });
      }
      return p;
    }
  }
  e.ValueScope = a;
})(Kf);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
  const t = Mo, r = Kf;
  var n = Mo;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return n._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return n.str;
  } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
    return n.strConcat;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return n.nil;
  } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
    return n.getProperty;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return n.stringify;
  } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
    return n.regexpCode;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return n.Name;
  } });
  var i = Kf;
  Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
    return i.Scope;
  } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
    return i.ValueScope;
  } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
    return i.ValueScopeName;
  } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
    return i.varKinds;
  } }), e.operators = {
    GT: new t._Code(">"),
    GTE: new t._Code(">="),
    LT: new t._Code("<"),
    LTE: new t._Code("<="),
    EQ: new t._Code("==="),
    NEQ: new t._Code("!=="),
    NOT: new t._Code("!"),
    OR: new t._Code("||"),
    AND: new t._Code("&&"),
    ADD: new t._Code("+")
  };
  class s {
    optimizeNodes() {
      return this;
    }
    optimizeNames(d, $) {
      return this;
    }
  }
  class o extends s {
    constructor(d, $, T) {
      super(), this.varKind = d, this.name = $, this.rhs = T;
    }
    render({ es5: d, _n: $ }) {
      const T = d ? r.varKinds.var : this.varKind, q = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
      return `${T} ${this.name}${q};` + $;
    }
    optimizeNames(d, $) {
      if (d[this.name.str])
        return this.rhs && (this.rhs = V(this.rhs, d, $)), this;
    }
    get names() {
      return this.rhs instanceof t._CodeOrName ? this.rhs.names : {};
    }
  }
  class a extends s {
    constructor(d, $, T) {
      super(), this.lhs = d, this.rhs = $, this.sideEffects = T;
    }
    render({ _n: d }) {
      return `${this.lhs} = ${this.rhs};` + d;
    }
    optimizeNames(d, $) {
      if (!(this.lhs instanceof t.Name && !d[this.lhs.str] && !this.sideEffects))
        return this.rhs = V(this.rhs, d, $), this;
    }
    get names() {
      const d = this.lhs instanceof t.Name ? {} : { ...this.lhs.names };
      return ce(d, this.rhs);
    }
  }
  class c extends a {
    constructor(d, $, T, q) {
      super(d, T, q), this.op = $;
    }
    render({ _n: d }) {
      return `${this.lhs} ${this.op}= ${this.rhs};` + d;
    }
  }
  class u extends s {
    constructor(d) {
      super(), this.label = d, this.names = {};
    }
    render({ _n: d }) {
      return `${this.label}:` + d;
    }
  }
  class l extends s {
    constructor(d) {
      super(), this.label = d, this.names = {};
    }
    render({ _n: d }) {
      return `break${this.label ? ` ${this.label}` : ""};` + d;
    }
  }
  class f extends s {
    constructor(d) {
      super(), this.error = d;
    }
    render({ _n: d }) {
      return `throw ${this.error};` + d;
    }
    get names() {
      return this.error.names;
    }
  }
  class h extends s {
    constructor(d) {
      super(), this.code = d;
    }
    render({ _n: d }) {
      return `${this.code};` + d;
    }
    optimizeNodes() {
      return `${this.code}` ? this : void 0;
    }
    optimizeNames(d, $) {
      return this.code = V(this.code, d, $), this;
    }
    get names() {
      return this.code instanceof t._CodeOrName ? this.code.names : {};
    }
  }
  class p extends s {
    constructor(d = []) {
      super(), this.nodes = d;
    }
    render(d) {
      return this.nodes.reduce(($, T) => $ + T.render(d), "");
    }
    optimizeNodes() {
      const { nodes: d } = this;
      let $ = d.length;
      for (; $--; ) {
        const T = d[$].optimizeNodes();
        Array.isArray(T) ? d.splice($, 1, ...T) : T ? d[$] = T : d.splice($, 1);
      }
      return d.length > 0 ? this : void 0;
    }
    optimizeNames(d, $) {
      const { nodes: T } = this;
      let q = T.length;
      for (; q--; ) {
        const x = T[q];
        x.optimizeNames(d, $) || (B(d, x.names), T.splice(q, 1));
      }
      return T.length > 0 ? this : void 0;
    }
    get names() {
      return this.nodes.reduce((d, $) => X(d, $.names), {});
    }
  }
  class v extends p {
    render(d) {
      return "{" + d._n + super.render(d) + "}" + d._n;
    }
  }
  class g extends p {
  }
  class y extends v {
  }
  y.kind = "else";
  class m extends v {
    constructor(d, $) {
      super($), this.condition = d;
    }
    render(d) {
      let $ = `if(${this.condition})` + super.render(d);
      return this.else && ($ += "else " + this.else.render(d)), $;
    }
    optimizeNodes() {
      super.optimizeNodes();
      const d = this.condition;
      if (d === !0)
        return this.nodes;
      let $ = this.else;
      if ($) {
        const T = $.optimizeNodes();
        $ = this.else = Array.isArray(T) ? new y(T) : T;
      }
      if ($)
        return d === !1 ? $ instanceof m ? $ : $.nodes : this.nodes.length ? this : new m(Y(d), $ instanceof m ? [$] : $.nodes);
      if (!(d === !1 || !this.nodes.length))
        return this;
    }
    optimizeNames(d, $) {
      var T;
      if (this.else = (T = this.else) === null || T === void 0 ? void 0 : T.optimizeNames(d, $), !!(super.optimizeNames(d, $) || this.else))
        return this.condition = V(this.condition, d, $), this;
    }
    get names() {
      const d = super.names;
      return ce(d, this.condition), this.else && X(d, this.else.names), d;
    }
  }
  m.kind = "if";
  class E extends v {
  }
  E.kind = "for";
  class O extends E {
    constructor(d) {
      super(), this.iteration = d;
    }
    render(d) {
      return `for(${this.iteration})` + super.render(d);
    }
    optimizeNames(d, $) {
      if (super.optimizeNames(d, $))
        return this.iteration = V(this.iteration, d, $), this;
    }
    get names() {
      return X(super.names, this.iteration.names);
    }
  }
  class N extends E {
    constructor(d, $, T, q) {
      super(), this.varKind = d, this.name = $, this.from = T, this.to = q;
    }
    render(d) {
      const $ = d.es5 ? r.varKinds.var : this.varKind, { name: T, from: q, to: x } = this;
      return `for(${$} ${T}=${q}; ${T}<${x}; ${T}++)` + super.render(d);
    }
    get names() {
      const d = ce(super.names, this.from);
      return ce(d, this.to);
    }
  }
  class C extends E {
    constructor(d, $, T, q) {
      super(), this.loop = d, this.varKind = $, this.name = T, this.iterable = q;
    }
    render(d) {
      return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(d);
    }
    optimizeNames(d, $) {
      if (super.optimizeNames(d, $))
        return this.iterable = V(this.iterable, d, $), this;
    }
    get names() {
      return X(super.names, this.iterable.names);
    }
  }
  class z extends v {
    constructor(d, $, T) {
      super(), this.name = d, this.args = $, this.async = T;
    }
    render(d) {
      return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(d);
    }
  }
  z.kind = "func";
  class J extends p {
    render(d) {
      return "return " + super.render(d);
    }
  }
  J.kind = "return";
  class le extends v {
    render(d) {
      let $ = "try" + super.render(d);
      return this.catch && ($ += this.catch.render(d)), this.finally && ($ += this.finally.render(d)), $;
    }
    optimizeNodes() {
      var d, $;
      return super.optimizeNodes(), (d = this.catch) === null || d === void 0 || d.optimizeNodes(), ($ = this.finally) === null || $ === void 0 || $.optimizeNodes(), this;
    }
    optimizeNames(d, $) {
      var T, q;
      return super.optimizeNames(d, $), (T = this.catch) === null || T === void 0 || T.optimizeNames(d, $), (q = this.finally) === null || q === void 0 || q.optimizeNames(d, $), this;
    }
    get names() {
      const d = super.names;
      return this.catch && X(d, this.catch.names), this.finally && X(d, this.finally.names), d;
    }
  }
  class Q extends v {
    constructor(d) {
      super(), this.error = d;
    }
    render(d) {
      return `catch(${this.error})` + super.render(d);
    }
  }
  Q.kind = "catch";
  class I extends v {
    render(d) {
      return "finally" + super.render(d);
    }
  }
  I.kind = "finally";
  class W {
    constructor(d, $ = {}) {
      this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...$, _n: $.lines ? `
` : "" }, this._extScope = d, this._scope = new r.Scope({ parent: d }), this._nodes = [new g()];
    }
    toString() {
      return this._root.render(this.opts);
    }
    // returns unique name in the internal scope
    name(d) {
      return this._scope.name(d);
    }
    // reserves unique name in the external scope
    scopeName(d) {
      return this._extScope.name(d);
    }
    // reserves unique name in the external scope and assigns value to it
    scopeValue(d, $) {
      const T = this._extScope.value(d, $);
      return (this._values[T.prefix] || (this._values[T.prefix] = /* @__PURE__ */ new Set())).add(T), T;
    }
    getScopeValue(d, $) {
      return this._extScope.getValue(d, $);
    }
    // return code that assigns values in the external scope to the names that are used internally
    // (same names that were returned by gen.scopeName or gen.scopeValue)
    scopeRefs(d) {
      return this._extScope.scopeRefs(d, this._values);
    }
    scopeCode() {
      return this._extScope.scopeCode(this._values);
    }
    _def(d, $, T, q) {
      const x = this._scope.toName($);
      return T !== void 0 && q && (this._constants[x.str] = T), this._leafNode(new o(d, x, T)), x;
    }
    // `const` declaration (`var` in es5 mode)
    const(d, $, T) {
      return this._def(r.varKinds.const, d, $, T);
    }
    // `let` declaration with optional assignment (`var` in es5 mode)
    let(d, $, T) {
      return this._def(r.varKinds.let, d, $, T);
    }
    // `var` declaration with optional assignment
    var(d, $, T) {
      return this._def(r.varKinds.var, d, $, T);
    }
    // assignment code
    assign(d, $, T) {
      return this._leafNode(new a(d, $, T));
    }
    // `+=` code
    add(d, $) {
      return this._leafNode(new c(d, e.operators.ADD, $));
    }
    // appends passed SafeExpr to code or executes Block
    code(d) {
      return typeof d == "function" ? d() : d !== t.nil && this._leafNode(new h(d)), this;
    }
    // returns code for object literal for the passed argument list of key-value pairs
    object(...d) {
      const $ = ["{"];
      for (const [T, q] of d)
        $.length > 1 && $.push(","), $.push(T), (T !== q || this.opts.es5) && ($.push(":"), (0, t.addCodeArg)($, q));
      return $.push("}"), new t._Code($);
    }
    // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
    if(d, $, T) {
      if (this._blockNode(new m(d)), $ && T)
        this.code($).else().code(T).endIf();
      else if ($)
        this.code($).endIf();
      else if (T)
        throw new Error('CodeGen: "else" body without "then" body');
      return this;
    }
    // `else if` clause - invalid without `if` or after `else` clauses
    elseIf(d) {
      return this._elseNode(new m(d));
    }
    // `else` clause - only valid after `if` or `else if` clauses
    else() {
      return this._elseNode(new y());
    }
    // end `if` statement (needed if gen.if was used only with condition)
    endIf() {
      return this._endBlockNode(m, y);
    }
    _for(d, $) {
      return this._blockNode(d), $ && this.code($).endFor(), this;
    }
    // a generic `for` clause (or statement if `forBody` is passed)
    for(d, $) {
      return this._for(new O(d), $);
    }
    // `for` statement for a range of values
    forRange(d, $, T, q, x = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
      const ee = this._scope.toName(d);
      return this._for(new N(x, ee, $, T), () => q(ee));
    }
    // `for-of` statement (in es5 mode replace with a normal for loop)
    forOf(d, $, T, q = r.varKinds.const) {
      const x = this._scope.toName(d);
      if (this.opts.es5) {
        const ee = $ instanceof t.Name ? $ : this.var("_arr", $);
        return this.forRange("_i", 0, (0, t._)`${ee}.length`, (re) => {
          this.var(x, (0, t._)`${ee}[${re}]`), T(x);
        });
      }
      return this._for(new C("of", q, x, $), () => T(x));
    }
    // `for-in` statement.
    // With option `ownProperties` replaced with a `for-of` loop for object keys
    forIn(d, $, T, q = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
      if (this.opts.ownProperties)
        return this.forOf(d, (0, t._)`Object.keys(${$})`, T);
      const x = this._scope.toName(d);
      return this._for(new C("in", q, x, $), () => T(x));
    }
    // end `for` loop
    endFor() {
      return this._endBlockNode(E);
    }
    // `label` statement
    label(d) {
      return this._leafNode(new u(d));
    }
    // `break` statement
    break(d) {
      return this._leafNode(new l(d));
    }
    // `return` statement
    return(d) {
      const $ = new J();
      if (this._blockNode($), this.code(d), $.nodes.length !== 1)
        throw new Error('CodeGen: "return" should have one node');
      return this._endBlockNode(J);
    }
    // `try` statement
    try(d, $, T) {
      if (!$ && !T)
        throw new Error('CodeGen: "try" without "catch" and "finally"');
      const q = new le();
      if (this._blockNode(q), this.code(d), $) {
        const x = this.name("e");
        this._currNode = q.catch = new Q(x), $(x);
      }
      return T && (this._currNode = q.finally = new I(), this.code(T)), this._endBlockNode(Q, I);
    }
    // `throw` statement
    throw(d) {
      return this._leafNode(new f(d));
    }
    // start self-balancing block
    block(d, $) {
      return this._blockStarts.push(this._nodes.length), d && this.code(d).endBlock($), this;
    }
    // end the current self-balancing block
    endBlock(d) {
      const $ = this._blockStarts.pop();
      if ($ === void 0)
        throw new Error("CodeGen: not in self-balancing block");
      const T = this._nodes.length - $;
      if (T < 0 || d !== void 0 && T !== d)
        throw new Error(`CodeGen: wrong number of nodes: ${T} vs ${d} expected`);
      return this._nodes.length = $, this;
    }
    // `function` heading (or definition if funcBody is passed)
    func(d, $ = t.nil, T, q) {
      return this._blockNode(new z(d, $, T)), q && this.code(q).endFunc(), this;
    }
    // end function definition
    endFunc() {
      return this._endBlockNode(z);
    }
    optimize(d = 1) {
      for (; d-- > 0; )
        this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
    }
    _leafNode(d) {
      return this._currNode.nodes.push(d), this;
    }
    _blockNode(d) {
      this._currNode.nodes.push(d), this._nodes.push(d);
    }
    _endBlockNode(d, $) {
      const T = this._currNode;
      if (T instanceof d || $ && T instanceof $)
        return this._nodes.pop(), this;
      throw new Error(`CodeGen: not in block "${$ ? `${d.kind}/${$.kind}` : d.kind}"`);
    }
    _elseNode(d) {
      const $ = this._currNode;
      if (!($ instanceof m))
        throw new Error('CodeGen: "else" without "if"');
      return this._currNode = $.else = d, this;
    }
    get _root() {
      return this._nodes[0];
    }
    get _currNode() {
      const d = this._nodes;
      return d[d.length - 1];
    }
    set _currNode(d) {
      const $ = this._nodes;
      $[$.length - 1] = d;
    }
  }
  e.CodeGen = W;
  function X(w, d) {
    for (const $ in d)
      w[$] = (w[$] || 0) + (d[$] || 0);
    return w;
  }
  function ce(w, d) {
    return d instanceof t._CodeOrName ? X(w, d.names) : w;
  }
  function V(w, d, $) {
    if (w instanceof t.Name)
      return T(w);
    if (!q(w))
      return w;
    return new t._Code(w._items.reduce((x, ee) => (ee instanceof t.Name && (ee = T(ee)), ee instanceof t._Code ? x.push(...ee._items) : x.push(ee), x), []));
    function T(x) {
      const ee = $[x.str];
      return ee === void 0 || d[x.str] !== 1 ? x : (delete d[x.str], ee);
    }
    function q(x) {
      return x instanceof t._Code && x._items.some((ee) => ee instanceof t.Name && d[ee.str] === 1 && $[ee.str] !== void 0);
    }
  }
  function B(w, d) {
    for (const $ in d)
      w[$] = (w[$] || 0) - (d[$] || 0);
  }
  function Y(w) {
    return typeof w == "boolean" || typeof w == "number" || w === null ? !w : (0, t._)`!${P(w)}`;
  }
  e.not = Y;
  const k = b(e.operators.AND);
  function j(...w) {
    return w.reduce(k);
  }
  e.and = j;
  const M = b(e.operators.OR);
  function R(...w) {
    return w.reduce(M);
  }
  e.or = R;
  function b(w) {
    return (d, $) => d === t.nil ? $ : $ === t.nil ? d : (0, t._)`${P(d)} ${w} ${P($)}`;
  }
  function P(w) {
    return w instanceof t.Name ? w : (0, t._)`(${w})`;
  }
})(me);
var Z = {};
Object.defineProperty(Z, "__esModule", { value: !0 });
Z.checkStrictMode = Z.getErrorPath = Z.Type = Z.useFunc = Z.setEvaluated = Z.evaluatedPropsToName = Z.mergeEvaluated = Z.eachItem = Z.unescapeJsonPointer = Z.escapeJsonPointer = Z.escapeFragment = Z.unescapeFragment = Z.schemaRefOrVal = Z.schemaHasRulesButRef = Z.schemaHasRules = Z.checkUnknownRules = Z.alwaysValidSchema = Z.toHash = void 0;
const Oe = me, lL = Mo;
function uL(e) {
  const t = {};
  for (const r of e)
    t[r] = !0;
  return t;
}
Z.toHash = uL;
function fL(e, t) {
  return typeof t == "boolean" ? t : Object.keys(t).length === 0 ? !0 : (qE(e, t), !BE(t, e.self.RULES.all));
}
Z.alwaysValidSchema = fL;
function qE(e, t = e.schema) {
  const { opts: r, self: n } = e;
  if (!r.strictSchema || typeof t == "boolean")
    return;
  const i = n.RULES.keywords;
  for (const s in t)
    i[s] || zE(e, `unknown keyword: "${s}"`);
}
Z.checkUnknownRules = qE;
function BE(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t[r])
      return !0;
  return !1;
}
Z.schemaHasRules = BE;
function dL(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (r !== "$ref" && t.all[r])
      return !0;
  return !1;
}
Z.schemaHasRulesButRef = dL;
function hL({ topSchemaRef: e, schemaPath: t }, r, n, i) {
  if (!i) {
    if (typeof r == "number" || typeof r == "boolean")
      return r;
    if (typeof r == "string")
      return (0, Oe._)`${r}`;
  }
  return (0, Oe._)`${e}${t}${(0, Oe.getProperty)(n)}`;
}
Z.schemaRefOrVal = hL;
function pL(e) {
  return HE(decodeURIComponent(e));
}
Z.unescapeFragment = pL;
function mL(e) {
  return encodeURIComponent(_h(e));
}
Z.escapeFragment = mL;
function _h(e) {
  return typeof e == "number" ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
Z.escapeJsonPointer = _h;
function HE(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
Z.unescapeJsonPointer = HE;
function gL(e, t) {
  if (Array.isArray(e))
    for (const r of e)
      t(r);
  else
    t(e);
}
Z.eachItem = gL;
function w0({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: n }) {
  return (i, s, o, a) => {
    const c = o === void 0 ? s : o instanceof Oe.Name ? (s instanceof Oe.Name ? e(i, s, o) : t(i, s, o), o) : s instanceof Oe.Name ? (t(i, o, s), s) : r(s, o);
    return a === Oe.Name && !(c instanceof Oe.Name) ? n(i, c) : c;
  };
}
Z.mergeEvaluated = {
  props: w0({
    mergeNames: (e, t, r) => e.if((0, Oe._)`${r} !== true && ${t} !== undefined`, () => {
      e.if((0, Oe._)`${t} === true`, () => e.assign(r, !0), () => e.assign(r, (0, Oe._)`${r} || {}`).code((0, Oe._)`Object.assign(${r}, ${t})`));
    }),
    mergeToName: (e, t, r) => e.if((0, Oe._)`${r} !== true`, () => {
      t === !0 ? e.assign(r, !0) : (e.assign(r, (0, Oe._)`${r} || {}`), Eh(e, r, t));
    }),
    mergeValues: (e, t) => e === !0 ? !0 : { ...e, ...t },
    resultToName: GE
  }),
  items: w0({
    mergeNames: (e, t, r) => e.if((0, Oe._)`${r} !== true && ${t} !== undefined`, () => e.assign(r, (0, Oe._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
    mergeToName: (e, t, r) => e.if((0, Oe._)`${r} !== true`, () => e.assign(r, t === !0 ? !0 : (0, Oe._)`${r} > ${t} ? ${r} : ${t}`)),
    mergeValues: (e, t) => e === !0 ? !0 : Math.max(e, t),
    resultToName: (e, t) => e.var("items", t)
  })
};
function GE(e, t) {
  if (t === !0)
    return e.var("props", !0);
  const r = e.var("props", (0, Oe._)`{}`);
  return t !== void 0 && Eh(e, r, t), r;
}
Z.evaluatedPropsToName = GE;
function Eh(e, t, r) {
  Object.keys(r).forEach((n) => e.assign((0, Oe._)`${t}${(0, Oe.getProperty)(n)}`, !0));
}
Z.setEvaluated = Eh;
const b0 = {};
function yL(e, t) {
  return e.scopeValue("func", {
    ref: t,
    code: b0[t.code] || (b0[t.code] = new lL._Code(t.code))
  });
}
Z.useFunc = yL;
var Yf;
(function(e) {
  e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
})(Yf || (Z.Type = Yf = {}));
function $L(e, t, r) {
  if (e instanceof Oe.Name) {
    const n = t === Yf.Num;
    return r ? n ? (0, Oe._)`"[" + ${e} + "]"` : (0, Oe._)`"['" + ${e} + "']"` : n ? (0, Oe._)`"/" + ${e}` : (0, Oe._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
  }
  return r ? (0, Oe.getProperty)(e).toString() : "/" + _h(e);
}
Z.getErrorPath = $L;
function zE(e, t, r = e.opts.strictSchema) {
  if (r) {
    if (t = `strict mode: ${t}`, r === !0)
      throw new Error(t);
    e.self.logger.warn(t);
  }
}
Z.checkStrictMode = zE;
var er = {};
Object.defineProperty(er, "__esModule", { value: !0 });
const yt = me, vL = {
  // validation function arguments
  data: new yt.Name("data"),
  // data passed to validation function
  // args passed from referencing schema
  valCxt: new yt.Name("valCxt"),
  // validation/data context - should not be used directly, it is destructured to the names below
  instancePath: new yt.Name("instancePath"),
  parentData: new yt.Name("parentData"),
  parentDataProperty: new yt.Name("parentDataProperty"),
  rootData: new yt.Name("rootData"),
  // root data - same as the data passed to the first/top validation function
  dynamicAnchors: new yt.Name("dynamicAnchors"),
  // used to support recursiveRef and dynamicRef
  // function scoped variables
  vErrors: new yt.Name("vErrors"),
  // null or array of validation errors
  errors: new yt.Name("errors"),
  // counter of validation errors
  this: new yt.Name("this"),
  // "globals"
  self: new yt.Name("self"),
  scope: new yt.Name("scope"),
  // JTD serialize/parse name for JSON string and position
  json: new yt.Name("json"),
  jsonPos: new yt.Name("jsonPos"),
  jsonLen: new yt.Name("jsonLen"),
  jsonPart: new yt.Name("jsonPart")
};
er.default = vL;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
  const t = me, r = Z, n = er;
  e.keywordError = {
    message: ({ keyword: y }) => (0, t.str)`must pass "${y}" keyword validation`
  }, e.keyword$DataError = {
    message: ({ keyword: y, schemaType: m }) => m ? (0, t.str)`"${y}" keyword must be ${m} ($data)` : (0, t.str)`"${y}" keyword is invalid ($data)`
  };
  function i(y, m = e.keywordError, E, O) {
    const { it: N } = y, { gen: C, compositeRule: z, allErrors: J } = N, le = f(y, m, E);
    O ?? (z || J) ? c(C, le) : u(N, (0, t._)`[${le}]`);
  }
  e.reportError = i;
  function s(y, m = e.keywordError, E) {
    const { it: O } = y, { gen: N, compositeRule: C, allErrors: z } = O, J = f(y, m, E);
    c(N, J), C || z || u(O, n.default.vErrors);
  }
  e.reportExtraError = s;
  function o(y, m) {
    y.assign(n.default.errors, m), y.if((0, t._)`${n.default.vErrors} !== null`, () => y.if(m, () => y.assign((0, t._)`${n.default.vErrors}.length`, m), () => y.assign(n.default.vErrors, null)));
  }
  e.resetErrorsCount = o;
  function a({ gen: y, keyword: m, schemaValue: E, data: O, errsCount: N, it: C }) {
    if (N === void 0)
      throw new Error("ajv implementation error");
    const z = y.name("err");
    y.forRange("i", N, n.default.errors, (J) => {
      y.const(z, (0, t._)`${n.default.vErrors}[${J}]`), y.if((0, t._)`${z}.instancePath === undefined`, () => y.assign((0, t._)`${z}.instancePath`, (0, t.strConcat)(n.default.instancePath, C.errorPath))), y.assign((0, t._)`${z}.schemaPath`, (0, t.str)`${C.errSchemaPath}/${m}`), C.opts.verbose && (y.assign((0, t._)`${z}.schema`, E), y.assign((0, t._)`${z}.data`, O));
    });
  }
  e.extendErrors = a;
  function c(y, m) {
    const E = y.const("err", m);
    y.if((0, t._)`${n.default.vErrors} === null`, () => y.assign(n.default.vErrors, (0, t._)`[${E}]`), (0, t._)`${n.default.vErrors}.push(${E})`), y.code((0, t._)`${n.default.errors}++`);
  }
  function u(y, m) {
    const { gen: E, validateName: O, schemaEnv: N } = y;
    N.$async ? E.throw((0, t._)`new ${y.ValidationError}(${m})`) : (E.assign((0, t._)`${O}.errors`, m), E.return(!1));
  }
  const l = {
    keyword: new t.Name("keyword"),
    schemaPath: new t.Name("schemaPath"),
    // also used in JTD errors
    params: new t.Name("params"),
    propertyName: new t.Name("propertyName"),
    message: new t.Name("message"),
    schema: new t.Name("schema"),
    parentSchema: new t.Name("parentSchema")
  };
  function f(y, m, E) {
    const { createErrors: O } = y.it;
    return O === !1 ? (0, t._)`{}` : h(y, m, E);
  }
  function h(y, m, E = {}) {
    const { gen: O, it: N } = y, C = [
      p(N, E),
      v(y, E)
    ];
    return g(y, m, C), O.object(...C);
  }
  function p({ errorPath: y }, { instancePath: m }) {
    const E = m ? (0, t.str)`${y}${(0, r.getErrorPath)(m, r.Type.Str)}` : y;
    return [n.default.instancePath, (0, t.strConcat)(n.default.instancePath, E)];
  }
  function v({ keyword: y, it: { errSchemaPath: m } }, { schemaPath: E, parentSchema: O }) {
    let N = O ? m : (0, t.str)`${m}/${y}`;
    return E && (N = (0, t.str)`${N}${(0, r.getErrorPath)(E, r.Type.Str)}`), [l.schemaPath, N];
  }
  function g(y, { params: m, message: E }, O) {
    const { keyword: N, data: C, schemaValue: z, it: J } = y, { opts: le, propertyName: Q, topSchemaRef: I, schemaPath: W } = J;
    O.push([l.keyword, N], [l.params, typeof m == "function" ? m(y) : m || (0, t._)`{}`]), le.messages && O.push([l.message, typeof E == "function" ? E(y) : E]), le.verbose && O.push([l.schema, z], [l.parentSchema, (0, t._)`${I}${W}`], [n.default.data, C]), Q && O.push([l.propertyName, Q]);
  }
})(na);
Object.defineProperty($s, "__esModule", { value: !0 });
$s.boolOrEmptySchema = $s.topBoolOrEmptySchema = void 0;
const _L = na, EL = me, wL = er, bL = {
  message: "boolean schema is false"
};
function SL(e) {
  const { gen: t, schema: r, validateName: n } = e;
  r === !1 ? WE(e, !1) : typeof r == "object" && r.$async === !0 ? t.return(wL.default.data) : (t.assign((0, EL._)`${n}.errors`, null), t.return(!0));
}
$s.topBoolOrEmptySchema = SL;
function PL(e, t) {
  const { gen: r, schema: n } = e;
  n === !1 ? (r.var(t, !1), WE(e)) : r.var(t, !0);
}
$s.boolOrEmptySchema = PL;
function WE(e, t) {
  const { gen: r, data: n } = e, i = {
    gen: r,
    keyword: "false schema",
    data: n,
    schema: !1,
    schemaCode: !1,
    schemaValue: !1,
    params: {},
    it: e
  };
  (0, _L.reportError)(i, bL, void 0, t);
}
var Xe = {}, $i = {};
Object.defineProperty($i, "__esModule", { value: !0 });
$i.getRules = $i.isJSONType = void 0;
const TL = ["string", "number", "integer", "boolean", "null", "object", "array"], AL = new Set(TL);
function OL(e) {
  return typeof e == "string" && AL.has(e);
}
$i.isJSONType = OL;
function RL() {
  const e = {
    number: { type: "number", rules: [] },
    string: { type: "string", rules: [] },
    array: { type: "array", rules: [] },
    object: { type: "object", rules: [] }
  };
  return {
    types: { ...e, integer: !0, boolean: !0, null: !0 },
    rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
    post: { rules: [] },
    all: {},
    keywords: {}
  };
}
$i.getRules = RL;
var en = {};
Object.defineProperty(en, "__esModule", { value: !0 });
en.shouldUseRule = en.shouldUseGroup = en.schemaHasRulesForType = void 0;
function NL({ schema: e, self: t }, r) {
  const n = t.RULES.types[r];
  return n && n !== !0 && KE(e, n);
}
en.schemaHasRulesForType = NL;
function KE(e, t) {
  return t.rules.some((r) => YE(e, r));
}
en.shouldUseGroup = KE;
function YE(e, t) {
  var r;
  return e[t.keyword] !== void 0 || ((r = t.definition.implements) === null || r === void 0 ? void 0 : r.some((n) => e[n] !== void 0));
}
en.shouldUseRule = YE;
Object.defineProperty(Xe, "__esModule", { value: !0 });
Xe.reportTypeError = Xe.checkDataTypes = Xe.checkDataType = Xe.coerceAndCheckDataType = Xe.getJSONTypes = Xe.getSchemaTypes = Xe.DataType = void 0;
const IL = $i, CL = en, DL = na, $e = me, XE = Z;
var os;
(function(e) {
  e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
})(os || (Xe.DataType = os = {}));
function kL(e) {
  const t = JE(e.type);
  if (t.includes("null")) {
    if (e.nullable === !1)
      throw new Error("type: null contradicts nullable: false");
  } else {
    if (!t.length && e.nullable !== void 0)
      throw new Error('"nullable" cannot be used without "type"');
    e.nullable === !0 && t.push("null");
  }
  return t;
}
Xe.getSchemaTypes = kL;
function JE(e) {
  const t = Array.isArray(e) ? e : e ? [e] : [];
  if (t.every(IL.isJSONType))
    return t;
  throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
}
Xe.getJSONTypes = JE;
function FL(e, t) {
  const { gen: r, data: n, opts: i } = e, s = LL(t, i.coerceTypes), o = t.length > 0 && !(s.length === 0 && t.length === 1 && (0, CL.schemaHasRulesForType)(e, t[0]));
  if (o) {
    const a = wh(t, n, i.strictNumbers, os.Wrong);
    r.if(a, () => {
      s.length ? jL(e, t, s) : bh(e);
    });
  }
  return o;
}
Xe.coerceAndCheckDataType = FL;
const QE = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
function LL(e, t) {
  return t ? e.filter((r) => QE.has(r) || t === "array" && r === "array") : [];
}
function jL(e, t, r) {
  const { gen: n, data: i, opts: s } = e, o = n.let("dataType", (0, $e._)`typeof ${i}`), a = n.let("coerced", (0, $e._)`undefined`);
  s.coerceTypes === "array" && n.if((0, $e._)`${o} == 'object' && Array.isArray(${i}) && ${i}.length == 1`, () => n.assign(i, (0, $e._)`${i}[0]`).assign(o, (0, $e._)`typeof ${i}`).if(wh(t, i, s.strictNumbers), () => n.assign(a, i))), n.if((0, $e._)`${a} !== undefined`);
  for (const u of r)
    (QE.has(u) || u === "array" && s.coerceTypes === "array") && c(u);
  n.else(), bh(e), n.endIf(), n.if((0, $e._)`${a} !== undefined`, () => {
    n.assign(i, a), UL(e, a);
  });
  function c(u) {
    switch (u) {
      case "string":
        n.elseIf((0, $e._)`${o} == "number" || ${o} == "boolean"`).assign(a, (0, $e._)`"" + ${i}`).elseIf((0, $e._)`${i} === null`).assign(a, (0, $e._)`""`);
        return;
      case "number":
        n.elseIf((0, $e._)`${o} == "boolean" || ${i} === null
              || (${o} == "string" && ${i} && ${i} == +${i})`).assign(a, (0, $e._)`+${i}`);
        return;
      case "integer":
        n.elseIf((0, $e._)`${o} === "boolean" || ${i} === null
              || (${o} === "string" && ${i} && ${i} == +${i} && !(${i} % 1))`).assign(a, (0, $e._)`+${i}`);
        return;
      case "boolean":
        n.elseIf((0, $e._)`${i} === "false" || ${i} === 0 || ${i} === null`).assign(a, !1).elseIf((0, $e._)`${i} === "true" || ${i} === 1`).assign(a, !0);
        return;
      case "null":
        n.elseIf((0, $e._)`${i} === "" || ${i} === 0 || ${i} === false`), n.assign(a, null);
        return;
      case "array":
        n.elseIf((0, $e._)`${o} === "string" || ${o} === "number"
              || ${o} === "boolean" || ${i} === null`).assign(a, (0, $e._)`[${i}]`);
    }
  }
}
function UL({ gen: e, parentData: t, parentDataProperty: r }, n) {
  e.if((0, $e._)`${t} !== undefined`, () => e.assign((0, $e._)`${t}[${r}]`, n));
}
function Xf(e, t, r, n = os.Correct) {
  const i = n === os.Correct ? $e.operators.EQ : $e.operators.NEQ;
  let s;
  switch (e) {
    case "null":
      return (0, $e._)`${t} ${i} null`;
    case "array":
      s = (0, $e._)`Array.isArray(${t})`;
      break;
    case "object":
      s = (0, $e._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
      break;
    case "integer":
      s = o((0, $e._)`!(${t} % 1) && !isNaN(${t})`);
      break;
    case "number":
      s = o();
      break;
    default:
      return (0, $e._)`typeof ${t} ${i} ${e}`;
  }
  return n === os.Correct ? s : (0, $e.not)(s);
  function o(a = $e.nil) {
    return (0, $e.and)((0, $e._)`typeof ${t} == "number"`, a, r ? (0, $e._)`isFinite(${t})` : $e.nil);
  }
}
Xe.checkDataType = Xf;
function wh(e, t, r, n) {
  if (e.length === 1)
    return Xf(e[0], t, r, n);
  let i;
  const s = (0, XE.toHash)(e);
  if (s.array && s.object) {
    const o = (0, $e._)`typeof ${t} != "object"`;
    i = s.null ? o : (0, $e._)`!${t} || ${o}`, delete s.null, delete s.array, delete s.object;
  } else
    i = $e.nil;
  s.number && delete s.integer;
  for (const o in s)
    i = (0, $e.and)(i, Xf(o, t, r, n));
  return i;
}
Xe.checkDataTypes = wh;
const ML = {
  message: ({ schema: e }) => `must be ${e}`,
  params: ({ schema: e, schemaValue: t }) => typeof e == "string" ? (0, $e._)`{type: ${e}}` : (0, $e._)`{type: ${t}}`
};
function bh(e) {
  const t = xL(e);
  (0, DL.reportError)(t, ML);
}
Xe.reportTypeError = bh;
function xL(e) {
  const { gen: t, data: r, schema: n } = e, i = (0, XE.schemaRefOrVal)(e, n, "type");
  return {
    gen: t,
    keyword: "type",
    data: r,
    schema: n.type,
    schemaCode: i,
    schemaValue: i,
    parentSchema: n,
    params: {},
    it: e
  };
}
var vl = {};
Object.defineProperty(vl, "__esModule", { value: !0 });
vl.assignDefaults = void 0;
const Fi = me, VL = Z;
function qL(e, t) {
  const { properties: r, items: n } = e.schema;
  if (t === "object" && r)
    for (const i in r)
      S0(e, i, r[i].default);
  else t === "array" && Array.isArray(n) && n.forEach((i, s) => S0(e, s, i.default));
}
vl.assignDefaults = qL;
function S0(e, t, r) {
  const { gen: n, compositeRule: i, data: s, opts: o } = e;
  if (r === void 0)
    return;
  const a = (0, Fi._)`${s}${(0, Fi.getProperty)(t)}`;
  if (i) {
    (0, VL.checkStrictMode)(e, `default is ignored for: ${a}`);
    return;
  }
  let c = (0, Fi._)`${a} === undefined`;
  o.useDefaults === "empty" && (c = (0, Fi._)`${c} || ${a} === null || ${a} === ""`), n.if(c, (0, Fi._)`${a} = ${(0, Fi.stringify)(r)}`);
}
var jr = {}, Ee = {};
Object.defineProperty(Ee, "__esModule", { value: !0 });
Ee.validateUnion = Ee.validateArray = Ee.usePattern = Ee.callValidateCode = Ee.schemaProperties = Ee.allSchemaProperties = Ee.noPropertyInData = Ee.propertyInData = Ee.isOwnProperty = Ee.hasPropFunc = Ee.reportMissingProp = Ee.checkMissingProp = Ee.checkReportMissingProp = void 0;
const Le = me, Sh = Z, gn = er, BL = Z;
function HL(e, t) {
  const { gen: r, data: n, it: i } = e;
  r.if(Th(r, n, t, i.opts.ownProperties), () => {
    e.setParams({ missingProperty: (0, Le._)`${t}` }, !0), e.error();
  });
}
Ee.checkReportMissingProp = HL;
function GL({ gen: e, data: t, it: { opts: r } }, n, i) {
  return (0, Le.or)(...n.map((s) => (0, Le.and)(Th(e, t, s, r.ownProperties), (0, Le._)`${i} = ${s}`)));
}
Ee.checkMissingProp = GL;
function zL(e, t) {
  e.setParams({ missingProperty: t }, !0), e.error();
}
Ee.reportMissingProp = zL;
function ZE(e) {
  return e.scopeValue("func", {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    ref: Object.prototype.hasOwnProperty,
    code: (0, Le._)`Object.prototype.hasOwnProperty`
  });
}
Ee.hasPropFunc = ZE;
function Ph(e, t, r) {
  return (0, Le._)`${ZE(e)}.call(${t}, ${r})`;
}
Ee.isOwnProperty = Ph;
function WL(e, t, r, n) {
  const i = (0, Le._)`${t}${(0, Le.getProperty)(r)} !== undefined`;
  return n ? (0, Le._)`${i} && ${Ph(e, t, r)}` : i;
}
Ee.propertyInData = WL;
function Th(e, t, r, n) {
  const i = (0, Le._)`${t}${(0, Le.getProperty)(r)} === undefined`;
  return n ? (0, Le.or)(i, (0, Le.not)(Ph(e, t, r))) : i;
}
Ee.noPropertyInData = Th;
function ew(e) {
  return e ? Object.keys(e).filter((t) => t !== "__proto__") : [];
}
Ee.allSchemaProperties = ew;
function KL(e, t) {
  return ew(t).filter((r) => !(0, Sh.alwaysValidSchema)(e, t[r]));
}
Ee.schemaProperties = KL;
function YL({ schemaCode: e, data: t, it: { gen: r, topSchemaRef: n, schemaPath: i, errorPath: s }, it: o }, a, c, u) {
  const l = u ? (0, Le._)`${e}, ${t}, ${n}${i}` : t, f = [
    [gn.default.instancePath, (0, Le.strConcat)(gn.default.instancePath, s)],
    [gn.default.parentData, o.parentData],
    [gn.default.parentDataProperty, o.parentDataProperty],
    [gn.default.rootData, gn.default.rootData]
  ];
  o.opts.dynamicRef && f.push([gn.default.dynamicAnchors, gn.default.dynamicAnchors]);
  const h = (0, Le._)`${l}, ${r.object(...f)}`;
  return c !== Le.nil ? (0, Le._)`${a}.call(${c}, ${h})` : (0, Le._)`${a}(${h})`;
}
Ee.callValidateCode = YL;
const XL = (0, Le._)`new RegExp`;
function JL({ gen: e, it: { opts: t } }, r) {
  const n = t.unicodeRegExp ? "u" : "", { regExp: i } = t.code, s = i(r, n);
  return e.scopeValue("pattern", {
    key: s.toString(),
    ref: s,
    code: (0, Le._)`${i.code === "new RegExp" ? XL : (0, BL.useFunc)(e, i)}(${r}, ${n})`
  });
}
Ee.usePattern = JL;
function QL(e) {
  const { gen: t, data: r, keyword: n, it: i } = e, s = t.name("valid");
  if (i.allErrors) {
    const a = t.let("valid", !0);
    return o(() => t.assign(a, !1)), a;
  }
  return t.var(s, !0), o(() => t.break()), s;
  function o(a) {
    const c = t.const("len", (0, Le._)`${r}.length`);
    t.forRange("i", 0, c, (u) => {
      e.subschema({
        keyword: n,
        dataProp: u,
        dataPropType: Sh.Type.Num
      }, s), t.if((0, Le.not)(s), a);
    });
  }
}
Ee.validateArray = QL;
function ZL(e) {
  const { gen: t, schema: r, keyword: n, it: i } = e;
  if (!Array.isArray(r))
    throw new Error("ajv implementation error");
  if (r.some((c) => (0, Sh.alwaysValidSchema)(i, c)) && !i.opts.unevaluated)
    return;
  const o = t.let("valid", !1), a = t.name("_valid");
  t.block(() => r.forEach((c, u) => {
    const l = e.subschema({
      keyword: n,
      schemaProp: u,
      compositeRule: !0
    }, a);
    t.assign(o, (0, Le._)`${o} || ${a}`), e.mergeValidEvaluated(l, a) || t.if((0, Le.not)(o));
  })), e.result(o, () => e.reset(), () => e.error(!0));
}
Ee.validateUnion = ZL;
Object.defineProperty(jr, "__esModule", { value: !0 });
jr.validateKeywordUsage = jr.validSchemaType = jr.funcKeywordCode = jr.macroKeywordCode = void 0;
const Nt = me, si = er, ej = Ee, tj = na;
function rj(e, t) {
  const { gen: r, keyword: n, schema: i, parentSchema: s, it: o } = e, a = t.macro.call(o.self, i, s, o), c = tw(r, n, a);
  o.opts.validateSchema !== !1 && o.self.validateSchema(a, !0);
  const u = r.name("valid");
  e.subschema({
    schema: a,
    schemaPath: Nt.nil,
    errSchemaPath: `${o.errSchemaPath}/${n}`,
    topSchemaRef: c,
    compositeRule: !0
  }, u), e.pass(u, () => e.error(!0));
}
jr.macroKeywordCode = rj;
function nj(e, t) {
  var r;
  const { gen: n, keyword: i, schema: s, parentSchema: o, $data: a, it: c } = e;
  sj(c, t);
  const u = !a && t.compile ? t.compile.call(c.self, s, o, c) : t.validate, l = tw(n, i, u), f = n.let("valid");
  e.block$data(f, h), e.ok((r = t.valid) !== null && r !== void 0 ? r : f);
  function h() {
    if (t.errors === !1)
      g(), t.modifying && P0(e), y(() => e.error());
    else {
      const m = t.async ? p() : v();
      t.modifying && P0(e), y(() => ij(e, m));
    }
  }
  function p() {
    const m = n.let("ruleErrs", null);
    return n.try(() => g((0, Nt._)`await `), (E) => n.assign(f, !1).if((0, Nt._)`${E} instanceof ${c.ValidationError}`, () => n.assign(m, (0, Nt._)`${E}.errors`), () => n.throw(E))), m;
  }
  function v() {
    const m = (0, Nt._)`${l}.errors`;
    return n.assign(m, null), g(Nt.nil), m;
  }
  function g(m = t.async ? (0, Nt._)`await ` : Nt.nil) {
    const E = c.opts.passContext ? si.default.this : si.default.self, O = !("compile" in t && !a || t.schema === !1);
    n.assign(f, (0, Nt._)`${m}${(0, ej.callValidateCode)(e, l, E, O)}`, t.modifying);
  }
  function y(m) {
    var E;
    n.if((0, Nt.not)((E = t.valid) !== null && E !== void 0 ? E : f), m);
  }
}
jr.funcKeywordCode = nj;
function P0(e) {
  const { gen: t, data: r, it: n } = e;
  t.if(n.parentData, () => t.assign(r, (0, Nt._)`${n.parentData}[${n.parentDataProperty}]`));
}
function ij(e, t) {
  const { gen: r } = e;
  r.if((0, Nt._)`Array.isArray(${t})`, () => {
    r.assign(si.default.vErrors, (0, Nt._)`${si.default.vErrors} === null ? ${t} : ${si.default.vErrors}.concat(${t})`).assign(si.default.errors, (0, Nt._)`${si.default.vErrors}.length`), (0, tj.extendErrors)(e);
  }, () => e.error());
}
function sj({ schemaEnv: e }, t) {
  if (t.async && !e.$async)
    throw new Error("async keyword in sync schema");
}
function tw(e, t, r) {
  if (r === void 0)
    throw new Error(`keyword "${t}" failed to compile`);
  return e.scopeValue("keyword", typeof r == "function" ? { ref: r } : { ref: r, code: (0, Nt.stringify)(r) });
}
function oj(e, t, r = !1) {
  return !t.length || t.some((n) => n === "array" ? Array.isArray(e) : n === "object" ? e && typeof e == "object" && !Array.isArray(e) : typeof e == n || r && typeof e > "u");
}
jr.validSchemaType = oj;
function aj({ schema: e, opts: t, self: r, errSchemaPath: n }, i, s) {
  if (Array.isArray(i.keyword) ? !i.keyword.includes(s) : i.keyword !== s)
    throw new Error("ajv implementation error");
  const o = i.dependencies;
  if (o != null && o.some((a) => !Object.prototype.hasOwnProperty.call(e, a)))
    throw new Error(`parent schema must have dependencies of ${s}: ${o.join(",")}`);
  if (i.validateSchema && !i.validateSchema(e[s])) {
    const c = `keyword "${s}" value is invalid at path "${n}": ` + r.errorsText(i.validateSchema.errors);
    if (t.validateSchema === "log")
      r.logger.error(c);
    else
      throw new Error(c);
  }
}
jr.validateKeywordUsage = aj;
var Fn = {};
Object.defineProperty(Fn, "__esModule", { value: !0 });
Fn.extendSubschemaMode = Fn.extendSubschemaData = Fn.getSubschema = void 0;
const Fr = me, rw = Z;
function cj(e, { keyword: t, schemaProp: r, schema: n, schemaPath: i, errSchemaPath: s, topSchemaRef: o }) {
  if (t !== void 0 && n !== void 0)
    throw new Error('both "keyword" and "schema" passed, only one allowed');
  if (t !== void 0) {
    const a = e.schema[t];
    return r === void 0 ? {
      schema: a,
      schemaPath: (0, Fr._)`${e.schemaPath}${(0, Fr.getProperty)(t)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}`
    } : {
      schema: a[r],
      schemaPath: (0, Fr._)`${e.schemaPath}${(0, Fr.getProperty)(t)}${(0, Fr.getProperty)(r)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}/${(0, rw.escapeFragment)(r)}`
    };
  }
  if (n !== void 0) {
    if (i === void 0 || s === void 0 || o === void 0)
      throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
    return {
      schema: n,
      schemaPath: i,
      topSchemaRef: o,
      errSchemaPath: s
    };
  }
  throw new Error('either "keyword" or "schema" must be passed');
}
Fn.getSubschema = cj;
function lj(e, t, { dataProp: r, dataPropType: n, data: i, dataTypes: s, propertyName: o }) {
  if (i !== void 0 && r !== void 0)
    throw new Error('both "data" and "dataProp" passed, only one allowed');
  const { gen: a } = t;
  if (r !== void 0) {
    const { errorPath: u, dataPathArr: l, opts: f } = t, h = a.let("data", (0, Fr._)`${t.data}${(0, Fr.getProperty)(r)}`, !0);
    c(h), e.errorPath = (0, Fr.str)`${u}${(0, rw.getErrorPath)(r, n, f.jsPropertySyntax)}`, e.parentDataProperty = (0, Fr._)`${r}`, e.dataPathArr = [...l, e.parentDataProperty];
  }
  if (i !== void 0) {
    const u = i instanceof Fr.Name ? i : a.let("data", i, !0);
    c(u), o !== void 0 && (e.propertyName = o);
  }
  s && (e.dataTypes = s);
  function c(u) {
    e.data = u, e.dataLevel = t.dataLevel + 1, e.dataTypes = [], t.definedProperties = /* @__PURE__ */ new Set(), e.parentData = t.data, e.dataNames = [...t.dataNames, u];
  }
}
Fn.extendSubschemaData = lj;
function uj(e, { jtdDiscriminator: t, jtdMetadata: r, compositeRule: n, createErrors: i, allErrors: s }) {
  n !== void 0 && (e.compositeRule = n), i !== void 0 && (e.createErrors = i), s !== void 0 && (e.allErrors = s), e.jtdDiscriminator = t, e.jtdMetadata = r;
}
Fn.extendSubschemaMode = uj;
var ct = {}, _l = function e(t, r) {
  if (t === r) return !0;
  if (t && r && typeof t == "object" && typeof r == "object") {
    if (t.constructor !== r.constructor) return !1;
    var n, i, s;
    if (Array.isArray(t)) {
      if (n = t.length, n != r.length) return !1;
      for (i = n; i-- !== 0; )
        if (!e(t[i], r[i])) return !1;
      return !0;
    }
    if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
    if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
    if (s = Object.keys(t), n = s.length, n !== Object.keys(r).length) return !1;
    for (i = n; i-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(r, s[i])) return !1;
    for (i = n; i-- !== 0; ) {
      var o = s[i];
      if (!e(t[o], r[o])) return !1;
    }
    return !0;
  }
  return t !== t && r !== r;
}, nw = { exports: {} }, Cn = nw.exports = function(e, t, r) {
  typeof t == "function" && (r = t, t = {}), r = t.cb || r;
  var n = typeof r == "function" ? r : r.pre || function() {
  }, i = r.post || function() {
  };
  lc(t, n, i, e, "", e);
};
Cn.keywords = {
  additionalItems: !0,
  items: !0,
  contains: !0,
  additionalProperties: !0,
  propertyNames: !0,
  not: !0,
  if: !0,
  then: !0,
  else: !0
};
Cn.arrayKeywords = {
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
};
Cn.propsKeywords = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependencies: !0
};
Cn.skipKeywords = {
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
function lc(e, t, r, n, i, s, o, a, c, u) {
  if (n && typeof n == "object" && !Array.isArray(n)) {
    t(n, i, s, o, a, c, u);
    for (var l in n) {
      var f = n[l];
      if (Array.isArray(f)) {
        if (l in Cn.arrayKeywords)
          for (var h = 0; h < f.length; h++)
            lc(e, t, r, f[h], i + "/" + l + "/" + h, s, i, l, n, h);
      } else if (l in Cn.propsKeywords) {
        if (f && typeof f == "object")
          for (var p in f)
            lc(e, t, r, f[p], i + "/" + l + "/" + fj(p), s, i, l, n, p);
      } else (l in Cn.keywords || e.allKeys && !(l in Cn.skipKeywords)) && lc(e, t, r, f, i + "/" + l, s, i, l, n);
    }
    r(n, i, s, o, a, c, u);
  }
}
function fj(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
var dj = nw.exports;
Object.defineProperty(ct, "__esModule", { value: !0 });
ct.getSchemaRefs = ct.resolveUrl = ct.normalizeId = ct._getFullPath = ct.getFullPath = ct.inlineRef = void 0;
const hj = Z, pj = _l, mj = dj, gj = /* @__PURE__ */ new Set([
  "type",
  "format",
  "pattern",
  "maxLength",
  "minLength",
  "maxProperties",
  "minProperties",
  "maxItems",
  "minItems",
  "maximum",
  "minimum",
  "uniqueItems",
  "multipleOf",
  "required",
  "enum",
  "const"
]);
function yj(e, t = !0) {
  return typeof e == "boolean" ? !0 : t === !0 ? !Jf(e) : t ? iw(e) <= t : !1;
}
ct.inlineRef = yj;
const $j = /* @__PURE__ */ new Set([
  "$ref",
  "$recursiveRef",
  "$recursiveAnchor",
  "$dynamicRef",
  "$dynamicAnchor"
]);
function Jf(e) {
  for (const t in e) {
    if ($j.has(t))
      return !0;
    const r = e[t];
    if (Array.isArray(r) && r.some(Jf) || typeof r == "object" && Jf(r))
      return !0;
  }
  return !1;
}
function iw(e) {
  let t = 0;
  for (const r in e) {
    if (r === "$ref")
      return 1 / 0;
    if (t++, !gj.has(r) && (typeof e[r] == "object" && (0, hj.eachItem)(e[r], (n) => t += iw(n)), t === 1 / 0))
      return 1 / 0;
  }
  return t;
}
function sw(e, t = "", r) {
  r !== !1 && (t = as(t));
  const n = e.parse(t);
  return ow(e, n);
}
ct.getFullPath = sw;
function ow(e, t) {
  return e.serialize(t).split("#")[0] + "#";
}
ct._getFullPath = ow;
const vj = /#\/?$/;
function as(e) {
  return e ? e.replace(vj, "") : "";
}
ct.normalizeId = as;
function _j(e, t, r) {
  return r = as(r), e.resolve(t, r);
}
ct.resolveUrl = _j;
const Ej = /^[a-z_][-a-z0-9._]*$/i;
function wj(e, t) {
  if (typeof e == "boolean")
    return {};
  const { schemaId: r, uriResolver: n } = this.opts, i = as(e[r] || t), s = { "": i }, o = sw(n, i, !1), a = {}, c = /* @__PURE__ */ new Set();
  return mj(e, { allKeys: !0 }, (f, h, p, v) => {
    if (v === void 0)
      return;
    const g = o + h;
    let y = s[v];
    typeof f[r] == "string" && (y = m.call(this, f[r])), E.call(this, f.$anchor), E.call(this, f.$dynamicAnchor), s[h] = y;
    function m(O) {
      const N = this.opts.uriResolver.resolve;
      if (O = as(y ? N(y, O) : O), c.has(O))
        throw l(O);
      c.add(O);
      let C = this.refs[O];
      return typeof C == "string" && (C = this.refs[C]), typeof C == "object" ? u(f, C.schema, O) : O !== as(g) && (O[0] === "#" ? (u(f, a[O], O), a[O] = f) : this.refs[O] = g), O;
    }
    function E(O) {
      if (typeof O == "string") {
        if (!Ej.test(O))
          throw new Error(`invalid anchor "${O}"`);
        m.call(this, `#${O}`);
      }
    }
  }), a;
  function u(f, h, p) {
    if (h !== void 0 && !pj(f, h))
      throw l(p);
  }
  function l(f) {
    return new Error(`reference "${f}" resolves to more than one schema`);
  }
}
ct.getSchemaRefs = wj;
Object.defineProperty(Er, "__esModule", { value: !0 });
Er.getData = Er.KeywordCxt = Er.validateFunctionCode = void 0;
const aw = $s, T0 = Xe, Ah = en, kc = Xe, bj = vl, po = jr, af = Fn, oe = me, fe = er, Sj = ct, tn = Z, zs = na;
function Pj(e) {
  if (uw(e) && (fw(e), lw(e))) {
    Oj(e);
    return;
  }
  cw(e, () => (0, aw.topBoolOrEmptySchema)(e));
}
Er.validateFunctionCode = Pj;
function cw({ gen: e, validateName: t, schema: r, schemaEnv: n, opts: i }, s) {
  i.code.es5 ? e.func(t, (0, oe._)`${fe.default.data}, ${fe.default.valCxt}`, n.$async, () => {
    e.code((0, oe._)`"use strict"; ${A0(r, i)}`), Aj(e, i), e.code(s);
  }) : e.func(t, (0, oe._)`${fe.default.data}, ${Tj(i)}`, n.$async, () => e.code(A0(r, i)).code(s));
}
function Tj(e) {
  return (0, oe._)`{${fe.default.instancePath}="", ${fe.default.parentData}, ${fe.default.parentDataProperty}, ${fe.default.rootData}=${fe.default.data}${e.dynamicRef ? (0, oe._)`, ${fe.default.dynamicAnchors}={}` : oe.nil}}={}`;
}
function Aj(e, t) {
  e.if(fe.default.valCxt, () => {
    e.var(fe.default.instancePath, (0, oe._)`${fe.default.valCxt}.${fe.default.instancePath}`), e.var(fe.default.parentData, (0, oe._)`${fe.default.valCxt}.${fe.default.parentData}`), e.var(fe.default.parentDataProperty, (0, oe._)`${fe.default.valCxt}.${fe.default.parentDataProperty}`), e.var(fe.default.rootData, (0, oe._)`${fe.default.valCxt}.${fe.default.rootData}`), t.dynamicRef && e.var(fe.default.dynamicAnchors, (0, oe._)`${fe.default.valCxt}.${fe.default.dynamicAnchors}`);
  }, () => {
    e.var(fe.default.instancePath, (0, oe._)`""`), e.var(fe.default.parentData, (0, oe._)`undefined`), e.var(fe.default.parentDataProperty, (0, oe._)`undefined`), e.var(fe.default.rootData, fe.default.data), t.dynamicRef && e.var(fe.default.dynamicAnchors, (0, oe._)`{}`);
  });
}
function Oj(e) {
  const { schema: t, opts: r, gen: n } = e;
  cw(e, () => {
    r.$comment && t.$comment && hw(e), Dj(e), n.let(fe.default.vErrors, null), n.let(fe.default.errors, 0), r.unevaluated && Rj(e), dw(e), Lj(e);
  });
}
function Rj(e) {
  const { gen: t, validateName: r } = e;
  e.evaluated = t.const("evaluated", (0, oe._)`${r}.evaluated`), t.if((0, oe._)`${e.evaluated}.dynamicProps`, () => t.assign((0, oe._)`${e.evaluated}.props`, (0, oe._)`undefined`)), t.if((0, oe._)`${e.evaluated}.dynamicItems`, () => t.assign((0, oe._)`${e.evaluated}.items`, (0, oe._)`undefined`));
}
function A0(e, t) {
  const r = typeof e == "object" && e[t.schemaId];
  return r && (t.code.source || t.code.process) ? (0, oe._)`/*# sourceURL=${r} */` : oe.nil;
}
function Nj(e, t) {
  if (uw(e) && (fw(e), lw(e))) {
    Ij(e, t);
    return;
  }
  (0, aw.boolOrEmptySchema)(e, t);
}
function lw({ schema: e, self: t }) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t.RULES.all[r])
      return !0;
  return !1;
}
function uw(e) {
  return typeof e.schema != "boolean";
}
function Ij(e, t) {
  const { schema: r, gen: n, opts: i } = e;
  i.$comment && r.$comment && hw(e), kj(e), Fj(e);
  const s = n.const("_errs", fe.default.errors);
  dw(e, s), n.var(t, (0, oe._)`${s} === ${fe.default.errors}`);
}
function fw(e) {
  (0, tn.checkUnknownRules)(e), Cj(e);
}
function dw(e, t) {
  if (e.opts.jtd)
    return O0(e, [], !1, t);
  const r = (0, T0.getSchemaTypes)(e.schema), n = (0, T0.coerceAndCheckDataType)(e, r);
  O0(e, r, !n, t);
}
function Cj(e) {
  const { schema: t, errSchemaPath: r, opts: n, self: i } = e;
  t.$ref && n.ignoreKeywordsWithRef && (0, tn.schemaHasRulesButRef)(t, i.RULES) && i.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
}
function Dj(e) {
  const { schema: t, opts: r } = e;
  t.default !== void 0 && r.useDefaults && r.strictSchema && (0, tn.checkStrictMode)(e, "default is ignored in the schema root");
}
function kj(e) {
  const t = e.schema[e.opts.schemaId];
  t && (e.baseId = (0, Sj.resolveUrl)(e.opts.uriResolver, e.baseId, t));
}
function Fj(e) {
  if (e.schema.$async && !e.schemaEnv.$async)
    throw new Error("async schema in sync schema");
}
function hw({ gen: e, schemaEnv: t, schema: r, errSchemaPath: n, opts: i }) {
  const s = r.$comment;
  if (i.$comment === !0)
    e.code((0, oe._)`${fe.default.self}.logger.log(${s})`);
  else if (typeof i.$comment == "function") {
    const o = (0, oe.str)`${n}/$comment`, a = e.scopeValue("root", { ref: t.root });
    e.code((0, oe._)`${fe.default.self}.opts.$comment(${s}, ${o}, ${a}.schema)`);
  }
}
function Lj(e) {
  const { gen: t, schemaEnv: r, validateName: n, ValidationError: i, opts: s } = e;
  r.$async ? t.if((0, oe._)`${fe.default.errors} === 0`, () => t.return(fe.default.data), () => t.throw((0, oe._)`new ${i}(${fe.default.vErrors})`)) : (t.assign((0, oe._)`${n}.errors`, fe.default.vErrors), s.unevaluated && jj(e), t.return((0, oe._)`${fe.default.errors} === 0`));
}
function jj({ gen: e, evaluated: t, props: r, items: n }) {
  r instanceof oe.Name && e.assign((0, oe._)`${t}.props`, r), n instanceof oe.Name && e.assign((0, oe._)`${t}.items`, n);
}
function O0(e, t, r, n) {
  const { gen: i, schema: s, data: o, allErrors: a, opts: c, self: u } = e, { RULES: l } = u;
  if (s.$ref && (c.ignoreKeywordsWithRef || !(0, tn.schemaHasRulesButRef)(s, l))) {
    i.block(() => gw(e, "$ref", l.all.$ref.definition));
    return;
  }
  c.jtd || Uj(e, t), i.block(() => {
    for (const h of l.rules)
      f(h);
    f(l.post);
  });
  function f(h) {
    (0, Ah.shouldUseGroup)(s, h) && (h.type ? (i.if((0, kc.checkDataType)(h.type, o, c.strictNumbers)), R0(e, h), t.length === 1 && t[0] === h.type && r && (i.else(), (0, kc.reportTypeError)(e)), i.endIf()) : R0(e, h), a || i.if((0, oe._)`${fe.default.errors} === ${n || 0}`));
  }
}
function R0(e, t) {
  const { gen: r, schema: n, opts: { useDefaults: i } } = e;
  i && (0, bj.assignDefaults)(e, t.type), r.block(() => {
    for (const s of t.rules)
      (0, Ah.shouldUseRule)(n, s) && gw(e, s.keyword, s.definition, t.type);
  });
}
function Uj(e, t) {
  e.schemaEnv.meta || !e.opts.strictTypes || (Mj(e, t), e.opts.allowUnionTypes || xj(e, t), Vj(e, e.dataTypes));
}
function Mj(e, t) {
  if (t.length) {
    if (!e.dataTypes.length) {
      e.dataTypes = t;
      return;
    }
    t.forEach((r) => {
      pw(e.dataTypes, r) || Oh(e, `type "${r}" not allowed by context "${e.dataTypes.join(",")}"`);
    }), Bj(e, t);
  }
}
function xj(e, t) {
  t.length > 1 && !(t.length === 2 && t.includes("null")) && Oh(e, "use allowUnionTypes to allow union type keyword");
}
function Vj(e, t) {
  const r = e.self.RULES.all;
  for (const n in r) {
    const i = r[n];
    if (typeof i == "object" && (0, Ah.shouldUseRule)(e.schema, i)) {
      const { type: s } = i.definition;
      s.length && !s.some((o) => qj(t, o)) && Oh(e, `missing type "${s.join(",")}" for keyword "${n}"`);
    }
  }
}
function qj(e, t) {
  return e.includes(t) || t === "number" && e.includes("integer");
}
function pw(e, t) {
  return e.includes(t) || t === "integer" && e.includes("number");
}
function Bj(e, t) {
  const r = [];
  for (const n of e.dataTypes)
    pw(t, n) ? r.push(n) : t.includes("integer") && n === "number" && r.push("integer");
  e.dataTypes = r;
}
function Oh(e, t) {
  const r = e.schemaEnv.baseId + e.errSchemaPath;
  t += ` at "${r}" (strictTypes)`, (0, tn.checkStrictMode)(e, t, e.opts.strictTypes);
}
let mw = class {
  constructor(t, r, n) {
    if ((0, po.validateKeywordUsage)(t, r, n), this.gen = t.gen, this.allErrors = t.allErrors, this.keyword = n, this.data = t.data, this.schema = t.schema[n], this.$data = r.$data && t.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, tn.schemaRefOrVal)(t, this.schema, n, this.$data), this.schemaType = r.schemaType, this.parentSchema = t.schema, this.params = {}, this.it = t, this.def = r, this.$data)
      this.schemaCode = t.gen.const("vSchema", yw(this.$data, t));
    else if (this.schemaCode = this.schemaValue, !(0, po.validSchemaType)(this.schema, r.schemaType, r.allowUndefined))
      throw new Error(`${n} value must be ${JSON.stringify(r.schemaType)}`);
    ("code" in r ? r.trackErrors : r.errors !== !1) && (this.errsCount = t.gen.const("_errs", fe.default.errors));
  }
  result(t, r, n) {
    this.failResult((0, oe.not)(t), r, n);
  }
  failResult(t, r, n) {
    this.gen.if(t), n ? n() : this.error(), r ? (this.gen.else(), r(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  pass(t, r) {
    this.failResult((0, oe.not)(t), void 0, r);
  }
  fail(t) {
    if (t === void 0) {
      this.error(), this.allErrors || this.gen.if(!1);
      return;
    }
    this.gen.if(t), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  fail$data(t) {
    if (!this.$data)
      return this.fail(t);
    const { schemaCode: r } = this;
    this.fail((0, oe._)`${r} !== undefined && (${(0, oe.or)(this.invalid$data(), t)})`);
  }
  error(t, r, n) {
    if (r) {
      this.setParams(r), this._error(t, n), this.setParams({});
      return;
    }
    this._error(t, n);
  }
  _error(t, r) {
    (t ? zs.reportExtraError : zs.reportError)(this, this.def.error, r);
  }
  $dataError() {
    (0, zs.reportError)(this, this.def.$dataError || zs.keyword$DataError);
  }
  reset() {
    if (this.errsCount === void 0)
      throw new Error('add "trackErrors" to keyword definition');
    (0, zs.resetErrorsCount)(this.gen, this.errsCount);
  }
  ok(t) {
    this.allErrors || this.gen.if(t);
  }
  setParams(t, r) {
    r ? Object.assign(this.params, t) : this.params = t;
  }
  block$data(t, r, n = oe.nil) {
    this.gen.block(() => {
      this.check$data(t, n), r();
    });
  }
  check$data(t = oe.nil, r = oe.nil) {
    if (!this.$data)
      return;
    const { gen: n, schemaCode: i, schemaType: s, def: o } = this;
    n.if((0, oe.or)((0, oe._)`${i} === undefined`, r)), t !== oe.nil && n.assign(t, !0), (s.length || o.validateSchema) && (n.elseIf(this.invalid$data()), this.$dataError(), t !== oe.nil && n.assign(t, !1)), n.else();
  }
  invalid$data() {
    const { gen: t, schemaCode: r, schemaType: n, def: i, it: s } = this;
    return (0, oe.or)(o(), a());
    function o() {
      if (n.length) {
        if (!(r instanceof oe.Name))
          throw new Error("ajv implementation error");
        const c = Array.isArray(n) ? n : [n];
        return (0, oe._)`${(0, kc.checkDataTypes)(c, r, s.opts.strictNumbers, kc.DataType.Wrong)}`;
      }
      return oe.nil;
    }
    function a() {
      if (i.validateSchema) {
        const c = t.scopeValue("validate$data", { ref: i.validateSchema });
        return (0, oe._)`!${c}(${r})`;
      }
      return oe.nil;
    }
  }
  subschema(t, r) {
    const n = (0, af.getSubschema)(this.it, t);
    (0, af.extendSubschemaData)(n, this.it, t), (0, af.extendSubschemaMode)(n, t);
    const i = { ...this.it, ...n, items: void 0, props: void 0 };
    return Nj(i, r), i;
  }
  mergeEvaluated(t, r) {
    const { it: n, gen: i } = this;
    n.opts.unevaluated && (n.props !== !0 && t.props !== void 0 && (n.props = tn.mergeEvaluated.props(i, t.props, n.props, r)), n.items !== !0 && t.items !== void 0 && (n.items = tn.mergeEvaluated.items(i, t.items, n.items, r)));
  }
  mergeValidEvaluated(t, r) {
    const { it: n, gen: i } = this;
    if (n.opts.unevaluated && (n.props !== !0 || n.items !== !0))
      return i.if(r, () => this.mergeEvaluated(t, oe.Name)), !0;
  }
};
Er.KeywordCxt = mw;
function gw(e, t, r, n) {
  const i = new mw(e, r, t);
  "code" in r ? r.code(i, n) : i.$data && r.validate ? (0, po.funcKeywordCode)(i, r) : "macro" in r ? (0, po.macroKeywordCode)(i, r) : (r.compile || r.validate) && (0, po.funcKeywordCode)(i, r);
}
const Hj = /^\/(?:[^~]|~0|~1)*$/, Gj = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
function yw(e, { dataLevel: t, dataNames: r, dataPathArr: n }) {
  let i, s;
  if (e === "")
    return fe.default.rootData;
  if (e[0] === "/") {
    if (!Hj.test(e))
      throw new Error(`Invalid JSON-pointer: ${e}`);
    i = e, s = fe.default.rootData;
  } else {
    const u = Gj.exec(e);
    if (!u)
      throw new Error(`Invalid JSON-pointer: ${e}`);
    const l = +u[1];
    if (i = u[2], i === "#") {
      if (l >= t)
        throw new Error(c("property/index", l));
      return n[t - l];
    }
    if (l > t)
      throw new Error(c("data", l));
    if (s = r[t - l], !i)
      return s;
  }
  let o = s;
  const a = i.split("/");
  for (const u of a)
    u && (s = (0, oe._)`${s}${(0, oe.getProperty)((0, tn.unescapeJsonPointer)(u))}`, o = (0, oe._)`${o} && ${s}`);
  return o;
  function c(u, l) {
    return `Cannot access ${u} ${l} levels up, current level is ${t}`;
  }
}
Er.getData = yw;
var Fa = {}, N0;
function Rh() {
  if (N0) return Fa;
  N0 = 1, Object.defineProperty(Fa, "__esModule", { value: !0 });
  class e extends Error {
    constructor(r) {
      super("validation failed"), this.errors = r, this.ajv = this.validation = !0;
    }
  }
  return Fa.default = e, Fa;
}
var Os = {};
Object.defineProperty(Os, "__esModule", { value: !0 });
const cf = ct;
let zj = class extends Error {
  constructor(t, r, n, i) {
    super(i || `can't resolve reference ${n} from id ${r}`), this.missingRef = (0, cf.resolveUrl)(t, r, n), this.missingSchema = (0, cf.normalizeId)((0, cf.getFullPath)(t, this.missingRef));
  }
};
Os.default = zj;
var Ct = {};
Object.defineProperty(Ct, "__esModule", { value: !0 });
Ct.resolveSchema = Ct.getCompilingSchema = Ct.resolveRef = Ct.compileSchema = Ct.SchemaEnv = void 0;
const hr = me, Wj = Rh(), Jn = er, vr = ct, I0 = Z, Kj = Er;
let El = class {
  constructor(t) {
    var r;
    this.refs = {}, this.dynamicAnchors = {};
    let n;
    typeof t.schema == "object" && (n = t.schema), this.schema = t.schema, this.schemaId = t.schemaId, this.root = t.root || this, this.baseId = (r = t.baseId) !== null && r !== void 0 ? r : (0, vr.normalizeId)(n == null ? void 0 : n[t.schemaId || "$id"]), this.schemaPath = t.schemaPath, this.localRefs = t.localRefs, this.meta = t.meta, this.$async = n == null ? void 0 : n.$async, this.refs = {};
  }
};
Ct.SchemaEnv = El;
function Nh(e) {
  const t = $w.call(this, e);
  if (t)
    return t;
  const r = (0, vr.getFullPath)(this.opts.uriResolver, e.root.baseId), { es5: n, lines: i } = this.opts.code, { ownProperties: s } = this.opts, o = new hr.CodeGen(this.scope, { es5: n, lines: i, ownProperties: s });
  let a;
  e.$async && (a = o.scopeValue("Error", {
    ref: Wj.default,
    code: (0, hr._)`require("ajv/dist/runtime/validation_error").default`
  }));
  const c = o.scopeName("validate");
  e.validateName = c;
  const u = {
    gen: o,
    allErrors: this.opts.allErrors,
    data: Jn.default.data,
    parentData: Jn.default.parentData,
    parentDataProperty: Jn.default.parentDataProperty,
    dataNames: [Jn.default.data],
    dataPathArr: [hr.nil],
    // TODO can its length be used as dataLevel if nil is removed?
    dataLevel: 0,
    dataTypes: [],
    definedProperties: /* @__PURE__ */ new Set(),
    topSchemaRef: o.scopeValue("schema", this.opts.code.source === !0 ? { ref: e.schema, code: (0, hr.stringify)(e.schema) } : { ref: e.schema }),
    validateName: c,
    ValidationError: a,
    schema: e.schema,
    schemaEnv: e,
    rootId: r,
    baseId: e.baseId || r,
    schemaPath: hr.nil,
    errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
    errorPath: (0, hr._)`""`,
    opts: this.opts,
    self: this
  };
  let l;
  try {
    this._compilations.add(e), (0, Kj.validateFunctionCode)(u), o.optimize(this.opts.code.optimize);
    const f = o.toString();
    l = `${o.scopeRefs(Jn.default.scope)}return ${f}`, this.opts.code.process && (l = this.opts.code.process(l, e));
    const p = new Function(`${Jn.default.self}`, `${Jn.default.scope}`, l)(this, this.scope.get());
    if (this.scope.value(c, { ref: p }), p.errors = null, p.schema = e.schema, p.schemaEnv = e, e.$async && (p.$async = !0), this.opts.code.source === !0 && (p.source = { validateName: c, validateCode: f, scopeValues: o._values }), this.opts.unevaluated) {
      const { props: v, items: g } = u;
      p.evaluated = {
        props: v instanceof hr.Name ? void 0 : v,
        items: g instanceof hr.Name ? void 0 : g,
        dynamicProps: v instanceof hr.Name,
        dynamicItems: g instanceof hr.Name
      }, p.source && (p.source.evaluated = (0, hr.stringify)(p.evaluated));
    }
    return e.validate = p, e;
  } catch (f) {
    throw delete e.validate, delete e.validateName, l && this.logger.error("Error compiling schema, function code:", l), f;
  } finally {
    this._compilations.delete(e);
  }
}
Ct.compileSchema = Nh;
function Yj(e, t, r) {
  var n;
  r = (0, vr.resolveUrl)(this.opts.uriResolver, t, r);
  const i = e.refs[r];
  if (i)
    return i;
  let s = Qj.call(this, e, r);
  if (s === void 0) {
    const o = (n = e.localRefs) === null || n === void 0 ? void 0 : n[r], { schemaId: a } = this.opts;
    o && (s = new El({ schema: o, schemaId: a, root: e, baseId: t }));
  }
  if (s !== void 0)
    return e.refs[r] = Xj.call(this, s);
}
Ct.resolveRef = Yj;
function Xj(e) {
  return (0, vr.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : Nh.call(this, e);
}
function $w(e) {
  for (const t of this._compilations)
    if (Jj(t, e))
      return t;
}
Ct.getCompilingSchema = $w;
function Jj(e, t) {
  return e.schema === t.schema && e.root === t.root && e.baseId === t.baseId;
}
function Qj(e, t) {
  let r;
  for (; typeof (r = this.refs[t]) == "string"; )
    t = r;
  return r || this.schemas[t] || wl.call(this, e, t);
}
function wl(e, t) {
  const r = this.opts.uriResolver.parse(t), n = (0, vr._getFullPath)(this.opts.uriResolver, r);
  let i = (0, vr.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
  if (Object.keys(e.schema).length > 0 && n === i)
    return lf.call(this, r, e);
  const s = (0, vr.normalizeId)(n), o = this.refs[s] || this.schemas[s];
  if (typeof o == "string") {
    const a = wl.call(this, e, o);
    return typeof (a == null ? void 0 : a.schema) != "object" ? void 0 : lf.call(this, r, a);
  }
  if (typeof (o == null ? void 0 : o.schema) == "object") {
    if (o.validate || Nh.call(this, o), s === (0, vr.normalizeId)(t)) {
      const { schema: a } = o, { schemaId: c } = this.opts, u = a[c];
      return u && (i = (0, vr.resolveUrl)(this.opts.uriResolver, i, u)), new El({ schema: a, schemaId: c, root: e, baseId: i });
    }
    return lf.call(this, r, o);
  }
}
Ct.resolveSchema = wl;
const Zj = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "enum",
  "dependencies",
  "definitions"
]);
function lf(e, { baseId: t, schema: r, root: n }) {
  var i;
  if (((i = e.fragment) === null || i === void 0 ? void 0 : i[0]) !== "/")
    return;
  for (const a of e.fragment.slice(1).split("/")) {
    if (typeof r == "boolean")
      return;
    const c = r[(0, I0.unescapeFragment)(a)];
    if (c === void 0)
      return;
    r = c;
    const u = typeof r == "object" && r[this.opts.schemaId];
    !Zj.has(a) && u && (t = (0, vr.resolveUrl)(this.opts.uriResolver, t, u));
  }
  let s;
  if (typeof r != "boolean" && r.$ref && !(0, I0.schemaHasRulesButRef)(r, this.RULES)) {
    const a = (0, vr.resolveUrl)(this.opts.uriResolver, t, r.$ref);
    s = wl.call(this, n, a);
  }
  const { schemaId: o } = this.opts;
  if (s = s || new El({ schema: r, schemaId: o, root: n, baseId: t }), s.schema !== s.root.schema)
    return s;
}
const eU = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", tU = "Meta-schema for $data reference (JSON AnySchema extension proposal)", rU = "object", nU = [
  "$data"
], iU = {
  $data: {
    type: "string",
    anyOf: [
      {
        format: "relative-json-pointer"
      },
      {
        format: "json-pointer"
      }
    ]
  }
}, sU = !1, oU = {
  $id: eU,
  description: tU,
  type: rU,
  required: nU,
  properties: iU,
  additionalProperties: sU
};
var Ih = {}, bl = { exports: {} };
const aU = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu), Ch = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u), cU = RegExp.prototype.test.bind(/^\d*$/u), Rs = RegExp.prototype.test.bind(/^[\da-f]{2}$/iu), Dh = RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu), vw = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u), kh = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u), lU = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u), Bt = new Array(256);
{
  const e = "0123456789ABCDEF";
  for (let t = 0; t < 256; t++)
    Bt[t] = "%" + e[t >> 4] + e[t & 15];
}
function St(e) {
  return e < 2048 ? Bt[192 | e >> 6] + Bt[128 | e & 63] : e < 65536 ? Bt[224 | e >> 12] + Bt[128 | e >> 6 & 63] + Bt[128 | e & 63] : Bt[240 | e >> 18] + Bt[128 | e >> 12 & 63] + Bt[128 | e >> 6 & 63] + Bt[128 | e & 63];
}
const uU = RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/), fU = RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/), dU = RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/), hU = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
function pU(e) {
  if (e.length === 0) return !1;
  for (let t = 0; t < e.length; t++)
    if (!dU(e[t])) {
      if (e[t] === "%" && t + 2 < e.length && Rs(e.slice(t + 1, t + 3))) {
        t += 2;
        continue;
      }
      return !1;
    }
  return !0;
}
function C0(e) {
  let t = -1, r = 0, n = -1, i = 0;
  for (let a = 0; a < e.length; a++)
    e[a] === "0" ? (n === -1 && (n = a), i++, i > r && (r = i, t = n)) : (n = -1, i = 0);
  if (r < 2) return e.join(":");
  const s = e.slice(0, t).join(":"), o = e.slice(t + r).join(":");
  return s + "::" + o;
}
function mU(e) {
  const t = e.indexOf("::");
  if (t !== -1 && e.indexOf("::", t + 1) !== -1) return;
  const r = t === -1 ? e.split(":") : e.slice(0, t).split(":"), n = t === -1 ? [] : e.slice(t + 2).split(":");
  t !== -1 && (r.length === 1 && r[0] === "" && (r.length = 0), n.length === 1 && n[0] === "" && (n.length = 0));
  const i = r.concat(n);
  let s = 0;
  for (let a = 0; a < i.length; a++) {
    const c = i[a];
    if (c === "") return;
    if (c.indexOf(".") !== -1) {
      if (a !== i.length - 1 || t !== -1 && n.length === 0 || !Ch(c)) return;
      s += 2;
      continue;
    }
    if (!uU(c)) return;
    i[a] = parseInt(c, 16).toString(16), s++;
  }
  if (t === -1)
    return s !== 8 ? void 0 : C0(i);
  if (s >= 8) return;
  const o = i.slice(0, r.length);
  for (let a = s; a < 8; a++) o.push("0");
  for (let a = r.length; a < i.length; a++) o.push(i[a]);
  return C0(o);
}
function Qf(e) {
  const t = e[0] === "[" && e[e.length - 1] === "]";
  if ((e[0] === "[" || e[e.length - 1] === "]") && !t) return { host: e, isIPV6: !1, error: !0 };
  let n = t ? e.slice(1, -1) : e;
  if (t && fU(n))
    return n = n.toLowerCase(), { host: `[${n}]`, escapedHost: n, isIPV6: !1, isIPVFuture: !0 };
  if (gU(n, ":") < 2)
    return { host: e, isIPV6: !1, error: t };
  let i = "";
  const s = n.indexOf("%");
  if (s !== -1) {
    const a = n.slice(s, s + 3).toLowerCase() === "%25" ? 3 : 1;
    if (i = n.slice(s + a), !pU(i)) return { host: e, isIPV6: !1, error: !0 };
    n = n.slice(0, s);
  }
  const o = mU(n);
  return o === void 0 ? { host: e, isIPV6: !1, error: !0 } : {
    host: o + (i ? "%" + i : ""),
    escapedHost: o + (i ? "%25" + i : ""),
    isIPV6: !0
  };
}
function gU(e, t) {
  let r = 0;
  for (let n = 0; n < e.length; n++)
    e[n] === t && r++;
  return r;
}
function _w(e) {
  let t = e;
  const r = [];
  let n = -1, i = 0;
  for (; i = t.length; ) {
    if (i === 1) {
      if (t === ".")
        break;
      if (t === "/") {
        r.push("/");
        break;
      } else {
        r.push(t);
        break;
      }
    } else if (i === 2) {
      if (t[0] === ".") {
        if (t[1] === ".")
          break;
        if (t[1] === "/") {
          t = t.slice(2);
          continue;
        }
      } else if (t[0] === "/" && (t[1] === "." || t[1] === "/")) {
        r.push("/");
        break;
      }
    } else if (i === 3 && t === "/..") {
      r.length !== 0 && r.pop(), r.push("/");
      break;
    }
    if (t[0] === ".") {
      if (t[1] === ".") {
        if (t[2] === "/") {
          t = t.slice(3);
          continue;
        }
      } else if (t[1] === "/") {
        t = t.slice(2);
        continue;
      }
    } else if (t[0] === "/" && t[1] === ".") {
      if (t[2] === "/") {
        t = t.slice(2);
        continue;
      } else if (t[2] === "." && t[3] === "/") {
        t = t.slice(3), r.length !== 0 && r.pop();
        continue;
      }
    }
    if ((n = t.indexOf("/", 1)) === -1) {
      r.push(t);
      break;
    } else
      r.push(t.slice(0, n)), t = t.slice(n);
  }
  return r.join("");
}
function yU(e) {
  if (e === "" || e[0] === "/")
    return _w(e);
  const t = e.split("/"), r = t.length - 1, n = [];
  let i = !1;
  for (let s = 0; s <= r; s++) {
    const o = t[s];
    o === "." || o === ".." ? (o === ".." && (n.length !== 0 && n[n.length - 1] !== ".." ? n.pop() : n.push("..")), i = s === r) : n.push(o);
  }
  return i && n[n.length - 1] !== ".." && n.push(""), (n.length === 0 || n[0] === "" || n[0].includes(":")) && n.unshift("."), n.join("/");
}
const $U = { "@": "%40", "/": "%2F", "?": "%3F", "#": "%23", ":": "%3A" }, vU = /[@/?#:]/g, _U = /[@/?#]/g;
function Ew(e, t) {
  const r = t ? _U : vU;
  return r.lastIndex = 0, e.replace(r, (n) => $U[n]);
}
function ww(e, t = !1) {
  if (e.indexOf("%") === -1)
    return e;
  let r = "";
  for (let n = 0; n < e.length; n++) {
    if (e[n] === "%" && n + 2 < e.length) {
      const i = e.slice(n + 1, n + 3);
      if (Rs(i)) {
        const s = i.toUpperCase(), o = String.fromCharCode(parseInt(s, 16));
        t && Dh(o) ? r += o : r += "%" + s, n += 2;
        continue;
      }
    }
    r += e[n];
  }
  return r;
}
function EU(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    if (n === "%" && r + 2 < e.length) {
      const i = e.slice(r + 1, r + 3);
      if (Rs(i)) {
        const s = i.toUpperCase(), o = String.fromCharCode(parseInt(s, 16));
        o !== "." && Dh(o) ? t += o : t += "%" + s, r += 2;
        continue;
      }
    }
    if (vw(n))
      t += n;
    else {
      const i = e.charCodeAt(r);
      if (i < 128)
        t += bw(i) ? n : Bt[i];
      else if (i < 55296 || i > 57343)
        t += St(i);
      else if (i <= 56319 && r + 1 < e.length) {
        const s = e.charCodeAt(r + 1);
        s >= 56320 && s <= 57343 ? (t += St(65536 + (i - 55296 << 10) + (s - 56320)), r++) : t += St(65533);
      } else
        t += St(65533);
    }
  }
  return t;
}
function wU(e, t = !1) {
  let r = "", n = t && e[0] !== "/";
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    if (s === "%" && i + 2 < e.length) {
      const o = e.slice(i + 1, i + 3);
      if (Rs(o)) {
        r += "%" + o.toUpperCase(), i += 2;
        continue;
      }
    }
    if (s === "/" && (n = !1), vw(s) && (s !== ":" || !n))
      r += s;
    else {
      const o = e.charCodeAt(i);
      if (o < 128)
        r += Bt[o];
      else if (o < 55296 || o > 57343)
        r += St(o);
      else if (o <= 56319 && i + 1 < e.length) {
        const a = e.charCodeAt(i + 1);
        a >= 56320 && a <= 57343 ? (r += St(65536 + (o - 55296 << 10) + (a - 56320)), i++) : r += St(65533);
      } else
        r += St(65533);
    }
  }
  return r;
}
function Fh(e, t) {
  let r = "";
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (i === "%" && n + 2 < e.length) {
      const s = e.slice(n + 1, n + 3);
      if (Rs(s)) {
        r += "%" + s.toUpperCase(), n += 2;
        continue;
      }
    }
    if (t(i))
      r += i;
    else {
      const s = e.charCodeAt(n);
      if (s < 128)
        r += Bt[s];
      else if (s < 55296 || s > 57343)
        r += St(s);
      else if (s <= 56319 && n + 1 < e.length) {
        const o = e.charCodeAt(n + 1);
        o >= 56320 && o <= 57343 ? (r += St(65536 + (s - 55296 << 10) + (o - 56320)), n++) : r += St(65533);
      } else
        r += St(65533);
    }
  }
  return r;
}
function bU(e) {
  return Fh(e, lU);
}
function SU(e) {
  return Fh(e, kh);
}
function PU(e) {
  return Fh(e, kh);
}
function bw(e) {
  return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e === 42 || e === 43 || e === 45 || e === 46 || e === 47 || e === 64 || e === 95;
}
function TU(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    if (n === "%" && r + 2 < e.length) {
      const i = e.slice(r + 1, r + 3);
      if (Rs(i)) {
        const s = i.toUpperCase(), o = String.fromCharCode(parseInt(s, 16));
        Dh(o) ? t += o : t += "%" + s, r += 2;
        continue;
      }
    }
    if (kh(n))
      t += n;
    else {
      const i = e.charCodeAt(r);
      if (i < 128)
        t += bw(i) ? n : Bt[i];
      else if (i < 55296 || i > 57343)
        t += St(i);
      else if (i <= 56319 && r + 1 < e.length) {
        const s = e.charCodeAt(r + 1);
        s >= 56320 && s <= 57343 ? (t += St(65536 + (i - 55296 << 10) + (s - 56320)), r++) : t += St(65533);
      } else
        t += St(65533);
    }
  }
  return t;
}
function AU(e) {
  const t = [];
  if (e.userinfo !== void 0 && (t.push(bU(e.userinfo)), t.push("@")), e.host !== void 0) {
    let r = e.host;
    if (!Ch(r)) {
      let n = Qf(r);
      n.isIPV6 !== !0 && n.isIPVFuture !== !0 && (r = ww(r, !0), n = Qf(r)), n.isIPV6 === !0 || n.isIPVFuture === !0 ? r = `[${n.escapedHost}]` : r = Ew(r, !1);
    }
    t.push(r);
  }
  if (typeof e.port == "number" || typeof e.port == "string") {
    const r = String(e.port);
    if (!cU(r))
      throw new TypeError("URI port is malformed.");
    t.push(":"), t.push(r);
  }
  return t.length ? t.join("") : void 0;
}
var Sw = {
  nonSimpleDomain: hU,
  recomposeAuthority: AU,
  reescapeHostDelimiters: Ew,
  normalizePercentEncoding: ww,
  normalizePathEncoding: EU,
  serializePathEncoding: wU,
  normalizeQueryFragmentEncoding: TU,
  encodeQuery: SU,
  encodeFragment: PU,
  removeDotSegments: _w,
  removeDotSegmentsRelative: yU,
  isIPv4: Ch,
  isUUID: aU,
  normalizeIPv6: Qf
};
const { isUUID: OU } = Sw, RU = /^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu;
function Pw(e) {
  return e.secure === !0 ? !0 : e.secure === !1 ? !1 : e.scheme ? e.scheme.length === 3 && (e.scheme[0] === "w" || e.scheme[0] === "W") && (e.scheme[1] === "s" || e.scheme[1] === "S") && (e.scheme[2] === "s" || e.scheme[2] === "S") : !1;
}
function Tw(e) {
  return e.host || (e.error = e.error || "HTTP URIs must have a host."), e;
}
function Aw(e) {
  const t = String(e.scheme).toLowerCase() === "https";
  return (e.port === (t ? 443 : 80) || e.port === "") && (e.port = void 0), e.path || (e.path = "/"), e;
}
function NU(e) {
  return e.secure = Pw(e), e.resourceName = (e.path || "/") + (e.query ? "?" + e.query : ""), e.path = void 0, e.query = void 0, e;
}
function IU(e) {
  if ((e.port === (Pw(e) ? 443 : 80) || e.port === "") && (e.port = void 0), typeof e.secure == "boolean" && (e.scheme = e.secure ? "wss" : "ws", e.secure = void 0), e.resourceName) {
    const t = e.resourceName.indexOf("?"), r = t === -1 ? e.resourceName : e.resourceName.slice(0, t);
    e.path = r && r !== "/" ? r : void 0, e.query = t === -1 ? void 0 : e.resourceName.slice(t + 1), e.resourceName = void 0;
  }
  return e.fragment = void 0, e;
}
function CU(e, t) {
  if (!e.path)
    return e.error = "URN can not be parsed", e;
  const r = e.path.match(RU);
  if (r && r[0] === e.path) {
    const n = t.scheme || e.scheme || "urn";
    e.nid = r[1].toLowerCase(), e.nss = r[2];
    const i = `${n}:${t.nid || e.nid}`, s = Lh(i);
    e.path = void 0, s && (e = s.parse(e, t));
  } else
    e.error = e.error || "URN can not be parsed.";
  return e;
}
function DU(e, t) {
  if (e.nid === void 0)
    throw new Error("URN without nid cannot be serialized");
  const r = t.scheme || e.scheme || "urn", n = e.nid.toLowerCase(), i = `${r}:${t.nid || n}`, s = Lh(i);
  s && (e = s.serialize(e, t));
  const o = e, a = e.nss;
  return o.path = `${n || t.nid}:${a}`, t.skipEscape = !0, o;
}
function kU(e, t) {
  const r = e;
  return r.uuid = r.nss, r.nss = void 0, !t.tolerant && (!r.uuid || !OU(r.uuid)) && (r.error = r.error || "UUID is not valid."), r;
}
function FU(e) {
  const t = e;
  return t.nss = (e.uuid || "").toLowerCase(), t;
}
const Ow = (
  /** @type {SchemeHandler} */
  {
    scheme: "http",
    domainHost: !0,
    parse: Tw,
    serialize: Aw
  }
), LU = (
  /** @type {SchemeHandler} */
  {
    scheme: "https",
    domainHost: Ow.domainHost,
    parse: Tw,
    serialize: Aw
  }
), uc = (
  /** @type {SchemeHandler} */
  {
    scheme: "ws",
    domainHost: !0,
    parse: NU,
    serialize: IU
  }
), jU = (
  /** @type {SchemeHandler} */
  {
    scheme: "wss",
    domainHost: uc.domainHost,
    parse: uc.parse,
    serialize: uc.serialize
  }
), UU = (
  /** @type {SchemeHandler} */
  {
    scheme: "urn",
    parse: CU,
    serialize: DU,
    skipNormalize: !0
  }
), MU = (
  /** @type {SchemeHandler} */
  {
    scheme: "urn:uuid",
    parse: kU,
    serialize: FU,
    skipNormalize: !0
  }
), Fc = (
  /** @type {Record<SchemeName, SchemeHandler>} */
  {
    http: Ow,
    https: LU,
    ws: uc,
    wss: jU,
    urn: UU,
    "urn:uuid": MU
  }
);
Object.setPrototypeOf(Fc, null);
function Lh(e) {
  return e && (Fc[
    /** @type {SchemeName} */
    e
  ] || Fc[
    /** @type {SchemeName} */
    e.toLowerCase()
  ]) || void 0;
}
var xU = {
  SCHEMES: Fc,
  getSchemeHandler: Lh
};
const { normalizeIPv6: Rw, removeDotSegments: to, removeDotSegmentsRelative: Nw, recomposeAuthority: VU, normalizePercentEncoding: Zf, normalizePathEncoding: qU, serializePathEncoding: D0, normalizeQueryFragmentEncoding: k0, encodeQuery: BU, encodeFragment: HU, reescapeHostDelimiters: GU, isIPv4: Iw, nonSimpleDomain: zU } = Sw, { SCHEMES: Cw, getSchemeHandler: jh } = xU, Dw = /^[A-Za-z][A-Za-z0-9+.-]*$/u, kw = "URI scheme is malformed.", Lc = "URI host is malformed.", WU = /[\0-\x20"#/:<>?@[\\\]^`{|}\x7F]/u;
function F0(e) {
  const t = String(e);
  if (!Dw.test(t))
    throw new TypeError(kw);
  return t;
}
function KU(e, t) {
  return typeof e == "string" ? e = /** @type {T} */
  nM(e, t) : typeof e == "object" && (e = /** @type {T} */
  Uc(vi(e, t), t)), e;
}
function YU(e, t, r) {
  const n = r ? Object.assign({ scheme: "null" }, r) : { scheme: "null" }, {
    parsed: i,
    malformedAuthorityOrPort: s,
    malformedPercentEncoding: o,
    malformedSchemeSpecific: a,
    malformedHost: c,
    malformedScheme: u
  } = jc(e, n), {
    parsed: l,
    malformedAuthorityOrPort: f,
    malformedPercentEncoding: h,
    malformedSchemeSpecific: p,
    malformedHost: v,
    malformedScheme: g
  } = jc(t, n);
  if (s || f || o || h || a || p || c || v || u || g)
    throw new Error(i.error || l.error || "URI is malformed.");
  const y = Fw(i, l, n, !0), m = jh(r && r.scheme || y.scheme), E = y.host, O = E !== void 0 && E !== "" && (Iw(E) || Rw(E).isIPV6);
  if (jw(y, r || {}, m, O))
    throw new Error(Lc);
  Lw(y, r || {}, m, O);
  const N = E && E.indexOf("%") !== -1 && !new RegExp("\\P{ASCII}", "u").test(E);
  if (y.error && !N)
    throw new Error(y.error);
  return n.skipEscape = !0, vi(y, n);
}
function Fw(e, t, r, n) {
  const i = {};
  if (n || (e = Uc(vi(e, r), r), t = Uc(vi(t, r), r)), r = r || {}, !r.tolerant && t.scheme)
    i.scheme = t.scheme, i.userinfo = t.userinfo, i.host = t.host, i.port = t.port, i.path = to(t.path || ""), i.query = t.query;
  else {
    if (t.userinfo !== void 0 || t.host !== void 0 || t.port !== void 0)
      i.userinfo = t.userinfo, i.host = t.host, i.port = t.port, i.path = to(t.path || ""), i.query = t.query;
    else {
      if (!t.path)
        i.path = e.path, t.query !== void 0 ? i.query = t.query : i.query = e.query;
      else {
        if (t.path[0] === "/")
          i.path = to(t.path);
        else {
          const s = e.userinfo !== void 0 || e.host !== void 0 || e.port !== void 0;
          s && !e.path ? i.path = "/" + t.path : e.path ? i.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path : i.path = t.path, i.path = e.scheme === void 0 && !s && i.path[0] !== "/" ? Nw(i.path) : to(i.path);
        }
        i.query = t.query;
      }
      i.userinfo = e.userinfo, i.host = e.host, i.port = e.port;
    }
    i.scheme = e.scheme;
  }
  return i.fragment = t.fragment, i;
}
function XU(e, t, r) {
  const n = L0(e, r), i = L0(t, r);
  return n !== void 0 && i !== void 0 && n === i;
}
function vi(e, t) {
  const r = {
    host: e.host,
    scheme: e.scheme,
    userinfo: e.userinfo,
    port: e.port,
    path: e.path,
    query: e.query,
    nid: e.nid,
    nss: e.nss,
    uuid: e.uuid,
    fragment: e.fragment,
    reference: e.reference,
    resourceName: e.resourceName,
    secure: e.secure,
    error: ""
  }, n = Object.assign({}, t), i = [];
  r.scheme && (r.scheme = F0(r.scheme));
  const s = jh(n.scheme || r.scheme);
  s && s.serialize && s.serialize(r, n);
  const o = r.userinfo !== void 0 || r.host !== void 0 || r.port !== void 0, a = (r.scheme === void 0 || n.reference === "suffix") && !o, c = !n.skipEscape && a;
  r.path !== void 0 && (n.skipEscape ? r.path = Zf(r.path) : r.path = D0(r.path, c)), n.reference !== "suffix" && r.scheme && (r.scheme = F0(r.scheme), i.push(r.scheme, ":"));
  const u = VU(r);
  if (u !== void 0 && (n.reference !== "suffix" && i.push("//"), i.push(u), r.path && r.path[0] !== "/" && i.push("/")), r.path !== void 0) {
    let l = r.path;
    !n.absolutePath && (!s || !s.absolutePath) && (l = a && l[0] !== "/" ? Nw(l) : to(l)), a && (l = D0(l, !0)), u === void 0 && l[0] === "/" && l[1] === "/" && (l = "/%2F" + l.slice(2)), i.push(l);
  }
  return r.query !== void 0 && i.push("?", BU(r.query)), r.fragment !== void 0 && i.push("#", HU(r.fragment)), i.join("");
}
const JU = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u, QU = /^(?:[^#/:?]+:)?\/\/([^/?#]*)/, ZU = /^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;
function eM(e, t) {
  if (t[2] !== void 0 && e.path && e.path[0] !== "/")
    return 'URI path must start with "/" when authority is present.';
  if (typeof e.port == "number" && (e.port < 0 || e.port > 65535))
    return "URI port is malformed.";
}
function Ws(e) {
  if (e === void 0) return !1;
  let t = e.indexOf("%");
  for (; t !== -1; ) {
    if (t + 2 >= e.length || !/^[\da-f]{2}$/iu.test(e.slice(t + 1, t + 3)))
      return !0;
    t = e.indexOf("%", t + 3);
  }
  return !1;
}
function Sl(e) {
  return e[0] === "[" && e[e.length - 1] === "]";
}
function tM(e) {
  const t = e[4];
  return Ws(e[3]) || t !== void 0 && !Sl(t) && Ws(t) || Ws(e[6]) || Ws(e[7]) || Ws(e[8]);
}
function Lw(e, t, r, n) {
  if (jw(e, t, r, n))
    return e.error = e.error || Lc, !0;
  if (!t.unicodeSupport && (!r || !r.unicodeSupport) && e.host && !Sl(e.host) && (t.domainHost || r && r.domainHost) && n === !1 && zU(e.host)) {
    let i;
    try {
      i = new URL("http://" + e.host);
    } catch (s) {
      return e.error = e.error || "Host's domain name can not be converted to ASCII: " + s, !0;
    }
    if (!rM(i))
      return e.error = e.error || Lc, !0;
    e.host = i.hostname;
  }
  return !1;
}
function jw(e, t, r, n) {
  return !!(e.host && n === !1 && !Sl(e.host) && (t.domainHost || r && r.domainHost) && WU.test(e.host));
}
function rM(e) {
  return e.username === "" && e.password === "" && e.port === "" && e.pathname === "/" && e.search === "" && e.hash === "" && e.hostname !== "";
}
function jc(e, t) {
  const r = Object.assign({}, t), n = {
    scheme: void 0,
    userinfo: void 0,
    host: "",
    port: void 0,
    path: "",
    query: void 0,
    fragment: void 0
  };
  let i = !1, s = !1, o = !1, a = !1, c = !1, u = !1, l = !1;
  r.reference === "suffix" && (r.scheme ? e = r.scheme + ":" + e : e = "//" + e);
  const f = e.match(QU);
  f !== null && f[1].indexOf("\\") !== -1 && (n.error = "URI authority must not contain a literal backslash.", i = !0);
  const h = e.match(ZU);
  if (h !== null) {
    const v = h[1], g = v.replace(/[\t\n\r]/g, "");
    g.length >= 2 && (g.slice(0, 2) !== "//" ? (n.error = n.error || "URI authority must not contain a literal backslash.", i = !0) : v.length !== g.length && (n.error = n.error || "URI authority introducer must not contain whitespace.", i = !0));
  }
  const p = e.match(JU);
  if (p) {
    n.scheme = p[1], n.userinfo = p[3], n.host = p[4], n.port = parseInt(p[5], 10), n.path = p[6] || "", n.query = p[7], n.fragment = p[8], n.scheme !== void 0 && (Dw.test(n.scheme) ? n.scheme = n.scheme.toLowerCase() : (n.error = n.error || kw, u = !0)), s = tM(p), s && (n.error = n.error || "URI contains malformed percent-encoding."), isNaN(n.port) && (n.port = p[5]);
    const v = eM(n, p);
    if (v !== void 0 && (n.error = n.error || v, i = !0), n.host)
      if (Iw(n.host) === !1) {
        const m = Sl(n.host), E = n.host.indexOf("[") !== -1 || n.host.indexOf("]") !== -1, O = Rw(n.host);
        l = O.isIPV6 || O.isIPVFuture === !0, c = E && (!m || O.error === !0), n.host = l ? O.host : O.host.toLowerCase(), c && (n.error = n.error || Lc, i = !0);
      } else
        l = !0;
    n.scheme === void 0 && n.userinfo === void 0 && n.host === void 0 && n.port === void 0 && n.query === void 0 && !n.path ? n.reference = "same-document" : n.scheme === void 0 ? n.reference = "relative" : n.fragment === void 0 ? n.reference = "absolute" : n.reference = "uri", r.reference && r.reference !== "suffix" && r.reference !== n.reference && (n.error = n.error || "URI is not a " + r.reference + " reference.");
    const g = jh(r.scheme || n.scheme);
    if (c || (a = Lw(n, r, g, l)), e.indexOf("%") !== -1 && n.host !== void 0 && !c) {
      let y = l ? n.host : Zf(n.host, !0);
      l || (y = Zf(y.toLowerCase())), n.host = l || r.scheme !== "null" ? GU(y, l) : y;
    }
    (!g || g && !g.skipNormalize) && (n.path && (n.path = qU(n.path)), n.query && (n.query = k0(n.query)), n.fragment && (n.fragment = k0(n.fragment))), g && g.parse && (g.parse(n, r), g === Cw.urn && n.nid === void 0 && (o = !0));
  } else
    n.error = n.error || "URI can not be parsed.";
  return { parsed: n, malformedAuthorityOrPort: i, malformedPercentEncoding: s, malformedSchemeSpecific: o, malformedHost: a, malformedScheme: u };
}
function Uc(e, t) {
  return jc(e, t).parsed;
}
function nM(e, t) {
  return Uw(e, t).normalized;
}
function Uw(e, t) {
  const { parsed: r, malformedAuthorityOrPort: n, malformedPercentEncoding: i, malformedSchemeSpecific: s, malformedHost: o, malformedScheme: a } = jc(e, t);
  return {
    normalized: n || i || s || o || a ? e : vi(r, t),
    malformedAuthorityOrPort: n,
    malformedPercentEncoding: i,
    malformedSchemeSpecific: s,
    malformedHost: o,
    malformedScheme: a
  };
}
function L0(e, t) {
  if (typeof e != "string" && typeof e != "object")
    return;
  let r;
  try {
    r = typeof e == "string" ? e : vi(e, t);
  } catch {
    return;
  }
  const { normalized: n, malformedAuthorityOrPort: i, malformedPercentEncoding: s, malformedSchemeSpecific: o, malformedHost: a, malformedScheme: c } = Uw(r, t);
  return i || s || o || a || c ? void 0 : n;
}
const Uh = {
  SCHEMES: Cw,
  normalize: KU,
  resolve: YU,
  resolveComponent: Fw,
  equal: XU,
  serialize: vi,
  parse: Uc
};
bl.exports = Uh;
bl.exports.default = Uh;
bl.exports.fastUri = Uh;
var Mw = bl.exports;
Object.defineProperty(Ih, "__esModule", { value: !0 });
const xw = Mw;
xw.code = 'require("ajv/dist/runtime/uri").default';
Ih.default = xw;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
  var t = Er;
  Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
    return t.KeywordCxt;
  } });
  var r = me;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return r._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return r.str;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return r.stringify;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return r.nil;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return r.Name;
  } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
    return r.CodeGen;
  } });
  const n = Rh(), i = Os, s = $i, o = Ct, a = me, c = ct, u = Xe, l = Z, f = oU, h = Ih, p = (R, b) => new RegExp(R, b);
  p.code = "new RegExp";
  const v = ["removeAdditional", "useDefaults", "coerceTypes"], g = /* @__PURE__ */ new Set([
    "validate",
    "serialize",
    "parse",
    "wrapper",
    "root",
    "schema",
    "keyword",
    "pattern",
    "formats",
    "validate$data",
    "func",
    "obj",
    "Error"
  ]), y = {
    errorDataPath: "",
    format: "`validateFormats: false` can be used instead.",
    nullable: '"nullable" keyword is supported by default.',
    jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
    extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
    missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
    processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
    sourceCode: "Use option `code: {source: true}`",
    strictDefaults: "It is default now, see option `strict`.",
    strictKeywords: "It is default now, see option `strict`.",
    uniqueItems: '"uniqueItems" keyword is always validated.',
    unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
    cache: "Map is used as cache, schema object as key.",
    serialize: "Map is used as cache, schema object as key.",
    ajvErrors: "It is default now."
  }, m = {
    ignoreKeywordsWithRef: "",
    jsPropertySyntax: "",
    unicode: '"minLength"/"maxLength" account for unicode characters by default.'
  }, E = 200;
  function O(R) {
    var b, P, w, d, $, T, q, x, ee, re, pe, We, Mt, tr, S, _, U, D, ge, Pe, Ue, De, Ae, He, Ie;
    const Me = R.strict, xt = (b = R.code) === null || b === void 0 ? void 0 : b.optimize, rr = xt === !0 || xt === void 0 ? 1 : xt || 0, nr = (w = (P = R.code) === null || P === void 0 ? void 0 : P.regExp) !== null && w !== void 0 ? w : p, nt = (d = R.uriResolver) !== null && d !== void 0 ? d : h.default;
    return {
      strictSchema: (T = ($ = R.strictSchema) !== null && $ !== void 0 ? $ : Me) !== null && T !== void 0 ? T : !0,
      strictNumbers: (x = (q = R.strictNumbers) !== null && q !== void 0 ? q : Me) !== null && x !== void 0 ? x : !0,
      strictTypes: (re = (ee = R.strictTypes) !== null && ee !== void 0 ? ee : Me) !== null && re !== void 0 ? re : "log",
      strictTuples: (We = (pe = R.strictTuples) !== null && pe !== void 0 ? pe : Me) !== null && We !== void 0 ? We : "log",
      strictRequired: (tr = (Mt = R.strictRequired) !== null && Mt !== void 0 ? Mt : Me) !== null && tr !== void 0 ? tr : !1,
      code: R.code ? { ...R.code, optimize: rr, regExp: nr } : { optimize: rr, regExp: nr },
      loopRequired: (S = R.loopRequired) !== null && S !== void 0 ? S : E,
      loopEnum: (_ = R.loopEnum) !== null && _ !== void 0 ? _ : E,
      meta: (U = R.meta) !== null && U !== void 0 ? U : !0,
      messages: (D = R.messages) !== null && D !== void 0 ? D : !0,
      inlineRefs: (ge = R.inlineRefs) !== null && ge !== void 0 ? ge : !0,
      schemaId: (Pe = R.schemaId) !== null && Pe !== void 0 ? Pe : "$id",
      addUsedSchema: (Ue = R.addUsedSchema) !== null && Ue !== void 0 ? Ue : !0,
      validateSchema: (De = R.validateSchema) !== null && De !== void 0 ? De : !0,
      validateFormats: (Ae = R.validateFormats) !== null && Ae !== void 0 ? Ae : !0,
      unicodeRegExp: (He = R.unicodeRegExp) !== null && He !== void 0 ? He : !0,
      int32range: (Ie = R.int32range) !== null && Ie !== void 0 ? Ie : !0,
      uriResolver: nt
    };
  }
  class N {
    constructor(b = {}) {
      this.schemas = {}, this.refs = {}, this.formats = /* @__PURE__ */ Object.create(null), this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), b = this.opts = { ...b, ...O(b) };
      const { es5: P, lines: w } = this.opts.code;
      this.scope = new a.ValueScope({ scope: {}, prefixes: g, es5: P, lines: w }), this.logger = X(b.logger);
      const d = b.validateFormats;
      b.validateFormats = !1, this.RULES = (0, s.getRules)(), C.call(this, y, b, "NOT SUPPORTED"), C.call(this, m, b, "DEPRECATED", "warn"), this._metaOpts = I.call(this), b.formats && le.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), b.keywords && Q.call(this, b.keywords), typeof b.meta == "object" && this.addMetaSchema(b.meta), J.call(this), b.validateFormats = d;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      const { $data: b, meta: P, schemaId: w } = this.opts;
      let d = f;
      w === "id" && (d = { ...f }, d.id = d.$id, delete d.$id), P && b && this.addMetaSchema(d, d[w], !1);
    }
    defaultMeta() {
      const { meta: b, schemaId: P } = this.opts;
      return this.opts.defaultMeta = typeof b == "object" ? b[P] || b : void 0;
    }
    validate(b, P) {
      let w;
      if (typeof b == "string") {
        if (w = this.getSchema(b), !w)
          throw new Error(`no schema with key or ref "${b}"`);
      } else
        w = this.compile(b);
      const d = w(P);
      return "$async" in w || (this.errors = w.errors), d;
    }
    compile(b, P) {
      const w = this._addSchema(b, P);
      return w.validate || this._compileSchemaEnv(w);
    }
    compileAsync(b, P) {
      if (typeof this.opts.loadSchema != "function")
        throw new Error("options.loadSchema should be a function");
      const { loadSchema: w } = this.opts;
      return d.call(this, b, P);
      async function d(re, pe) {
        await $.call(this, re.$schema);
        const We = this._addSchema(re, pe);
        return We.validate || T.call(this, We);
      }
      async function $(re) {
        re && !this.getSchema(re) && await d.call(this, { $ref: re }, !0);
      }
      async function T(re) {
        try {
          return this._compileSchemaEnv(re);
        } catch (pe) {
          if (!(pe instanceof i.default))
            throw pe;
          return q.call(this, pe), await x.call(this, pe.missingSchema), T.call(this, re);
        }
      }
      function q({ missingSchema: re, missingRef: pe }) {
        if (this.refs[re])
          throw new Error(`AnySchema ${re} is loaded but ${pe} cannot be resolved`);
      }
      async function x(re) {
        const pe = await ee.call(this, re);
        this.refs[re] || await $.call(this, pe.$schema), this.refs[re] || this.addSchema(pe, re, P);
      }
      async function ee(re) {
        const pe = this._loading[re];
        if (pe)
          return pe;
        try {
          return await (this._loading[re] = w(re));
        } finally {
          delete this._loading[re];
        }
      }
    }
    // Adds schema to the instance
    addSchema(b, P, w, d = this.opts.validateSchema) {
      if (Array.isArray(b)) {
        for (const T of b)
          this.addSchema(T, void 0, w, d);
        return this;
      }
      let $;
      if (typeof b == "object") {
        const { schemaId: T } = this.opts;
        if ($ = b[T], $ !== void 0 && typeof $ != "string")
          throw new Error(`schema ${T} must be string`);
      }
      return P = (0, c.normalizeId)(P || $), this._checkUnique(P), this.schemas[P] = this._addSchema(b, w, P, d, !0), this;
    }
    // Add schema that will be used to validate other schemas
    // options in META_IGNORE_OPTIONS are alway set to false
    addMetaSchema(b, P, w = this.opts.validateSchema) {
      return this.addSchema(b, P, !0, w), this;
    }
    //  Validate schema against its meta-schema
    validateSchema(b, P) {
      if (typeof b == "boolean")
        return !0;
      let w;
      if (w = b.$schema, w !== void 0 && typeof w != "string")
        throw new Error("$schema must be a string");
      if (w = w || this.opts.defaultMeta || this.defaultMeta(), !w)
        return this.logger.warn("meta-schema not available"), this.errors = null, !0;
      const d = this.validate(w, b);
      if (!d && P) {
        const $ = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error($);
        else
          throw new Error($);
      }
      return d;
    }
    // Get compiled schema by `key` or `ref`.
    // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
    getSchema(b) {
      let P;
      for (; typeof (P = z.call(this, b)) == "string"; )
        b = P;
      if (P === void 0) {
        const { schemaId: w } = this.opts, d = new o.SchemaEnv({ schema: {}, schemaId: w });
        if (P = o.resolveSchema.call(this, d, b), !P)
          return;
        this.refs[b] = P;
      }
      return P.validate || this._compileSchemaEnv(P);
    }
    // Remove cached schema(s).
    // If no parameter is passed all schemas but meta-schemas are removed.
    // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
    // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
    removeSchema(b) {
      if (b instanceof RegExp)
        return this._removeAllSchemas(this.schemas, b), this._removeAllSchemas(this.refs, b), this;
      switch (typeof b) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          const P = z.call(this, b);
          return typeof P == "object" && this._cache.delete(P.schema), delete this.schemas[b], delete this.refs[b], this;
        }
        case "object": {
          const P = b;
          this._cache.delete(P);
          let w = b[this.opts.schemaId];
          return w && (w = (0, c.normalizeId)(w), delete this.schemas[w], delete this.refs[w]), this;
        }
        default:
          throw new Error("ajv.removeSchema: invalid parameter");
      }
    }
    // add "vocabulary" - a collection of keywords
    addVocabulary(b) {
      for (const P of b)
        this.addKeyword(P);
      return this;
    }
    addKeyword(b, P) {
      let w;
      if (typeof b == "string")
        w = b, typeof P == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), P.keyword = w);
      else if (typeof b == "object" && P === void 0) {
        if (P = b, w = P.keyword, Array.isArray(w) && !w.length)
          throw new Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw new Error("invalid addKeywords parameters");
      if (V.call(this, w, P), !P)
        return (0, l.eachItem)(w, ($) => B.call(this, $)), this;
      k.call(this, P);
      const d = {
        ...P,
        type: (0, u.getJSONTypes)(P.type),
        schemaType: (0, u.getJSONTypes)(P.schemaType)
      };
      return (0, l.eachItem)(w, d.type.length === 0 ? ($) => B.call(this, $, d) : ($) => d.type.forEach((T) => B.call(this, $, d, T))), this;
    }
    getKeyword(b) {
      const P = this.RULES.all[b];
      return typeof P == "object" ? P.definition : !!P;
    }
    // Remove keyword
    removeKeyword(b) {
      const { RULES: P } = this;
      delete P.keywords[b], delete P.all[b];
      for (const w of P.rules) {
        const d = w.rules.findIndex(($) => $.keyword === b);
        d >= 0 && w.rules.splice(d, 1);
      }
      return this;
    }
    // Add format
    addFormat(b, P) {
      return typeof P == "string" && (P = new RegExp(P)), this.formats[b] = P, this;
    }
    errorsText(b = this.errors, { separator: P = ", ", dataVar: w = "data" } = {}) {
      return !b || b.length === 0 ? "No errors" : b.map((d) => `${w}${d.instancePath} ${d.message}`).reduce((d, $) => d + P + $);
    }
    $dataMetaSchema(b, P) {
      const w = this.RULES.all;
      b = JSON.parse(JSON.stringify(b));
      for (const d of P) {
        const $ = d.split("/").slice(1);
        let T = b;
        for (const q of $)
          T = T[q];
        for (const q in w) {
          const x = w[q];
          if (typeof x != "object")
            continue;
          const { $data: ee } = x.definition, re = T[q];
          ee && re && (T[q] = M(re));
        }
      }
      return b;
    }
    _removeAllSchemas(b, P) {
      for (const w in b) {
        const d = b[w];
        (!P || P.test(w)) && (typeof d == "string" ? delete b[w] : d && !d.meta && (this._cache.delete(d.schema), delete b[w]));
      }
    }
    _addSchema(b, P, w, d = this.opts.validateSchema, $ = this.opts.addUsedSchema) {
      let T;
      const { schemaId: q } = this.opts;
      if (typeof b == "object")
        T = b[q];
      else {
        if (this.opts.jtd)
          throw new Error("schema must be object");
        if (typeof b != "boolean")
          throw new Error("schema must be object or boolean");
      }
      let x = this._cache.get(b);
      if (x !== void 0)
        return x;
      w = (0, c.normalizeId)(T || w);
      const ee = c.getSchemaRefs.call(this, b, w);
      return x = new o.SchemaEnv({ schema: b, schemaId: q, meta: P, baseId: w, localRefs: ee }), this._cache.set(x.schema, x), $ && !w.startsWith("#") && (w && this._checkUnique(w), this.refs[w] = x), d && this.validateSchema(b, !0), x;
    }
    _checkUnique(b) {
      if (this.schemas[b] || this.refs[b])
        throw new Error(`schema with key or id "${b}" already exists`);
    }
    _compileSchemaEnv(b) {
      if (b.meta ? this._compileMetaSchema(b) : o.compileSchema.call(this, b), !b.validate)
        throw new Error("ajv implementation error");
      return b.validate;
    }
    _compileMetaSchema(b) {
      const P = this.opts;
      this.opts = this._metaOpts;
      try {
        o.compileSchema.call(this, b);
      } finally {
        this.opts = P;
      }
    }
  }
  N.ValidationError = n.default, N.MissingRefError = i.default, e.default = N;
  function C(R, b, P, w = "error") {
    for (const d in R) {
      const $ = d;
      $ in b && this.logger[w](`${P}: option ${d}. ${R[$]}`);
    }
  }
  function z(R) {
    return R = (0, c.normalizeId)(R), this.schemas[R] || this.refs[R];
  }
  function J() {
    const R = this.opts.schemas;
    if (R)
      if (Array.isArray(R))
        this.addSchema(R);
      else
        for (const b in R)
          this.addSchema(R[b], b);
  }
  function le() {
    for (const R in this.opts.formats) {
      const b = this.opts.formats[R];
      b && this.addFormat(R, b);
    }
  }
  function Q(R) {
    if (Array.isArray(R)) {
      this.addVocabulary(R);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (const b in R) {
      const P = R[b];
      P.keyword || (P.keyword = b), this.addKeyword(P);
    }
  }
  function I() {
    const R = { ...this.opts };
    for (const b of v)
      delete R[b];
    return R;
  }
  const W = { log() {
  }, warn() {
  }, error() {
  } };
  function X(R) {
    if (R === !1)
      return W;
    if (R === void 0)
      return console;
    if (R.log && R.warn && R.error)
      return R;
    throw new Error("logger must implement log, warn and error methods");
  }
  const ce = /^[a-z_$][a-z0-9_$:-]*$/i;
  function V(R, b) {
    const { RULES: P } = this;
    if ((0, l.eachItem)(R, (w) => {
      if (P.keywords[w])
        throw new Error(`Keyword ${w} is already defined`);
      if (!ce.test(w))
        throw new Error(`Keyword ${w} has invalid name`);
    }), !!b && b.$data && !("code" in b || "validate" in b))
      throw new Error('$data keyword must have "code" or "validate" function');
  }
  function B(R, b, P) {
    var w;
    const d = b == null ? void 0 : b.post;
    if (P && d)
      throw new Error('keyword with "post" flag cannot have "type"');
    const { RULES: $ } = this;
    let T = d ? $.post : $.rules.find(({ type: x }) => x === P);
    if (T || (T = { type: P, rules: [] }, $.rules.push(T)), $.keywords[R] = !0, !b)
      return;
    const q = {
      keyword: R,
      definition: {
        ...b,
        type: (0, u.getJSONTypes)(b.type),
        schemaType: (0, u.getJSONTypes)(b.schemaType)
      }
    };
    b.before ? Y.call(this, T, q, b.before) : T.rules.push(q), $.all[R] = q, (w = b.implements) === null || w === void 0 || w.forEach((x) => this.addKeyword(x));
  }
  function Y(R, b, P) {
    const w = R.rules.findIndex((d) => d.keyword === P);
    w >= 0 ? R.rules.splice(w, 0, b) : (R.rules.push(b), this.logger.warn(`rule ${P} is not defined`));
  }
  function k(R) {
    let { metaSchema: b } = R;
    b !== void 0 && (R.$data && this.opts.$data && (b = M(b)), R.validateSchema = this.compile(b, !0));
  }
  const j = {
    $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
  };
  function M(R) {
    return { anyOf: [R, j] };
  }
})(VE);
var Mh = {}, xh = {}, Vh = {};
Object.defineProperty(Vh, "__esModule", { value: !0 });
const iM = {
  keyword: "id",
  code() {
    throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  }
};
Vh.default = iM;
var on = {};
Object.defineProperty(on, "__esModule", { value: !0 });
on.callRef = on.getValidate = void 0;
const sM = Os, j0 = Ee, Vt = me, Li = er, U0 = Ct, La = Z, oM = {
  keyword: "$ref",
  schemaType: "string",
  code(e) {
    const { gen: t, schema: r, it: n } = e, { baseId: i, schemaEnv: s, validateName: o, opts: a, self: c } = n, { root: u } = s;
    if ((r === "#" || r === "#/") && i === u.baseId)
      return f();
    const l = U0.resolveRef.call(c, u, i, r);
    if (l === void 0)
      throw new sM.default(n.opts.uriResolver, i, r);
    if (l instanceof U0.SchemaEnv)
      return h(l);
    return p(l);
    function f() {
      if (s === u)
        return fc(e, o, s, s.$async);
      const v = t.scopeValue("root", { ref: u });
      return fc(e, (0, Vt._)`${v}.validate`, u, u.$async);
    }
    function h(v) {
      const g = Vw(e, v);
      fc(e, g, v, v.$async);
    }
    function p(v) {
      const g = t.scopeValue("schema", a.code.source === !0 ? { ref: v, code: (0, Vt.stringify)(v) } : { ref: v }), y = t.name("valid"), m = e.subschema({
        schema: v,
        dataTypes: [],
        schemaPath: Vt.nil,
        topSchemaRef: g,
        errSchemaPath: r
      }, y);
      e.mergeEvaluated(m), e.ok(y);
    }
  }
};
function Vw(e, t) {
  const { gen: r } = e;
  return t.validate ? r.scopeValue("validate", { ref: t.validate }) : (0, Vt._)`${r.scopeValue("wrapper", { ref: t })}.validate`;
}
on.getValidate = Vw;
function fc(e, t, r, n) {
  const { gen: i, it: s } = e, { allErrors: o, schemaEnv: a, opts: c } = s, u = c.passContext ? Li.default.this : Vt.nil;
  n ? l() : f();
  function l() {
    if (!a.$async)
      throw new Error("async schema referenced by sync schema");
    const v = i.let("valid");
    i.try(() => {
      i.code((0, Vt._)`await ${(0, j0.callValidateCode)(e, t, u)}`), p(t), o || i.assign(v, !0);
    }, (g) => {
      i.if((0, Vt._)`!(${g} instanceof ${s.ValidationError})`, () => i.throw(g)), h(g), o || i.assign(v, !1);
    }), e.ok(v);
  }
  function f() {
    e.result((0, j0.callValidateCode)(e, t, u), () => p(t), () => h(t));
  }
  function h(v) {
    const g = (0, Vt._)`${v}.errors`;
    i.assign(Li.default.vErrors, (0, Vt._)`${Li.default.vErrors} === null ? ${g} : ${Li.default.vErrors}.concat(${g})`), i.assign(Li.default.errors, (0, Vt._)`${Li.default.vErrors}.length`);
  }
  function p(v) {
    var g;
    if (!s.opts.unevaluated)
      return;
    const y = (g = r == null ? void 0 : r.validate) === null || g === void 0 ? void 0 : g.evaluated;
    if (s.props !== !0)
      if (y && !y.dynamicProps)
        y.props !== void 0 && (s.props = La.mergeEvaluated.props(i, y.props, s.props));
      else {
        const m = i.var("props", (0, Vt._)`${v}.evaluated.props`);
        s.props = La.mergeEvaluated.props(i, m, s.props, Vt.Name);
      }
    if (s.items !== !0)
      if (y && !y.dynamicItems)
        y.items !== void 0 && (s.items = La.mergeEvaluated.items(i, y.items, s.items));
      else {
        const m = i.var("items", (0, Vt._)`${v}.evaluated.items`);
        s.items = La.mergeEvaluated.items(i, m, s.items, Vt.Name);
      }
  }
}
on.callRef = fc;
on.default = oM;
Object.defineProperty(xh, "__esModule", { value: !0 });
const aM = Vh, cM = on, lM = [
  "$schema",
  "$id",
  "$defs",
  "$vocabulary",
  { keyword: "$comment" },
  "definitions",
  aM.default,
  cM.default
];
xh.default = lM;
var qh = {}, Bh = {};
Object.defineProperty(Bh, "__esModule", { value: !0 });
const Mc = me, yn = Mc.operators, xc = {
  maximum: { okStr: "<=", ok: yn.LTE, fail: yn.GT },
  minimum: { okStr: ">=", ok: yn.GTE, fail: yn.LT },
  exclusiveMaximum: { okStr: "<", ok: yn.LT, fail: yn.GTE },
  exclusiveMinimum: { okStr: ">", ok: yn.GT, fail: yn.LTE }
}, uM = {
  message: ({ keyword: e, schemaCode: t }) => (0, Mc.str)`must be ${xc[e].okStr} ${t}`,
  params: ({ keyword: e, schemaCode: t }) => (0, Mc._)`{comparison: ${xc[e].okStr}, limit: ${t}}`
}, fM = {
  keyword: Object.keys(xc),
  type: "number",
  schemaType: "number",
  $data: !0,
  error: uM,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e;
    e.fail$data((0, Mc._)`${r} ${xc[t].fail} ${n} || isNaN(${r})`);
  }
};
Bh.default = fM;
var Hh = {};
Object.defineProperty(Hh, "__esModule", { value: !0 });
const mo = me, dM = {
  message: ({ schemaCode: e }) => (0, mo.str)`must be multiple of ${e}`,
  params: ({ schemaCode: e }) => (0, mo._)`{multipleOf: ${e}}`
}, hM = {
  keyword: "multipleOf",
  type: "number",
  schemaType: "number",
  $data: !0,
  error: dM,
  code(e) {
    const { gen: t, data: r, schemaCode: n, it: i } = e, s = i.opts.multipleOfPrecision, o = t.let("res"), a = s ? (0, mo._)`Math.abs(Math.round(${o}) - ${o}) > 1e-${s}` : (0, mo._)`${o} !== parseInt(${o})`;
    e.fail$data((0, mo._)`(${n} === 0 || (${o} = ${r}/${n}, ${a}))`);
  }
};
Hh.default = hM;
var Gh = {}, zh = {};
Object.defineProperty(zh, "__esModule", { value: !0 });
function qw(e) {
  const t = e.length;
  let r = 0, n = 0, i;
  for (; n < t; )
    r++, i = e.charCodeAt(n++), i >= 55296 && i <= 56319 && n < t && (i = e.charCodeAt(n), (i & 64512) === 56320 && n++);
  return r;
}
zh.default = qw;
qw.code = 'require("ajv/dist/runtime/ucs2length").default';
Object.defineProperty(Gh, "__esModule", { value: !0 });
const oi = me, pM = Z, mM = zh, gM = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxLength" ? "more" : "fewer";
    return (0, oi.str)`must NOT have ${r} than ${t} characters`;
  },
  params: ({ schemaCode: e }) => (0, oi._)`{limit: ${e}}`
}, yM = {
  keyword: ["maxLength", "minLength"],
  type: "string",
  schemaType: "number",
  $data: !0,
  error: gM,
  code(e) {
    const { keyword: t, data: r, schemaCode: n, it: i } = e, s = t === "maxLength" ? oi.operators.GT : oi.operators.LT, o = i.opts.unicode === !1 ? (0, oi._)`${r}.length` : (0, oi._)`${(0, pM.useFunc)(e.gen, mM.default)}(${r})`;
    e.fail$data((0, oi._)`${o} ${s} ${n}`);
  }
};
Gh.default = yM;
var Wh = {};
Object.defineProperty(Wh, "__esModule", { value: !0 });
const $M = Ee, vM = Z, rs = me, _M = {
  message: ({ schemaCode: e }) => (0, rs.str)`must match pattern "${e}"`,
  params: ({ schemaCode: e }) => (0, rs._)`{pattern: ${e}}`
}, EM = {
  keyword: "pattern",
  type: "string",
  schemaType: "string",
  $data: !0,
  error: _M,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e, a = o.opts.unicodeRegExp ? "u" : "";
    if (n) {
      const { regExp: c } = o.opts.code, u = c.code === "new RegExp" ? (0, rs._)`new RegExp` : (0, vM.useFunc)(t, c), l = t.let("valid");
      t.try(() => t.assign(l, (0, rs._)`${u}(${s}, ${a}).test(${r})`), () => t.assign(l, !1)), e.fail$data((0, rs._)`!${l}`);
    } else {
      const c = (0, $M.usePattern)(e, i);
      e.fail$data((0, rs._)`!${c}.test(${r})`);
    }
  }
};
Wh.default = EM;
var Kh = {};
Object.defineProperty(Kh, "__esModule", { value: !0 });
const go = me, wM = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxProperties" ? "more" : "fewer";
    return (0, go.str)`must NOT have ${r} than ${t} properties`;
  },
  params: ({ schemaCode: e }) => (0, go._)`{limit: ${e}}`
}, bM = {
  keyword: ["maxProperties", "minProperties"],
  type: "object",
  schemaType: "number",
  $data: !0,
  error: wM,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxProperties" ? go.operators.GT : go.operators.LT;
    e.fail$data((0, go._)`Object.keys(${r}).length ${i} ${n}`);
  }
};
Kh.default = bM;
var Yh = {};
Object.defineProperty(Yh, "__esModule", { value: !0 });
const Ks = Ee, yo = me, SM = Z, PM = {
  message: ({ params: { missingProperty: e } }) => (0, yo.str)`must have required property '${e}'`,
  params: ({ params: { missingProperty: e } }) => (0, yo._)`{missingProperty: ${e}}`
}, TM = {
  keyword: "required",
  type: "object",
  schemaType: "array",
  $data: !0,
  error: PM,
  code(e) {
    const { gen: t, schema: r, schemaCode: n, data: i, $data: s, it: o } = e, { opts: a } = o;
    if (!s && r.length === 0)
      return;
    const c = r.length >= a.loopRequired;
    if (o.allErrors ? u() : l(), a.strictRequired) {
      const p = e.parentSchema.properties, { definedProperties: v } = e.it;
      for (const g of r)
        if ((p == null ? void 0 : p[g]) === void 0 && !v.has(g)) {
          const y = o.schemaEnv.baseId + o.errSchemaPath, m = `required property "${g}" is not defined at "${y}" (strictRequired)`;
          (0, SM.checkStrictMode)(o, m, o.opts.strictRequired);
        }
    }
    function u() {
      if (c || s)
        e.block$data(yo.nil, f);
      else
        for (const p of r)
          (0, Ks.checkReportMissingProp)(e, p);
    }
    function l() {
      const p = t.let("missing");
      if (c || s) {
        const v = t.let("valid", !0);
        e.block$data(v, () => h(p, v)), e.ok(v);
      } else
        t.if((0, Ks.checkMissingProp)(e, r, p)), (0, Ks.reportMissingProp)(e, p), t.else();
    }
    function f() {
      t.forOf("prop", n, (p) => {
        e.setParams({ missingProperty: p }), t.if((0, Ks.noPropertyInData)(t, i, p, a.ownProperties), () => e.error());
      });
    }
    function h(p, v) {
      e.setParams({ missingProperty: p }), t.forOf(p, n, () => {
        t.assign(v, (0, Ks.propertyInData)(t, i, p, a.ownProperties)), t.if((0, yo.not)(v), () => {
          e.error(), t.break();
        });
      }, yo.nil);
    }
  }
};
Yh.default = TM;
var Xh = {};
Object.defineProperty(Xh, "__esModule", { value: !0 });
const $o = me, AM = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxItems" ? "more" : "fewer";
    return (0, $o.str)`must NOT have ${r} than ${t} items`;
  },
  params: ({ schemaCode: e }) => (0, $o._)`{limit: ${e}}`
}, OM = {
  keyword: ["maxItems", "minItems"],
  type: "array",
  schemaType: "number",
  $data: !0,
  error: AM,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxItems" ? $o.operators.GT : $o.operators.LT;
    e.fail$data((0, $o._)`${r}.length ${i} ${n}`);
  }
};
Xh.default = OM;
var Jh = {}, ia = {};
Object.defineProperty(ia, "__esModule", { value: !0 });
const Bw = _l;
Bw.code = 'require("ajv/dist/runtime/equal").default';
ia.default = Bw;
Object.defineProperty(Jh, "__esModule", { value: !0 });
const uf = Xe, ot = me, RM = Z, NM = ia, IM = {
  message: ({ params: { i: e, j: t } }) => (0, ot.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
  params: ({ params: { i: e, j: t } }) => (0, ot._)`{i: ${e}, j: ${t}}`
}, CM = {
  keyword: "uniqueItems",
  type: "array",
  schemaType: "boolean",
  $data: !0,
  error: IM,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, parentSchema: s, schemaCode: o, it: a } = e;
    if (!n && !i)
      return;
    const c = t.let("valid"), u = s.items ? (0, uf.getSchemaTypes)(s.items) : [];
    e.block$data(c, l, (0, ot._)`${o} === false`), e.ok(c);
    function l() {
      const v = t.let("i", (0, ot._)`${r}.length`), g = t.let("j");
      e.setParams({ i: v, j: g }), t.assign(c, !0), t.if((0, ot._)`${v} > 1`, () => (f() ? h : p)(v, g));
    }
    function f() {
      return u.length > 0 && !u.some((v) => v === "object" || v === "array");
    }
    function h(v, g) {
      const y = t.name("item"), m = (0, uf.checkDataTypes)(u, y, a.opts.strictNumbers, uf.DataType.Wrong), E = t.const("indices", (0, ot._)`{}`);
      t.for((0, ot._)`;${v}--;`, () => {
        t.let(y, (0, ot._)`${r}[${v}]`), t.if(m, (0, ot._)`continue`), u.length > 1 && t.if((0, ot._)`typeof ${y} == "string"`, (0, ot._)`${y} += "_"`), t.if((0, ot._)`typeof ${E}[${y}] == "number"`, () => {
          t.assign(g, (0, ot._)`${E}[${y}]`), e.error(), t.assign(c, !1).break();
        }).code((0, ot._)`${E}[${y}] = ${v}`);
      });
    }
    function p(v, g) {
      const y = (0, RM.useFunc)(t, NM.default), m = t.name("outer");
      t.label(m).for((0, ot._)`;${v}--;`, () => t.for((0, ot._)`${g} = ${v}; ${g}--;`, () => t.if((0, ot._)`${y}(${r}[${v}], ${r}[${g}])`, () => {
        e.error(), t.assign(c, !1).break(m);
      })));
    }
  }
};
Jh.default = CM;
var Qh = {};
Object.defineProperty(Qh, "__esModule", { value: !0 });
const ed = me, DM = Z, kM = ia, FM = {
  message: "must be equal to constant",
  params: ({ schemaCode: e }) => (0, ed._)`{allowedValue: ${e}}`
}, LM = {
  keyword: "const",
  $data: !0,
  error: FM,
  code(e) {
    const { gen: t, data: r, $data: n, schemaCode: i, schema: s } = e;
    n || s && typeof s == "object" ? e.fail$data((0, ed._)`!${(0, DM.useFunc)(t, kM.default)}(${r}, ${i})`) : e.fail((0, ed._)`${s} !== ${r}`);
  }
};
Qh.default = LM;
var Zh = {};
Object.defineProperty(Zh, "__esModule", { value: !0 });
const ro = me, jM = Z, UM = ia, MM = {
  message: "must be equal to one of the allowed values",
  params: ({ schemaCode: e }) => (0, ro._)`{allowedValues: ${e}}`
}, xM = {
  keyword: "enum",
  schemaType: "array",
  $data: !0,
  error: MM,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e;
    if (!n && i.length === 0)
      throw new Error("enum must have non-empty array");
    const a = i.length >= o.opts.loopEnum;
    let c;
    const u = () => c ?? (c = (0, jM.useFunc)(t, UM.default));
    let l;
    if (a || n)
      l = t.let("valid"), e.block$data(l, f);
    else {
      if (!Array.isArray(i))
        throw new Error("ajv implementation error");
      const p = t.const("vSchema", s);
      l = (0, ro.or)(...i.map((v, g) => h(p, g)));
    }
    e.pass(l);
    function f() {
      t.assign(l, !1), t.forOf("v", s, (p) => t.if((0, ro._)`${u()}(${r}, ${p})`, () => t.assign(l, !0).break()));
    }
    function h(p, v) {
      const g = i[v];
      return typeof g == "object" && g !== null ? (0, ro._)`${u()}(${r}, ${p}[${v}])` : (0, ro._)`${r} === ${g}`;
    }
  }
};
Zh.default = xM;
Object.defineProperty(qh, "__esModule", { value: !0 });
const VM = Bh, qM = Hh, BM = Gh, HM = Wh, GM = Kh, zM = Yh, WM = Xh, KM = Jh, YM = Qh, XM = Zh, JM = [
  // number
  VM.default,
  qM.default,
  // string
  BM.default,
  HM.default,
  // object
  GM.default,
  zM.default,
  // array
  WM.default,
  KM.default,
  // any
  { keyword: "type", schemaType: ["string", "array"] },
  { keyword: "nullable", schemaType: "boolean" },
  YM.default,
  XM.default
];
qh.default = JM;
var ep = {}, Ns = {};
Object.defineProperty(Ns, "__esModule", { value: !0 });
Ns.validateAdditionalItems = void 0;
const ai = me, td = Z, QM = {
  message: ({ params: { len: e } }) => (0, ai.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, ai._)`{limit: ${e}}`
}, ZM = {
  keyword: "additionalItems",
  type: "array",
  schemaType: ["boolean", "object"],
  before: "uniqueItems",
  error: QM,
  code(e) {
    const { parentSchema: t, it: r } = e, { items: n } = t;
    if (!Array.isArray(n)) {
      (0, td.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    Hw(e, n);
  }
};
function Hw(e, t) {
  const { gen: r, schema: n, data: i, keyword: s, it: o } = e;
  o.items = !0;
  const a = r.const("len", (0, ai._)`${i}.length`);
  if (n === !1)
    e.setParams({ len: t.length }), e.pass((0, ai._)`${a} <= ${t.length}`);
  else if (typeof n == "object" && !(0, td.alwaysValidSchema)(o, n)) {
    const u = r.var("valid", (0, ai._)`${a} <= ${t.length}`);
    r.if((0, ai.not)(u), () => c(u)), e.ok(u);
  }
  function c(u) {
    r.forRange("i", t.length, a, (l) => {
      e.subschema({ keyword: s, dataProp: l, dataPropType: td.Type.Num }, u), o.allErrors || r.if((0, ai.not)(u), () => r.break());
    });
  }
}
Ns.validateAdditionalItems = Hw;
Ns.default = ZM;
var tp = {}, Is = {};
Object.defineProperty(Is, "__esModule", { value: !0 });
Is.validateTuple = void 0;
const M0 = me, dc = Z, e2 = Ee, t2 = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "array", "boolean"],
  before: "uniqueItems",
  code(e) {
    const { schema: t, it: r } = e;
    if (Array.isArray(t))
      return Gw(e, "additionalItems", t);
    r.items = !0, !(0, dc.alwaysValidSchema)(r, t) && e.ok((0, e2.validateArray)(e));
  }
};
function Gw(e, t, r = e.schema) {
  const { gen: n, parentSchema: i, data: s, keyword: o, it: a } = e;
  l(i), a.opts.unevaluated && r.length && a.items !== !0 && (a.items = dc.mergeEvaluated.items(n, r.length, a.items));
  const c = n.name("valid"), u = n.const("len", (0, M0._)`${s}.length`);
  r.forEach((f, h) => {
    (0, dc.alwaysValidSchema)(a, f) || (n.if((0, M0._)`${u} > ${h}`, () => e.subschema({
      keyword: o,
      schemaProp: h,
      dataProp: h
    }, c)), e.ok(c));
  });
  function l(f) {
    const { opts: h, errSchemaPath: p } = a, v = r.length, g = v === f.minItems && (v === f.maxItems || f[t] === !1);
    if (h.strictTuples && !g) {
      const y = `"${o}" is ${v}-tuple, but minItems or maxItems/${t} are not specified or different at path "${p}"`;
      (0, dc.checkStrictMode)(a, y, h.strictTuples);
    }
  }
}
Is.validateTuple = Gw;
Is.default = t2;
Object.defineProperty(tp, "__esModule", { value: !0 });
const r2 = Is, n2 = {
  keyword: "prefixItems",
  type: "array",
  schemaType: ["array"],
  before: "uniqueItems",
  code: (e) => (0, r2.validateTuple)(e, "items")
};
tp.default = n2;
var rp = {};
Object.defineProperty(rp, "__esModule", { value: !0 });
const x0 = me, i2 = Z, s2 = Ee, o2 = Ns, a2 = {
  message: ({ params: { len: e } }) => (0, x0.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, x0._)`{limit: ${e}}`
}, c2 = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  error: a2,
  code(e) {
    const { schema: t, parentSchema: r, it: n } = e, { prefixItems: i } = r;
    n.items = !0, !(0, i2.alwaysValidSchema)(n, t) && (i ? (0, o2.validateAdditionalItems)(e, i) : e.ok((0, s2.validateArray)(e)));
  }
};
rp.default = c2;
var np = {};
Object.defineProperty(np, "__esModule", { value: !0 });
const cr = me, ja = Z, l2 = {
  message: ({ params: { min: e, max: t } }) => t === void 0 ? (0, cr.str)`must contain at least ${e} valid item(s)` : (0, cr.str)`must contain at least ${e} and no more than ${t} valid item(s)`,
  params: ({ params: { min: e, max: t } }) => t === void 0 ? (0, cr._)`{minContains: ${e}}` : (0, cr._)`{minContains: ${e}, maxContains: ${t}}`
}, u2 = {
  keyword: "contains",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  trackErrors: !0,
  error: l2,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    let o, a;
    const { minContains: c, maxContains: u } = n;
    s.opts.next ? (o = c === void 0 ? 1 : c, a = u) : o = 1;
    const l = t.const("len", (0, cr._)`${i}.length`);
    if (e.setParams({ min: o, max: a }), a === void 0 && o === 0) {
      (0, ja.checkStrictMode)(s, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (a !== void 0 && o > a) {
      (0, ja.checkStrictMode)(s, '"minContains" > "maxContains" is always invalid'), e.fail();
      return;
    }
    if ((0, ja.alwaysValidSchema)(s, r)) {
      let g = (0, cr._)`${l} >= ${o}`;
      a !== void 0 && (g = (0, cr._)`${g} && ${l} <= ${a}`), e.pass(g);
      return;
    }
    s.items = !0;
    const f = t.name("valid");
    a === void 0 && o === 1 ? p(f, () => t.if(f, () => t.break())) : o === 0 ? (t.let(f, !0), a !== void 0 && t.if((0, cr._)`${i}.length > 0`, h)) : (t.let(f, !1), h()), e.result(f, () => e.reset());
    function h() {
      const g = t.name("_valid"), y = t.let("count", 0);
      p(g, () => t.if(g, () => v(y)));
    }
    function p(g, y) {
      t.forRange("i", 0, l, (m) => {
        e.subschema({
          keyword: "contains",
          dataProp: m,
          dataPropType: ja.Type.Num,
          compositeRule: !0
        }, g), y();
      });
    }
    function v(g) {
      t.code((0, cr._)`${g}++`), a === void 0 ? t.if((0, cr._)`${g} >= ${o}`, () => t.assign(f, !0).break()) : (t.if((0, cr._)`${g} > ${a}`, () => t.assign(f, !1).break()), o === 1 ? t.assign(f, !0) : t.if((0, cr._)`${g} >= ${o}`, () => t.assign(f, !0)));
    }
  }
};
np.default = u2;
var Pl = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
  const t = me, r = Z, n = Ee;
  e.error = {
    message: ({ params: { property: c, depsCount: u, deps: l } }) => {
      const f = u === 1 ? "property" : "properties";
      return (0, t.str)`must have ${f} ${l} when property ${c} is present`;
    },
    params: ({ params: { property: c, depsCount: u, deps: l, missingProperty: f } }) => (0, t._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${u},
    deps: ${l}}`
    // TODO change to reference
  };
  const i = {
    keyword: "dependencies",
    type: "object",
    schemaType: "object",
    error: e.error,
    code(c) {
      const [u, l] = s(c);
      o(c, u), a(c, l);
    }
  };
  function s({ schema: c }) {
    const u = {}, l = {};
    for (const f in c) {
      if (f === "__proto__")
        continue;
      const h = Array.isArray(c[f]) ? u : l;
      h[f] = c[f];
    }
    return [u, l];
  }
  function o(c, u = c.schema) {
    const { gen: l, data: f, it: h } = c;
    if (Object.keys(u).length === 0)
      return;
    const p = l.let("missing");
    for (const v in u) {
      const g = u[v];
      if (g.length === 0)
        continue;
      const y = (0, n.propertyInData)(l, f, v, h.opts.ownProperties);
      c.setParams({
        property: v,
        depsCount: g.length,
        deps: g.join(", ")
      }), h.allErrors ? l.if(y, () => {
        for (const m of g)
          (0, n.checkReportMissingProp)(c, m);
      }) : (l.if((0, t._)`${y} && (${(0, n.checkMissingProp)(c, g, p)})`), (0, n.reportMissingProp)(c, p), l.else());
    }
  }
  e.validatePropertyDeps = o;
  function a(c, u = c.schema) {
    const { gen: l, data: f, keyword: h, it: p } = c, v = l.name("valid");
    for (const g in u)
      (0, r.alwaysValidSchema)(p, u[g]) || (l.if(
        (0, n.propertyInData)(l, f, g, p.opts.ownProperties),
        () => {
          const y = c.subschema({ keyword: h, schemaProp: g }, v);
          c.mergeValidEvaluated(y, v);
        },
        () => l.var(v, !0)
        // TODO var
      ), c.ok(v));
  }
  e.validateSchemaDeps = a, e.default = i;
})(Pl);
var ip = {};
Object.defineProperty(ip, "__esModule", { value: !0 });
const zw = me, f2 = Z, d2 = {
  message: "property name must be valid",
  params: ({ params: e }) => (0, zw._)`{propertyName: ${e.propertyName}}`
}, h2 = {
  keyword: "propertyNames",
  type: "object",
  schemaType: ["object", "boolean"],
  error: d2,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e;
    if ((0, f2.alwaysValidSchema)(i, r))
      return;
    const s = t.name("valid");
    t.forIn("key", n, (o) => {
      e.setParams({ propertyName: o }), e.subschema({
        keyword: "propertyNames",
        data: o,
        dataTypes: ["string"],
        propertyName: o,
        compositeRule: !0
      }, s), t.if((0, zw.not)(s), () => {
        e.error(!0), i.allErrors || t.break();
      });
    }), e.ok(s);
  }
};
ip.default = h2;
var Tl = {};
Object.defineProperty(Tl, "__esModule", { value: !0 });
const Ua = Ee, mr = me, p2 = er, Ma = Z, m2 = {
  message: "must NOT have additional properties",
  params: ({ params: e }) => (0, mr._)`{additionalProperty: ${e.additionalProperty}}`
}, g2 = {
  keyword: "additionalProperties",
  type: ["object"],
  schemaType: ["boolean", "object"],
  allowUndefined: !0,
  trackErrors: !0,
  error: m2,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, errsCount: s, it: o } = e;
    if (!s)
      throw new Error("ajv implementation error");
    const { allErrors: a, opts: c } = o;
    if (o.props = !0, c.removeAdditional !== "all" && (0, Ma.alwaysValidSchema)(o, r))
      return;
    const u = (0, Ua.allSchemaProperties)(n.properties), l = (0, Ua.allSchemaProperties)(n.patternProperties);
    f(), e.ok((0, mr._)`${s} === ${p2.default.errors}`);
    function f() {
      t.forIn("key", i, (y) => {
        !u.length && !l.length ? v(y) : t.if(h(y), () => v(y));
      });
    }
    function h(y) {
      let m;
      if (u.length > 8) {
        const E = (0, Ma.schemaRefOrVal)(o, n.properties, "properties");
        m = (0, Ua.isOwnProperty)(t, E, y);
      } else u.length ? m = (0, mr.or)(...u.map((E) => (0, mr._)`${y} === ${E}`)) : m = mr.nil;
      return l.length && (m = (0, mr.or)(m, ...l.map((E) => (0, mr._)`${(0, Ua.usePattern)(e, E)}.test(${y})`))), (0, mr.not)(m);
    }
    function p(y) {
      t.code((0, mr._)`delete ${i}[${y}]`);
    }
    function v(y) {
      if (c.removeAdditional === "all" || c.removeAdditional && r === !1) {
        p(y);
        return;
      }
      if (r === !1) {
        e.setParams({ additionalProperty: y }), e.error(), a || t.break();
        return;
      }
      if (typeof r == "object" && !(0, Ma.alwaysValidSchema)(o, r)) {
        const m = t.name("valid");
        c.removeAdditional === "failing" ? (g(y, m, !1), t.if((0, mr.not)(m), () => {
          e.reset(), p(y);
        })) : (g(y, m), a || t.if((0, mr.not)(m), () => t.break()));
      }
    }
    function g(y, m, E) {
      const O = {
        keyword: "additionalProperties",
        dataProp: y,
        dataPropType: Ma.Type.Str
      };
      E === !1 && Object.assign(O, {
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }), e.subschema(O, m);
    }
  }
};
Tl.default = g2;
var sp = {};
Object.defineProperty(sp, "__esModule", { value: !0 });
const y2 = Er, V0 = Ee, ff = Z, q0 = Tl, $2 = {
  keyword: "properties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    s.opts.removeAdditional === "all" && n.additionalProperties === void 0 && q0.default.code(new y2.KeywordCxt(s, q0.default, "additionalProperties"));
    const o = (0, V0.allSchemaProperties)(r);
    for (const f of o)
      s.definedProperties.add(f);
    s.opts.unevaluated && o.length && s.props !== !0 && (s.props = ff.mergeEvaluated.props(t, (0, ff.toHash)(o), s.props));
    const a = o.filter((f) => !(0, ff.alwaysValidSchema)(s, r[f]));
    if (a.length === 0)
      return;
    const c = t.name("valid");
    for (const f of a)
      u(f) ? l(f) : (t.if((0, V0.propertyInData)(t, i, f, s.opts.ownProperties)), l(f), s.allErrors || t.else().var(c, !0), t.endIf()), e.it.definedProperties.add(f), e.ok(c);
    function u(f) {
      return s.opts.useDefaults && !s.compositeRule && r[f].default !== void 0;
    }
    function l(f) {
      e.subschema({
        keyword: "properties",
        schemaProp: f,
        dataProp: f
      }, c);
    }
  }
};
sp.default = $2;
var op = {};
Object.defineProperty(op, "__esModule", { value: !0 });
const B0 = Ee, xa = me, H0 = Z, G0 = Z, v2 = {
  keyword: "patternProperties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, data: n, parentSchema: i, it: s } = e, { opts: o } = s, a = (0, B0.allSchemaProperties)(r), c = a.filter((g) => (0, H0.alwaysValidSchema)(s, r[g]));
    if (a.length === 0 || c.length === a.length && (!s.opts.unevaluated || s.props === !0))
      return;
    const u = o.strictSchema && !o.allowMatchingProperties && i.properties, l = t.name("valid");
    s.props !== !0 && !(s.props instanceof xa.Name) && (s.props = (0, G0.evaluatedPropsToName)(t, s.props));
    const { props: f } = s;
    h();
    function h() {
      for (const g of a)
        u && p(g), s.allErrors ? v(g) : (t.var(l, !0), v(g), t.if(l));
    }
    function p(g) {
      for (const y in u)
        new RegExp(g).test(y) && (0, H0.checkStrictMode)(s, `property ${y} matches pattern ${g} (use allowMatchingProperties)`);
    }
    function v(g) {
      t.forIn("key", n, (y) => {
        t.if((0, xa._)`${(0, B0.usePattern)(e, g)}.test(${y})`, () => {
          const m = c.includes(g);
          m || e.subschema({
            keyword: "patternProperties",
            schemaProp: g,
            dataProp: y,
            dataPropType: G0.Type.Str
          }, l), s.opts.unevaluated && f !== !0 ? t.assign((0, xa._)`${f}[${y}]`, !0) : !m && !s.allErrors && t.if((0, xa.not)(l), () => t.break());
        });
      });
    }
  }
};
op.default = v2;
var ap = {};
Object.defineProperty(ap, "__esModule", { value: !0 });
const _2 = Z, E2 = {
  keyword: "not",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if ((0, _2.alwaysValidSchema)(n, r)) {
      e.fail();
      return;
    }
    const i = t.name("valid");
    e.subschema({
      keyword: "not",
      compositeRule: !0,
      createErrors: !1,
      allErrors: !1
    }, i), e.failResult(i, () => e.reset(), () => e.error());
  },
  error: { message: "must NOT be valid" }
};
ap.default = E2;
var cp = {};
Object.defineProperty(cp, "__esModule", { value: !0 });
const w2 = Ee, b2 = {
  keyword: "anyOf",
  schemaType: "array",
  trackErrors: !0,
  code: w2.validateUnion,
  error: { message: "must match a schema in anyOf" }
};
cp.default = b2;
var lp = {};
Object.defineProperty(lp, "__esModule", { value: !0 });
const hc = me, S2 = Z, P2 = {
  message: "must match exactly one schema in oneOf",
  params: ({ params: e }) => (0, hc._)`{passingSchemas: ${e.passing}}`
}, T2 = {
  keyword: "oneOf",
  schemaType: "array",
  trackErrors: !0,
  error: P2,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, it: i } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    if (i.opts.discriminator && n.discriminator)
      return;
    const s = r, o = t.let("valid", !1), a = t.let("passing", null), c = t.name("_valid");
    e.setParams({ passing: a }), t.block(u), e.result(o, () => e.reset(), () => e.error(!0));
    function u() {
      s.forEach((l, f) => {
        let h;
        (0, S2.alwaysValidSchema)(i, l) ? t.var(c, !0) : h = e.subschema({
          keyword: "oneOf",
          schemaProp: f,
          compositeRule: !0
        }, c), f > 0 && t.if((0, hc._)`${c} && ${o}`).assign(o, !1).assign(a, (0, hc._)`[${a}, ${f}]`).else(), t.if(c, () => {
          t.assign(o, !0), t.assign(a, f), h && e.mergeEvaluated(h, hc.Name);
        });
      });
    }
  }
};
lp.default = T2;
var up = {};
Object.defineProperty(up, "__esModule", { value: !0 });
const A2 = Z, O2 = {
  keyword: "allOf",
  schemaType: "array",
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    const i = t.name("valid");
    r.forEach((s, o) => {
      if ((0, A2.alwaysValidSchema)(n, s))
        return;
      const a = e.subschema({ keyword: "allOf", schemaProp: o }, i);
      e.ok(i), e.mergeEvaluated(a);
    });
  }
};
up.default = O2;
var fp = {};
Object.defineProperty(fp, "__esModule", { value: !0 });
const Vc = me, Ww = Z, R2 = {
  message: ({ params: e }) => (0, Vc.str)`must match "${e.ifClause}" schema`,
  params: ({ params: e }) => (0, Vc._)`{failingKeyword: ${e.ifClause}}`
}, N2 = {
  keyword: "if",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  error: R2,
  code(e) {
    const { gen: t, parentSchema: r, it: n } = e;
    r.then === void 0 && r.else === void 0 && (0, Ww.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
    const i = z0(n, "then"), s = z0(n, "else");
    if (!i && !s)
      return;
    const o = t.let("valid", !0), a = t.name("_valid");
    if (c(), e.reset(), i && s) {
      const l = t.let("ifClause");
      e.setParams({ ifClause: l }), t.if(a, u("then", l), u("else", l));
    } else i ? t.if(a, u("then")) : t.if((0, Vc.not)(a), u("else"));
    e.pass(o, () => e.error(!0));
    function c() {
      const l = e.subschema({
        keyword: "if",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, a);
      e.mergeEvaluated(l);
    }
    function u(l, f) {
      return () => {
        const h = e.subschema({ keyword: l }, a);
        t.assign(o, a), e.mergeValidEvaluated(h, o), f ? t.assign(f, (0, Vc._)`${l}`) : e.setParams({ ifClause: l });
      };
    }
  }
};
function z0(e, t) {
  const r = e.schema[t];
  return r !== void 0 && !(0, Ww.alwaysValidSchema)(e, r);
}
fp.default = N2;
var dp = {};
Object.defineProperty(dp, "__esModule", { value: !0 });
const I2 = Z, C2 = {
  keyword: ["then", "else"],
  schemaType: ["object", "boolean"],
  code({ keyword: e, parentSchema: t, it: r }) {
    t.if === void 0 && (0, I2.checkStrictMode)(r, `"${e}" without "if" is ignored`);
  }
};
dp.default = C2;
Object.defineProperty(ep, "__esModule", { value: !0 });
const D2 = Ns, k2 = tp, F2 = Is, L2 = rp, j2 = np, U2 = Pl, M2 = ip, x2 = Tl, V2 = sp, q2 = op, B2 = ap, H2 = cp, G2 = lp, z2 = up, W2 = fp, K2 = dp;
function Y2(e = !1) {
  const t = [
    // any
    B2.default,
    H2.default,
    G2.default,
    z2.default,
    W2.default,
    K2.default,
    // object
    M2.default,
    x2.default,
    U2.default,
    V2.default,
    q2.default
  ];
  return e ? t.push(k2.default, L2.default) : t.push(D2.default, F2.default), t.push(j2.default), t;
}
ep.default = Y2;
var hp = {}, Cs = {};
Object.defineProperty(Cs, "__esModule", { value: !0 });
Cs.dynamicAnchor = void 0;
const df = me, X2 = er, W0 = Ct, J2 = on, Q2 = {
  keyword: "$dynamicAnchor",
  schemaType: "string",
  code: (e) => Kw(e, e.schema)
};
function Kw(e, t) {
  const { gen: r, it: n } = e;
  n.schemaEnv.root.dynamicAnchors[t] = !0;
  const i = (0, df._)`${X2.default.dynamicAnchors}${(0, df.getProperty)(t)}`, s = n.errSchemaPath === "#" ? n.validateName : Z2(e);
  r.if((0, df._)`!${i}`, () => r.assign(i, s));
}
Cs.dynamicAnchor = Kw;
function Z2(e) {
  const { schemaEnv: t, schema: r, self: n } = e.it, { root: i, baseId: s, localRefs: o, meta: a } = t.root, { schemaId: c } = n.opts, u = new W0.SchemaEnv({ schema: r, schemaId: c, root: i, baseId: s, localRefs: o, meta: a });
  return W0.compileSchema.call(n, u), (0, J2.getValidate)(e, u);
}
Cs.default = Q2;
var Ds = {};
Object.defineProperty(Ds, "__esModule", { value: !0 });
Ds.dynamicRef = void 0;
const K0 = me, ex = er, Y0 = on, tx = {
  keyword: "$dynamicRef",
  schemaType: "string",
  code: (e) => Yw(e, e.schema)
};
function Yw(e, t) {
  const { gen: r, keyword: n, it: i } = e;
  if (t[0] !== "#")
    throw new Error(`"${n}" only supports hash fragment reference`);
  const s = t.slice(1);
  if (i.allErrors)
    o();
  else {
    const c = r.let("valid", !1);
    o(c), e.ok(c);
  }
  function o(c) {
    if (i.schemaEnv.root.dynamicAnchors[s]) {
      const u = r.let("_v", (0, K0._)`${ex.default.dynamicAnchors}${(0, K0.getProperty)(s)}`);
      r.if(u, a(u, c), a(i.validateName, c));
    } else
      a(i.validateName, c)();
  }
  function a(c, u) {
    return u ? () => r.block(() => {
      (0, Y0.callRef)(e, c), r.let(u, !0);
    }) : () => (0, Y0.callRef)(e, c);
  }
}
Ds.dynamicRef = Yw;
Ds.default = tx;
var pp = {};
Object.defineProperty(pp, "__esModule", { value: !0 });
const rx = Cs, nx = Z, ix = {
  keyword: "$recursiveAnchor",
  schemaType: "boolean",
  code(e) {
    e.schema ? (0, rx.dynamicAnchor)(e, "") : (0, nx.checkStrictMode)(e.it, "$recursiveAnchor: false is ignored");
  }
};
pp.default = ix;
var mp = {};
Object.defineProperty(mp, "__esModule", { value: !0 });
const sx = Ds, ox = {
  keyword: "$recursiveRef",
  schemaType: "string",
  code: (e) => (0, sx.dynamicRef)(e, e.schema)
};
mp.default = ox;
Object.defineProperty(hp, "__esModule", { value: !0 });
const ax = Cs, cx = Ds, lx = pp, ux = mp, fx = [ax.default, cx.default, lx.default, ux.default];
hp.default = fx;
var gp = {}, yp = {};
Object.defineProperty(yp, "__esModule", { value: !0 });
const X0 = Pl, dx = {
  keyword: "dependentRequired",
  type: "object",
  schemaType: "object",
  error: X0.error,
  code: (e) => (0, X0.validatePropertyDeps)(e)
};
yp.default = dx;
var $p = {};
Object.defineProperty($p, "__esModule", { value: !0 });
const hx = Pl, px = {
  keyword: "dependentSchemas",
  type: "object",
  schemaType: "object",
  code: (e) => (0, hx.validateSchemaDeps)(e)
};
$p.default = px;
var vp = {};
Object.defineProperty(vp, "__esModule", { value: !0 });
const mx = Z, gx = {
  keyword: ["maxContains", "minContains"],
  type: "array",
  schemaType: "number",
  code({ keyword: e, parentSchema: t, it: r }) {
    t.contains === void 0 && (0, mx.checkStrictMode)(r, `"${e}" without "contains" is ignored`);
  }
};
vp.default = gx;
Object.defineProperty(gp, "__esModule", { value: !0 });
const yx = yp, $x = $p, vx = vp, _x = [yx.default, $x.default, vx.default];
gp.default = _x;
var _p = {}, Ep = {};
Object.defineProperty(Ep, "__esModule", { value: !0 });
const En = me, J0 = Z, Ex = er, wx = {
  message: "must NOT have unevaluated properties",
  params: ({ params: e }) => (0, En._)`{unevaluatedProperty: ${e.unevaluatedProperty}}`
}, bx = {
  keyword: "unevaluatedProperties",
  type: "object",
  schemaType: ["boolean", "object"],
  trackErrors: !0,
  error: wx,
  code(e) {
    const { gen: t, schema: r, data: n, errsCount: i, it: s } = e;
    if (!i)
      throw new Error("ajv implementation error");
    const { allErrors: o, props: a } = s;
    a instanceof En.Name ? t.if((0, En._)`${a} !== true`, () => t.forIn("key", n, (f) => t.if(u(a, f), () => c(f)))) : a !== !0 && t.forIn("key", n, (f) => a === void 0 ? c(f) : t.if(l(a, f), () => c(f))), s.props = !0, e.ok((0, En._)`${i} === ${Ex.default.errors}`);
    function c(f) {
      if (r === !1) {
        e.setParams({ unevaluatedProperty: f }), e.error(), o || t.break();
        return;
      }
      if (!(0, J0.alwaysValidSchema)(s, r)) {
        const h = t.name("valid");
        e.subschema({
          keyword: "unevaluatedProperties",
          dataProp: f,
          dataPropType: J0.Type.Str
        }, h), o || t.if((0, En.not)(h), () => t.break());
      }
    }
    function u(f, h) {
      return (0, En._)`!${f} || !${f}[${h}]`;
    }
    function l(f, h) {
      const p = [];
      for (const v in f)
        f[v] === !0 && p.push((0, En._)`${h} !== ${v}`);
      return (0, En.and)(...p);
    }
  }
};
Ep.default = bx;
var wp = {};
Object.defineProperty(wp, "__esModule", { value: !0 });
const ci = me, Q0 = Z, Sx = {
  message: ({ params: { len: e } }) => (0, ci.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, ci._)`{limit: ${e}}`
}, Px = {
  keyword: "unevaluatedItems",
  type: "array",
  schemaType: ["boolean", "object"],
  error: Sx,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e, s = i.items || 0;
    if (s === !0)
      return;
    const o = t.const("len", (0, ci._)`${n}.length`);
    if (r === !1)
      e.setParams({ len: s }), e.fail((0, ci._)`${o} > ${s}`);
    else if (typeof r == "object" && !(0, Q0.alwaysValidSchema)(i, r)) {
      const c = t.var("valid", (0, ci._)`${o} <= ${s}`);
      t.if((0, ci.not)(c), () => a(c, s)), e.ok(c);
    }
    i.items = !0;
    function a(c, u) {
      t.forRange("i", u, o, (l) => {
        e.subschema({ keyword: "unevaluatedItems", dataProp: l, dataPropType: Q0.Type.Num }, c), i.allErrors || t.if((0, ci.not)(c), () => t.break());
      });
    }
  }
};
wp.default = Px;
Object.defineProperty(_p, "__esModule", { value: !0 });
const Tx = Ep, Ax = wp, Ox = [Tx.default, Ax.default];
_p.default = Ox;
var bp = {}, Sp = {};
Object.defineProperty(Sp, "__esModule", { value: !0 });
const Ge = me, Rx = {
  message: ({ schemaCode: e }) => (0, Ge.str)`must match format "${e}"`,
  params: ({ schemaCode: e }) => (0, Ge._)`{format: ${e}}`
}, Nx = {
  keyword: "format",
  type: ["number", "string"],
  schemaType: "string",
  $data: !0,
  error: Rx,
  code(e, t) {
    const { gen: r, data: n, $data: i, schema: s, schemaCode: o, it: a } = e, { opts: c, errSchemaPath: u, schemaEnv: l, self: f } = a;
    if (!c.validateFormats)
      return;
    i ? h() : p();
    function h() {
      const v = r.scopeValue("formats", {
        ref: f.formats,
        code: c.code.formats
      }), g = r.const("fDef", (0, Ge._)`${v}[${o}]`), y = r.let("fType"), m = r.let("format");
      r.if((0, Ge._)`typeof ${g} == "object" && !(${g} instanceof RegExp)`, () => r.assign(y, (0, Ge._)`${g}.type || "string"`).assign(m, (0, Ge._)`${g}.validate`), () => r.assign(y, (0, Ge._)`"string"`).assign(m, g)), e.fail$data((0, Ge.or)(E(), O()));
      function E() {
        return c.strictSchema === !1 ? Ge.nil : (0, Ge._)`${o} && !${m}`;
      }
      function O() {
        const N = l.$async ? (0, Ge._)`(${g}.async ? await ${m}(${n}) : ${m}(${n}))` : (0, Ge._)`${m}(${n})`, C = (0, Ge._)`(typeof ${m} == "function" ? ${N} : ${m}.test(${n}))`;
        return (0, Ge._)`${m} && ${m} !== true && ${y} === ${t} && !${C}`;
      }
    }
    function p() {
      const v = f.formats[s];
      if (!v) {
        E();
        return;
      }
      if (v === !0)
        return;
      const [g, y, m] = O(v);
      g === t && e.pass(N());
      function E() {
        if (c.strictSchema === !1) {
          f.logger.warn(C());
          return;
        }
        throw new Error(C());
        function C() {
          return `unknown format "${s}" ignored in schema at path "${u}"`;
        }
      }
      function O(C) {
        const z = C instanceof RegExp ? (0, Ge.regexpCode)(C) : c.code.formats ? (0, Ge._)`${c.code.formats}${(0, Ge.getProperty)(s)}` : void 0, J = r.scopeValue("formats", { key: s, ref: C, code: z });
        return typeof C == "object" && !(C instanceof RegExp) ? [C.type || "string", C.validate, (0, Ge._)`${J}.validate`] : ["string", C, J];
      }
      function N() {
        if (typeof v == "object" && !(v instanceof RegExp) && v.async) {
          if (!l.$async)
            throw new Error("async format in sync schema");
          return (0, Ge._)`await ${m}(${n})`;
        }
        return typeof y == "function" ? (0, Ge._)`${m}(${n})` : (0, Ge._)`${m}.test(${n})`;
      }
    }
  }
};
Sp.default = Nx;
Object.defineProperty(bp, "__esModule", { value: !0 });
const Ix = Sp, Cx = [Ix.default];
bp.default = Cx;
var vs = {};
Object.defineProperty(vs, "__esModule", { value: !0 });
vs.contentVocabulary = vs.metadataVocabulary = void 0;
vs.metadataVocabulary = [
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
];
vs.contentVocabulary = [
  "contentMediaType",
  "contentEncoding",
  "contentSchema"
];
Object.defineProperty(Mh, "__esModule", { value: !0 });
const Dx = xh, kx = qh, Fx = ep, Lx = hp, jx = gp, Ux = _p, Mx = bp, Z0 = vs, xx = [
  Lx.default,
  Dx.default,
  kx.default,
  (0, Fx.default)(!0),
  Mx.default,
  Z0.metadataVocabulary,
  Z0.contentVocabulary,
  jx.default,
  Ux.default
];
Mh.default = xx;
var Pp = {}, Al = {};
Object.defineProperty(Al, "__esModule", { value: !0 });
Al.DiscrError = void 0;
var e$;
(function(e) {
  e.Tag = "tag", e.Mapping = "mapping";
})(e$ || (Al.DiscrError = e$ = {}));
Object.defineProperty(Pp, "__esModule", { value: !0 });
const qi = me, rd = Al, t$ = Ct, Vx = Os, qx = Z, Bx = {
  message: ({ params: { discrError: e, tagName: t } }) => e === rd.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
  params: ({ params: { discrError: e, tag: t, tagName: r } }) => (0, qi._)`{error: ${e}, tag: ${r}, tagValue: ${t}}`
}, Hx = {
  keyword: "discriminator",
  type: "object",
  schemaType: "object",
  error: Bx,
  code(e) {
    const { gen: t, data: r, schema: n, parentSchema: i, it: s } = e, { oneOf: o } = i;
    if (!s.opts.discriminator)
      throw new Error("discriminator: requires discriminator option");
    const a = n.propertyName;
    if (typeof a != "string")
      throw new Error("discriminator: requires propertyName");
    if (n.mapping)
      throw new Error("discriminator: mapping is not supported");
    if (!o)
      throw new Error("discriminator: requires oneOf keyword");
    const c = t.let("valid", !1), u = t.const("tag", (0, qi._)`${r}${(0, qi.getProperty)(a)}`);
    t.if((0, qi._)`typeof ${u} == "string"`, () => l(), () => e.error(!1, { discrError: rd.DiscrError.Tag, tag: u, tagName: a })), e.ok(c);
    function l() {
      const p = h();
      t.if(!1);
      for (const v in p)
        t.elseIf((0, qi._)`${u} === ${v}`), t.assign(c, f(p[v]));
      t.else(), e.error(!1, { discrError: rd.DiscrError.Mapping, tag: u, tagName: a }), t.endIf();
    }
    function f(p) {
      const v = t.name("valid"), g = e.subschema({ keyword: "oneOf", schemaProp: p }, v);
      return e.mergeEvaluated(g, qi.Name), v;
    }
    function h() {
      var p;
      const v = {}, g = m(i);
      let y = !0;
      for (let N = 0; N < o.length; N++) {
        let C = o[N];
        if (C != null && C.$ref && !(0, qx.schemaHasRulesButRef)(C, s.self.RULES)) {
          const J = C.$ref;
          if (C = t$.resolveRef.call(s.self, s.schemaEnv.root, s.baseId, J), C instanceof t$.SchemaEnv && (C = C.schema), C === void 0)
            throw new Vx.default(s.opts.uriResolver, s.baseId, J);
        }
        const z = (p = C == null ? void 0 : C.properties) === null || p === void 0 ? void 0 : p[a];
        if (typeof z != "object")
          throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`);
        y = y && (g || m(C)), E(z, N);
      }
      if (!y)
        throw new Error(`discriminator: "${a}" must be required`);
      return v;
      function m({ required: N }) {
        return Array.isArray(N) && N.includes(a);
      }
      function E(N, C) {
        if (N.const)
          O(N.const, C);
        else if (N.enum)
          for (const z of N.enum)
            O(z, C);
        else
          throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
      }
      function O(N, C) {
        if (typeof N != "string" || N in v)
          throw new Error(`discriminator: "${a}" values must be unique strings`);
        v[N] = C;
      }
    }
  }
};
Pp.default = Hx;
var Tp = {};
const Gx = "https://json-schema.org/draft/2020-12/schema", zx = "https://json-schema.org/draft/2020-12/schema", Wx = {
  "https://json-schema.org/draft/2020-12/vocab/core": !0,
  "https://json-schema.org/draft/2020-12/vocab/applicator": !0,
  "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0,
  "https://json-schema.org/draft/2020-12/vocab/validation": !0,
  "https://json-schema.org/draft/2020-12/vocab/meta-data": !0,
  "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0,
  "https://json-schema.org/draft/2020-12/vocab/content": !0
}, Kx = "meta", Yx = "Core and Validation specifications meta-schema", Xx = [
  {
    $ref: "meta/core"
  },
  {
    $ref: "meta/applicator"
  },
  {
    $ref: "meta/unevaluated"
  },
  {
    $ref: "meta/validation"
  },
  {
    $ref: "meta/meta-data"
  },
  {
    $ref: "meta/format-annotation"
  },
  {
    $ref: "meta/content"
  }
], Jx = [
  "object",
  "boolean"
], Qx = "This meta-schema also defines keywords that have appeared in previous drafts in order to prevent incompatible extensions as they remain in common use.", Zx = {
  definitions: {
    $comment: '"definitions" has been replaced by "$defs".',
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    deprecated: !0,
    default: {}
  },
  dependencies: {
    $comment: '"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve their differing semantics.',
    type: "object",
    additionalProperties: {
      anyOf: [
        {
          $dynamicRef: "#meta"
        },
        {
          $ref: "meta/validation#/$defs/stringArray"
        }
      ]
    },
    deprecated: !0,
    default: {}
  },
  $recursiveAnchor: {
    $comment: '"$recursiveAnchor" has been replaced by "$dynamicAnchor".',
    $ref: "meta/core#/$defs/anchorString",
    deprecated: !0
  },
  $recursiveRef: {
    $comment: '"$recursiveRef" has been replaced by "$dynamicRef".',
    $ref: "meta/core#/$defs/uriReferenceString",
    deprecated: !0
  }
}, e3 = {
  $schema: Gx,
  $id: zx,
  $vocabulary: Wx,
  $dynamicAnchor: Kx,
  title: Yx,
  allOf: Xx,
  type: Jx,
  $comment: Qx,
  properties: Zx
}, t3 = "https://json-schema.org/draft/2020-12/schema", r3 = "https://json-schema.org/draft/2020-12/meta/applicator", n3 = {
  "https://json-schema.org/draft/2020-12/vocab/applicator": !0
}, i3 = "meta", s3 = "Applicator vocabulary meta-schema", o3 = [
  "object",
  "boolean"
], a3 = {
  prefixItems: {
    $ref: "#/$defs/schemaArray"
  },
  items: {
    $dynamicRef: "#meta"
  },
  contains: {
    $dynamicRef: "#meta"
  },
  additionalProperties: {
    $dynamicRef: "#meta"
  },
  properties: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    default: {}
  },
  patternProperties: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    propertyNames: {
      format: "regex"
    },
    default: {}
  },
  dependentSchemas: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    default: {}
  },
  propertyNames: {
    $dynamicRef: "#meta"
  },
  if: {
    $dynamicRef: "#meta"
  },
  then: {
    $dynamicRef: "#meta"
  },
  else: {
    $dynamicRef: "#meta"
  },
  allOf: {
    $ref: "#/$defs/schemaArray"
  },
  anyOf: {
    $ref: "#/$defs/schemaArray"
  },
  oneOf: {
    $ref: "#/$defs/schemaArray"
  },
  not: {
    $dynamicRef: "#meta"
  }
}, c3 = {
  schemaArray: {
    type: "array",
    minItems: 1,
    items: {
      $dynamicRef: "#meta"
    }
  }
}, l3 = {
  $schema: t3,
  $id: r3,
  $vocabulary: n3,
  $dynamicAnchor: i3,
  title: s3,
  type: o3,
  properties: a3,
  $defs: c3
}, u3 = "https://json-schema.org/draft/2020-12/schema", f3 = "https://json-schema.org/draft/2020-12/meta/unevaluated", d3 = {
  "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0
}, h3 = "meta", p3 = "Unevaluated applicator vocabulary meta-schema", m3 = [
  "object",
  "boolean"
], g3 = {
  unevaluatedItems: {
    $dynamicRef: "#meta"
  },
  unevaluatedProperties: {
    $dynamicRef: "#meta"
  }
}, y3 = {
  $schema: u3,
  $id: f3,
  $vocabulary: d3,
  $dynamicAnchor: h3,
  title: p3,
  type: m3,
  properties: g3
}, $3 = "https://json-schema.org/draft/2020-12/schema", v3 = "https://json-schema.org/draft/2020-12/meta/content", _3 = {
  "https://json-schema.org/draft/2020-12/vocab/content": !0
}, E3 = "meta", w3 = "Content vocabulary meta-schema", b3 = [
  "object",
  "boolean"
], S3 = {
  contentEncoding: {
    type: "string"
  },
  contentMediaType: {
    type: "string"
  },
  contentSchema: {
    $dynamicRef: "#meta"
  }
}, P3 = {
  $schema: $3,
  $id: v3,
  $vocabulary: _3,
  $dynamicAnchor: E3,
  title: w3,
  type: b3,
  properties: S3
}, T3 = "https://json-schema.org/draft/2020-12/schema", A3 = "https://json-schema.org/draft/2020-12/meta/core", O3 = {
  "https://json-schema.org/draft/2020-12/vocab/core": !0
}, R3 = "meta", N3 = "Core vocabulary meta-schema", I3 = [
  "object",
  "boolean"
], C3 = {
  $id: {
    $ref: "#/$defs/uriReferenceString",
    $comment: "Non-empty fragments not allowed.",
    pattern: "^[^#]*#?$"
  },
  $schema: {
    $ref: "#/$defs/uriString"
  },
  $ref: {
    $ref: "#/$defs/uriReferenceString"
  },
  $anchor: {
    $ref: "#/$defs/anchorString"
  },
  $dynamicRef: {
    $ref: "#/$defs/uriReferenceString"
  },
  $dynamicAnchor: {
    $ref: "#/$defs/anchorString"
  },
  $vocabulary: {
    type: "object",
    propertyNames: {
      $ref: "#/$defs/uriString"
    },
    additionalProperties: {
      type: "boolean"
    }
  },
  $comment: {
    type: "string"
  },
  $defs: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    }
  }
}, D3 = {
  anchorString: {
    type: "string",
    pattern: "^[A-Za-z_][-A-Za-z0-9._]*$"
  },
  uriString: {
    type: "string",
    format: "uri"
  },
  uriReferenceString: {
    type: "string",
    format: "uri-reference"
  }
}, k3 = {
  $schema: T3,
  $id: A3,
  $vocabulary: O3,
  $dynamicAnchor: R3,
  title: N3,
  type: I3,
  properties: C3,
  $defs: D3
}, F3 = "https://json-schema.org/draft/2020-12/schema", L3 = "https://json-schema.org/draft/2020-12/meta/format-annotation", j3 = {
  "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0
}, U3 = "meta", M3 = "Format vocabulary meta-schema for annotation results", x3 = [
  "object",
  "boolean"
], V3 = {
  format: {
    type: "string"
  }
}, q3 = {
  $schema: F3,
  $id: L3,
  $vocabulary: j3,
  $dynamicAnchor: U3,
  title: M3,
  type: x3,
  properties: V3
}, B3 = "https://json-schema.org/draft/2020-12/schema", H3 = "https://json-schema.org/draft/2020-12/meta/meta-data", G3 = {
  "https://json-schema.org/draft/2020-12/vocab/meta-data": !0
}, z3 = "meta", W3 = "Meta-data vocabulary meta-schema", K3 = [
  "object",
  "boolean"
], Y3 = {
  title: {
    type: "string"
  },
  description: {
    type: "string"
  },
  default: !0,
  deprecated: {
    type: "boolean",
    default: !1
  },
  readOnly: {
    type: "boolean",
    default: !1
  },
  writeOnly: {
    type: "boolean",
    default: !1
  },
  examples: {
    type: "array",
    items: !0
  }
}, X3 = {
  $schema: B3,
  $id: H3,
  $vocabulary: G3,
  $dynamicAnchor: z3,
  title: W3,
  type: K3,
  properties: Y3
}, J3 = "https://json-schema.org/draft/2020-12/schema", Q3 = "https://json-schema.org/draft/2020-12/meta/validation", Z3 = {
  "https://json-schema.org/draft/2020-12/vocab/validation": !0
}, eV = "meta", tV = "Validation vocabulary meta-schema", rV = [
  "object",
  "boolean"
], nV = {
  type: {
    anyOf: [
      {
        $ref: "#/$defs/simpleTypes"
      },
      {
        type: "array",
        items: {
          $ref: "#/$defs/simpleTypes"
        },
        minItems: 1,
        uniqueItems: !0
      }
    ]
  },
  const: !0,
  enum: {
    type: "array",
    items: !0
  },
  multipleOf: {
    type: "number",
    exclusiveMinimum: 0
  },
  maximum: {
    type: "number"
  },
  exclusiveMaximum: {
    type: "number"
  },
  minimum: {
    type: "number"
  },
  exclusiveMinimum: {
    type: "number"
  },
  maxLength: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minLength: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  pattern: {
    type: "string",
    format: "regex"
  },
  maxItems: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minItems: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  uniqueItems: {
    type: "boolean",
    default: !1
  },
  maxContains: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minContains: {
    $ref: "#/$defs/nonNegativeInteger",
    default: 1
  },
  maxProperties: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minProperties: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  required: {
    $ref: "#/$defs/stringArray"
  },
  dependentRequired: {
    type: "object",
    additionalProperties: {
      $ref: "#/$defs/stringArray"
    }
  }
}, iV = {
  nonNegativeInteger: {
    type: "integer",
    minimum: 0
  },
  nonNegativeIntegerDefault0: {
    $ref: "#/$defs/nonNegativeInteger",
    default: 0
  },
  simpleTypes: {
    enum: [
      "array",
      "boolean",
      "integer",
      "null",
      "number",
      "object",
      "string"
    ]
  },
  stringArray: {
    type: "array",
    items: {
      type: "string"
    },
    uniqueItems: !0,
    default: []
  }
}, sV = {
  $schema: J3,
  $id: Q3,
  $vocabulary: Z3,
  $dynamicAnchor: eV,
  title: tV,
  type: rV,
  properties: nV,
  $defs: iV
};
Object.defineProperty(Tp, "__esModule", { value: !0 });
const oV = e3, aV = l3, cV = y3, lV = P3, uV = k3, fV = q3, dV = X3, hV = sV, pV = ["/properties"];
function mV(e) {
  return [
    oV,
    aV,
    cV,
    lV,
    uV,
    t(this, fV),
    dV,
    t(this, hV)
  ].forEach((r) => this.addMetaSchema(r, void 0, !1)), this;
  function t(r, n) {
    return e ? r.$dataMetaSchema(n, pV) : n;
  }
}
Tp.default = mV;
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv2020 = void 0;
  const r = VE, n = Mh, i = Pp, s = Tp, o = "https://json-schema.org/draft/2020-12/schema";
  class a extends r.default {
    constructor(p = {}) {
      super({
        ...p,
        dynamicRef: !0,
        next: !0,
        unevaluated: !0
      });
    }
    _addVocabularies() {
      super._addVocabularies(), n.default.forEach((p) => this.addVocabulary(p)), this.opts.discriminator && this.addKeyword(i.default);
    }
    _addDefaultMetaSchema() {
      super._addDefaultMetaSchema();
      const { $data: p, meta: v } = this.opts;
      v && (s.default.call(this, p), this.refs["http://json-schema.org/schema"] = o);
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(o) ? o : void 0);
    }
  }
  t.Ajv2020 = a, e.exports = t = a, e.exports.Ajv2020 = a, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = a;
  var c = Er;
  Object.defineProperty(t, "KeywordCxt", { enumerable: !0, get: function() {
    return c.KeywordCxt;
  } });
  var u = me;
  Object.defineProperty(t, "_", { enumerable: !0, get: function() {
    return u._;
  } }), Object.defineProperty(t, "str", { enumerable: !0, get: function() {
    return u.str;
  } }), Object.defineProperty(t, "stringify", { enumerable: !0, get: function() {
    return u.stringify;
  } }), Object.defineProperty(t, "nil", { enumerable: !0, get: function() {
    return u.nil;
  } }), Object.defineProperty(t, "Name", { enumerable: !0, get: function() {
    return u.Name;
  } }), Object.defineProperty(t, "CodeGen", { enumerable: !0, get: function() {
    return u.CodeGen;
  } });
  var l = Rh();
  Object.defineProperty(t, "ValidationError", { enumerable: !0, get: function() {
    return l.default;
  } });
  var f = Os;
  Object.defineProperty(t, "MissingRefError", { enumerable: !0, get: function() {
    return f.default;
  } });
})(Wf, Wf.exports);
var gV = Wf.exports, nd = { exports: {} }, Xw = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.formatNames = e.fastFormats = e.fullFormats = void 0;
  function t(W, X) {
    return { validate: W, compare: X };
  }
  e.fullFormats = {
    // date: http://tools.ietf.org/html/rfc3339#section-5.6
    date: t(s, o),
    // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
    time: t(c(!0), u),
    "date-time": t(h(!0), p),
    "iso-time": t(c(), l),
    "iso-date-time": t(h(), v),
    // duration: https://tools.ietf.org/html/rfc3339#appendix-A
    duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
    uri: m,
    "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
    // uri-template: https://tools.ietf.org/html/rfc6570
    "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
    // For the source: https://gist.github.com/dperini/729294
    // For test cases: https://mathiasbynens.be/demo/url-regex
    url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
    email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
    hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
    // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
    ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
    ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
    regex: I,
    // uuid: http://tools.ietf.org/html/rfc4122
    uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
    // JSON-pointer: https://tools.ietf.org/html/rfc6901
    // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
    "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
    "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
    // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
    "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
    // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
    // byte: https://github.com/miguelmota/is-base64
    byte: O,
    // signed 32 bit integer
    int32: { type: "number", validate: z },
    // signed 64 bit integer
    int64: { type: "number", validate: J },
    // C-type float
    float: { type: "number", validate: le },
    // C-type double
    double: { type: "number", validate: le },
    // hint to the UI to hide input strings
    password: !0,
    // unchecked string payload
    binary: !0
  }, e.fastFormats = {
    ...e.fullFormats,
    date: t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, o),
    time: t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, u),
    "date-time": t(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, p),
    "iso-time": t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, l),
    "iso-date-time": t(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, v),
    // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
    uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
    "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
    // email (sources from jsen validator):
    // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
    // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
    email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
  }, e.formatNames = Object.keys(e.fullFormats);
  function r(W) {
    return W % 4 === 0 && (W % 100 !== 0 || W % 400 === 0);
  }
  const n = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, i = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function s(W) {
    const X = n.exec(W);
    if (!X)
      return !1;
    const ce = +X[1], V = +X[2], B = +X[3];
    return V >= 1 && V <= 12 && B >= 1 && B <= (V === 2 && r(ce) ? 29 : i[V]);
  }
  function o(W, X) {
    if (W && X)
      return W > X ? 1 : W < X ? -1 : 0;
  }
  const a = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
  function c(W) {
    return function(ce) {
      const V = a.exec(ce);
      if (!V)
        return !1;
      const B = +V[1], Y = +V[2], k = +V[3], j = V[4], M = V[5] === "-" ? -1 : 1, R = +(V[6] || 0), b = +(V[7] || 0);
      if (R > 23 || b > 59 || W && !j)
        return !1;
      if (B <= 23 && Y <= 59 && k < 60)
        return !0;
      const P = Y - b * M, w = B - R * M - (P < 0 ? 1 : 0);
      return (w === 23 || w === -1) && (P === 59 || P === -1) && k < 61;
    };
  }
  function u(W, X) {
    if (!(W && X))
      return;
    const ce = (/* @__PURE__ */ new Date("2020-01-01T" + W)).valueOf(), V = (/* @__PURE__ */ new Date("2020-01-01T" + X)).valueOf();
    if (ce && V)
      return ce - V;
  }
  function l(W, X) {
    if (!(W && X))
      return;
    const ce = a.exec(W), V = a.exec(X);
    if (ce && V)
      return W = ce[1] + ce[2] + ce[3], X = V[1] + V[2] + V[3], W > X ? 1 : W < X ? -1 : 0;
  }
  const f = /t|\s/i;
  function h(W) {
    const X = c(W);
    return function(V) {
      const B = V.split(f);
      return B.length === 2 && s(B[0]) && X(B[1]);
    };
  }
  function p(W, X) {
    if (!(W && X))
      return;
    const ce = new Date(W).valueOf(), V = new Date(X).valueOf();
    if (ce && V)
      return ce - V;
  }
  function v(W, X) {
    if (!(W && X))
      return;
    const [ce, V] = W.split(f), [B, Y] = X.split(f), k = o(ce, B);
    if (k !== void 0)
      return k || u(V, Y);
  }
  const g = /\/|:/, y = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
  function m(W) {
    return g.test(W) && y.test(W);
  }
  const E = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
  function O(W) {
    return E.lastIndex = 0, E.test(W);
  }
  const N = -2147483648, C = 2 ** 31 - 1;
  function z(W) {
    return Number.isInteger(W) && W <= C && W >= N;
  }
  function J(W) {
    return Number.isInteger(W);
  }
  function le() {
    return !0;
  }
  const Q = /[^\\]\\Z/;
  function I(W) {
    if (Q.test(W))
      return !1;
    try {
      return new RegExp(W), !0;
    } catch {
      return !1;
    }
  }
})(Xw);
var Jw = {}, id = { exports: {} }, Qw = {}, wr = {}, _s = {}, sa = {}, _e = {}, xo = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
  class t {
  }
  e._CodeOrName = t, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
  class r extends t {
    constructor(E) {
      if (super(), !e.IDENTIFIER.test(E))
        throw new Error("CodeGen: name must be a valid identifier");
      this.str = E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return !1;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  e.Name = r;
  class n extends t {
    constructor(E) {
      super(), this._items = typeof E == "string" ? [E] : E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return !1;
      const E = this._items[0];
      return E === "" || E === '""';
    }
    get str() {
      var E;
      return (E = this._str) !== null && E !== void 0 ? E : this._str = this._items.reduce((O, N) => `${O}${N}`, "");
    }
    get names() {
      var E;
      return (E = this._names) !== null && E !== void 0 ? E : this._names = this._items.reduce((O, N) => (N instanceof r && (O[N.str] = (O[N.str] || 0) + 1), O), {});
    }
  }
  e._Code = n, e.nil = new n("");
  function i(m, ...E) {
    const O = [m[0]];
    let N = 0;
    for (; N < E.length; )
      a(O, E[N]), O.push(m[++N]);
    return new n(O);
  }
  e._ = i;
  const s = new n("+");
  function o(m, ...E) {
    const O = [p(m[0])];
    let N = 0;
    for (; N < E.length; )
      O.push(s), a(O, E[N]), O.push(s, p(m[++N]));
    return c(O), new n(O);
  }
  e.str = o;
  function a(m, E) {
    E instanceof n ? m.push(...E._items) : E instanceof r ? m.push(E) : m.push(f(E));
  }
  e.addCodeArg = a;
  function c(m) {
    let E = 1;
    for (; E < m.length - 1; ) {
      if (m[E] === s) {
        const O = u(m[E - 1], m[E + 1]);
        if (O !== void 0) {
          m.splice(E - 1, 3, O);
          continue;
        }
        m[E++] = "+";
      }
      E++;
    }
  }
  function u(m, E) {
    if (E === '""')
      return m;
    if (m === '""')
      return E;
    if (typeof m == "string")
      return E instanceof r || m[m.length - 1] !== '"' ? void 0 : typeof E != "string" ? `${m.slice(0, -1)}${E}"` : E[0] === '"' ? m.slice(0, -1) + E.slice(1) : void 0;
    if (typeof E == "string" && E[0] === '"' && !(m instanceof r))
      return `"${m}${E.slice(1)}`;
  }
  function l(m, E) {
    return E.emptyStr() ? m : m.emptyStr() ? E : o`${m}${E}`;
  }
  e.strConcat = l;
  function f(m) {
    return typeof m == "number" || typeof m == "boolean" || m === null ? m : p(Array.isArray(m) ? m.join(",") : m);
  }
  function h(m) {
    return new n(p(m));
  }
  e.stringify = h;
  function p(m) {
    return JSON.stringify(m).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  e.safeStringify = p;
  function v(m) {
    return typeof m == "string" && e.IDENTIFIER.test(m) ? new n(`.${m}`) : i`[${m}]`;
  }
  e.getProperty = v;
  function g(m) {
    if (typeof m == "string" && e.IDENTIFIER.test(m))
      return new n(`${m}`);
    throw new Error(`CodeGen: invalid export name: ${m}, use explicit $id name mapping`);
  }
  e.getEsmExportName = g;
  function y(m) {
    return new n(m.toString());
  }
  e.regexpCode = y;
})(xo);
var sd = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
  const t = xo;
  class r extends Error {
    constructor(u) {
      super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
    }
  }
  var n;
  (function(c) {
    c[c.Started = 0] = "Started", c[c.Completed = 1] = "Completed";
  })(n || (e.UsedValueState = n = {})), e.varKinds = {
    const: new t.Name("const"),
    let: new t.Name("let"),
    var: new t.Name("var")
  };
  class i {
    constructor({ prefixes: u, parent: l } = {}) {
      this._names = {}, this._prefixes = u, this._parent = l;
    }
    toName(u) {
      return u instanceof t.Name ? u : this.name(u);
    }
    name(u) {
      return new t.Name(this._newName(u));
    }
    _newName(u) {
      const l = this._names[u] || this._nameGroup(u);
      return `${u}${l.index++}`;
    }
    _nameGroup(u) {
      var l, f;
      if (!((f = (l = this._parent) === null || l === void 0 ? void 0 : l._prefixes) === null || f === void 0) && f.has(u) || this._prefixes && !this._prefixes.has(u))
        throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
      return this._names[u] = { prefix: u, index: 0 };
    }
  }
  e.Scope = i;
  class s extends t.Name {
    constructor(u, l) {
      super(l), this.prefix = u;
    }
    setValue(u, { property: l, itemIndex: f }) {
      this.value = u, this.scopePath = (0, t._)`.${new t.Name(l)}[${f}]`;
    }
  }
  e.ValueScopeName = s;
  const o = (0, t._)`\n`;
  class a extends i {
    constructor(u) {
      super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? o : t.nil };
    }
    get() {
      return this._scope;
    }
    name(u) {
      return new s(u, this._newName(u));
    }
    value(u, l) {
      var f;
      if (l.ref === void 0)
        throw new Error("CodeGen: ref must be passed in value");
      const h = this.toName(u), { prefix: p } = h, v = (f = l.key) !== null && f !== void 0 ? f : l.ref;
      let g = this._values[p];
      if (g) {
        const E = g.get(v);
        if (E)
          return E;
      } else
        g = this._values[p] = /* @__PURE__ */ new Map();
      g.set(v, h);
      const y = this._scope[p] || (this._scope[p] = []), m = y.length;
      return y[m] = l.ref, h.setValue(l, { property: p, itemIndex: m }), h;
    }
    getValue(u, l) {
      const f = this._values[u];
      if (f)
        return f.get(l);
    }
    scopeRefs(u, l = this._values) {
      return this._reduceValues(l, (f) => {
        if (f.scopePath === void 0)
          throw new Error(`CodeGen: name "${f}" has no value`);
        return (0, t._)`${u}${f.scopePath}`;
      });
    }
    scopeCode(u = this._values, l, f) {
      return this._reduceValues(u, (h) => {
        if (h.value === void 0)
          throw new Error(`CodeGen: name "${h}" has no value`);
        return h.value.code;
      }, l, f);
    }
    _reduceValues(u, l, f = {}, h) {
      let p = t.nil;
      for (const v in u) {
        const g = u[v];
        if (!g)
          continue;
        const y = f[v] = f[v] || /* @__PURE__ */ new Map();
        g.forEach((m) => {
          if (y.has(m))
            return;
          y.set(m, n.Started);
          let E = l(m);
          if (E) {
            const O = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
            p = (0, t._)`${p}${O} ${m} = ${E};${this.opts._n}`;
          } else if (E = h == null ? void 0 : h(m))
            p = (0, t._)`${p}${E}${this.opts._n}`;
          else
            throw new r(m);
          y.set(m, n.Completed);
        });
      }
      return p;
    }
  }
  e.ValueScope = a;
})(sd);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
  const t = xo, r = sd;
  var n = xo;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return n._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return n.str;
  } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
    return n.strConcat;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return n.nil;
  } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
    return n.getProperty;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return n.stringify;
  } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
    return n.regexpCode;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return n.Name;
  } });
  var i = sd;
  Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
    return i.Scope;
  } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
    return i.ValueScope;
  } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
    return i.ValueScopeName;
  } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
    return i.varKinds;
  } }), e.operators = {
    GT: new t._Code(">"),
    GTE: new t._Code(">="),
    LT: new t._Code("<"),
    LTE: new t._Code("<="),
    EQ: new t._Code("==="),
    NEQ: new t._Code("!=="),
    NOT: new t._Code("!"),
    OR: new t._Code("||"),
    AND: new t._Code("&&"),
    ADD: new t._Code("+")
  };
  class s {
    optimizeNodes() {
      return this;
    }
    optimizeNames(d, $) {
      return this;
    }
  }
  class o extends s {
    constructor(d, $, T) {
      super(), this.varKind = d, this.name = $, this.rhs = T;
    }
    render({ es5: d, _n: $ }) {
      const T = d ? r.varKinds.var : this.varKind, q = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
      return `${T} ${this.name}${q};` + $;
    }
    optimizeNames(d, $) {
      if (d[this.name.str])
        return this.rhs && (this.rhs = V(this.rhs, d, $)), this;
    }
    get names() {
      return this.rhs instanceof t._CodeOrName ? this.rhs.names : {};
    }
  }
  class a extends s {
    constructor(d, $, T) {
      super(), this.lhs = d, this.rhs = $, this.sideEffects = T;
    }
    render({ _n: d }) {
      return `${this.lhs} = ${this.rhs};` + d;
    }
    optimizeNames(d, $) {
      if (!(this.lhs instanceof t.Name && !d[this.lhs.str] && !this.sideEffects))
        return this.rhs = V(this.rhs, d, $), this;
    }
    get names() {
      const d = this.lhs instanceof t.Name ? {} : { ...this.lhs.names };
      return ce(d, this.rhs);
    }
  }
  class c extends a {
    constructor(d, $, T, q) {
      super(d, T, q), this.op = $;
    }
    render({ _n: d }) {
      return `${this.lhs} ${this.op}= ${this.rhs};` + d;
    }
  }
  class u extends s {
    constructor(d) {
      super(), this.label = d, this.names = {};
    }
    render({ _n: d }) {
      return `${this.label}:` + d;
    }
  }
  class l extends s {
    constructor(d) {
      super(), this.label = d, this.names = {};
    }
    render({ _n: d }) {
      return `break${this.label ? ` ${this.label}` : ""};` + d;
    }
  }
  class f extends s {
    constructor(d) {
      super(), this.error = d;
    }
    render({ _n: d }) {
      return `throw ${this.error};` + d;
    }
    get names() {
      return this.error.names;
    }
  }
  class h extends s {
    constructor(d) {
      super(), this.code = d;
    }
    render({ _n: d }) {
      return `${this.code};` + d;
    }
    optimizeNodes() {
      return `${this.code}` ? this : void 0;
    }
    optimizeNames(d, $) {
      return this.code = V(this.code, d, $), this;
    }
    get names() {
      return this.code instanceof t._CodeOrName ? this.code.names : {};
    }
  }
  class p extends s {
    constructor(d = []) {
      super(), this.nodes = d;
    }
    render(d) {
      return this.nodes.reduce(($, T) => $ + T.render(d), "");
    }
    optimizeNodes() {
      const { nodes: d } = this;
      let $ = d.length;
      for (; $--; ) {
        const T = d[$].optimizeNodes();
        Array.isArray(T) ? d.splice($, 1, ...T) : T ? d[$] = T : d.splice($, 1);
      }
      return d.length > 0 ? this : void 0;
    }
    optimizeNames(d, $) {
      const { nodes: T } = this;
      let q = T.length;
      for (; q--; ) {
        const x = T[q];
        x.optimizeNames(d, $) || (B(d, x.names), T.splice(q, 1));
      }
      return T.length > 0 ? this : void 0;
    }
    get names() {
      return this.nodes.reduce((d, $) => X(d, $.names), {});
    }
  }
  class v extends p {
    render(d) {
      return "{" + d._n + super.render(d) + "}" + d._n;
    }
  }
  class g extends p {
  }
  class y extends v {
  }
  y.kind = "else";
  class m extends v {
    constructor(d, $) {
      super($), this.condition = d;
    }
    render(d) {
      let $ = `if(${this.condition})` + super.render(d);
      return this.else && ($ += "else " + this.else.render(d)), $;
    }
    optimizeNodes() {
      super.optimizeNodes();
      const d = this.condition;
      if (d === !0)
        return this.nodes;
      let $ = this.else;
      if ($) {
        const T = $.optimizeNodes();
        $ = this.else = Array.isArray(T) ? new y(T) : T;
      }
      if ($)
        return d === !1 ? $ instanceof m ? $ : $.nodes : this.nodes.length ? this : new m(Y(d), $ instanceof m ? [$] : $.nodes);
      if (!(d === !1 || !this.nodes.length))
        return this;
    }
    optimizeNames(d, $) {
      var T;
      if (this.else = (T = this.else) === null || T === void 0 ? void 0 : T.optimizeNames(d, $), !!(super.optimizeNames(d, $) || this.else))
        return this.condition = V(this.condition, d, $), this;
    }
    get names() {
      const d = super.names;
      return ce(d, this.condition), this.else && X(d, this.else.names), d;
    }
  }
  m.kind = "if";
  class E extends v {
  }
  E.kind = "for";
  class O extends E {
    constructor(d) {
      super(), this.iteration = d;
    }
    render(d) {
      return `for(${this.iteration})` + super.render(d);
    }
    optimizeNames(d, $) {
      if (super.optimizeNames(d, $))
        return this.iteration = V(this.iteration, d, $), this;
    }
    get names() {
      return X(super.names, this.iteration.names);
    }
  }
  class N extends E {
    constructor(d, $, T, q) {
      super(), this.varKind = d, this.name = $, this.from = T, this.to = q;
    }
    render(d) {
      const $ = d.es5 ? r.varKinds.var : this.varKind, { name: T, from: q, to: x } = this;
      return `for(${$} ${T}=${q}; ${T}<${x}; ${T}++)` + super.render(d);
    }
    get names() {
      const d = ce(super.names, this.from);
      return ce(d, this.to);
    }
  }
  class C extends E {
    constructor(d, $, T, q) {
      super(), this.loop = d, this.varKind = $, this.name = T, this.iterable = q;
    }
    render(d) {
      return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(d);
    }
    optimizeNames(d, $) {
      if (super.optimizeNames(d, $))
        return this.iterable = V(this.iterable, d, $), this;
    }
    get names() {
      return X(super.names, this.iterable.names);
    }
  }
  class z extends v {
    constructor(d, $, T) {
      super(), this.name = d, this.args = $, this.async = T;
    }
    render(d) {
      return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(d);
    }
  }
  z.kind = "func";
  class J extends p {
    render(d) {
      return "return " + super.render(d);
    }
  }
  J.kind = "return";
  class le extends v {
    render(d) {
      let $ = "try" + super.render(d);
      return this.catch && ($ += this.catch.render(d)), this.finally && ($ += this.finally.render(d)), $;
    }
    optimizeNodes() {
      var d, $;
      return super.optimizeNodes(), (d = this.catch) === null || d === void 0 || d.optimizeNodes(), ($ = this.finally) === null || $ === void 0 || $.optimizeNodes(), this;
    }
    optimizeNames(d, $) {
      var T, q;
      return super.optimizeNames(d, $), (T = this.catch) === null || T === void 0 || T.optimizeNames(d, $), (q = this.finally) === null || q === void 0 || q.optimizeNames(d, $), this;
    }
    get names() {
      const d = super.names;
      return this.catch && X(d, this.catch.names), this.finally && X(d, this.finally.names), d;
    }
  }
  class Q extends v {
    constructor(d) {
      super(), this.error = d;
    }
    render(d) {
      return `catch(${this.error})` + super.render(d);
    }
  }
  Q.kind = "catch";
  class I extends v {
    render(d) {
      return "finally" + super.render(d);
    }
  }
  I.kind = "finally";
  class W {
    constructor(d, $ = {}) {
      this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...$, _n: $.lines ? `
` : "" }, this._extScope = d, this._scope = new r.Scope({ parent: d }), this._nodes = [new g()];
    }
    toString() {
      return this._root.render(this.opts);
    }
    // returns unique name in the internal scope
    name(d) {
      return this._scope.name(d);
    }
    // reserves unique name in the external scope
    scopeName(d) {
      return this._extScope.name(d);
    }
    // reserves unique name in the external scope and assigns value to it
    scopeValue(d, $) {
      const T = this._extScope.value(d, $);
      return (this._values[T.prefix] || (this._values[T.prefix] = /* @__PURE__ */ new Set())).add(T), T;
    }
    getScopeValue(d, $) {
      return this._extScope.getValue(d, $);
    }
    // return code that assigns values in the external scope to the names that are used internally
    // (same names that were returned by gen.scopeName or gen.scopeValue)
    scopeRefs(d) {
      return this._extScope.scopeRefs(d, this._values);
    }
    scopeCode() {
      return this._extScope.scopeCode(this._values);
    }
    _def(d, $, T, q) {
      const x = this._scope.toName($);
      return T !== void 0 && q && (this._constants[x.str] = T), this._leafNode(new o(d, x, T)), x;
    }
    // `const` declaration (`var` in es5 mode)
    const(d, $, T) {
      return this._def(r.varKinds.const, d, $, T);
    }
    // `let` declaration with optional assignment (`var` in es5 mode)
    let(d, $, T) {
      return this._def(r.varKinds.let, d, $, T);
    }
    // `var` declaration with optional assignment
    var(d, $, T) {
      return this._def(r.varKinds.var, d, $, T);
    }
    // assignment code
    assign(d, $, T) {
      return this._leafNode(new a(d, $, T));
    }
    // `+=` code
    add(d, $) {
      return this._leafNode(new c(d, e.operators.ADD, $));
    }
    // appends passed SafeExpr to code or executes Block
    code(d) {
      return typeof d == "function" ? d() : d !== t.nil && this._leafNode(new h(d)), this;
    }
    // returns code for object literal for the passed argument list of key-value pairs
    object(...d) {
      const $ = ["{"];
      for (const [T, q] of d)
        $.length > 1 && $.push(","), $.push(T), (T !== q || this.opts.es5) && ($.push(":"), (0, t.addCodeArg)($, q));
      return $.push("}"), new t._Code($);
    }
    // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
    if(d, $, T) {
      if (this._blockNode(new m(d)), $ && T)
        this.code($).else().code(T).endIf();
      else if ($)
        this.code($).endIf();
      else if (T)
        throw new Error('CodeGen: "else" body without "then" body');
      return this;
    }
    // `else if` clause - invalid without `if` or after `else` clauses
    elseIf(d) {
      return this._elseNode(new m(d));
    }
    // `else` clause - only valid after `if` or `else if` clauses
    else() {
      return this._elseNode(new y());
    }
    // end `if` statement (needed if gen.if was used only with condition)
    endIf() {
      return this._endBlockNode(m, y);
    }
    _for(d, $) {
      return this._blockNode(d), $ && this.code($).endFor(), this;
    }
    // a generic `for` clause (or statement if `forBody` is passed)
    for(d, $) {
      return this._for(new O(d), $);
    }
    // `for` statement for a range of values
    forRange(d, $, T, q, x = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
      const ee = this._scope.toName(d);
      return this._for(new N(x, ee, $, T), () => q(ee));
    }
    // `for-of` statement (in es5 mode replace with a normal for loop)
    forOf(d, $, T, q = r.varKinds.const) {
      const x = this._scope.toName(d);
      if (this.opts.es5) {
        const ee = $ instanceof t.Name ? $ : this.var("_arr", $);
        return this.forRange("_i", 0, (0, t._)`${ee}.length`, (re) => {
          this.var(x, (0, t._)`${ee}[${re}]`), T(x);
        });
      }
      return this._for(new C("of", q, x, $), () => T(x));
    }
    // `for-in` statement.
    // With option `ownProperties` replaced with a `for-of` loop for object keys
    forIn(d, $, T, q = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
      if (this.opts.ownProperties)
        return this.forOf(d, (0, t._)`Object.keys(${$})`, T);
      const x = this._scope.toName(d);
      return this._for(new C("in", q, x, $), () => T(x));
    }
    // end `for` loop
    endFor() {
      return this._endBlockNode(E);
    }
    // `label` statement
    label(d) {
      return this._leafNode(new u(d));
    }
    // `break` statement
    break(d) {
      return this._leafNode(new l(d));
    }
    // `return` statement
    return(d) {
      const $ = new J();
      if (this._blockNode($), this.code(d), $.nodes.length !== 1)
        throw new Error('CodeGen: "return" should have one node');
      return this._endBlockNode(J);
    }
    // `try` statement
    try(d, $, T) {
      if (!$ && !T)
        throw new Error('CodeGen: "try" without "catch" and "finally"');
      const q = new le();
      if (this._blockNode(q), this.code(d), $) {
        const x = this.name("e");
        this._currNode = q.catch = new Q(x), $(x);
      }
      return T && (this._currNode = q.finally = new I(), this.code(T)), this._endBlockNode(Q, I);
    }
    // `throw` statement
    throw(d) {
      return this._leafNode(new f(d));
    }
    // start self-balancing block
    block(d, $) {
      return this._blockStarts.push(this._nodes.length), d && this.code(d).endBlock($), this;
    }
    // end the current self-balancing block
    endBlock(d) {
      const $ = this._blockStarts.pop();
      if ($ === void 0)
        throw new Error("CodeGen: not in self-balancing block");
      const T = this._nodes.length - $;
      if (T < 0 || d !== void 0 && T !== d)
        throw new Error(`CodeGen: wrong number of nodes: ${T} vs ${d} expected`);
      return this._nodes.length = $, this;
    }
    // `function` heading (or definition if funcBody is passed)
    func(d, $ = t.nil, T, q) {
      return this._blockNode(new z(d, $, T)), q && this.code(q).endFunc(), this;
    }
    // end function definition
    endFunc() {
      return this._endBlockNode(z);
    }
    optimize(d = 1) {
      for (; d-- > 0; )
        this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
    }
    _leafNode(d) {
      return this._currNode.nodes.push(d), this;
    }
    _blockNode(d) {
      this._currNode.nodes.push(d), this._nodes.push(d);
    }
    _endBlockNode(d, $) {
      const T = this._currNode;
      if (T instanceof d || $ && T instanceof $)
        return this._nodes.pop(), this;
      throw new Error(`CodeGen: not in block "${$ ? `${d.kind}/${$.kind}` : d.kind}"`);
    }
    _elseNode(d) {
      const $ = this._currNode;
      if (!($ instanceof m))
        throw new Error('CodeGen: "else" without "if"');
      return this._currNode = $.else = d, this;
    }
    get _root() {
      return this._nodes[0];
    }
    get _currNode() {
      const d = this._nodes;
      return d[d.length - 1];
    }
    set _currNode(d) {
      const $ = this._nodes;
      $[$.length - 1] = d;
    }
  }
  e.CodeGen = W;
  function X(w, d) {
    for (const $ in d)
      w[$] = (w[$] || 0) + (d[$] || 0);
    return w;
  }
  function ce(w, d) {
    return d instanceof t._CodeOrName ? X(w, d.names) : w;
  }
  function V(w, d, $) {
    if (w instanceof t.Name)
      return T(w);
    if (!q(w))
      return w;
    return new t._Code(w._items.reduce((x, ee) => (ee instanceof t.Name && (ee = T(ee)), ee instanceof t._Code ? x.push(...ee._items) : x.push(ee), x), []));
    function T(x) {
      const ee = $[x.str];
      return ee === void 0 || d[x.str] !== 1 ? x : (delete d[x.str], ee);
    }
    function q(x) {
      return x instanceof t._Code && x._items.some((ee) => ee instanceof t.Name && d[ee.str] === 1 && $[ee.str] !== void 0);
    }
  }
  function B(w, d) {
    for (const $ in d)
      w[$] = (w[$] || 0) - (d[$] || 0);
  }
  function Y(w) {
    return typeof w == "boolean" || typeof w == "number" || w === null ? !w : (0, t._)`!${P(w)}`;
  }
  e.not = Y;
  const k = b(e.operators.AND);
  function j(...w) {
    return w.reduce(k);
  }
  e.and = j;
  const M = b(e.operators.OR);
  function R(...w) {
    return w.reduce(M);
  }
  e.or = R;
  function b(w) {
    return (d, $) => d === t.nil ? $ : $ === t.nil ? d : (0, t._)`${P(d)} ${w} ${P($)}`;
  }
  function P(w) {
    return w instanceof t.Name ? w : (0, t._)`(${w})`;
  }
})(_e);
var te = {};
Object.defineProperty(te, "__esModule", { value: !0 });
te.checkStrictMode = te.getErrorPath = te.Type = te.useFunc = te.setEvaluated = te.evaluatedPropsToName = te.mergeEvaluated = te.eachItem = te.unescapeJsonPointer = te.escapeJsonPointer = te.escapeFragment = te.unescapeFragment = te.schemaRefOrVal = te.schemaHasRulesButRef = te.schemaHasRules = te.checkUnknownRules = te.alwaysValidSchema = te.toHash = void 0;
const Re = _e, yV = xo;
function $V(e) {
  const t = {};
  for (const r of e)
    t[r] = !0;
  return t;
}
te.toHash = $V;
function vV(e, t) {
  return typeof t == "boolean" ? t : Object.keys(t).length === 0 ? !0 : (Zw(e, t), !eb(t, e.self.RULES.all));
}
te.alwaysValidSchema = vV;
function Zw(e, t = e.schema) {
  const { opts: r, self: n } = e;
  if (!r.strictSchema || typeof t == "boolean")
    return;
  const i = n.RULES.keywords;
  for (const s in t)
    i[s] || nb(e, `unknown keyword: "${s}"`);
}
te.checkUnknownRules = Zw;
function eb(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t[r])
      return !0;
  return !1;
}
te.schemaHasRules = eb;
function _V(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (r !== "$ref" && t.all[r])
      return !0;
  return !1;
}
te.schemaHasRulesButRef = _V;
function EV({ topSchemaRef: e, schemaPath: t }, r, n, i) {
  if (!i) {
    if (typeof r == "number" || typeof r == "boolean")
      return r;
    if (typeof r == "string")
      return (0, Re._)`${r}`;
  }
  return (0, Re._)`${e}${t}${(0, Re.getProperty)(n)}`;
}
te.schemaRefOrVal = EV;
function wV(e) {
  return tb(decodeURIComponent(e));
}
te.unescapeFragment = wV;
function bV(e) {
  return encodeURIComponent(Ap(e));
}
te.escapeFragment = bV;
function Ap(e) {
  return typeof e == "number" ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
te.escapeJsonPointer = Ap;
function tb(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
te.unescapeJsonPointer = tb;
function SV(e, t) {
  if (Array.isArray(e))
    for (const r of e)
      t(r);
  else
    t(e);
}
te.eachItem = SV;
function r$({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: n }) {
  return (i, s, o, a) => {
    const c = o === void 0 ? s : o instanceof Re.Name ? (s instanceof Re.Name ? e(i, s, o) : t(i, s, o), o) : s instanceof Re.Name ? (t(i, o, s), s) : r(s, o);
    return a === Re.Name && !(c instanceof Re.Name) ? n(i, c) : c;
  };
}
te.mergeEvaluated = {
  props: r$({
    mergeNames: (e, t, r) => e.if((0, Re._)`${r} !== true && ${t} !== undefined`, () => {
      e.if((0, Re._)`${t} === true`, () => e.assign(r, !0), () => e.assign(r, (0, Re._)`${r} || {}`).code((0, Re._)`Object.assign(${r}, ${t})`));
    }),
    mergeToName: (e, t, r) => e.if((0, Re._)`${r} !== true`, () => {
      t === !0 ? e.assign(r, !0) : (e.assign(r, (0, Re._)`${r} || {}`), Op(e, r, t));
    }),
    mergeValues: (e, t) => e === !0 ? !0 : { ...e, ...t },
    resultToName: rb
  }),
  items: r$({
    mergeNames: (e, t, r) => e.if((0, Re._)`${r} !== true && ${t} !== undefined`, () => e.assign(r, (0, Re._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
    mergeToName: (e, t, r) => e.if((0, Re._)`${r} !== true`, () => e.assign(r, t === !0 ? !0 : (0, Re._)`${r} > ${t} ? ${r} : ${t}`)),
    mergeValues: (e, t) => e === !0 ? !0 : Math.max(e, t),
    resultToName: (e, t) => e.var("items", t)
  })
};
function rb(e, t) {
  if (t === !0)
    return e.var("props", !0);
  const r = e.var("props", (0, Re._)`{}`);
  return t !== void 0 && Op(e, r, t), r;
}
te.evaluatedPropsToName = rb;
function Op(e, t, r) {
  Object.keys(r).forEach((n) => e.assign((0, Re._)`${t}${(0, Re.getProperty)(n)}`, !0));
}
te.setEvaluated = Op;
const n$ = {};
function PV(e, t) {
  return e.scopeValue("func", {
    ref: t,
    code: n$[t.code] || (n$[t.code] = new yV._Code(t.code))
  });
}
te.useFunc = PV;
var od;
(function(e) {
  e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
})(od || (te.Type = od = {}));
function TV(e, t, r) {
  if (e instanceof Re.Name) {
    const n = t === od.Num;
    return r ? n ? (0, Re._)`"[" + ${e} + "]"` : (0, Re._)`"['" + ${e} + "']"` : n ? (0, Re._)`"/" + ${e}` : (0, Re._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
  }
  return r ? (0, Re.getProperty)(e).toString() : "/" + Ap(e);
}
te.getErrorPath = TV;
function nb(e, t, r = e.opts.strictSchema) {
  if (r) {
    if (t = `strict mode: ${t}`, r === !0)
      throw new Error(t);
    e.self.logger.warn(t);
  }
}
te.checkStrictMode = nb;
var Br = {};
Object.defineProperty(Br, "__esModule", { value: !0 });
const $t = _e, AV = {
  // validation function arguments
  data: new $t.Name("data"),
  // data passed to validation function
  // args passed from referencing schema
  valCxt: new $t.Name("valCxt"),
  // validation/data context - should not be used directly, it is destructured to the names below
  instancePath: new $t.Name("instancePath"),
  parentData: new $t.Name("parentData"),
  parentDataProperty: new $t.Name("parentDataProperty"),
  rootData: new $t.Name("rootData"),
  // root data - same as the data passed to the first/top validation function
  dynamicAnchors: new $t.Name("dynamicAnchors"),
  // used to support recursiveRef and dynamicRef
  // function scoped variables
  vErrors: new $t.Name("vErrors"),
  // null or array of validation errors
  errors: new $t.Name("errors"),
  // counter of validation errors
  this: new $t.Name("this"),
  // "globals"
  self: new $t.Name("self"),
  scope: new $t.Name("scope"),
  // JTD serialize/parse name for JSON string and position
  json: new $t.Name("json"),
  jsonPos: new $t.Name("jsonPos"),
  jsonLen: new $t.Name("jsonLen"),
  jsonPart: new $t.Name("jsonPart")
};
Br.default = AV;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
  const t = _e, r = te, n = Br;
  e.keywordError = {
    message: ({ keyword: y }) => (0, t.str)`must pass "${y}" keyword validation`
  }, e.keyword$DataError = {
    message: ({ keyword: y, schemaType: m }) => m ? (0, t.str)`"${y}" keyword must be ${m} ($data)` : (0, t.str)`"${y}" keyword is invalid ($data)`
  };
  function i(y, m = e.keywordError, E, O) {
    const { it: N } = y, { gen: C, compositeRule: z, allErrors: J } = N, le = f(y, m, E);
    O ?? (z || J) ? c(C, le) : u(N, (0, t._)`[${le}]`);
  }
  e.reportError = i;
  function s(y, m = e.keywordError, E) {
    const { it: O } = y, { gen: N, compositeRule: C, allErrors: z } = O, J = f(y, m, E);
    c(N, J), C || z || u(O, n.default.vErrors);
  }
  e.reportExtraError = s;
  function o(y, m) {
    y.assign(n.default.errors, m), y.if((0, t._)`${n.default.vErrors} !== null`, () => y.if(m, () => y.assign((0, t._)`${n.default.vErrors}.length`, m), () => y.assign(n.default.vErrors, null)));
  }
  e.resetErrorsCount = o;
  function a({ gen: y, keyword: m, schemaValue: E, data: O, errsCount: N, it: C }) {
    if (N === void 0)
      throw new Error("ajv implementation error");
    const z = y.name("err");
    y.forRange("i", N, n.default.errors, (J) => {
      y.const(z, (0, t._)`${n.default.vErrors}[${J}]`), y.if((0, t._)`${z}.instancePath === undefined`, () => y.assign((0, t._)`${z}.instancePath`, (0, t.strConcat)(n.default.instancePath, C.errorPath))), y.assign((0, t._)`${z}.schemaPath`, (0, t.str)`${C.errSchemaPath}/${m}`), C.opts.verbose && (y.assign((0, t._)`${z}.schema`, E), y.assign((0, t._)`${z}.data`, O));
    });
  }
  e.extendErrors = a;
  function c(y, m) {
    const E = y.const("err", m);
    y.if((0, t._)`${n.default.vErrors} === null`, () => y.assign(n.default.vErrors, (0, t._)`[${E}]`), (0, t._)`${n.default.vErrors}.push(${E})`), y.code((0, t._)`${n.default.errors}++`);
  }
  function u(y, m) {
    const { gen: E, validateName: O, schemaEnv: N } = y;
    N.$async ? E.throw((0, t._)`new ${y.ValidationError}(${m})`) : (E.assign((0, t._)`${O}.errors`, m), E.return(!1));
  }
  const l = {
    keyword: new t.Name("keyword"),
    schemaPath: new t.Name("schemaPath"),
    // also used in JTD errors
    params: new t.Name("params"),
    propertyName: new t.Name("propertyName"),
    message: new t.Name("message"),
    schema: new t.Name("schema"),
    parentSchema: new t.Name("parentSchema")
  };
  function f(y, m, E) {
    const { createErrors: O } = y.it;
    return O === !1 ? (0, t._)`{}` : h(y, m, E);
  }
  function h(y, m, E = {}) {
    const { gen: O, it: N } = y, C = [
      p(N, E),
      v(y, E)
    ];
    return g(y, m, C), O.object(...C);
  }
  function p({ errorPath: y }, { instancePath: m }) {
    const E = m ? (0, t.str)`${y}${(0, r.getErrorPath)(m, r.Type.Str)}` : y;
    return [n.default.instancePath, (0, t.strConcat)(n.default.instancePath, E)];
  }
  function v({ keyword: y, it: { errSchemaPath: m } }, { schemaPath: E, parentSchema: O }) {
    let N = O ? m : (0, t.str)`${m}/${y}`;
    return E && (N = (0, t.str)`${N}${(0, r.getErrorPath)(E, r.Type.Str)}`), [l.schemaPath, N];
  }
  function g(y, { params: m, message: E }, O) {
    const { keyword: N, data: C, schemaValue: z, it: J } = y, { opts: le, propertyName: Q, topSchemaRef: I, schemaPath: W } = J;
    O.push([l.keyword, N], [l.params, typeof m == "function" ? m(y) : m || (0, t._)`{}`]), le.messages && O.push([l.message, typeof E == "function" ? E(y) : E]), le.verbose && O.push([l.schema, z], [l.parentSchema, (0, t._)`${I}${W}`], [n.default.data, C]), Q && O.push([l.propertyName, Q]);
  }
})(sa);
Object.defineProperty(_s, "__esModule", { value: !0 });
_s.boolOrEmptySchema = _s.topBoolOrEmptySchema = void 0;
const OV = sa, RV = _e, NV = Br, IV = {
  message: "boolean schema is false"
};
function CV(e) {
  const { gen: t, schema: r, validateName: n } = e;
  r === !1 ? ib(e, !1) : typeof r == "object" && r.$async === !0 ? t.return(NV.default.data) : (t.assign((0, RV._)`${n}.errors`, null), t.return(!0));
}
_s.topBoolOrEmptySchema = CV;
function DV(e, t) {
  const { gen: r, schema: n } = e;
  n === !1 ? (r.var(t, !1), ib(e)) : r.var(t, !0);
}
_s.boolOrEmptySchema = DV;
function ib(e, t) {
  const { gen: r, data: n } = e, i = {
    gen: r,
    keyword: "false schema",
    data: n,
    schema: !1,
    schemaCode: !1,
    schemaValue: !1,
    params: {},
    it: e
  };
  (0, OV.reportError)(i, IV, void 0, t);
}
var Je = {}, _i = {};
Object.defineProperty(_i, "__esModule", { value: !0 });
_i.getRules = _i.isJSONType = void 0;
const kV = ["string", "number", "integer", "boolean", "null", "object", "array"], FV = new Set(kV);
function LV(e) {
  return typeof e == "string" && FV.has(e);
}
_i.isJSONType = LV;
function jV() {
  const e = {
    number: { type: "number", rules: [] },
    string: { type: "string", rules: [] },
    array: { type: "array", rules: [] },
    object: { type: "object", rules: [] }
  };
  return {
    types: { ...e, integer: !0, boolean: !0, null: !0 },
    rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
    post: { rules: [] },
    all: {},
    keywords: {}
  };
}
_i.getRules = jV;
var rn = {};
Object.defineProperty(rn, "__esModule", { value: !0 });
rn.shouldUseRule = rn.shouldUseGroup = rn.schemaHasRulesForType = void 0;
function UV({ schema: e, self: t }, r) {
  const n = t.RULES.types[r];
  return n && n !== !0 && sb(e, n);
}
rn.schemaHasRulesForType = UV;
function sb(e, t) {
  return t.rules.some((r) => ob(e, r));
}
rn.shouldUseGroup = sb;
function ob(e, t) {
  var r;
  return e[t.keyword] !== void 0 || ((r = t.definition.implements) === null || r === void 0 ? void 0 : r.some((n) => e[n] !== void 0));
}
rn.shouldUseRule = ob;
Object.defineProperty(Je, "__esModule", { value: !0 });
Je.reportTypeError = Je.checkDataTypes = Je.checkDataType = Je.coerceAndCheckDataType = Je.getJSONTypes = Je.getSchemaTypes = Je.DataType = void 0;
const MV = _i, xV = rn, VV = sa, ve = _e, ab = te;
var cs;
(function(e) {
  e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
})(cs || (Je.DataType = cs = {}));
function qV(e) {
  const t = cb(e.type);
  if (t.includes("null")) {
    if (e.nullable === !1)
      throw new Error("type: null contradicts nullable: false");
  } else {
    if (!t.length && e.nullable !== void 0)
      throw new Error('"nullable" cannot be used without "type"');
    e.nullable === !0 && t.push("null");
  }
  return t;
}
Je.getSchemaTypes = qV;
function cb(e) {
  const t = Array.isArray(e) ? e : e ? [e] : [];
  if (t.every(MV.isJSONType))
    return t;
  throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
}
Je.getJSONTypes = cb;
function BV(e, t) {
  const { gen: r, data: n, opts: i } = e, s = HV(t, i.coerceTypes), o = t.length > 0 && !(s.length === 0 && t.length === 1 && (0, xV.schemaHasRulesForType)(e, t[0]));
  if (o) {
    const a = Rp(t, n, i.strictNumbers, cs.Wrong);
    r.if(a, () => {
      s.length ? GV(e, t, s) : Np(e);
    });
  }
  return o;
}
Je.coerceAndCheckDataType = BV;
const lb = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
function HV(e, t) {
  return t ? e.filter((r) => lb.has(r) || t === "array" && r === "array") : [];
}
function GV(e, t, r) {
  const { gen: n, data: i, opts: s } = e, o = n.let("dataType", (0, ve._)`typeof ${i}`), a = n.let("coerced", (0, ve._)`undefined`);
  s.coerceTypes === "array" && n.if((0, ve._)`${o} == 'object' && Array.isArray(${i}) && ${i}.length == 1`, () => n.assign(i, (0, ve._)`${i}[0]`).assign(o, (0, ve._)`typeof ${i}`).if(Rp(t, i, s.strictNumbers), () => n.assign(a, i))), n.if((0, ve._)`${a} !== undefined`);
  for (const u of r)
    (lb.has(u) || u === "array" && s.coerceTypes === "array") && c(u);
  n.else(), Np(e), n.endIf(), n.if((0, ve._)`${a} !== undefined`, () => {
    n.assign(i, a), zV(e, a);
  });
  function c(u) {
    switch (u) {
      case "string":
        n.elseIf((0, ve._)`${o} == "number" || ${o} == "boolean"`).assign(a, (0, ve._)`"" + ${i}`).elseIf((0, ve._)`${i} === null`).assign(a, (0, ve._)`""`);
        return;
      case "number":
        n.elseIf((0, ve._)`${o} == "boolean" || ${i} === null
              || (${o} == "string" && ${i} && ${i} == +${i})`).assign(a, (0, ve._)`+${i}`);
        return;
      case "integer":
        n.elseIf((0, ve._)`${o} === "boolean" || ${i} === null
              || (${o} === "string" && ${i} && ${i} == +${i} && !(${i} % 1))`).assign(a, (0, ve._)`+${i}`);
        return;
      case "boolean":
        n.elseIf((0, ve._)`${i} === "false" || ${i} === 0 || ${i} === null`).assign(a, !1).elseIf((0, ve._)`${i} === "true" || ${i} === 1`).assign(a, !0);
        return;
      case "null":
        n.elseIf((0, ve._)`${i} === "" || ${i} === 0 || ${i} === false`), n.assign(a, null);
        return;
      case "array":
        n.elseIf((0, ve._)`${o} === "string" || ${o} === "number"
              || ${o} === "boolean" || ${i} === null`).assign(a, (0, ve._)`[${i}]`);
    }
  }
}
function zV({ gen: e, parentData: t, parentDataProperty: r }, n) {
  e.if((0, ve._)`${t} !== undefined`, () => e.assign((0, ve._)`${t}[${r}]`, n));
}
function ad(e, t, r, n = cs.Correct) {
  const i = n === cs.Correct ? ve.operators.EQ : ve.operators.NEQ;
  let s;
  switch (e) {
    case "null":
      return (0, ve._)`${t} ${i} null`;
    case "array":
      s = (0, ve._)`Array.isArray(${t})`;
      break;
    case "object":
      s = (0, ve._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
      break;
    case "integer":
      s = o((0, ve._)`!(${t} % 1) && !isNaN(${t})`);
      break;
    case "number":
      s = o();
      break;
    default:
      return (0, ve._)`typeof ${t} ${i} ${e}`;
  }
  return n === cs.Correct ? s : (0, ve.not)(s);
  function o(a = ve.nil) {
    return (0, ve.and)((0, ve._)`typeof ${t} == "number"`, a, r ? (0, ve._)`isFinite(${t})` : ve.nil);
  }
}
Je.checkDataType = ad;
function Rp(e, t, r, n) {
  if (e.length === 1)
    return ad(e[0], t, r, n);
  let i;
  const s = (0, ab.toHash)(e);
  if (s.array && s.object) {
    const o = (0, ve._)`typeof ${t} != "object"`;
    i = s.null ? o : (0, ve._)`!${t} || ${o}`, delete s.null, delete s.array, delete s.object;
  } else
    i = ve.nil;
  s.number && delete s.integer;
  for (const o in s)
    i = (0, ve.and)(i, ad(o, t, r, n));
  return i;
}
Je.checkDataTypes = Rp;
const WV = {
  message: ({ schema: e }) => `must be ${e}`,
  params: ({ schema: e, schemaValue: t }) => typeof e == "string" ? (0, ve._)`{type: ${e}}` : (0, ve._)`{type: ${t}}`
};
function Np(e) {
  const t = KV(e);
  (0, VV.reportError)(t, WV);
}
Je.reportTypeError = Np;
function KV(e) {
  const { gen: t, data: r, schema: n } = e, i = (0, ab.schemaRefOrVal)(e, n, "type");
  return {
    gen: t,
    keyword: "type",
    data: r,
    schema: n.type,
    schemaCode: i,
    schemaValue: i,
    parentSchema: n,
    params: {},
    it: e
  };
}
var Ol = {};
Object.defineProperty(Ol, "__esModule", { value: !0 });
Ol.assignDefaults = void 0;
const ji = _e, YV = te;
function XV(e, t) {
  const { properties: r, items: n } = e.schema;
  if (t === "object" && r)
    for (const i in r)
      i$(e, i, r[i].default);
  else t === "array" && Array.isArray(n) && n.forEach((i, s) => i$(e, s, i.default));
}
Ol.assignDefaults = XV;
function i$(e, t, r) {
  const { gen: n, compositeRule: i, data: s, opts: o } = e;
  if (r === void 0)
    return;
  const a = (0, ji._)`${s}${(0, ji.getProperty)(t)}`;
  if (i) {
    (0, YV.checkStrictMode)(e, `default is ignored for: ${a}`);
    return;
  }
  let c = (0, ji._)`${a} === undefined`;
  o.useDefaults === "empty" && (c = (0, ji._)`${c} || ${a} === null || ${a} === ""`), n.if(c, (0, ji._)`${a} = ${(0, ji.stringify)(r)}`);
}
var Ur = {}, we = {};
Object.defineProperty(we, "__esModule", { value: !0 });
we.validateUnion = we.validateArray = we.usePattern = we.callValidateCode = we.schemaProperties = we.allSchemaProperties = we.noPropertyInData = we.propertyInData = we.isOwnProperty = we.hasPropFunc = we.reportMissingProp = we.checkMissingProp = we.checkReportMissingProp = void 0;
const je = _e, Ip = te, $n = Br, JV = te;
function QV(e, t) {
  const { gen: r, data: n, it: i } = e;
  r.if(Dp(r, n, t, i.opts.ownProperties), () => {
    e.setParams({ missingProperty: (0, je._)`${t}` }, !0), e.error();
  });
}
we.checkReportMissingProp = QV;
function ZV({ gen: e, data: t, it: { opts: r } }, n, i) {
  return (0, je.or)(...n.map((s) => (0, je.and)(Dp(e, t, s, r.ownProperties), (0, je._)`${i} = ${s}`)));
}
we.checkMissingProp = ZV;
function eq(e, t) {
  e.setParams({ missingProperty: t }, !0), e.error();
}
we.reportMissingProp = eq;
function ub(e) {
  return e.scopeValue("func", {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    ref: Object.prototype.hasOwnProperty,
    code: (0, je._)`Object.prototype.hasOwnProperty`
  });
}
we.hasPropFunc = ub;
function Cp(e, t, r) {
  return (0, je._)`${ub(e)}.call(${t}, ${r})`;
}
we.isOwnProperty = Cp;
function tq(e, t, r, n) {
  const i = (0, je._)`${t}${(0, je.getProperty)(r)} !== undefined`;
  return n ? (0, je._)`${i} && ${Cp(e, t, r)}` : i;
}
we.propertyInData = tq;
function Dp(e, t, r, n) {
  const i = (0, je._)`${t}${(0, je.getProperty)(r)} === undefined`;
  return n ? (0, je.or)(i, (0, je.not)(Cp(e, t, r))) : i;
}
we.noPropertyInData = Dp;
function fb(e) {
  return e ? Object.keys(e).filter((t) => t !== "__proto__") : [];
}
we.allSchemaProperties = fb;
function rq(e, t) {
  return fb(t).filter((r) => !(0, Ip.alwaysValidSchema)(e, t[r]));
}
we.schemaProperties = rq;
function nq({ schemaCode: e, data: t, it: { gen: r, topSchemaRef: n, schemaPath: i, errorPath: s }, it: o }, a, c, u) {
  const l = u ? (0, je._)`${e}, ${t}, ${n}${i}` : t, f = [
    [$n.default.instancePath, (0, je.strConcat)($n.default.instancePath, s)],
    [$n.default.parentData, o.parentData],
    [$n.default.parentDataProperty, o.parentDataProperty],
    [$n.default.rootData, $n.default.rootData]
  ];
  o.opts.dynamicRef && f.push([$n.default.dynamicAnchors, $n.default.dynamicAnchors]);
  const h = (0, je._)`${l}, ${r.object(...f)}`;
  return c !== je.nil ? (0, je._)`${a}.call(${c}, ${h})` : (0, je._)`${a}(${h})`;
}
we.callValidateCode = nq;
const iq = (0, je._)`new RegExp`;
function sq({ gen: e, it: { opts: t } }, r) {
  const n = t.unicodeRegExp ? "u" : "", { regExp: i } = t.code, s = i(r, n);
  return e.scopeValue("pattern", {
    key: s.toString(),
    ref: s,
    code: (0, je._)`${i.code === "new RegExp" ? iq : (0, JV.useFunc)(e, i)}(${r}, ${n})`
  });
}
we.usePattern = sq;
function oq(e) {
  const { gen: t, data: r, keyword: n, it: i } = e, s = t.name("valid");
  if (i.allErrors) {
    const a = t.let("valid", !0);
    return o(() => t.assign(a, !1)), a;
  }
  return t.var(s, !0), o(() => t.break()), s;
  function o(a) {
    const c = t.const("len", (0, je._)`${r}.length`);
    t.forRange("i", 0, c, (u) => {
      e.subschema({
        keyword: n,
        dataProp: u,
        dataPropType: Ip.Type.Num
      }, s), t.if((0, je.not)(s), a);
    });
  }
}
we.validateArray = oq;
function aq(e) {
  const { gen: t, schema: r, keyword: n, it: i } = e;
  if (!Array.isArray(r))
    throw new Error("ajv implementation error");
  if (r.some((c) => (0, Ip.alwaysValidSchema)(i, c)) && !i.opts.unevaluated)
    return;
  const o = t.let("valid", !1), a = t.name("_valid");
  t.block(() => r.forEach((c, u) => {
    const l = e.subschema({
      keyword: n,
      schemaProp: u,
      compositeRule: !0
    }, a);
    t.assign(o, (0, je._)`${o} || ${a}`), e.mergeValidEvaluated(l, a) || t.if((0, je.not)(o));
  })), e.result(o, () => e.reset(), () => e.error(!0));
}
we.validateUnion = aq;
Object.defineProperty(Ur, "__esModule", { value: !0 });
Ur.validateKeywordUsage = Ur.validSchemaType = Ur.funcKeywordCode = Ur.macroKeywordCode = void 0;
const It = _e, li = Br, cq = we, lq = sa;
function uq(e, t) {
  const { gen: r, keyword: n, schema: i, parentSchema: s, it: o } = e, a = t.macro.call(o.self, i, s, o), c = db(r, n, a);
  o.opts.validateSchema !== !1 && o.self.validateSchema(a, !0);
  const u = r.name("valid");
  e.subschema({
    schema: a,
    schemaPath: It.nil,
    errSchemaPath: `${o.errSchemaPath}/${n}`,
    topSchemaRef: c,
    compositeRule: !0
  }, u), e.pass(u, () => e.error(!0));
}
Ur.macroKeywordCode = uq;
function fq(e, t) {
  var r;
  const { gen: n, keyword: i, schema: s, parentSchema: o, $data: a, it: c } = e;
  hq(c, t);
  const u = !a && t.compile ? t.compile.call(c.self, s, o, c) : t.validate, l = db(n, i, u), f = n.let("valid");
  e.block$data(f, h), e.ok((r = t.valid) !== null && r !== void 0 ? r : f);
  function h() {
    if (t.errors === !1)
      g(), t.modifying && s$(e), y(() => e.error());
    else {
      const m = t.async ? p() : v();
      t.modifying && s$(e), y(() => dq(e, m));
    }
  }
  function p() {
    const m = n.let("ruleErrs", null);
    return n.try(() => g((0, It._)`await `), (E) => n.assign(f, !1).if((0, It._)`${E} instanceof ${c.ValidationError}`, () => n.assign(m, (0, It._)`${E}.errors`), () => n.throw(E))), m;
  }
  function v() {
    const m = (0, It._)`${l}.errors`;
    return n.assign(m, null), g(It.nil), m;
  }
  function g(m = t.async ? (0, It._)`await ` : It.nil) {
    const E = c.opts.passContext ? li.default.this : li.default.self, O = !("compile" in t && !a || t.schema === !1);
    n.assign(f, (0, It._)`${m}${(0, cq.callValidateCode)(e, l, E, O)}`, t.modifying);
  }
  function y(m) {
    var E;
    n.if((0, It.not)((E = t.valid) !== null && E !== void 0 ? E : f), m);
  }
}
Ur.funcKeywordCode = fq;
function s$(e) {
  const { gen: t, data: r, it: n } = e;
  t.if(n.parentData, () => t.assign(r, (0, It._)`${n.parentData}[${n.parentDataProperty}]`));
}
function dq(e, t) {
  const { gen: r } = e;
  r.if((0, It._)`Array.isArray(${t})`, () => {
    r.assign(li.default.vErrors, (0, It._)`${li.default.vErrors} === null ? ${t} : ${li.default.vErrors}.concat(${t})`).assign(li.default.errors, (0, It._)`${li.default.vErrors}.length`), (0, lq.extendErrors)(e);
  }, () => e.error());
}
function hq({ schemaEnv: e }, t) {
  if (t.async && !e.$async)
    throw new Error("async keyword in sync schema");
}
function db(e, t, r) {
  if (r === void 0)
    throw new Error(`keyword "${t}" failed to compile`);
  return e.scopeValue("keyword", typeof r == "function" ? { ref: r } : { ref: r, code: (0, It.stringify)(r) });
}
function pq(e, t, r = !1) {
  return !t.length || t.some((n) => n === "array" ? Array.isArray(e) : n === "object" ? e && typeof e == "object" && !Array.isArray(e) : typeof e == n || r && typeof e > "u");
}
Ur.validSchemaType = pq;
function mq({ schema: e, opts: t, self: r, errSchemaPath: n }, i, s) {
  if (Array.isArray(i.keyword) ? !i.keyword.includes(s) : i.keyword !== s)
    throw new Error("ajv implementation error");
  const o = i.dependencies;
  if (o != null && o.some((a) => !Object.prototype.hasOwnProperty.call(e, a)))
    throw new Error(`parent schema must have dependencies of ${s}: ${o.join(",")}`);
  if (i.validateSchema && !i.validateSchema(e[s])) {
    const c = `keyword "${s}" value is invalid at path "${n}": ` + r.errorsText(i.validateSchema.errors);
    if (t.validateSchema === "log")
      r.logger.error(c);
    else
      throw new Error(c);
  }
}
Ur.validateKeywordUsage = mq;
var Ln = {};
Object.defineProperty(Ln, "__esModule", { value: !0 });
Ln.extendSubschemaMode = Ln.extendSubschemaData = Ln.getSubschema = void 0;
const Lr = _e, hb = te;
function gq(e, { keyword: t, schemaProp: r, schema: n, schemaPath: i, errSchemaPath: s, topSchemaRef: o }) {
  if (t !== void 0 && n !== void 0)
    throw new Error('both "keyword" and "schema" passed, only one allowed');
  if (t !== void 0) {
    const a = e.schema[t];
    return r === void 0 ? {
      schema: a,
      schemaPath: (0, Lr._)`${e.schemaPath}${(0, Lr.getProperty)(t)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}`
    } : {
      schema: a[r],
      schemaPath: (0, Lr._)`${e.schemaPath}${(0, Lr.getProperty)(t)}${(0, Lr.getProperty)(r)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}/${(0, hb.escapeFragment)(r)}`
    };
  }
  if (n !== void 0) {
    if (i === void 0 || s === void 0 || o === void 0)
      throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
    return {
      schema: n,
      schemaPath: i,
      topSchemaRef: o,
      errSchemaPath: s
    };
  }
  throw new Error('either "keyword" or "schema" must be passed');
}
Ln.getSubschema = gq;
function yq(e, t, { dataProp: r, dataPropType: n, data: i, dataTypes: s, propertyName: o }) {
  if (i !== void 0 && r !== void 0)
    throw new Error('both "data" and "dataProp" passed, only one allowed');
  const { gen: a } = t;
  if (r !== void 0) {
    const { errorPath: u, dataPathArr: l, opts: f } = t, h = a.let("data", (0, Lr._)`${t.data}${(0, Lr.getProperty)(r)}`, !0);
    c(h), e.errorPath = (0, Lr.str)`${u}${(0, hb.getErrorPath)(r, n, f.jsPropertySyntax)}`, e.parentDataProperty = (0, Lr._)`${r}`, e.dataPathArr = [...l, e.parentDataProperty];
  }
  if (i !== void 0) {
    const u = i instanceof Lr.Name ? i : a.let("data", i, !0);
    c(u), o !== void 0 && (e.propertyName = o);
  }
  s && (e.dataTypes = s);
  function c(u) {
    e.data = u, e.dataLevel = t.dataLevel + 1, e.dataTypes = [], t.definedProperties = /* @__PURE__ */ new Set(), e.parentData = t.data, e.dataNames = [...t.dataNames, u];
  }
}
Ln.extendSubschemaData = yq;
function $q(e, { jtdDiscriminator: t, jtdMetadata: r, compositeRule: n, createErrors: i, allErrors: s }) {
  n !== void 0 && (e.compositeRule = n), i !== void 0 && (e.createErrors = i), s !== void 0 && (e.allErrors = s), e.jtdDiscriminator = t, e.jtdMetadata = r;
}
Ln.extendSubschemaMode = $q;
var lt = {}, pb = { exports: {} }, Dn = pb.exports = function(e, t, r) {
  typeof t == "function" && (r = t, t = {}), r = t.cb || r;
  var n = typeof r == "function" ? r : r.pre || function() {
  }, i = r.post || function() {
  };
  pc(t, n, i, e, "", e);
};
Dn.keywords = {
  additionalItems: !0,
  items: !0,
  contains: !0,
  additionalProperties: !0,
  propertyNames: !0,
  not: !0,
  if: !0,
  then: !0,
  else: !0
};
Dn.arrayKeywords = {
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
};
Dn.propsKeywords = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependencies: !0
};
Dn.skipKeywords = {
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
function pc(e, t, r, n, i, s, o, a, c, u) {
  if (n && typeof n == "object" && !Array.isArray(n)) {
    t(n, i, s, o, a, c, u);
    for (var l in n) {
      var f = n[l];
      if (Array.isArray(f)) {
        if (l in Dn.arrayKeywords)
          for (var h = 0; h < f.length; h++)
            pc(e, t, r, f[h], i + "/" + l + "/" + h, s, i, l, n, h);
      } else if (l in Dn.propsKeywords) {
        if (f && typeof f == "object")
          for (var p in f)
            pc(e, t, r, f[p], i + "/" + l + "/" + vq(p), s, i, l, n, p);
      } else (l in Dn.keywords || e.allKeys && !(l in Dn.skipKeywords)) && pc(e, t, r, f, i + "/" + l, s, i, l, n);
    }
    r(n, i, s, o, a, c, u);
  }
}
function vq(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
var _q = pb.exports;
Object.defineProperty(lt, "__esModule", { value: !0 });
lt.getSchemaRefs = lt.resolveUrl = lt.normalizeId = lt._getFullPath = lt.getFullPath = lt.inlineRef = void 0;
const Eq = te, wq = _l, bq = _q, Sq = /* @__PURE__ */ new Set([
  "type",
  "format",
  "pattern",
  "maxLength",
  "minLength",
  "maxProperties",
  "minProperties",
  "maxItems",
  "minItems",
  "maximum",
  "minimum",
  "uniqueItems",
  "multipleOf",
  "required",
  "enum",
  "const"
]);
function Pq(e, t = !0) {
  return typeof e == "boolean" ? !0 : t === !0 ? !cd(e) : t ? mb(e) <= t : !1;
}
lt.inlineRef = Pq;
const Tq = /* @__PURE__ */ new Set([
  "$ref",
  "$recursiveRef",
  "$recursiveAnchor",
  "$dynamicRef",
  "$dynamicAnchor"
]);
function cd(e) {
  for (const t in e) {
    if (Tq.has(t))
      return !0;
    const r = e[t];
    if (Array.isArray(r) && r.some(cd) || typeof r == "object" && cd(r))
      return !0;
  }
  return !1;
}
function mb(e) {
  let t = 0;
  for (const r in e) {
    if (r === "$ref")
      return 1 / 0;
    if (t++, !Sq.has(r) && (typeof e[r] == "object" && (0, Eq.eachItem)(e[r], (n) => t += mb(n)), t === 1 / 0))
      return 1 / 0;
  }
  return t;
}
function gb(e, t = "", r) {
  r !== !1 && (t = ls(t));
  const n = e.parse(t);
  return yb(e, n);
}
lt.getFullPath = gb;
function yb(e, t) {
  return e.serialize(t).split("#")[0] + "#";
}
lt._getFullPath = yb;
const Aq = /#\/?$/;
function ls(e) {
  return e ? e.replace(Aq, "") : "";
}
lt.normalizeId = ls;
function Oq(e, t, r) {
  return r = ls(r), e.resolve(t, r);
}
lt.resolveUrl = Oq;
const Rq = /^[a-z_][-a-z0-9._]*$/i;
function Nq(e, t) {
  if (typeof e == "boolean")
    return {};
  const { schemaId: r, uriResolver: n } = this.opts, i = ls(e[r] || t), s = { "": i }, o = gb(n, i, !1), a = {}, c = /* @__PURE__ */ new Set();
  return bq(e, { allKeys: !0 }, (f, h, p, v) => {
    if (v === void 0)
      return;
    const g = o + h;
    let y = s[v];
    typeof f[r] == "string" && (y = m.call(this, f[r])), E.call(this, f.$anchor), E.call(this, f.$dynamicAnchor), s[h] = y;
    function m(O) {
      const N = this.opts.uriResolver.resolve;
      if (O = ls(y ? N(y, O) : O), c.has(O))
        throw l(O);
      c.add(O);
      let C = this.refs[O];
      return typeof C == "string" && (C = this.refs[C]), typeof C == "object" ? u(f, C.schema, O) : O !== ls(g) && (O[0] === "#" ? (u(f, a[O], O), a[O] = f) : this.refs[O] = g), O;
    }
    function E(O) {
      if (typeof O == "string") {
        if (!Rq.test(O))
          throw new Error(`invalid anchor "${O}"`);
        m.call(this, `#${O}`);
      }
    }
  }), a;
  function u(f, h, p) {
    if (h !== void 0 && !wq(f, h))
      throw l(p);
  }
  function l(f) {
    return new Error(`reference "${f}" resolves to more than one schema`);
  }
}
lt.getSchemaRefs = Nq;
Object.defineProperty(wr, "__esModule", { value: !0 });
wr.getData = wr.KeywordCxt = wr.validateFunctionCode = void 0;
const $b = _s, o$ = Je, kp = rn, qc = Je, Iq = Ol, vo = Ur, hf = Ln, ae = _e, de = Br, Cq = lt, nn = te, Ys = sa;
function Dq(e) {
  if (Eb(e) && (wb(e), _b(e))) {
    Lq(e);
    return;
  }
  vb(e, () => (0, $b.topBoolOrEmptySchema)(e));
}
wr.validateFunctionCode = Dq;
function vb({ gen: e, validateName: t, schema: r, schemaEnv: n, opts: i }, s) {
  i.code.es5 ? e.func(t, (0, ae._)`${de.default.data}, ${de.default.valCxt}`, n.$async, () => {
    e.code((0, ae._)`"use strict"; ${a$(r, i)}`), Fq(e, i), e.code(s);
  }) : e.func(t, (0, ae._)`${de.default.data}, ${kq(i)}`, n.$async, () => e.code(a$(r, i)).code(s));
}
function kq(e) {
  return (0, ae._)`{${de.default.instancePath}="", ${de.default.parentData}, ${de.default.parentDataProperty}, ${de.default.rootData}=${de.default.data}${e.dynamicRef ? (0, ae._)`, ${de.default.dynamicAnchors}={}` : ae.nil}}={}`;
}
function Fq(e, t) {
  e.if(de.default.valCxt, () => {
    e.var(de.default.instancePath, (0, ae._)`${de.default.valCxt}.${de.default.instancePath}`), e.var(de.default.parentData, (0, ae._)`${de.default.valCxt}.${de.default.parentData}`), e.var(de.default.parentDataProperty, (0, ae._)`${de.default.valCxt}.${de.default.parentDataProperty}`), e.var(de.default.rootData, (0, ae._)`${de.default.valCxt}.${de.default.rootData}`), t.dynamicRef && e.var(de.default.dynamicAnchors, (0, ae._)`${de.default.valCxt}.${de.default.dynamicAnchors}`);
  }, () => {
    e.var(de.default.instancePath, (0, ae._)`""`), e.var(de.default.parentData, (0, ae._)`undefined`), e.var(de.default.parentDataProperty, (0, ae._)`undefined`), e.var(de.default.rootData, de.default.data), t.dynamicRef && e.var(de.default.dynamicAnchors, (0, ae._)`{}`);
  });
}
function Lq(e) {
  const { schema: t, opts: r, gen: n } = e;
  vb(e, () => {
    r.$comment && t.$comment && Sb(e), Vq(e), n.let(de.default.vErrors, null), n.let(de.default.errors, 0), r.unevaluated && jq(e), bb(e), Hq(e);
  });
}
function jq(e) {
  const { gen: t, validateName: r } = e;
  e.evaluated = t.const("evaluated", (0, ae._)`${r}.evaluated`), t.if((0, ae._)`${e.evaluated}.dynamicProps`, () => t.assign((0, ae._)`${e.evaluated}.props`, (0, ae._)`undefined`)), t.if((0, ae._)`${e.evaluated}.dynamicItems`, () => t.assign((0, ae._)`${e.evaluated}.items`, (0, ae._)`undefined`));
}
function a$(e, t) {
  const r = typeof e == "object" && e[t.schemaId];
  return r && (t.code.source || t.code.process) ? (0, ae._)`/*# sourceURL=${r} */` : ae.nil;
}
function Uq(e, t) {
  if (Eb(e) && (wb(e), _b(e))) {
    Mq(e, t);
    return;
  }
  (0, $b.boolOrEmptySchema)(e, t);
}
function _b({ schema: e, self: t }) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t.RULES.all[r])
      return !0;
  return !1;
}
function Eb(e) {
  return typeof e.schema != "boolean";
}
function Mq(e, t) {
  const { schema: r, gen: n, opts: i } = e;
  i.$comment && r.$comment && Sb(e), qq(e), Bq(e);
  const s = n.const("_errs", de.default.errors);
  bb(e, s), n.var(t, (0, ae._)`${s} === ${de.default.errors}`);
}
function wb(e) {
  (0, nn.checkUnknownRules)(e), xq(e);
}
function bb(e, t) {
  if (e.opts.jtd)
    return c$(e, [], !1, t);
  const r = (0, o$.getSchemaTypes)(e.schema), n = (0, o$.coerceAndCheckDataType)(e, r);
  c$(e, r, !n, t);
}
function xq(e) {
  const { schema: t, errSchemaPath: r, opts: n, self: i } = e;
  t.$ref && n.ignoreKeywordsWithRef && (0, nn.schemaHasRulesButRef)(t, i.RULES) && i.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
}
function Vq(e) {
  const { schema: t, opts: r } = e;
  t.default !== void 0 && r.useDefaults && r.strictSchema && (0, nn.checkStrictMode)(e, "default is ignored in the schema root");
}
function qq(e) {
  const t = e.schema[e.opts.schemaId];
  t && (e.baseId = (0, Cq.resolveUrl)(e.opts.uriResolver, e.baseId, t));
}
function Bq(e) {
  if (e.schema.$async && !e.schemaEnv.$async)
    throw new Error("async schema in sync schema");
}
function Sb({ gen: e, schemaEnv: t, schema: r, errSchemaPath: n, opts: i }) {
  const s = r.$comment;
  if (i.$comment === !0)
    e.code((0, ae._)`${de.default.self}.logger.log(${s})`);
  else if (typeof i.$comment == "function") {
    const o = (0, ae.str)`${n}/$comment`, a = e.scopeValue("root", { ref: t.root });
    e.code((0, ae._)`${de.default.self}.opts.$comment(${s}, ${o}, ${a}.schema)`);
  }
}
function Hq(e) {
  const { gen: t, schemaEnv: r, validateName: n, ValidationError: i, opts: s } = e;
  r.$async ? t.if((0, ae._)`${de.default.errors} === 0`, () => t.return(de.default.data), () => t.throw((0, ae._)`new ${i}(${de.default.vErrors})`)) : (t.assign((0, ae._)`${n}.errors`, de.default.vErrors), s.unevaluated && Gq(e), t.return((0, ae._)`${de.default.errors} === 0`));
}
function Gq({ gen: e, evaluated: t, props: r, items: n }) {
  r instanceof ae.Name && e.assign((0, ae._)`${t}.props`, r), n instanceof ae.Name && e.assign((0, ae._)`${t}.items`, n);
}
function c$(e, t, r, n) {
  const { gen: i, schema: s, data: o, allErrors: a, opts: c, self: u } = e, { RULES: l } = u;
  if (s.$ref && (c.ignoreKeywordsWithRef || !(0, nn.schemaHasRulesButRef)(s, l))) {
    i.block(() => Ab(e, "$ref", l.all.$ref.definition));
    return;
  }
  c.jtd || zq(e, t), i.block(() => {
    for (const h of l.rules)
      f(h);
    f(l.post);
  });
  function f(h) {
    (0, kp.shouldUseGroup)(s, h) && (h.type ? (i.if((0, qc.checkDataType)(h.type, o, c.strictNumbers)), l$(e, h), t.length === 1 && t[0] === h.type && r && (i.else(), (0, qc.reportTypeError)(e)), i.endIf()) : l$(e, h), a || i.if((0, ae._)`${de.default.errors} === ${n || 0}`));
  }
}
function l$(e, t) {
  const { gen: r, schema: n, opts: { useDefaults: i } } = e;
  i && (0, Iq.assignDefaults)(e, t.type), r.block(() => {
    for (const s of t.rules)
      (0, kp.shouldUseRule)(n, s) && Ab(e, s.keyword, s.definition, t.type);
  });
}
function zq(e, t) {
  e.schemaEnv.meta || !e.opts.strictTypes || (Wq(e, t), e.opts.allowUnionTypes || Kq(e, t), Yq(e, e.dataTypes));
}
function Wq(e, t) {
  if (t.length) {
    if (!e.dataTypes.length) {
      e.dataTypes = t;
      return;
    }
    t.forEach((r) => {
      Pb(e.dataTypes, r) || Fp(e, `type "${r}" not allowed by context "${e.dataTypes.join(",")}"`);
    }), Jq(e, t);
  }
}
function Kq(e, t) {
  t.length > 1 && !(t.length === 2 && t.includes("null")) && Fp(e, "use allowUnionTypes to allow union type keyword");
}
function Yq(e, t) {
  const r = e.self.RULES.all;
  for (const n in r) {
    const i = r[n];
    if (typeof i == "object" && (0, kp.shouldUseRule)(e.schema, i)) {
      const { type: s } = i.definition;
      s.length && !s.some((o) => Xq(t, o)) && Fp(e, `missing type "${s.join(",")}" for keyword "${n}"`);
    }
  }
}
function Xq(e, t) {
  return e.includes(t) || t === "number" && e.includes("integer");
}
function Pb(e, t) {
  return e.includes(t) || t === "integer" && e.includes("number");
}
function Jq(e, t) {
  const r = [];
  for (const n of e.dataTypes)
    Pb(t, n) ? r.push(n) : t.includes("integer") && n === "number" && r.push("integer");
  e.dataTypes = r;
}
function Fp(e, t) {
  const r = e.schemaEnv.baseId + e.errSchemaPath;
  t += ` at "${r}" (strictTypes)`, (0, nn.checkStrictMode)(e, t, e.opts.strictTypes);
}
class Tb {
  constructor(t, r, n) {
    if ((0, vo.validateKeywordUsage)(t, r, n), this.gen = t.gen, this.allErrors = t.allErrors, this.keyword = n, this.data = t.data, this.schema = t.schema[n], this.$data = r.$data && t.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, nn.schemaRefOrVal)(t, this.schema, n, this.$data), this.schemaType = r.schemaType, this.parentSchema = t.schema, this.params = {}, this.it = t, this.def = r, this.$data)
      this.schemaCode = t.gen.const("vSchema", Ob(this.$data, t));
    else if (this.schemaCode = this.schemaValue, !(0, vo.validSchemaType)(this.schema, r.schemaType, r.allowUndefined))
      throw new Error(`${n} value must be ${JSON.stringify(r.schemaType)}`);
    ("code" in r ? r.trackErrors : r.errors !== !1) && (this.errsCount = t.gen.const("_errs", de.default.errors));
  }
  result(t, r, n) {
    this.failResult((0, ae.not)(t), r, n);
  }
  failResult(t, r, n) {
    this.gen.if(t), n ? n() : this.error(), r ? (this.gen.else(), r(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  pass(t, r) {
    this.failResult((0, ae.not)(t), void 0, r);
  }
  fail(t) {
    if (t === void 0) {
      this.error(), this.allErrors || this.gen.if(!1);
      return;
    }
    this.gen.if(t), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  fail$data(t) {
    if (!this.$data)
      return this.fail(t);
    const { schemaCode: r } = this;
    this.fail((0, ae._)`${r} !== undefined && (${(0, ae.or)(this.invalid$data(), t)})`);
  }
  error(t, r, n) {
    if (r) {
      this.setParams(r), this._error(t, n), this.setParams({});
      return;
    }
    this._error(t, n);
  }
  _error(t, r) {
    (t ? Ys.reportExtraError : Ys.reportError)(this, this.def.error, r);
  }
  $dataError() {
    (0, Ys.reportError)(this, this.def.$dataError || Ys.keyword$DataError);
  }
  reset() {
    if (this.errsCount === void 0)
      throw new Error('add "trackErrors" to keyword definition');
    (0, Ys.resetErrorsCount)(this.gen, this.errsCount);
  }
  ok(t) {
    this.allErrors || this.gen.if(t);
  }
  setParams(t, r) {
    r ? Object.assign(this.params, t) : this.params = t;
  }
  block$data(t, r, n = ae.nil) {
    this.gen.block(() => {
      this.check$data(t, n), r();
    });
  }
  check$data(t = ae.nil, r = ae.nil) {
    if (!this.$data)
      return;
    const { gen: n, schemaCode: i, schemaType: s, def: o } = this;
    n.if((0, ae.or)((0, ae._)`${i} === undefined`, r)), t !== ae.nil && n.assign(t, !0), (s.length || o.validateSchema) && (n.elseIf(this.invalid$data()), this.$dataError(), t !== ae.nil && n.assign(t, !1)), n.else();
  }
  invalid$data() {
    const { gen: t, schemaCode: r, schemaType: n, def: i, it: s } = this;
    return (0, ae.or)(o(), a());
    function o() {
      if (n.length) {
        if (!(r instanceof ae.Name))
          throw new Error("ajv implementation error");
        const c = Array.isArray(n) ? n : [n];
        return (0, ae._)`${(0, qc.checkDataTypes)(c, r, s.opts.strictNumbers, qc.DataType.Wrong)}`;
      }
      return ae.nil;
    }
    function a() {
      if (i.validateSchema) {
        const c = t.scopeValue("validate$data", { ref: i.validateSchema });
        return (0, ae._)`!${c}(${r})`;
      }
      return ae.nil;
    }
  }
  subschema(t, r) {
    const n = (0, hf.getSubschema)(this.it, t);
    (0, hf.extendSubschemaData)(n, this.it, t), (0, hf.extendSubschemaMode)(n, t);
    const i = { ...this.it, ...n, items: void 0, props: void 0 };
    return Uq(i, r), i;
  }
  mergeEvaluated(t, r) {
    const { it: n, gen: i } = this;
    n.opts.unevaluated && (n.props !== !0 && t.props !== void 0 && (n.props = nn.mergeEvaluated.props(i, t.props, n.props, r)), n.items !== !0 && t.items !== void 0 && (n.items = nn.mergeEvaluated.items(i, t.items, n.items, r)));
  }
  mergeValidEvaluated(t, r) {
    const { it: n, gen: i } = this;
    if (n.opts.unevaluated && (n.props !== !0 || n.items !== !0))
      return i.if(r, () => this.mergeEvaluated(t, ae.Name)), !0;
  }
}
wr.KeywordCxt = Tb;
function Ab(e, t, r, n) {
  const i = new Tb(e, r, t);
  "code" in r ? r.code(i, n) : i.$data && r.validate ? (0, vo.funcKeywordCode)(i, r) : "macro" in r ? (0, vo.macroKeywordCode)(i, r) : (r.compile || r.validate) && (0, vo.funcKeywordCode)(i, r);
}
const Qq = /^\/(?:[^~]|~0|~1)*$/, Zq = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
function Ob(e, { dataLevel: t, dataNames: r, dataPathArr: n }) {
  let i, s;
  if (e === "")
    return de.default.rootData;
  if (e[0] === "/") {
    if (!Qq.test(e))
      throw new Error(`Invalid JSON-pointer: ${e}`);
    i = e, s = de.default.rootData;
  } else {
    const u = Zq.exec(e);
    if (!u)
      throw new Error(`Invalid JSON-pointer: ${e}`);
    const l = +u[1];
    if (i = u[2], i === "#") {
      if (l >= t)
        throw new Error(c("property/index", l));
      return n[t - l];
    }
    if (l > t)
      throw new Error(c("data", l));
    if (s = r[t - l], !i)
      return s;
  }
  let o = s;
  const a = i.split("/");
  for (const u of a)
    u && (s = (0, ae._)`${s}${(0, ae.getProperty)((0, nn.unescapeJsonPointer)(u))}`, o = (0, ae._)`${o} && ${s}`);
  return o;
  function c(u, l) {
    return `Cannot access ${u} ${l} levels up, current level is ${t}`;
  }
}
wr.getData = Ob;
var oa = {};
Object.defineProperty(oa, "__esModule", { value: !0 });
class eB extends Error {
  constructor(t) {
    super("validation failed"), this.errors = t, this.ajv = this.validation = !0;
  }
}
oa.default = eB;
var ks = {};
Object.defineProperty(ks, "__esModule", { value: !0 });
const pf = lt;
class tB extends Error {
  constructor(t, r, n, i) {
    super(i || `can't resolve reference ${n} from id ${r}`), this.missingRef = (0, pf.resolveUrl)(t, r, n), this.missingSchema = (0, pf.normalizeId)((0, pf.getFullPath)(t, this.missingRef));
  }
}
ks.default = tB;
var Gt = {};
Object.defineProperty(Gt, "__esModule", { value: !0 });
Gt.resolveSchema = Gt.getCompilingSchema = Gt.resolveRef = Gt.compileSchema = Gt.SchemaEnv = void 0;
const pr = _e, rB = oa, Qn = Br, _r = lt, u$ = te, nB = wr;
class Rl {
  constructor(t) {
    var r;
    this.refs = {}, this.dynamicAnchors = {};
    let n;
    typeof t.schema == "object" && (n = t.schema), this.schema = t.schema, this.schemaId = t.schemaId, this.root = t.root || this, this.baseId = (r = t.baseId) !== null && r !== void 0 ? r : (0, _r.normalizeId)(n == null ? void 0 : n[t.schemaId || "$id"]), this.schemaPath = t.schemaPath, this.localRefs = t.localRefs, this.meta = t.meta, this.$async = n == null ? void 0 : n.$async, this.refs = {};
  }
}
Gt.SchemaEnv = Rl;
function Lp(e) {
  const t = Rb.call(this, e);
  if (t)
    return t;
  const r = (0, _r.getFullPath)(this.opts.uriResolver, e.root.baseId), { es5: n, lines: i } = this.opts.code, { ownProperties: s } = this.opts, o = new pr.CodeGen(this.scope, { es5: n, lines: i, ownProperties: s });
  let a;
  e.$async && (a = o.scopeValue("Error", {
    ref: rB.default,
    code: (0, pr._)`require("ajv/dist/runtime/validation_error").default`
  }));
  const c = o.scopeName("validate");
  e.validateName = c;
  const u = {
    gen: o,
    allErrors: this.opts.allErrors,
    data: Qn.default.data,
    parentData: Qn.default.parentData,
    parentDataProperty: Qn.default.parentDataProperty,
    dataNames: [Qn.default.data],
    dataPathArr: [pr.nil],
    // TODO can its length be used as dataLevel if nil is removed?
    dataLevel: 0,
    dataTypes: [],
    definedProperties: /* @__PURE__ */ new Set(),
    topSchemaRef: o.scopeValue("schema", this.opts.code.source === !0 ? { ref: e.schema, code: (0, pr.stringify)(e.schema) } : { ref: e.schema }),
    validateName: c,
    ValidationError: a,
    schema: e.schema,
    schemaEnv: e,
    rootId: r,
    baseId: e.baseId || r,
    schemaPath: pr.nil,
    errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
    errorPath: (0, pr._)`""`,
    opts: this.opts,
    self: this
  };
  let l;
  try {
    this._compilations.add(e), (0, nB.validateFunctionCode)(u), o.optimize(this.opts.code.optimize);
    const f = o.toString();
    l = `${o.scopeRefs(Qn.default.scope)}return ${f}`, this.opts.code.process && (l = this.opts.code.process(l, e));
    const p = new Function(`${Qn.default.self}`, `${Qn.default.scope}`, l)(this, this.scope.get());
    if (this.scope.value(c, { ref: p }), p.errors = null, p.schema = e.schema, p.schemaEnv = e, e.$async && (p.$async = !0), this.opts.code.source === !0 && (p.source = { validateName: c, validateCode: f, scopeValues: o._values }), this.opts.unevaluated) {
      const { props: v, items: g } = u;
      p.evaluated = {
        props: v instanceof pr.Name ? void 0 : v,
        items: g instanceof pr.Name ? void 0 : g,
        dynamicProps: v instanceof pr.Name,
        dynamicItems: g instanceof pr.Name
      }, p.source && (p.source.evaluated = (0, pr.stringify)(p.evaluated));
    }
    return e.validate = p, e;
  } catch (f) {
    throw delete e.validate, delete e.validateName, l && this.logger.error("Error compiling schema, function code:", l), f;
  } finally {
    this._compilations.delete(e);
  }
}
Gt.compileSchema = Lp;
function iB(e, t, r) {
  var n;
  r = (0, _r.resolveUrl)(this.opts.uriResolver, t, r);
  const i = e.refs[r];
  if (i)
    return i;
  let s = aB.call(this, e, r);
  if (s === void 0) {
    const o = (n = e.localRefs) === null || n === void 0 ? void 0 : n[r], { schemaId: a } = this.opts;
    o && (s = new Rl({ schema: o, schemaId: a, root: e, baseId: t }));
  }
  if (s !== void 0)
    return e.refs[r] = sB.call(this, s);
}
Gt.resolveRef = iB;
function sB(e) {
  return (0, _r.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : Lp.call(this, e);
}
function Rb(e) {
  for (const t of this._compilations)
    if (oB(t, e))
      return t;
}
Gt.getCompilingSchema = Rb;
function oB(e, t) {
  return e.schema === t.schema && e.root === t.root && e.baseId === t.baseId;
}
function aB(e, t) {
  let r;
  for (; typeof (r = this.refs[t]) == "string"; )
    t = r;
  return r || this.schemas[t] || Nl.call(this, e, t);
}
function Nl(e, t) {
  const r = this.opts.uriResolver.parse(t), n = (0, _r._getFullPath)(this.opts.uriResolver, r);
  let i = (0, _r.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
  if (Object.keys(e.schema).length > 0 && n === i)
    return mf.call(this, r, e);
  const s = (0, _r.normalizeId)(n), o = this.refs[s] || this.schemas[s];
  if (typeof o == "string") {
    const a = Nl.call(this, e, o);
    return typeof (a == null ? void 0 : a.schema) != "object" ? void 0 : mf.call(this, r, a);
  }
  if (typeof (o == null ? void 0 : o.schema) == "object") {
    if (o.validate || Lp.call(this, o), s === (0, _r.normalizeId)(t)) {
      const { schema: a } = o, { schemaId: c } = this.opts, u = a[c];
      return u && (i = (0, _r.resolveUrl)(this.opts.uriResolver, i, u)), new Rl({ schema: a, schemaId: c, root: e, baseId: i });
    }
    return mf.call(this, r, o);
  }
}
Gt.resolveSchema = Nl;
const cB = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "enum",
  "dependencies",
  "definitions"
]);
function mf(e, { baseId: t, schema: r, root: n }) {
  var i;
  if (((i = e.fragment) === null || i === void 0 ? void 0 : i[0]) !== "/")
    return;
  for (const a of e.fragment.slice(1).split("/")) {
    if (typeof r == "boolean")
      return;
    const c = r[(0, u$.unescapeFragment)(a)];
    if (c === void 0)
      return;
    r = c;
    const u = typeof r == "object" && r[this.opts.schemaId];
    !cB.has(a) && u && (t = (0, _r.resolveUrl)(this.opts.uriResolver, t, u));
  }
  let s;
  if (typeof r != "boolean" && r.$ref && !(0, u$.schemaHasRulesButRef)(r, this.RULES)) {
    const a = (0, _r.resolveUrl)(this.opts.uriResolver, t, r.$ref);
    s = Nl.call(this, n, a);
  }
  const { schemaId: o } = this.opts;
  if (s = s || new Rl({ schema: r, schemaId: o, root: n, baseId: t }), s.schema !== s.root.schema)
    return s;
}
const lB = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", uB = "Meta-schema for $data reference (JSON AnySchema extension proposal)", fB = "object", dB = [
  "$data"
], hB = {
  $data: {
    type: "string",
    anyOf: [
      {
        format: "relative-json-pointer"
      },
      {
        format: "json-pointer"
      }
    ]
  }
}, pB = !1, mB = {
  $id: lB,
  description: uB,
  type: fB,
  required: dB,
  properties: hB,
  additionalProperties: pB
};
var jp = {};
Object.defineProperty(jp, "__esModule", { value: !0 });
const Nb = Mw;
Nb.code = 'require("ajv/dist/runtime/uri").default';
jp.default = Nb;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
  var t = wr;
  Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
    return t.KeywordCxt;
  } });
  var r = _e;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return r._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return r.str;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return r.stringify;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return r.nil;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return r.Name;
  } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
    return r.CodeGen;
  } });
  const n = oa, i = ks, s = _i, o = Gt, a = _e, c = lt, u = Je, l = te, f = mB, h = jp, p = (R, b) => new RegExp(R, b);
  p.code = "new RegExp";
  const v = ["removeAdditional", "useDefaults", "coerceTypes"], g = /* @__PURE__ */ new Set([
    "validate",
    "serialize",
    "parse",
    "wrapper",
    "root",
    "schema",
    "keyword",
    "pattern",
    "formats",
    "validate$data",
    "func",
    "obj",
    "Error"
  ]), y = {
    errorDataPath: "",
    format: "`validateFormats: false` can be used instead.",
    nullable: '"nullable" keyword is supported by default.',
    jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
    extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
    missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
    processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
    sourceCode: "Use option `code: {source: true}`",
    strictDefaults: "It is default now, see option `strict`.",
    strictKeywords: "It is default now, see option `strict`.",
    uniqueItems: '"uniqueItems" keyword is always validated.',
    unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
    cache: "Map is used as cache, schema object as key.",
    serialize: "Map is used as cache, schema object as key.",
    ajvErrors: "It is default now."
  }, m = {
    ignoreKeywordsWithRef: "",
    jsPropertySyntax: "",
    unicode: '"minLength"/"maxLength" account for unicode characters by default.'
  }, E = 200;
  function O(R) {
    var b, P, w, d, $, T, q, x, ee, re, pe, We, Mt, tr, S, _, U, D, ge, Pe, Ue, De, Ae, He, Ie;
    const Me = R.strict, xt = (b = R.code) === null || b === void 0 ? void 0 : b.optimize, rr = xt === !0 || xt === void 0 ? 1 : xt || 0, nr = (w = (P = R.code) === null || P === void 0 ? void 0 : P.regExp) !== null && w !== void 0 ? w : p, nt = (d = R.uriResolver) !== null && d !== void 0 ? d : h.default;
    return {
      strictSchema: (T = ($ = R.strictSchema) !== null && $ !== void 0 ? $ : Me) !== null && T !== void 0 ? T : !0,
      strictNumbers: (x = (q = R.strictNumbers) !== null && q !== void 0 ? q : Me) !== null && x !== void 0 ? x : !0,
      strictTypes: (re = (ee = R.strictTypes) !== null && ee !== void 0 ? ee : Me) !== null && re !== void 0 ? re : "log",
      strictTuples: (We = (pe = R.strictTuples) !== null && pe !== void 0 ? pe : Me) !== null && We !== void 0 ? We : "log",
      strictRequired: (tr = (Mt = R.strictRequired) !== null && Mt !== void 0 ? Mt : Me) !== null && tr !== void 0 ? tr : !1,
      code: R.code ? { ...R.code, optimize: rr, regExp: nr } : { optimize: rr, regExp: nr },
      loopRequired: (S = R.loopRequired) !== null && S !== void 0 ? S : E,
      loopEnum: (_ = R.loopEnum) !== null && _ !== void 0 ? _ : E,
      meta: (U = R.meta) !== null && U !== void 0 ? U : !0,
      messages: (D = R.messages) !== null && D !== void 0 ? D : !0,
      inlineRefs: (ge = R.inlineRefs) !== null && ge !== void 0 ? ge : !0,
      schemaId: (Pe = R.schemaId) !== null && Pe !== void 0 ? Pe : "$id",
      addUsedSchema: (Ue = R.addUsedSchema) !== null && Ue !== void 0 ? Ue : !0,
      validateSchema: (De = R.validateSchema) !== null && De !== void 0 ? De : !0,
      validateFormats: (Ae = R.validateFormats) !== null && Ae !== void 0 ? Ae : !0,
      unicodeRegExp: (He = R.unicodeRegExp) !== null && He !== void 0 ? He : !0,
      int32range: (Ie = R.int32range) !== null && Ie !== void 0 ? Ie : !0,
      uriResolver: nt
    };
  }
  class N {
    constructor(b = {}) {
      this.schemas = {}, this.refs = {}, this.formats = /* @__PURE__ */ Object.create(null), this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), b = this.opts = { ...b, ...O(b) };
      const { es5: P, lines: w } = this.opts.code;
      this.scope = new a.ValueScope({ scope: {}, prefixes: g, es5: P, lines: w }), this.logger = X(b.logger);
      const d = b.validateFormats;
      b.validateFormats = !1, this.RULES = (0, s.getRules)(), C.call(this, y, b, "NOT SUPPORTED"), C.call(this, m, b, "DEPRECATED", "warn"), this._metaOpts = I.call(this), b.formats && le.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), b.keywords && Q.call(this, b.keywords), typeof b.meta == "object" && this.addMetaSchema(b.meta), J.call(this), b.validateFormats = d;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      const { $data: b, meta: P, schemaId: w } = this.opts;
      let d = f;
      w === "id" && (d = { ...f }, d.id = d.$id, delete d.$id), P && b && this.addMetaSchema(d, d[w], !1);
    }
    defaultMeta() {
      const { meta: b, schemaId: P } = this.opts;
      return this.opts.defaultMeta = typeof b == "object" ? b[P] || b : void 0;
    }
    validate(b, P) {
      let w;
      if (typeof b == "string") {
        if (w = this.getSchema(b), !w)
          throw new Error(`no schema with key or ref "${b}"`);
      } else
        w = this.compile(b);
      const d = w(P);
      return "$async" in w || (this.errors = w.errors), d;
    }
    compile(b, P) {
      const w = this._addSchema(b, P);
      return w.validate || this._compileSchemaEnv(w);
    }
    compileAsync(b, P) {
      if (typeof this.opts.loadSchema != "function")
        throw new Error("options.loadSchema should be a function");
      const { loadSchema: w } = this.opts;
      return d.call(this, b, P);
      async function d(re, pe) {
        await $.call(this, re.$schema);
        const We = this._addSchema(re, pe);
        return We.validate || T.call(this, We);
      }
      async function $(re) {
        re && !this.getSchema(re) && await d.call(this, { $ref: re }, !0);
      }
      async function T(re) {
        try {
          return this._compileSchemaEnv(re);
        } catch (pe) {
          if (!(pe instanceof i.default))
            throw pe;
          return q.call(this, pe), await x.call(this, pe.missingSchema), T.call(this, re);
        }
      }
      function q({ missingSchema: re, missingRef: pe }) {
        if (this.refs[re])
          throw new Error(`AnySchema ${re} is loaded but ${pe} cannot be resolved`);
      }
      async function x(re) {
        const pe = await ee.call(this, re);
        this.refs[re] || await $.call(this, pe.$schema), this.refs[re] || this.addSchema(pe, re, P);
      }
      async function ee(re) {
        const pe = this._loading[re];
        if (pe)
          return pe;
        try {
          return await (this._loading[re] = w(re));
        } finally {
          delete this._loading[re];
        }
      }
    }
    // Adds schema to the instance
    addSchema(b, P, w, d = this.opts.validateSchema) {
      if (Array.isArray(b)) {
        for (const T of b)
          this.addSchema(T, void 0, w, d);
        return this;
      }
      let $;
      if (typeof b == "object") {
        const { schemaId: T } = this.opts;
        if ($ = b[T], $ !== void 0 && typeof $ != "string")
          throw new Error(`schema ${T} must be string`);
      }
      return P = (0, c.normalizeId)(P || $), this._checkUnique(P), this.schemas[P] = this._addSchema(b, w, P, d, !0), this;
    }
    // Add schema that will be used to validate other schemas
    // options in META_IGNORE_OPTIONS are alway set to false
    addMetaSchema(b, P, w = this.opts.validateSchema) {
      return this.addSchema(b, P, !0, w), this;
    }
    //  Validate schema against its meta-schema
    validateSchema(b, P) {
      if (typeof b == "boolean")
        return !0;
      let w;
      if (w = b.$schema, w !== void 0 && typeof w != "string")
        throw new Error("$schema must be a string");
      if (w = w || this.opts.defaultMeta || this.defaultMeta(), !w)
        return this.logger.warn("meta-schema not available"), this.errors = null, !0;
      const d = this.validate(w, b);
      if (!d && P) {
        const $ = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error($);
        else
          throw new Error($);
      }
      return d;
    }
    // Get compiled schema by `key` or `ref`.
    // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
    getSchema(b) {
      let P;
      for (; typeof (P = z.call(this, b)) == "string"; )
        b = P;
      if (P === void 0) {
        const { schemaId: w } = this.opts, d = new o.SchemaEnv({ schema: {}, schemaId: w });
        if (P = o.resolveSchema.call(this, d, b), !P)
          return;
        this.refs[b] = P;
      }
      return P.validate || this._compileSchemaEnv(P);
    }
    // Remove cached schema(s).
    // If no parameter is passed all schemas but meta-schemas are removed.
    // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
    // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
    removeSchema(b) {
      if (b instanceof RegExp)
        return this._removeAllSchemas(this.schemas, b), this._removeAllSchemas(this.refs, b), this;
      switch (typeof b) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          const P = z.call(this, b);
          return typeof P == "object" && this._cache.delete(P.schema), delete this.schemas[b], delete this.refs[b], this;
        }
        case "object": {
          const P = b;
          this._cache.delete(P);
          let w = b[this.opts.schemaId];
          return w && (w = (0, c.normalizeId)(w), delete this.schemas[w], delete this.refs[w]), this;
        }
        default:
          throw new Error("ajv.removeSchema: invalid parameter");
      }
    }
    // add "vocabulary" - a collection of keywords
    addVocabulary(b) {
      for (const P of b)
        this.addKeyword(P);
      return this;
    }
    addKeyword(b, P) {
      let w;
      if (typeof b == "string")
        w = b, typeof P == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), P.keyword = w);
      else if (typeof b == "object" && P === void 0) {
        if (P = b, w = P.keyword, Array.isArray(w) && !w.length)
          throw new Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw new Error("invalid addKeywords parameters");
      if (V.call(this, w, P), !P)
        return (0, l.eachItem)(w, ($) => B.call(this, $)), this;
      k.call(this, P);
      const d = {
        ...P,
        type: (0, u.getJSONTypes)(P.type),
        schemaType: (0, u.getJSONTypes)(P.schemaType)
      };
      return (0, l.eachItem)(w, d.type.length === 0 ? ($) => B.call(this, $, d) : ($) => d.type.forEach((T) => B.call(this, $, d, T))), this;
    }
    getKeyword(b) {
      const P = this.RULES.all[b];
      return typeof P == "object" ? P.definition : !!P;
    }
    // Remove keyword
    removeKeyword(b) {
      const { RULES: P } = this;
      delete P.keywords[b], delete P.all[b];
      for (const w of P.rules) {
        const d = w.rules.findIndex(($) => $.keyword === b);
        d >= 0 && w.rules.splice(d, 1);
      }
      return this;
    }
    // Add format
    addFormat(b, P) {
      return typeof P == "string" && (P = new RegExp(P)), this.formats[b] = P, this;
    }
    errorsText(b = this.errors, { separator: P = ", ", dataVar: w = "data" } = {}) {
      return !b || b.length === 0 ? "No errors" : b.map((d) => `${w}${d.instancePath} ${d.message}`).reduce((d, $) => d + P + $);
    }
    $dataMetaSchema(b, P) {
      const w = this.RULES.all;
      b = JSON.parse(JSON.stringify(b));
      for (const d of P) {
        const $ = d.split("/").slice(1);
        let T = b;
        for (const q of $)
          T = T[q];
        for (const q in w) {
          const x = w[q];
          if (typeof x != "object")
            continue;
          const { $data: ee } = x.definition, re = T[q];
          ee && re && (T[q] = M(re));
        }
      }
      return b;
    }
    _removeAllSchemas(b, P) {
      for (const w in b) {
        const d = b[w];
        (!P || P.test(w)) && (typeof d == "string" ? delete b[w] : d && !d.meta && (this._cache.delete(d.schema), delete b[w]));
      }
    }
    _addSchema(b, P, w, d = this.opts.validateSchema, $ = this.opts.addUsedSchema) {
      let T;
      const { schemaId: q } = this.opts;
      if (typeof b == "object")
        T = b[q];
      else {
        if (this.opts.jtd)
          throw new Error("schema must be object");
        if (typeof b != "boolean")
          throw new Error("schema must be object or boolean");
      }
      let x = this._cache.get(b);
      if (x !== void 0)
        return x;
      w = (0, c.normalizeId)(T || w);
      const ee = c.getSchemaRefs.call(this, b, w);
      return x = new o.SchemaEnv({ schema: b, schemaId: q, meta: P, baseId: w, localRefs: ee }), this._cache.set(x.schema, x), $ && !w.startsWith("#") && (w && this._checkUnique(w), this.refs[w] = x), d && this.validateSchema(b, !0), x;
    }
    _checkUnique(b) {
      if (this.schemas[b] || this.refs[b])
        throw new Error(`schema with key or id "${b}" already exists`);
    }
    _compileSchemaEnv(b) {
      if (b.meta ? this._compileMetaSchema(b) : o.compileSchema.call(this, b), !b.validate)
        throw new Error("ajv implementation error");
      return b.validate;
    }
    _compileMetaSchema(b) {
      const P = this.opts;
      this.opts = this._metaOpts;
      try {
        o.compileSchema.call(this, b);
      } finally {
        this.opts = P;
      }
    }
  }
  N.ValidationError = n.default, N.MissingRefError = i.default, e.default = N;
  function C(R, b, P, w = "error") {
    for (const d in R) {
      const $ = d;
      $ in b && this.logger[w](`${P}: option ${d}. ${R[$]}`);
    }
  }
  function z(R) {
    return R = (0, c.normalizeId)(R), this.schemas[R] || this.refs[R];
  }
  function J() {
    const R = this.opts.schemas;
    if (R)
      if (Array.isArray(R))
        this.addSchema(R);
      else
        for (const b in R)
          this.addSchema(R[b], b);
  }
  function le() {
    for (const R in this.opts.formats) {
      const b = this.opts.formats[R];
      b && this.addFormat(R, b);
    }
  }
  function Q(R) {
    if (Array.isArray(R)) {
      this.addVocabulary(R);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (const b in R) {
      const P = R[b];
      P.keyword || (P.keyword = b), this.addKeyword(P);
    }
  }
  function I() {
    const R = { ...this.opts };
    for (const b of v)
      delete R[b];
    return R;
  }
  const W = { log() {
  }, warn() {
  }, error() {
  } };
  function X(R) {
    if (R === !1)
      return W;
    if (R === void 0)
      return console;
    if (R.log && R.warn && R.error)
      return R;
    throw new Error("logger must implement log, warn and error methods");
  }
  const ce = /^[a-z_$][a-z0-9_$:-]*$/i;
  function V(R, b) {
    const { RULES: P } = this;
    if ((0, l.eachItem)(R, (w) => {
      if (P.keywords[w])
        throw new Error(`Keyword ${w} is already defined`);
      if (!ce.test(w))
        throw new Error(`Keyword ${w} has invalid name`);
    }), !!b && b.$data && !("code" in b || "validate" in b))
      throw new Error('$data keyword must have "code" or "validate" function');
  }
  function B(R, b, P) {
    var w;
    const d = b == null ? void 0 : b.post;
    if (P && d)
      throw new Error('keyword with "post" flag cannot have "type"');
    const { RULES: $ } = this;
    let T = d ? $.post : $.rules.find(({ type: x }) => x === P);
    if (T || (T = { type: P, rules: [] }, $.rules.push(T)), $.keywords[R] = !0, !b)
      return;
    const q = {
      keyword: R,
      definition: {
        ...b,
        type: (0, u.getJSONTypes)(b.type),
        schemaType: (0, u.getJSONTypes)(b.schemaType)
      }
    };
    b.before ? Y.call(this, T, q, b.before) : T.rules.push(q), $.all[R] = q, (w = b.implements) === null || w === void 0 || w.forEach((x) => this.addKeyword(x));
  }
  function Y(R, b, P) {
    const w = R.rules.findIndex((d) => d.keyword === P);
    w >= 0 ? R.rules.splice(w, 0, b) : (R.rules.push(b), this.logger.warn(`rule ${P} is not defined`));
  }
  function k(R) {
    let { metaSchema: b } = R;
    b !== void 0 && (R.$data && this.opts.$data && (b = M(b)), R.validateSchema = this.compile(b, !0));
  }
  const j = {
    $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
  };
  function M(R) {
    return { anyOf: [R, j] };
  }
})(Qw);
var Up = {}, Mp = {}, xp = {};
Object.defineProperty(xp, "__esModule", { value: !0 });
const gB = {
  keyword: "id",
  code() {
    throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  }
};
xp.default = gB;
var Ei = {};
Object.defineProperty(Ei, "__esModule", { value: !0 });
Ei.callRef = Ei.getValidate = void 0;
const yB = ks, f$ = we, qt = _e, Ui = Br, d$ = Gt, Va = te, $B = {
  keyword: "$ref",
  schemaType: "string",
  code(e) {
    const { gen: t, schema: r, it: n } = e, { baseId: i, schemaEnv: s, validateName: o, opts: a, self: c } = n, { root: u } = s;
    if ((r === "#" || r === "#/") && i === u.baseId)
      return f();
    const l = d$.resolveRef.call(c, u, i, r);
    if (l === void 0)
      throw new yB.default(n.opts.uriResolver, i, r);
    if (l instanceof d$.SchemaEnv)
      return h(l);
    return p(l);
    function f() {
      if (s === u)
        return mc(e, o, s, s.$async);
      const v = t.scopeValue("root", { ref: u });
      return mc(e, (0, qt._)`${v}.validate`, u, u.$async);
    }
    function h(v) {
      const g = Ib(e, v);
      mc(e, g, v, v.$async);
    }
    function p(v) {
      const g = t.scopeValue("schema", a.code.source === !0 ? { ref: v, code: (0, qt.stringify)(v) } : { ref: v }), y = t.name("valid"), m = e.subschema({
        schema: v,
        dataTypes: [],
        schemaPath: qt.nil,
        topSchemaRef: g,
        errSchemaPath: r
      }, y);
      e.mergeEvaluated(m), e.ok(y);
    }
  }
};
function Ib(e, t) {
  const { gen: r } = e;
  return t.validate ? r.scopeValue("validate", { ref: t.validate }) : (0, qt._)`${r.scopeValue("wrapper", { ref: t })}.validate`;
}
Ei.getValidate = Ib;
function mc(e, t, r, n) {
  const { gen: i, it: s } = e, { allErrors: o, schemaEnv: a, opts: c } = s, u = c.passContext ? Ui.default.this : qt.nil;
  n ? l() : f();
  function l() {
    if (!a.$async)
      throw new Error("async schema referenced by sync schema");
    const v = i.let("valid");
    i.try(() => {
      i.code((0, qt._)`await ${(0, f$.callValidateCode)(e, t, u)}`), p(t), o || i.assign(v, !0);
    }, (g) => {
      i.if((0, qt._)`!(${g} instanceof ${s.ValidationError})`, () => i.throw(g)), h(g), o || i.assign(v, !1);
    }), e.ok(v);
  }
  function f() {
    e.result((0, f$.callValidateCode)(e, t, u), () => p(t), () => h(t));
  }
  function h(v) {
    const g = (0, qt._)`${v}.errors`;
    i.assign(Ui.default.vErrors, (0, qt._)`${Ui.default.vErrors} === null ? ${g} : ${Ui.default.vErrors}.concat(${g})`), i.assign(Ui.default.errors, (0, qt._)`${Ui.default.vErrors}.length`);
  }
  function p(v) {
    var g;
    if (!s.opts.unevaluated)
      return;
    const y = (g = r == null ? void 0 : r.validate) === null || g === void 0 ? void 0 : g.evaluated;
    if (s.props !== !0)
      if (y && !y.dynamicProps)
        y.props !== void 0 && (s.props = Va.mergeEvaluated.props(i, y.props, s.props));
      else {
        const m = i.var("props", (0, qt._)`${v}.evaluated.props`);
        s.props = Va.mergeEvaluated.props(i, m, s.props, qt.Name);
      }
    if (s.items !== !0)
      if (y && !y.dynamicItems)
        y.items !== void 0 && (s.items = Va.mergeEvaluated.items(i, y.items, s.items));
      else {
        const m = i.var("items", (0, qt._)`${v}.evaluated.items`);
        s.items = Va.mergeEvaluated.items(i, m, s.items, qt.Name);
      }
  }
}
Ei.callRef = mc;
Ei.default = $B;
Object.defineProperty(Mp, "__esModule", { value: !0 });
const vB = xp, _B = Ei, EB = [
  "$schema",
  "$id",
  "$defs",
  "$vocabulary",
  { keyword: "$comment" },
  "definitions",
  vB.default,
  _B.default
];
Mp.default = EB;
var Vp = {}, qp = {};
Object.defineProperty(qp, "__esModule", { value: !0 });
const Bc = _e, vn = Bc.operators, Hc = {
  maximum: { okStr: "<=", ok: vn.LTE, fail: vn.GT },
  minimum: { okStr: ">=", ok: vn.GTE, fail: vn.LT },
  exclusiveMaximum: { okStr: "<", ok: vn.LT, fail: vn.GTE },
  exclusiveMinimum: { okStr: ">", ok: vn.GT, fail: vn.LTE }
}, wB = {
  message: ({ keyword: e, schemaCode: t }) => (0, Bc.str)`must be ${Hc[e].okStr} ${t}`,
  params: ({ keyword: e, schemaCode: t }) => (0, Bc._)`{comparison: ${Hc[e].okStr}, limit: ${t}}`
}, bB = {
  keyword: Object.keys(Hc),
  type: "number",
  schemaType: "number",
  $data: !0,
  error: wB,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e;
    e.fail$data((0, Bc._)`${r} ${Hc[t].fail} ${n} || isNaN(${r})`);
  }
};
qp.default = bB;
var Bp = {};
Object.defineProperty(Bp, "__esModule", { value: !0 });
const _o = _e, SB = {
  message: ({ schemaCode: e }) => (0, _o.str)`must be multiple of ${e}`,
  params: ({ schemaCode: e }) => (0, _o._)`{multipleOf: ${e}}`
}, PB = {
  keyword: "multipleOf",
  type: "number",
  schemaType: "number",
  $data: !0,
  error: SB,
  code(e) {
    const { gen: t, data: r, schemaCode: n, it: i } = e, s = i.opts.multipleOfPrecision, o = t.let("res"), a = s ? (0, _o._)`Math.abs(Math.round(${o}) - ${o}) > 1e-${s}` : (0, _o._)`${o} !== parseInt(${o})`;
    e.fail$data((0, _o._)`(${n} === 0 || (${o} = ${r}/${n}, ${a}))`);
  }
};
Bp.default = PB;
var Hp = {}, Gp = {};
Object.defineProperty(Gp, "__esModule", { value: !0 });
function Cb(e) {
  const t = e.length;
  let r = 0, n = 0, i;
  for (; n < t; )
    r++, i = e.charCodeAt(n++), i >= 55296 && i <= 56319 && n < t && (i = e.charCodeAt(n), (i & 64512) === 56320 && n++);
  return r;
}
Gp.default = Cb;
Cb.code = 'require("ajv/dist/runtime/ucs2length").default';
Object.defineProperty(Hp, "__esModule", { value: !0 });
const ui = _e, TB = te, AB = Gp, OB = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxLength" ? "more" : "fewer";
    return (0, ui.str)`must NOT have ${r} than ${t} characters`;
  },
  params: ({ schemaCode: e }) => (0, ui._)`{limit: ${e}}`
}, RB = {
  keyword: ["maxLength", "minLength"],
  type: "string",
  schemaType: "number",
  $data: !0,
  error: OB,
  code(e) {
    const { keyword: t, data: r, schemaCode: n, it: i } = e, s = t === "maxLength" ? ui.operators.GT : ui.operators.LT, o = i.opts.unicode === !1 ? (0, ui._)`${r}.length` : (0, ui._)`${(0, TB.useFunc)(e.gen, AB.default)}(${r})`;
    e.fail$data((0, ui._)`${o} ${s} ${n}`);
  }
};
Hp.default = RB;
var zp = {};
Object.defineProperty(zp, "__esModule", { value: !0 });
const NB = we, IB = te, ns = _e, CB = {
  message: ({ schemaCode: e }) => (0, ns.str)`must match pattern "${e}"`,
  params: ({ schemaCode: e }) => (0, ns._)`{pattern: ${e}}`
}, DB = {
  keyword: "pattern",
  type: "string",
  schemaType: "string",
  $data: !0,
  error: CB,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e, a = o.opts.unicodeRegExp ? "u" : "";
    if (n) {
      const { regExp: c } = o.opts.code, u = c.code === "new RegExp" ? (0, ns._)`new RegExp` : (0, IB.useFunc)(t, c), l = t.let("valid");
      t.try(() => t.assign(l, (0, ns._)`${u}(${s}, ${a}).test(${r})`), () => t.assign(l, !1)), e.fail$data((0, ns._)`!${l}`);
    } else {
      const c = (0, NB.usePattern)(e, i);
      e.fail$data((0, ns._)`!${c}.test(${r})`);
    }
  }
};
zp.default = DB;
var Wp = {};
Object.defineProperty(Wp, "__esModule", { value: !0 });
const Eo = _e, kB = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxProperties" ? "more" : "fewer";
    return (0, Eo.str)`must NOT have ${r} than ${t} properties`;
  },
  params: ({ schemaCode: e }) => (0, Eo._)`{limit: ${e}}`
}, FB = {
  keyword: ["maxProperties", "minProperties"],
  type: "object",
  schemaType: "number",
  $data: !0,
  error: kB,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxProperties" ? Eo.operators.GT : Eo.operators.LT;
    e.fail$data((0, Eo._)`Object.keys(${r}).length ${i} ${n}`);
  }
};
Wp.default = FB;
var Kp = {};
Object.defineProperty(Kp, "__esModule", { value: !0 });
const Xs = we, wo = _e, LB = te, jB = {
  message: ({ params: { missingProperty: e } }) => (0, wo.str)`must have required property '${e}'`,
  params: ({ params: { missingProperty: e } }) => (0, wo._)`{missingProperty: ${e}}`
}, UB = {
  keyword: "required",
  type: "object",
  schemaType: "array",
  $data: !0,
  error: jB,
  code(e) {
    const { gen: t, schema: r, schemaCode: n, data: i, $data: s, it: o } = e, { opts: a } = o;
    if (!s && r.length === 0)
      return;
    const c = r.length >= a.loopRequired;
    if (o.allErrors ? u() : l(), a.strictRequired) {
      const p = e.parentSchema.properties, { definedProperties: v } = e.it;
      for (const g of r)
        if ((p == null ? void 0 : p[g]) === void 0 && !v.has(g)) {
          const y = o.schemaEnv.baseId + o.errSchemaPath, m = `required property "${g}" is not defined at "${y}" (strictRequired)`;
          (0, LB.checkStrictMode)(o, m, o.opts.strictRequired);
        }
    }
    function u() {
      if (c || s)
        e.block$data(wo.nil, f);
      else
        for (const p of r)
          (0, Xs.checkReportMissingProp)(e, p);
    }
    function l() {
      const p = t.let("missing");
      if (c || s) {
        const v = t.let("valid", !0);
        e.block$data(v, () => h(p, v)), e.ok(v);
      } else
        t.if((0, Xs.checkMissingProp)(e, r, p)), (0, Xs.reportMissingProp)(e, p), t.else();
    }
    function f() {
      t.forOf("prop", n, (p) => {
        e.setParams({ missingProperty: p }), t.if((0, Xs.noPropertyInData)(t, i, p, a.ownProperties), () => e.error());
      });
    }
    function h(p, v) {
      e.setParams({ missingProperty: p }), t.forOf(p, n, () => {
        t.assign(v, (0, Xs.propertyInData)(t, i, p, a.ownProperties)), t.if((0, wo.not)(v), () => {
          e.error(), t.break();
        });
      }, wo.nil);
    }
  }
};
Kp.default = UB;
var Yp = {};
Object.defineProperty(Yp, "__esModule", { value: !0 });
const bo = _e, MB = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxItems" ? "more" : "fewer";
    return (0, bo.str)`must NOT have ${r} than ${t} items`;
  },
  params: ({ schemaCode: e }) => (0, bo._)`{limit: ${e}}`
}, xB = {
  keyword: ["maxItems", "minItems"],
  type: "array",
  schemaType: "number",
  $data: !0,
  error: MB,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxItems" ? bo.operators.GT : bo.operators.LT;
    e.fail$data((0, bo._)`${r}.length ${i} ${n}`);
  }
};
Yp.default = xB;
var Xp = {}, aa = {};
Object.defineProperty(aa, "__esModule", { value: !0 });
const Db = _l;
Db.code = 'require("ajv/dist/runtime/equal").default';
aa.default = Db;
Object.defineProperty(Xp, "__esModule", { value: !0 });
const gf = Je, at = _e, VB = te, qB = aa, BB = {
  message: ({ params: { i: e, j: t } }) => (0, at.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
  params: ({ params: { i: e, j: t } }) => (0, at._)`{i: ${e}, j: ${t}}`
}, HB = {
  keyword: "uniqueItems",
  type: "array",
  schemaType: "boolean",
  $data: !0,
  error: BB,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, parentSchema: s, schemaCode: o, it: a } = e;
    if (!n && !i)
      return;
    const c = t.let("valid"), u = s.items ? (0, gf.getSchemaTypes)(s.items) : [];
    e.block$data(c, l, (0, at._)`${o} === false`), e.ok(c);
    function l() {
      const v = t.let("i", (0, at._)`${r}.length`), g = t.let("j");
      e.setParams({ i: v, j: g }), t.assign(c, !0), t.if((0, at._)`${v} > 1`, () => (f() ? h : p)(v, g));
    }
    function f() {
      return u.length > 0 && !u.some((v) => v === "object" || v === "array");
    }
    function h(v, g) {
      const y = t.name("item"), m = (0, gf.checkDataTypes)(u, y, a.opts.strictNumbers, gf.DataType.Wrong), E = t.const("indices", (0, at._)`{}`);
      t.for((0, at._)`;${v}--;`, () => {
        t.let(y, (0, at._)`${r}[${v}]`), t.if(m, (0, at._)`continue`), u.length > 1 && t.if((0, at._)`typeof ${y} == "string"`, (0, at._)`${y} += "_"`), t.if((0, at._)`typeof ${E}[${y}] == "number"`, () => {
          t.assign(g, (0, at._)`${E}[${y}]`), e.error(), t.assign(c, !1).break();
        }).code((0, at._)`${E}[${y}] = ${v}`);
      });
    }
    function p(v, g) {
      const y = (0, VB.useFunc)(t, qB.default), m = t.name("outer");
      t.label(m).for((0, at._)`;${v}--;`, () => t.for((0, at._)`${g} = ${v}; ${g}--;`, () => t.if((0, at._)`${y}(${r}[${v}], ${r}[${g}])`, () => {
        e.error(), t.assign(c, !1).break(m);
      })));
    }
  }
};
Xp.default = HB;
var Jp = {};
Object.defineProperty(Jp, "__esModule", { value: !0 });
const ld = _e, GB = te, zB = aa, WB = {
  message: "must be equal to constant",
  params: ({ schemaCode: e }) => (0, ld._)`{allowedValue: ${e}}`
}, KB = {
  keyword: "const",
  $data: !0,
  error: WB,
  code(e) {
    const { gen: t, data: r, $data: n, schemaCode: i, schema: s } = e;
    n || s && typeof s == "object" ? e.fail$data((0, ld._)`!${(0, GB.useFunc)(t, zB.default)}(${r}, ${i})`) : e.fail((0, ld._)`${s} !== ${r}`);
  }
};
Jp.default = KB;
var Qp = {};
Object.defineProperty(Qp, "__esModule", { value: !0 });
const no = _e, YB = te, XB = aa, JB = {
  message: "must be equal to one of the allowed values",
  params: ({ schemaCode: e }) => (0, no._)`{allowedValues: ${e}}`
}, QB = {
  keyword: "enum",
  schemaType: "array",
  $data: !0,
  error: JB,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e;
    if (!n && i.length === 0)
      throw new Error("enum must have non-empty array");
    const a = i.length >= o.opts.loopEnum;
    let c;
    const u = () => c ?? (c = (0, YB.useFunc)(t, XB.default));
    let l;
    if (a || n)
      l = t.let("valid"), e.block$data(l, f);
    else {
      if (!Array.isArray(i))
        throw new Error("ajv implementation error");
      const p = t.const("vSchema", s);
      l = (0, no.or)(...i.map((v, g) => h(p, g)));
    }
    e.pass(l);
    function f() {
      t.assign(l, !1), t.forOf("v", s, (p) => t.if((0, no._)`${u()}(${r}, ${p})`, () => t.assign(l, !0).break()));
    }
    function h(p, v) {
      const g = i[v];
      return typeof g == "object" && g !== null ? (0, no._)`${u()}(${r}, ${p}[${v}])` : (0, no._)`${r} === ${g}`;
    }
  }
};
Qp.default = QB;
Object.defineProperty(Vp, "__esModule", { value: !0 });
const ZB = qp, eH = Bp, tH = Hp, rH = zp, nH = Wp, iH = Kp, sH = Yp, oH = Xp, aH = Jp, cH = Qp, lH = [
  // number
  ZB.default,
  eH.default,
  // string
  tH.default,
  rH.default,
  // object
  nH.default,
  iH.default,
  // array
  sH.default,
  oH.default,
  // any
  { keyword: "type", schemaType: ["string", "array"] },
  { keyword: "nullable", schemaType: "boolean" },
  aH.default,
  cH.default
];
Vp.default = lH;
var Zp = {}, Fs = {};
Object.defineProperty(Fs, "__esModule", { value: !0 });
Fs.validateAdditionalItems = void 0;
const fi = _e, ud = te, uH = {
  message: ({ params: { len: e } }) => (0, fi.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, fi._)`{limit: ${e}}`
}, fH = {
  keyword: "additionalItems",
  type: "array",
  schemaType: ["boolean", "object"],
  before: "uniqueItems",
  error: uH,
  code(e) {
    const { parentSchema: t, it: r } = e, { items: n } = t;
    if (!Array.isArray(n)) {
      (0, ud.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    kb(e, n);
  }
};
function kb(e, t) {
  const { gen: r, schema: n, data: i, keyword: s, it: o } = e;
  o.items = !0;
  const a = r.const("len", (0, fi._)`${i}.length`);
  if (n === !1)
    e.setParams({ len: t.length }), e.pass((0, fi._)`${a} <= ${t.length}`);
  else if (typeof n == "object" && !(0, ud.alwaysValidSchema)(o, n)) {
    const u = r.var("valid", (0, fi._)`${a} <= ${t.length}`);
    r.if((0, fi.not)(u), () => c(u)), e.ok(u);
  }
  function c(u) {
    r.forRange("i", t.length, a, (l) => {
      e.subschema({ keyword: s, dataProp: l, dataPropType: ud.Type.Num }, u), o.allErrors || r.if((0, fi.not)(u), () => r.break());
    });
  }
}
Fs.validateAdditionalItems = kb;
Fs.default = fH;
var em = {}, Ls = {};
Object.defineProperty(Ls, "__esModule", { value: !0 });
Ls.validateTuple = void 0;
const h$ = _e, gc = te, dH = we, hH = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "array", "boolean"],
  before: "uniqueItems",
  code(e) {
    const { schema: t, it: r } = e;
    if (Array.isArray(t))
      return Fb(e, "additionalItems", t);
    r.items = !0, !(0, gc.alwaysValidSchema)(r, t) && e.ok((0, dH.validateArray)(e));
  }
};
function Fb(e, t, r = e.schema) {
  const { gen: n, parentSchema: i, data: s, keyword: o, it: a } = e;
  l(i), a.opts.unevaluated && r.length && a.items !== !0 && (a.items = gc.mergeEvaluated.items(n, r.length, a.items));
  const c = n.name("valid"), u = n.const("len", (0, h$._)`${s}.length`);
  r.forEach((f, h) => {
    (0, gc.alwaysValidSchema)(a, f) || (n.if((0, h$._)`${u} > ${h}`, () => e.subschema({
      keyword: o,
      schemaProp: h,
      dataProp: h
    }, c)), e.ok(c));
  });
  function l(f) {
    const { opts: h, errSchemaPath: p } = a, v = r.length, g = v === f.minItems && (v === f.maxItems || f[t] === !1);
    if (h.strictTuples && !g) {
      const y = `"${o}" is ${v}-tuple, but minItems or maxItems/${t} are not specified or different at path "${p}"`;
      (0, gc.checkStrictMode)(a, y, h.strictTuples);
    }
  }
}
Ls.validateTuple = Fb;
Ls.default = hH;
Object.defineProperty(em, "__esModule", { value: !0 });
const pH = Ls, mH = {
  keyword: "prefixItems",
  type: "array",
  schemaType: ["array"],
  before: "uniqueItems",
  code: (e) => (0, pH.validateTuple)(e, "items")
};
em.default = mH;
var tm = {};
Object.defineProperty(tm, "__esModule", { value: !0 });
const p$ = _e, gH = te, yH = we, $H = Fs, vH = {
  message: ({ params: { len: e } }) => (0, p$.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, p$._)`{limit: ${e}}`
}, _H = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  error: vH,
  code(e) {
    const { schema: t, parentSchema: r, it: n } = e, { prefixItems: i } = r;
    n.items = !0, !(0, gH.alwaysValidSchema)(n, t) && (i ? (0, $H.validateAdditionalItems)(e, i) : e.ok((0, yH.validateArray)(e)));
  }
};
tm.default = _H;
var rm = {};
Object.defineProperty(rm, "__esModule", { value: !0 });
const lr = _e, qa = te, EH = {
  message: ({ params: { min: e, max: t } }) => t === void 0 ? (0, lr.str)`must contain at least ${e} valid item(s)` : (0, lr.str)`must contain at least ${e} and no more than ${t} valid item(s)`,
  params: ({ params: { min: e, max: t } }) => t === void 0 ? (0, lr._)`{minContains: ${e}}` : (0, lr._)`{minContains: ${e}, maxContains: ${t}}`
}, wH = {
  keyword: "contains",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  trackErrors: !0,
  error: EH,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    let o, a;
    const { minContains: c, maxContains: u } = n;
    s.opts.next ? (o = c === void 0 ? 1 : c, a = u) : o = 1;
    const l = t.const("len", (0, lr._)`${i}.length`);
    if (e.setParams({ min: o, max: a }), a === void 0 && o === 0) {
      (0, qa.checkStrictMode)(s, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (a !== void 0 && o > a) {
      (0, qa.checkStrictMode)(s, '"minContains" > "maxContains" is always invalid'), e.fail();
      return;
    }
    if ((0, qa.alwaysValidSchema)(s, r)) {
      let g = (0, lr._)`${l} >= ${o}`;
      a !== void 0 && (g = (0, lr._)`${g} && ${l} <= ${a}`), e.pass(g);
      return;
    }
    s.items = !0;
    const f = t.name("valid");
    a === void 0 && o === 1 ? p(f, () => t.if(f, () => t.break())) : o === 0 ? (t.let(f, !0), a !== void 0 && t.if((0, lr._)`${i}.length > 0`, h)) : (t.let(f, !1), h()), e.result(f, () => e.reset());
    function h() {
      const g = t.name("_valid"), y = t.let("count", 0);
      p(g, () => t.if(g, () => v(y)));
    }
    function p(g, y) {
      t.forRange("i", 0, l, (m) => {
        e.subschema({
          keyword: "contains",
          dataProp: m,
          dataPropType: qa.Type.Num,
          compositeRule: !0
        }, g), y();
      });
    }
    function v(g) {
      t.code((0, lr._)`${g}++`), a === void 0 ? t.if((0, lr._)`${g} >= ${o}`, () => t.assign(f, !0).break()) : (t.if((0, lr._)`${g} > ${a}`, () => t.assign(f, !1).break()), o === 1 ? t.assign(f, !0) : t.if((0, lr._)`${g} >= ${o}`, () => t.assign(f, !0)));
    }
  }
};
rm.default = wH;
var Lb = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
  const t = _e, r = te, n = we;
  e.error = {
    message: ({ params: { property: c, depsCount: u, deps: l } }) => {
      const f = u === 1 ? "property" : "properties";
      return (0, t.str)`must have ${f} ${l} when property ${c} is present`;
    },
    params: ({ params: { property: c, depsCount: u, deps: l, missingProperty: f } }) => (0, t._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${u},
    deps: ${l}}`
    // TODO change to reference
  };
  const i = {
    keyword: "dependencies",
    type: "object",
    schemaType: "object",
    error: e.error,
    code(c) {
      const [u, l] = s(c);
      o(c, u), a(c, l);
    }
  };
  function s({ schema: c }) {
    const u = {}, l = {};
    for (const f in c) {
      if (f === "__proto__")
        continue;
      const h = Array.isArray(c[f]) ? u : l;
      h[f] = c[f];
    }
    return [u, l];
  }
  function o(c, u = c.schema) {
    const { gen: l, data: f, it: h } = c;
    if (Object.keys(u).length === 0)
      return;
    const p = l.let("missing");
    for (const v in u) {
      const g = u[v];
      if (g.length === 0)
        continue;
      const y = (0, n.propertyInData)(l, f, v, h.opts.ownProperties);
      c.setParams({
        property: v,
        depsCount: g.length,
        deps: g.join(", ")
      }), h.allErrors ? l.if(y, () => {
        for (const m of g)
          (0, n.checkReportMissingProp)(c, m);
      }) : (l.if((0, t._)`${y} && (${(0, n.checkMissingProp)(c, g, p)})`), (0, n.reportMissingProp)(c, p), l.else());
    }
  }
  e.validatePropertyDeps = o;
  function a(c, u = c.schema) {
    const { gen: l, data: f, keyword: h, it: p } = c, v = l.name("valid");
    for (const g in u)
      (0, r.alwaysValidSchema)(p, u[g]) || (l.if(
        (0, n.propertyInData)(l, f, g, p.opts.ownProperties),
        () => {
          const y = c.subschema({ keyword: h, schemaProp: g }, v);
          c.mergeValidEvaluated(y, v);
        },
        () => l.var(v, !0)
        // TODO var
      ), c.ok(v));
  }
  e.validateSchemaDeps = a, e.default = i;
})(Lb);
var nm = {};
Object.defineProperty(nm, "__esModule", { value: !0 });
const jb = _e, bH = te, SH = {
  message: "property name must be valid",
  params: ({ params: e }) => (0, jb._)`{propertyName: ${e.propertyName}}`
}, PH = {
  keyword: "propertyNames",
  type: "object",
  schemaType: ["object", "boolean"],
  error: SH,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e;
    if ((0, bH.alwaysValidSchema)(i, r))
      return;
    const s = t.name("valid");
    t.forIn("key", n, (o) => {
      e.setParams({ propertyName: o }), e.subschema({
        keyword: "propertyNames",
        data: o,
        dataTypes: ["string"],
        propertyName: o,
        compositeRule: !0
      }, s), t.if((0, jb.not)(s), () => {
        e.error(!0), i.allErrors || t.break();
      });
    }), e.ok(s);
  }
};
nm.default = PH;
var Il = {};
Object.defineProperty(Il, "__esModule", { value: !0 });
const Ba = we, gr = _e, TH = Br, Ha = te, AH = {
  message: "must NOT have additional properties",
  params: ({ params: e }) => (0, gr._)`{additionalProperty: ${e.additionalProperty}}`
}, OH = {
  keyword: "additionalProperties",
  type: ["object"],
  schemaType: ["boolean", "object"],
  allowUndefined: !0,
  trackErrors: !0,
  error: AH,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, errsCount: s, it: o } = e;
    if (!s)
      throw new Error("ajv implementation error");
    const { allErrors: a, opts: c } = o;
    if (o.props = !0, c.removeAdditional !== "all" && (0, Ha.alwaysValidSchema)(o, r))
      return;
    const u = (0, Ba.allSchemaProperties)(n.properties), l = (0, Ba.allSchemaProperties)(n.patternProperties);
    f(), e.ok((0, gr._)`${s} === ${TH.default.errors}`);
    function f() {
      t.forIn("key", i, (y) => {
        !u.length && !l.length ? v(y) : t.if(h(y), () => v(y));
      });
    }
    function h(y) {
      let m;
      if (u.length > 8) {
        const E = (0, Ha.schemaRefOrVal)(o, n.properties, "properties");
        m = (0, Ba.isOwnProperty)(t, E, y);
      } else u.length ? m = (0, gr.or)(...u.map((E) => (0, gr._)`${y} === ${E}`)) : m = gr.nil;
      return l.length && (m = (0, gr.or)(m, ...l.map((E) => (0, gr._)`${(0, Ba.usePattern)(e, E)}.test(${y})`))), (0, gr.not)(m);
    }
    function p(y) {
      t.code((0, gr._)`delete ${i}[${y}]`);
    }
    function v(y) {
      if (c.removeAdditional === "all" || c.removeAdditional && r === !1) {
        p(y);
        return;
      }
      if (r === !1) {
        e.setParams({ additionalProperty: y }), e.error(), a || t.break();
        return;
      }
      if (typeof r == "object" && !(0, Ha.alwaysValidSchema)(o, r)) {
        const m = t.name("valid");
        c.removeAdditional === "failing" ? (g(y, m, !1), t.if((0, gr.not)(m), () => {
          e.reset(), p(y);
        })) : (g(y, m), a || t.if((0, gr.not)(m), () => t.break()));
      }
    }
    function g(y, m, E) {
      const O = {
        keyword: "additionalProperties",
        dataProp: y,
        dataPropType: Ha.Type.Str
      };
      E === !1 && Object.assign(O, {
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }), e.subschema(O, m);
    }
  }
};
Il.default = OH;
var im = {};
Object.defineProperty(im, "__esModule", { value: !0 });
const RH = wr, m$ = we, yf = te, g$ = Il, NH = {
  keyword: "properties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    s.opts.removeAdditional === "all" && n.additionalProperties === void 0 && g$.default.code(new RH.KeywordCxt(s, g$.default, "additionalProperties"));
    const o = (0, m$.allSchemaProperties)(r);
    for (const f of o)
      s.definedProperties.add(f);
    s.opts.unevaluated && o.length && s.props !== !0 && (s.props = yf.mergeEvaluated.props(t, (0, yf.toHash)(o), s.props));
    const a = o.filter((f) => !(0, yf.alwaysValidSchema)(s, r[f]));
    if (a.length === 0)
      return;
    const c = t.name("valid");
    for (const f of a)
      u(f) ? l(f) : (t.if((0, m$.propertyInData)(t, i, f, s.opts.ownProperties)), l(f), s.allErrors || t.else().var(c, !0), t.endIf()), e.it.definedProperties.add(f), e.ok(c);
    function u(f) {
      return s.opts.useDefaults && !s.compositeRule && r[f].default !== void 0;
    }
    function l(f) {
      e.subschema({
        keyword: "properties",
        schemaProp: f,
        dataProp: f
      }, c);
    }
  }
};
im.default = NH;
var sm = {};
Object.defineProperty(sm, "__esModule", { value: !0 });
const y$ = we, Ga = _e, $$ = te, v$ = te, IH = {
  keyword: "patternProperties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, data: n, parentSchema: i, it: s } = e, { opts: o } = s, a = (0, y$.allSchemaProperties)(r), c = a.filter((g) => (0, $$.alwaysValidSchema)(s, r[g]));
    if (a.length === 0 || c.length === a.length && (!s.opts.unevaluated || s.props === !0))
      return;
    const u = o.strictSchema && !o.allowMatchingProperties && i.properties, l = t.name("valid");
    s.props !== !0 && !(s.props instanceof Ga.Name) && (s.props = (0, v$.evaluatedPropsToName)(t, s.props));
    const { props: f } = s;
    h();
    function h() {
      for (const g of a)
        u && p(g), s.allErrors ? v(g) : (t.var(l, !0), v(g), t.if(l));
    }
    function p(g) {
      for (const y in u)
        new RegExp(g).test(y) && (0, $$.checkStrictMode)(s, `property ${y} matches pattern ${g} (use allowMatchingProperties)`);
    }
    function v(g) {
      t.forIn("key", n, (y) => {
        t.if((0, Ga._)`${(0, y$.usePattern)(e, g)}.test(${y})`, () => {
          const m = c.includes(g);
          m || e.subschema({
            keyword: "patternProperties",
            schemaProp: g,
            dataProp: y,
            dataPropType: v$.Type.Str
          }, l), s.opts.unevaluated && f !== !0 ? t.assign((0, Ga._)`${f}[${y}]`, !0) : !m && !s.allErrors && t.if((0, Ga.not)(l), () => t.break());
        });
      });
    }
  }
};
sm.default = IH;
var om = {};
Object.defineProperty(om, "__esModule", { value: !0 });
const CH = te, DH = {
  keyword: "not",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if ((0, CH.alwaysValidSchema)(n, r)) {
      e.fail();
      return;
    }
    const i = t.name("valid");
    e.subschema({
      keyword: "not",
      compositeRule: !0,
      createErrors: !1,
      allErrors: !1
    }, i), e.failResult(i, () => e.reset(), () => e.error());
  },
  error: { message: "must NOT be valid" }
};
om.default = DH;
var am = {};
Object.defineProperty(am, "__esModule", { value: !0 });
const kH = we, FH = {
  keyword: "anyOf",
  schemaType: "array",
  trackErrors: !0,
  code: kH.validateUnion,
  error: { message: "must match a schema in anyOf" }
};
am.default = FH;
var cm = {};
Object.defineProperty(cm, "__esModule", { value: !0 });
const yc = _e, LH = te, jH = {
  message: "must match exactly one schema in oneOf",
  params: ({ params: e }) => (0, yc._)`{passingSchemas: ${e.passing}}`
}, UH = {
  keyword: "oneOf",
  schemaType: "array",
  trackErrors: !0,
  error: jH,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, it: i } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    if (i.opts.discriminator && n.discriminator)
      return;
    const s = r, o = t.let("valid", !1), a = t.let("passing", null), c = t.name("_valid");
    e.setParams({ passing: a }), t.block(u), e.result(o, () => e.reset(), () => e.error(!0));
    function u() {
      s.forEach((l, f) => {
        let h;
        (0, LH.alwaysValidSchema)(i, l) ? t.var(c, !0) : h = e.subschema({
          keyword: "oneOf",
          schemaProp: f,
          compositeRule: !0
        }, c), f > 0 && t.if((0, yc._)`${c} && ${o}`).assign(o, !1).assign(a, (0, yc._)`[${a}, ${f}]`).else(), t.if(c, () => {
          t.assign(o, !0), t.assign(a, f), h && e.mergeEvaluated(h, yc.Name);
        });
      });
    }
  }
};
cm.default = UH;
var lm = {};
Object.defineProperty(lm, "__esModule", { value: !0 });
const MH = te, xH = {
  keyword: "allOf",
  schemaType: "array",
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    const i = t.name("valid");
    r.forEach((s, o) => {
      if ((0, MH.alwaysValidSchema)(n, s))
        return;
      const a = e.subschema({ keyword: "allOf", schemaProp: o }, i);
      e.ok(i), e.mergeEvaluated(a);
    });
  }
};
lm.default = xH;
var um = {};
Object.defineProperty(um, "__esModule", { value: !0 });
const Gc = _e, Ub = te, VH = {
  message: ({ params: e }) => (0, Gc.str)`must match "${e.ifClause}" schema`,
  params: ({ params: e }) => (0, Gc._)`{failingKeyword: ${e.ifClause}}`
}, qH = {
  keyword: "if",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  error: VH,
  code(e) {
    const { gen: t, parentSchema: r, it: n } = e;
    r.then === void 0 && r.else === void 0 && (0, Ub.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
    const i = _$(n, "then"), s = _$(n, "else");
    if (!i && !s)
      return;
    const o = t.let("valid", !0), a = t.name("_valid");
    if (c(), e.reset(), i && s) {
      const l = t.let("ifClause");
      e.setParams({ ifClause: l }), t.if(a, u("then", l), u("else", l));
    } else i ? t.if(a, u("then")) : t.if((0, Gc.not)(a), u("else"));
    e.pass(o, () => e.error(!0));
    function c() {
      const l = e.subschema({
        keyword: "if",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, a);
      e.mergeEvaluated(l);
    }
    function u(l, f) {
      return () => {
        const h = e.subschema({ keyword: l }, a);
        t.assign(o, a), e.mergeValidEvaluated(h, o), f ? t.assign(f, (0, Gc._)`${l}`) : e.setParams({ ifClause: l });
      };
    }
  }
};
function _$(e, t) {
  const r = e.schema[t];
  return r !== void 0 && !(0, Ub.alwaysValidSchema)(e, r);
}
um.default = qH;
var fm = {};
Object.defineProperty(fm, "__esModule", { value: !0 });
const BH = te, HH = {
  keyword: ["then", "else"],
  schemaType: ["object", "boolean"],
  code({ keyword: e, parentSchema: t, it: r }) {
    t.if === void 0 && (0, BH.checkStrictMode)(r, `"${e}" without "if" is ignored`);
  }
};
fm.default = HH;
Object.defineProperty(Zp, "__esModule", { value: !0 });
const GH = Fs, zH = em, WH = Ls, KH = tm, YH = rm, XH = Lb, JH = nm, QH = Il, ZH = im, e9 = sm, t9 = om, r9 = am, n9 = cm, i9 = lm, s9 = um, o9 = fm;
function a9(e = !1) {
  const t = [
    // any
    t9.default,
    r9.default,
    n9.default,
    i9.default,
    s9.default,
    o9.default,
    // object
    JH.default,
    QH.default,
    XH.default,
    ZH.default,
    e9.default
  ];
  return e ? t.push(zH.default, KH.default) : t.push(GH.default, WH.default), t.push(YH.default), t;
}
Zp.default = a9;
var dm = {}, hm = {};
Object.defineProperty(hm, "__esModule", { value: !0 });
const ze = _e, c9 = {
  message: ({ schemaCode: e }) => (0, ze.str)`must match format "${e}"`,
  params: ({ schemaCode: e }) => (0, ze._)`{format: ${e}}`
}, l9 = {
  keyword: "format",
  type: ["number", "string"],
  schemaType: "string",
  $data: !0,
  error: c9,
  code(e, t) {
    const { gen: r, data: n, $data: i, schema: s, schemaCode: o, it: a } = e, { opts: c, errSchemaPath: u, schemaEnv: l, self: f } = a;
    if (!c.validateFormats)
      return;
    i ? h() : p();
    function h() {
      const v = r.scopeValue("formats", {
        ref: f.formats,
        code: c.code.formats
      }), g = r.const("fDef", (0, ze._)`${v}[${o}]`), y = r.let("fType"), m = r.let("format");
      r.if((0, ze._)`typeof ${g} == "object" && !(${g} instanceof RegExp)`, () => r.assign(y, (0, ze._)`${g}.type || "string"`).assign(m, (0, ze._)`${g}.validate`), () => r.assign(y, (0, ze._)`"string"`).assign(m, g)), e.fail$data((0, ze.or)(E(), O()));
      function E() {
        return c.strictSchema === !1 ? ze.nil : (0, ze._)`${o} && !${m}`;
      }
      function O() {
        const N = l.$async ? (0, ze._)`(${g}.async ? await ${m}(${n}) : ${m}(${n}))` : (0, ze._)`${m}(${n})`, C = (0, ze._)`(typeof ${m} == "function" ? ${N} : ${m}.test(${n}))`;
        return (0, ze._)`${m} && ${m} !== true && ${y} === ${t} && !${C}`;
      }
    }
    function p() {
      const v = f.formats[s];
      if (!v) {
        E();
        return;
      }
      if (v === !0)
        return;
      const [g, y, m] = O(v);
      g === t && e.pass(N());
      function E() {
        if (c.strictSchema === !1) {
          f.logger.warn(C());
          return;
        }
        throw new Error(C());
        function C() {
          return `unknown format "${s}" ignored in schema at path "${u}"`;
        }
      }
      function O(C) {
        const z = C instanceof RegExp ? (0, ze.regexpCode)(C) : c.code.formats ? (0, ze._)`${c.code.formats}${(0, ze.getProperty)(s)}` : void 0, J = r.scopeValue("formats", { key: s, ref: C, code: z });
        return typeof C == "object" && !(C instanceof RegExp) ? [C.type || "string", C.validate, (0, ze._)`${J}.validate`] : ["string", C, J];
      }
      function N() {
        if (typeof v == "object" && !(v instanceof RegExp) && v.async) {
          if (!l.$async)
            throw new Error("async format in sync schema");
          return (0, ze._)`await ${m}(${n})`;
        }
        return typeof y == "function" ? (0, ze._)`${m}(${n})` : (0, ze._)`${m}.test(${n})`;
      }
    }
  }
};
hm.default = l9;
Object.defineProperty(dm, "__esModule", { value: !0 });
const u9 = hm, f9 = [u9.default];
dm.default = f9;
var Es = {};
Object.defineProperty(Es, "__esModule", { value: !0 });
Es.contentVocabulary = Es.metadataVocabulary = void 0;
Es.metadataVocabulary = [
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
];
Es.contentVocabulary = [
  "contentMediaType",
  "contentEncoding",
  "contentSchema"
];
Object.defineProperty(Up, "__esModule", { value: !0 });
const d9 = Mp, h9 = Vp, p9 = Zp, m9 = dm, E$ = Es, g9 = [
  d9.default,
  h9.default,
  (0, p9.default)(),
  m9.default,
  E$.metadataVocabulary,
  E$.contentVocabulary
];
Up.default = g9;
var pm = {}, Cl = {};
Object.defineProperty(Cl, "__esModule", { value: !0 });
Cl.DiscrError = void 0;
var w$;
(function(e) {
  e.Tag = "tag", e.Mapping = "mapping";
})(w$ || (Cl.DiscrError = w$ = {}));
Object.defineProperty(pm, "__esModule", { value: !0 });
const Bi = _e, fd = Cl, b$ = Gt, y9 = ks, $9 = te, v9 = {
  message: ({ params: { discrError: e, tagName: t } }) => e === fd.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
  params: ({ params: { discrError: e, tag: t, tagName: r } }) => (0, Bi._)`{error: ${e}, tag: ${r}, tagValue: ${t}}`
}, _9 = {
  keyword: "discriminator",
  type: "object",
  schemaType: "object",
  error: v9,
  code(e) {
    const { gen: t, data: r, schema: n, parentSchema: i, it: s } = e, { oneOf: o } = i;
    if (!s.opts.discriminator)
      throw new Error("discriminator: requires discriminator option");
    const a = n.propertyName;
    if (typeof a != "string")
      throw new Error("discriminator: requires propertyName");
    if (n.mapping)
      throw new Error("discriminator: mapping is not supported");
    if (!o)
      throw new Error("discriminator: requires oneOf keyword");
    const c = t.let("valid", !1), u = t.const("tag", (0, Bi._)`${r}${(0, Bi.getProperty)(a)}`);
    t.if((0, Bi._)`typeof ${u} == "string"`, () => l(), () => e.error(!1, { discrError: fd.DiscrError.Tag, tag: u, tagName: a })), e.ok(c);
    function l() {
      const p = h();
      t.if(!1);
      for (const v in p)
        t.elseIf((0, Bi._)`${u} === ${v}`), t.assign(c, f(p[v]));
      t.else(), e.error(!1, { discrError: fd.DiscrError.Mapping, tag: u, tagName: a }), t.endIf();
    }
    function f(p) {
      const v = t.name("valid"), g = e.subschema({ keyword: "oneOf", schemaProp: p }, v);
      return e.mergeEvaluated(g, Bi.Name), v;
    }
    function h() {
      var p;
      const v = {}, g = m(i);
      let y = !0;
      for (let N = 0; N < o.length; N++) {
        let C = o[N];
        if (C != null && C.$ref && !(0, $9.schemaHasRulesButRef)(C, s.self.RULES)) {
          const J = C.$ref;
          if (C = b$.resolveRef.call(s.self, s.schemaEnv.root, s.baseId, J), C instanceof b$.SchemaEnv && (C = C.schema), C === void 0)
            throw new y9.default(s.opts.uriResolver, s.baseId, J);
        }
        const z = (p = C == null ? void 0 : C.properties) === null || p === void 0 ? void 0 : p[a];
        if (typeof z != "object")
          throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`);
        y = y && (g || m(C)), E(z, N);
      }
      if (!y)
        throw new Error(`discriminator: "${a}" must be required`);
      return v;
      function m({ required: N }) {
        return Array.isArray(N) && N.includes(a);
      }
      function E(N, C) {
        if (N.const)
          O(N.const, C);
        else if (N.enum)
          for (const z of N.enum)
            O(z, C);
        else
          throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
      }
      function O(N, C) {
        if (typeof N != "string" || N in v)
          throw new Error(`discriminator: "${a}" values must be unique strings`);
        v[N] = C;
      }
    }
  }
};
pm.default = _9;
const E9 = "http://json-schema.org/draft-07/schema#", w9 = "http://json-schema.org/draft-07/schema#", b9 = "Core schema meta-schema", S9 = {
  schemaArray: {
    type: "array",
    minItems: 1,
    items: {
      $ref: "#"
    }
  },
  nonNegativeInteger: {
    type: "integer",
    minimum: 0
  },
  nonNegativeIntegerDefault0: {
    allOf: [
      {
        $ref: "#/definitions/nonNegativeInteger"
      },
      {
        default: 0
      }
    ]
  },
  simpleTypes: {
    enum: [
      "array",
      "boolean",
      "integer",
      "null",
      "number",
      "object",
      "string"
    ]
  },
  stringArray: {
    type: "array",
    items: {
      type: "string"
    },
    uniqueItems: !0,
    default: []
  }
}, P9 = [
  "object",
  "boolean"
], T9 = {
  $id: {
    type: "string",
    format: "uri-reference"
  },
  $schema: {
    type: "string",
    format: "uri"
  },
  $ref: {
    type: "string",
    format: "uri-reference"
  },
  $comment: {
    type: "string"
  },
  title: {
    type: "string"
  },
  description: {
    type: "string"
  },
  default: !0,
  readOnly: {
    type: "boolean",
    default: !1
  },
  examples: {
    type: "array",
    items: !0
  },
  multipleOf: {
    type: "number",
    exclusiveMinimum: 0
  },
  maximum: {
    type: "number"
  },
  exclusiveMaximum: {
    type: "number"
  },
  minimum: {
    type: "number"
  },
  exclusiveMinimum: {
    type: "number"
  },
  maxLength: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minLength: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  pattern: {
    type: "string",
    format: "regex"
  },
  additionalItems: {
    $ref: "#"
  },
  items: {
    anyOf: [
      {
        $ref: "#"
      },
      {
        $ref: "#/definitions/schemaArray"
      }
    ],
    default: !0
  },
  maxItems: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minItems: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  uniqueItems: {
    type: "boolean",
    default: !1
  },
  contains: {
    $ref: "#"
  },
  maxProperties: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minProperties: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  required: {
    $ref: "#/definitions/stringArray"
  },
  additionalProperties: {
    $ref: "#"
  },
  definitions: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    default: {}
  },
  properties: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    default: {}
  },
  patternProperties: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    propertyNames: {
      format: "regex"
    },
    default: {}
  },
  dependencies: {
    type: "object",
    additionalProperties: {
      anyOf: [
        {
          $ref: "#"
        },
        {
          $ref: "#/definitions/stringArray"
        }
      ]
    }
  },
  propertyNames: {
    $ref: "#"
  },
  const: !0,
  enum: {
    type: "array",
    items: !0,
    minItems: 1,
    uniqueItems: !0
  },
  type: {
    anyOf: [
      {
        $ref: "#/definitions/simpleTypes"
      },
      {
        type: "array",
        items: {
          $ref: "#/definitions/simpleTypes"
        },
        minItems: 1,
        uniqueItems: !0
      }
    ]
  },
  format: {
    type: "string"
  },
  contentMediaType: {
    type: "string"
  },
  contentEncoding: {
    type: "string"
  },
  if: {
    $ref: "#"
  },
  then: {
    $ref: "#"
  },
  else: {
    $ref: "#"
  },
  allOf: {
    $ref: "#/definitions/schemaArray"
  },
  anyOf: {
    $ref: "#/definitions/schemaArray"
  },
  oneOf: {
    $ref: "#/definitions/schemaArray"
  },
  not: {
    $ref: "#"
  }
}, A9 = {
  $schema: E9,
  $id: w9,
  title: b9,
  definitions: S9,
  type: P9,
  properties: T9,
  default: !0
};
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv = void 0;
  const r = Qw, n = Up, i = pm, s = A9, o = ["/properties"], a = "http://json-schema.org/draft-07/schema";
  class c extends r.default {
    _addVocabularies() {
      super._addVocabularies(), n.default.forEach((v) => this.addVocabulary(v)), this.opts.discriminator && this.addKeyword(i.default);
    }
    _addDefaultMetaSchema() {
      if (super._addDefaultMetaSchema(), !this.opts.meta)
        return;
      const v = this.opts.$data ? this.$dataMetaSchema(s, o) : s;
      this.addMetaSchema(v, a, !1), this.refs["http://json-schema.org/schema"] = a;
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(a) ? a : void 0);
    }
  }
  t.Ajv = c, e.exports = t = c, e.exports.Ajv = c, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = c;
  var u = wr;
  Object.defineProperty(t, "KeywordCxt", { enumerable: !0, get: function() {
    return u.KeywordCxt;
  } });
  var l = _e;
  Object.defineProperty(t, "_", { enumerable: !0, get: function() {
    return l._;
  } }), Object.defineProperty(t, "str", { enumerable: !0, get: function() {
    return l.str;
  } }), Object.defineProperty(t, "stringify", { enumerable: !0, get: function() {
    return l.stringify;
  } }), Object.defineProperty(t, "nil", { enumerable: !0, get: function() {
    return l.nil;
  } }), Object.defineProperty(t, "Name", { enumerable: !0, get: function() {
    return l.Name;
  } }), Object.defineProperty(t, "CodeGen", { enumerable: !0, get: function() {
    return l.CodeGen;
  } });
  var f = oa;
  Object.defineProperty(t, "ValidationError", { enumerable: !0, get: function() {
    return f.default;
  } });
  var h = ks;
  Object.defineProperty(t, "MissingRefError", { enumerable: !0, get: function() {
    return h.default;
  } });
})(id, id.exports);
var O9 = id.exports;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.formatLimitDefinition = void 0;
  const t = O9, r = _e, n = r.operators, i = {
    formatMaximum: { okStr: "<=", ok: n.LTE, fail: n.GT },
    formatMinimum: { okStr: ">=", ok: n.GTE, fail: n.LT },
    formatExclusiveMaximum: { okStr: "<", ok: n.LT, fail: n.GTE },
    formatExclusiveMinimum: { okStr: ">", ok: n.GT, fail: n.LTE }
  }, s = {
    message: ({ keyword: a, schemaCode: c }) => (0, r.str)`should be ${i[a].okStr} ${c}`,
    params: ({ keyword: a, schemaCode: c }) => (0, r._)`{comparison: ${i[a].okStr}, limit: ${c}}`
  };
  e.formatLimitDefinition = {
    keyword: Object.keys(i),
    type: "string",
    schemaType: "string",
    $data: !0,
    error: s,
    code(a) {
      const { gen: c, data: u, schemaCode: l, keyword: f, it: h } = a, { opts: p, self: v } = h;
      if (!p.validateFormats)
        return;
      const g = new t.KeywordCxt(h, v.RULES.all.format.definition, "format");
      g.$data ? y() : m();
      function y() {
        const O = c.scopeValue("formats", {
          ref: v.formats,
          code: p.code.formats
        }), N = c.const("fmt", (0, r._)`${O}[${g.schemaCode}]`);
        a.fail$data((0, r.or)((0, r._)`typeof ${N} != "object"`, (0, r._)`${N} instanceof RegExp`, (0, r._)`typeof ${N}.compare != "function"`, E(N)));
      }
      function m() {
        const O = g.schema, N = v.formats[O];
        if (!N || N === !0)
          return;
        if (typeof N != "object" || N instanceof RegExp || typeof N.compare != "function")
          throw new Error(`"${f}": format "${O}" does not define "compare" function`);
        const C = c.scopeValue("formats", {
          key: O,
          ref: N,
          code: p.code.formats ? (0, r._)`${p.code.formats}${(0, r.getProperty)(O)}` : void 0
        });
        a.fail$data(E(C));
      }
      function E(O) {
        return (0, r._)`${O}.compare(${u}, ${l}) ${i[f].fail} 0`;
      }
    },
    dependencies: ["format"]
  };
  const o = (a) => (a.addKeyword(e.formatLimitDefinition), a);
  e.default = o;
})(Jw);
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 });
  const r = Xw, n = Jw, i = _e, s = new i.Name("fullFormats"), o = new i.Name("fastFormats"), a = (u, l = { keywords: !0 }) => {
    if (Array.isArray(l))
      return c(u, l, r.fullFormats, s), u;
    const [f, h] = l.mode === "fast" ? [r.fastFormats, o] : [r.fullFormats, s], p = l.formats || r.formatNames;
    return c(u, p, f, h), l.keywords && (0, n.default)(u), u;
  };
  a.get = (u, l = "full") => {
    const h = (l === "fast" ? r.fastFormats : r.fullFormats)[u];
    if (!h)
      throw new Error(`Unknown format "${u}"`);
    return h;
  };
  function c(u, l, f, h) {
    var p, v;
    (p = (v = u.opts.code).formats) !== null && p !== void 0 || (v.formats = (0, i._)`require("ajv-formats/dist/formats").${h}`);
    for (const g of l)
      u.addFormat(g, f[g]);
  }
  e.exports = t = a, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = a;
})(nd, nd.exports);
var R9 = nd.exports;
const N9 = /* @__PURE__ */ Dd(R9), I9 = (e, t, r, n) => {
  if (r === "length" || r === "prototype" || r === "arguments" || r === "caller")
    return;
  const i = Object.getOwnPropertyDescriptor(e, r), s = Object.getOwnPropertyDescriptor(t, r);
  !C9(i, s) && n || Object.defineProperty(e, r, s);
}, C9 = function(e, t) {
  return e === void 0 || e.configurable || e.writable === t.writable && e.enumerable === t.enumerable && e.configurable === t.configurable && (e.writable || e.value === t.value);
}, D9 = (e, t) => {
  const r = Object.getPrototypeOf(t);
  r !== Object.getPrototypeOf(e) && Object.setPrototypeOf(e, r);
}, k9 = (e, t) => `/* Wrapped ${e}*/
${t}`, F9 = Object.getOwnPropertyDescriptor(Function.prototype, "toString"), L9 = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name"), j9 = (e, t, r) => {
  const n = r === "" ? "" : `with ${r.trim()}() `, i = k9.bind(null, n, t.toString());
  Object.defineProperty(i, "name", L9);
  const { writable: s, enumerable: o, configurable: a } = F9;
  Object.defineProperty(e, "toString", { value: i, writable: s, enumerable: o, configurable: a });
};
function U9(e, t, { ignoreNonConfigurable: r = !1 } = {}) {
  const { name: n } = e;
  for (const i of Reflect.ownKeys(t))
    I9(e, t, i, r);
  return D9(e, t), j9(e, t, n), e;
}
const S$ = (e, t = {}) => {
  if (typeof e != "function")
    throw new TypeError(`Expected the first argument to be a function, got \`${typeof e}\``);
  const {
    wait: r = 0,
    maxWait: n = Number.POSITIVE_INFINITY,
    before: i = !1,
    after: s = !0
  } = t;
  if (r < 0 || n < 0)
    throw new RangeError("`wait` and `maxWait` must not be negative.");
  if (!i && !s)
    throw new Error("Both `before` and `after` are false, function wouldn't be called.");
  let o, a, c;
  const u = function(...l) {
    const f = this, h = () => {
      o = void 0, a && (clearTimeout(a), a = void 0), s && (c = e.apply(f, l));
    }, p = () => {
      a = void 0, o && (clearTimeout(o), o = void 0), s && (c = e.apply(f, l));
    }, v = i && !o;
    return clearTimeout(o), o = setTimeout(h, r), n > 0 && n !== Number.POSITIVE_INFINITY && !a && (a = setTimeout(p, n)), v && (c = e.apply(f, l)), c;
  };
  return U9(u, e), u.cancel = () => {
    o && (clearTimeout(o), o = void 0), a && (clearTimeout(a), a = void 0);
  }, u;
};
var dd = { exports: {} };
const M9 = "2.0.0", Mb = 256, x9 = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
9007199254740991, V9 = 16, q9 = Mb - 6, B9 = [
  "	",
  `
`,
  "\v",
  "\f",
  "\r",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  " ",
  "\u2028",
  "\u2029",
  " ",
  " ",
  "　",
  "\uFEFF"
], H9 = [
  "major",
  "premajor",
  "minor",
  "preminor",
  "patch",
  "prepatch",
  "prerelease"
];
var js = {
  MAX_LENGTH: Mb,
  MAX_SAFE_COMPONENT_LENGTH: V9,
  MAX_SAFE_BUILD_LENGTH: q9,
  MAX_SAFE_INTEGER: x9,
  WHITESPACE_CHARACTERS: B9,
  RELEASE_TYPES: H9,
  SEMVER_SPEC_VERSION: M9,
  FLAG_INCLUDE_PRERELEASE: 1,
  FLAG_LOOSE: 2
};
const G9 = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {
};
var Dl = G9;
(function(e, t) {
  const {
    MAX_SAFE_COMPONENT_LENGTH: r,
    MAX_SAFE_BUILD_LENGTH: n,
    MAX_LENGTH: i
  } = js, s = Dl;
  t = e.exports = {};
  const o = t.re = [], a = t.safeRe = [], c = t.src = [], u = t.safeSrc = [], l = t.t = {};
  let f = 0;
  const h = "[a-zA-Z0-9-]", p = [
    ["\\s", 1],
    ["\\d", i],
    [h, n]
  ], v = (y) => {
    for (const [m, E] of p)
      y = y.split(`${m}*`).join(`${m}{0,${E}}`).split(`${m}+`).join(`${m}{1,${E}}`);
    return y;
  }, g = (y, m, E) => {
    const O = v(m), N = f++;
    s(y, N, m), l[y] = N, c[N] = m, u[N] = O, o[N] = new RegExp(m, E ? "g" : void 0), a[N] = new RegExp(O, E ? "g" : void 0);
  };
  g("NUMERICIDENTIFIER", "0|[1-9]\\d*"), g("NUMERICIDENTIFIERLOOSE", "\\d+"), g("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${h}*`), g("MAINVERSION", `(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})`), g("MAINVERSIONLOOSE", `(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})`), g("PRERELEASEIDENTIFIER", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIER]})`), g("PRERELEASEIDENTIFIERLOOSE", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIERLOOSE]})`), g("PRERELEASE", `(?:-(${c[l.PRERELEASEIDENTIFIER]}(?:\\.${c[l.PRERELEASEIDENTIFIER]})*))`), g("PRERELEASELOOSE", `(?:-?(${c[l.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[l.PRERELEASEIDENTIFIERLOOSE]})*))`), g("BUILDIDENTIFIER", `${h}+`), g("BUILD", `(?:\\+(${c[l.BUILDIDENTIFIER]}(?:\\.${c[l.BUILDIDENTIFIER]})*))`), g("FULLPLAIN", `v?${c[l.MAINVERSION]}${c[l.PRERELEASE]}?${c[l.BUILD]}?`), g("FULL", `^${c[l.FULLPLAIN]}$`), g("LOOSEPLAIN", `[v=\\s]*${c[l.MAINVERSIONLOOSE]}${c[l.PRERELEASELOOSE]}?${c[l.BUILD]}?`), g("LOOSE", `^${c[l.LOOSEPLAIN]}$`), g("GTLT", "((?:<|>)?=?)"), g("XRANGEIDENTIFIERLOOSE", `${c[l.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), g("XRANGEIDENTIFIER", `${c[l.NUMERICIDENTIFIER]}|x|X|\\*`), g("XRANGEPLAIN", `[v=\\s]*(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:${c[l.PRERELEASE]})?${c[l.BUILD]}?)?)?`), g("XRANGEPLAINLOOSE", `[v=\\s]*(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:${c[l.PRERELEASELOOSE]})?${c[l.BUILD]}?)?)?`), g("XRANGE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAIN]}$`), g("XRANGELOOSE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAINLOOSE]}$`), g("COERCEPLAIN", `(^|[^\\d])(\\d{1,${r}})(?:\\.(\\d{1,${r}}))?(?:\\.(\\d{1,${r}}))?`), g("COERCE", `${c[l.COERCEPLAIN]}(?:$|[^\\d])`), g("COERCEFULL", c[l.COERCEPLAIN] + `(?:${c[l.PRERELEASE]})?(?:${c[l.BUILD]})?(?:$|[^\\d])`), g("COERCERTL", c[l.COERCE], !0), g("COERCERTLFULL", c[l.COERCEFULL], !0), g("LONETILDE", "(?:~>?)"), g("TILDETRIM", `(\\s*)${c[l.LONETILDE]}\\s+`, !0), t.tildeTrimReplace = "$1~", g("TILDE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAIN]}$`), g("TILDELOOSE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAINLOOSE]}$`), g("LONECARET", "(?:\\^)"), g("CARETTRIM", `(\\s*)${c[l.LONECARET]}\\s+`, !0), t.caretTrimReplace = "$1^", g("CARET", `^${c[l.LONECARET]}${c[l.XRANGEPLAIN]}$`), g("CARETLOOSE", `^${c[l.LONECARET]}${c[l.XRANGEPLAINLOOSE]}$`), g("COMPARATORLOOSE", `^${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]})$|^$`), g("COMPARATOR", `^${c[l.GTLT]}\\s*(${c[l.FULLPLAIN]})$|^$`), g("COMPARATORTRIM", `(\\s*)${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]}|${c[l.XRANGEPLAIN]})`, !0), t.comparatorTrimReplace = "$1$2$3", g("HYPHENRANGE", `^\\s*(${c[l.XRANGEPLAIN]})\\s+-\\s+(${c[l.XRANGEPLAIN]})\\s*$`), g("HYPHENRANGELOOSE", `^\\s*(${c[l.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[l.XRANGEPLAINLOOSE]})\\s*$`), g("STAR", "(<|>)?=?\\s*\\*"), g("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), g("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})(dd, dd.exports);
var ca = dd.exports;
const z9 = Object.freeze({ loose: !0 }), W9 = Object.freeze({}), K9 = (e) => e ? typeof e != "object" ? z9 : e : W9;
var mm = K9;
const P$ = /^[0-9]+$/, xb = (e, t) => {
  if (typeof e == "number" && typeof t == "number")
    return e === t ? 0 : e < t ? -1 : 1;
  const r = P$.test(e), n = P$.test(t);
  return r && n && (e = +e, t = +t), e === t ? 0 : r && !n ? -1 : n && !r ? 1 : e < t ? -1 : 1;
}, Y9 = (e, t) => xb(t, e);
var Vb = {
  compareIdentifiers: xb,
  rcompareIdentifiers: Y9
};
const za = Dl, { MAX_LENGTH: T$, MAX_SAFE_INTEGER: Wa } = js, { safeRe: Ka, t: Ya } = ca, X9 = mm, { compareIdentifiers: hd } = Vb, J9 = (e, t) => {
  const r = t.split(".");
  if (r.length > e.length)
    return !1;
  for (let n = 0; n < r.length; n++)
    if (hd(e[n], r[n]) !== 0)
      return !1;
  return !0;
};
let Q9 = class Ir {
  constructor(t, r) {
    if (r = X9(r), t instanceof Ir) {
      if (t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease)
        return t;
      t = t.version;
    } else if (typeof t != "string")
      throw new TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
    if (t.length > T$)
      throw new TypeError(
        `version is longer than ${T$} characters`
      );
    za("SemVer", t, r), this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease;
    const n = t.trim().match(r.loose ? Ka[Ya.LOOSE] : Ka[Ya.FULL]);
    if (!n)
      throw new TypeError(`Invalid Version: ${t}`);
    if (this.raw = t, this.major = +n[1], this.minor = +n[2], this.patch = +n[3], this.major > Wa || this.major < 0)
      throw new TypeError("Invalid major version");
    if (this.minor > Wa || this.minor < 0)
      throw new TypeError("Invalid minor version");
    if (this.patch > Wa || this.patch < 0)
      throw new TypeError("Invalid patch version");
    n[4] ? this.prerelease = n[4].split(".").map((i) => {
      if (/^[0-9]+$/.test(i)) {
        const s = +i;
        if (s >= 0 && s < Wa)
          return s;
      }
      return i;
    }) : this.prerelease = [], this.build = n[5] ? n[5].split(".") : [], this.format();
  }
  format() {
    return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
  }
  toString() {
    return this.version;
  }
  compare(t) {
    if (za("SemVer.compare", this.version, this.options, t), !(t instanceof Ir)) {
      if (typeof t == "string" && t === this.version)
        return 0;
      t = new Ir(t, this.options);
    }
    return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
  }
  compareMain(t) {
    return t instanceof Ir || (t = new Ir(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : this.patch > t.patch ? 1 : 0;
  }
  comparePre(t) {
    if (t instanceof Ir || (t = new Ir(t, this.options)), this.prerelease.length && !t.prerelease.length)
      return -1;
    if (!this.prerelease.length && t.prerelease.length)
      return 1;
    if (!this.prerelease.length && !t.prerelease.length)
      return 0;
    let r = 0;
    do {
      const n = this.prerelease[r], i = t.prerelease[r];
      if (za("prerelease compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return hd(n, i);
    } while (++r);
  }
  compareBuild(t) {
    t instanceof Ir || (t = new Ir(t, this.options));
    let r = 0;
    do {
      const n = this.build[r], i = t.build[r];
      if (za("build compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return hd(n, i);
    } while (++r);
  }
  // preminor will bump the version up to the next minor release, and immediately
  // down to pre-release. premajor and prepatch work the same way.
  inc(t, r, n) {
    if (t.startsWith("pre")) {
      if (!r && n === !1)
        throw new Error("invalid increment argument: identifier is empty");
      if (r) {
        const i = `-${r}`.match(this.options.loose ? Ka[Ya.PRERELEASELOOSE] : Ka[Ya.PRERELEASE]);
        if (!i || i[1] !== r)
          throw new Error(`invalid identifier: ${r}`);
      }
    }
    switch (t) {
      case "premajor":
        this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", r, n);
        break;
      case "preminor":
        this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", r, n);
        break;
      case "prepatch":
        this.prerelease.length = 0, this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "prerelease":
        this.prerelease.length === 0 && this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "release":
        if (this.prerelease.length === 0)
          throw new Error(`version ${this.raw} is not a prerelease`);
        this.prerelease.length = 0;
        break;
      case "major":
        (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
        break;
      case "minor":
        (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
        break;
      case "patch":
        this.prerelease.length === 0 && this.patch++, this.prerelease = [];
        break;
      case "pre": {
        const i = Number(n) ? 1 : 0;
        if (this.prerelease.length === 0)
          this.prerelease = [i];
        else {
          let s = this.prerelease.length;
          for (; --s >= 0; )
            typeof this.prerelease[s] == "number" && (this.prerelease[s]++, s = -2);
          if (s === -1) {
            if (r === this.prerelease.join(".") && n === !1)
              throw new Error("invalid increment argument: identifier already exists");
            this.prerelease.push(i);
          }
        }
        if (r) {
          let s = [r, i];
          if (n === !1 && (s = [r]), J9(this.prerelease, r)) {
            const o = this.prerelease[r.split(".").length];
            isNaN(o) && (this.prerelease = s);
          } else
            this.prerelease = s;
        }
        break;
      }
      default:
        throw new Error(`invalid increment argument: ${t}`);
    }
    return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
  }
};
var Tt = Q9;
const A$ = Tt, Z9 = (e, t, r = !1) => {
  if (e instanceof A$)
    return e;
  try {
    return new A$(e, t);
  } catch (n) {
    if (!r)
      return null;
    throw n;
  }
};
var Oi = Z9;
const eG = Oi, tG = (e, t) => {
  const r = eG(e, t);
  return r ? r.version : null;
};
var rG = tG;
const nG = Oi, iG = (e, t) => {
  const r = nG(e.trim().replace(/^[=v]+/, ""), t);
  return r ? r.version : null;
};
var sG = iG;
const O$ = Tt, oG = (e, t, r, n, i) => {
  typeof r == "string" && (i = n, n = r, r = void 0);
  try {
    return new O$(
      e instanceof O$ ? e.version : e,
      r
    ).inc(t, n, i).version;
  } catch {
    return null;
  }
};
var aG = oG;
const R$ = Oi, cG = (e, t) => {
  const r = R$(e, null, !0), n = R$(t, null, !0), i = r.compare(n);
  if (i === 0)
    return null;
  const s = i > 0, o = s ? r : n, a = s ? n : r, c = !!o.prerelease.length;
  if (!!a.prerelease.length && !c) {
    if (!a.patch && !a.minor)
      return "major";
    if (a.compareMain(o) === 0)
      return a.minor && !a.patch ? "minor" : "patch";
  }
  const l = c ? "pre" : "";
  return r.major !== n.major ? l + "major" : r.minor !== n.minor ? l + "minor" : r.patch !== n.patch ? l + "patch" : "prerelease";
};
var lG = cG;
const uG = Tt, fG = (e, t) => new uG(e, t).major;
var dG = fG;
const hG = Tt, pG = (e, t) => new hG(e, t).minor;
var mG = pG;
const gG = Tt, yG = (e, t) => new gG(e, t).patch;
var $G = yG;
const vG = Oi, _G = (e, t) => {
  const r = vG(e, t);
  return r && r.prerelease.length ? r.prerelease : null;
};
var EG = _G;
const N$ = Tt, wG = (e, t, r) => new N$(e, r).compare(new N$(t, r));
var Or = wG;
const bG = Or, SG = (e, t, r) => bG(t, e, r);
var PG = SG;
const TG = Or, AG = (e, t) => TG(e, t, !0);
var OG = AG;
const I$ = Tt, RG = (e, t, r) => {
  const n = new I$(e, r), i = new I$(t, r);
  return n.compare(i) || n.compareBuild(i);
};
var gm = RG;
const NG = gm, IG = (e, t) => e.sort((r, n) => NG(r, n, t));
var CG = IG;
const DG = gm, kG = (e, t) => e.sort((r, n) => DG(n, r, t));
var FG = kG;
const LG = Or, jG = (e, t, r) => LG(e, t, r) > 0;
var kl = jG;
const UG = Or, MG = (e, t, r) => UG(e, t, r) < 0;
var ym = MG;
const xG = Or, VG = (e, t, r) => xG(e, t, r) === 0;
var qb = VG;
const qG = Or, BG = (e, t, r) => qG(e, t, r) !== 0;
var Bb = BG;
const HG = Or, GG = (e, t, r) => HG(e, t, r) >= 0;
var $m = GG;
const zG = Or, WG = (e, t, r) => zG(e, t, r) <= 0;
var vm = WG;
const KG = qb, YG = Bb, XG = kl, JG = $m, QG = ym, ZG = vm, ez = (e, t, r, n) => {
  switch (t) {
    case "===":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e === r;
    case "!==":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e !== r;
    case "":
    case "=":
    case "==":
      return KG(e, r, n);
    case "!=":
      return YG(e, r, n);
    case ">":
      return XG(e, r, n);
    case ">=":
      return JG(e, r, n);
    case "<":
      return QG(e, r, n);
    case "<=":
      return ZG(e, r, n);
    default:
      throw new TypeError(`Invalid operator: ${t}`);
  }
};
var Hb = ez;
const tz = Tt, rz = Oi, { safeRe: Xa, t: Ja } = ca, nz = (e, t) => {
  if (e instanceof tz)
    return e;
  if (typeof e == "number" && (e = String(e)), typeof e != "string")
    return null;
  t = t || {};
  let r = null;
  if (!t.rtl)
    r = e.match(t.includePrerelease ? Xa[Ja.COERCEFULL] : Xa[Ja.COERCE]);
  else {
    const c = t.includePrerelease ? Xa[Ja.COERCERTLFULL] : Xa[Ja.COERCERTL];
    let u;
    for (; (u = c.exec(e)) && (!r || r.index + r[0].length !== e.length); )
      (!r || u.index + u[0].length !== r.index + r[0].length) && (r = u), c.lastIndex = u.index + u[1].length + u[2].length;
    c.lastIndex = -1;
  }
  if (r === null)
    return null;
  const n = r[2], i = r[3] || "0", s = r[4] || "0", o = t.includePrerelease && r[5] ? `-${r[5]}` : "", a = t.includePrerelease && r[6] ? `+${r[6]}` : "";
  return rz(`${n}.${i}.${s}${o}${a}`, t);
};
var iz = nz;
const sz = Oi, oz = js, az = Tt, cz = (e, t, r) => {
  if (!oz.RELEASE_TYPES.includes(t))
    return null;
  const n = lz(e, r);
  return n && uz(n, t);
}, lz = (e, t) => {
  const r = e instanceof az ? e.version : e;
  return sz(r, t);
}, uz = (e, t) => {
  if (fz(t))
    return e.version;
  switch (e.prerelease = [], t) {
    case "major":
      e.minor = 0, e.patch = 0;
      break;
    case "minor":
      e.patch = 0;
      break;
  }
  return e.format();
}, fz = (e) => e.startsWith("pre");
var dz = cz;
class hz {
  constructor() {
    this.max = 1e3, this.map = /* @__PURE__ */ new Map();
  }
  get(t) {
    const r = this.map.get(t);
    if (r !== void 0)
      return this.map.delete(t), this.map.set(t, r), r;
  }
  delete(t) {
    return this.map.delete(t);
  }
  set(t, r) {
    if (!this.delete(t) && r !== void 0) {
      if (this.map.size >= this.max) {
        const i = this.map.keys().next().value;
        this.delete(i);
      }
      this.map.set(t, r);
    }
    return this;
  }
}
var pz = hz;
const {
  MAX_LENGTH: pd,
  MAX_SAFE_BUILD_LENGTH: Gb,
  WHITESPACE_CHARACTERS: mz
} = js, zb = new Uint8Array(65536);
for (const e of mz)
  zb[e.charCodeAt(0)] = 1;
const md = (e) => e !== void 0 && zb[e.charCodeAt(0)] === 1, C$ = (e) => e === "v" || e === "=" || md(e), Vo = (e) => e !== void 0 && e >= "0" && e <= "9", Wb = (e) => e !== void 0 && (e >= "a" && e <= "z" || e >= "A" && e <= "Z"), Kb = (e) => Vo(e) || Wb(e) || e === "-", gd = (e) => Vo(e) || e === "x" || e === "X" || e === "*", Yb = (e, t, r, n) => {
  if (!Vo(e[t]))
    return t;
  if (t >= n.start && t < n.end)
    return Math.min(t + r, n.end);
  if (t >= n.previousStart && t < n.previousEnd)
    return Math.min(t + r, n.previousEnd);
  let i = t + 1;
  for (; Vo(e[i]); )
    i++;
  return n.previousStart = n.start, n.previousEnd = n.end, n.start = t, n.end = i, Math.min(t + r, i);
}, _m = (e, t, r, n) => !r && e[t] === "0" ? t + 1 : Yb(e, t, r ? pd : pd + 1, n), $f = (e, t, r, n) => {
  const i = Yb(e, t, pd, n);
  if (Wb(e[i]) || e[i] === "-") {
    let s = i + 1;
    const o = s + Gb;
    for (; s < o && Kb(e[s]); )
      s++;
    return s;
  }
  return _m(e, t, r, n);
}, Xb = (e, t, r, n) => {
  const i = e[t] === "-";
  if (!r && !i)
    return t;
  const s = t + (i ? 1 : 0);
  let o = $f(e, s, r, n);
  if (o === s) {
    if (!r || !i)
      return t;
    o = $f(e, t, r, n);
  }
  for (; e[o] === "."; ) {
    const a = $f(e, o + 1, r, n);
    if (a === o + 1)
      break;
    o = a;
  }
  return o;
}, D$ = (e, t) => {
  let r = t;
  for (; r - t < Gb && Kb(e[r]); )
    r++;
  return r;
}, Jb = (e, t) => {
  if (e[t] !== "+")
    return t;
  let r = D$(e, t + 1);
  if (r === t + 1)
    return t;
  for (; e[r] === "."; ) {
    const n = D$(e, r + 1);
    if (n === r + 1)
      break;
    r = n;
  }
  return r;
}, gz = (e, t, r) => {
  let n = t;
  for (let s = 0; s < 3; s++) {
    const o = _m(e, n, !0, r);
    if (o === n)
      return t;
    if (n = o, s < 2) {
      if (e[n] !== ".")
        return t;
      n++;
    }
  }
  const i = Xb(e, n, !0, r);
  return Jb(e, i);
}, k$ = (e, t, r) => Vo(e[t]) ? _m(e, t, !1, r) : gd(e[t]) ? t + 1 : t, yz = (e, t, r) => {
  let n = k$(e, t, r);
  for (let s = 0; s < 2; s++) {
    if (e[n] !== ".")
      return n;
    const o = k$(e, n + 1, r);
    if (o === n + 1)
      return n;
    n = o;
  }
  const i = Xb(e, n, !1, r);
  return Jb(e, i);
}, $z = (e, t, r) => {
  const n = gz(e, t, r);
  return n !== t ? n : yz(e, t, r);
}, vz = (e, t) => {
  let r = t;
  return md(e[r]) && r++, (e[r] === "<" || e[r] === ">") && r++, e[r] === "=" && r++, md(e[r]) ? r : -1;
}, _z = (e) => {
  let t = "", r = 0, n = 0;
  const i = { start: -1, end: -1, previousStart: -1, previousEnd: -1 };
  for (; n < e.length; ) {
    const s = n;
    if (e[n] === "<" || e[n] === ">")
      n++;
    else if (!C$(e[n]) && !gd(e[n])) {
      n++;
      continue;
    }
    for (; n < e.length && C$(e[n]); )
      n++;
    if (!gd(e[n]))
      continue;
    const o = vz(e, s);
    o !== -1 && (t += e.slice(r, o), r = o + 1), n = $z(e, n, i);
  }
  return t + e.slice(r);
};
var Ez = _z, vf, F$;
function Rr() {
  if (F$) return vf;
  F$ = 1;
  const e = /\s+/g;
  class t {
    constructor(j, M) {
      if (M = i(M), j instanceof t)
        return j.loose === !!M.loose && j.includePrerelease === !!M.includePrerelease ? j : new t(j.raw, M);
      if (j instanceof s)
        return this.raw = j.value, this.set = [[j]], this.formatted = void 0, this;
      if (this.options = M, this.loose = !!M.loose, this.includePrerelease = !!M.includePrerelease, this.raw = j.trim().replace(e, " "), this.set = this.raw.split("||").map((R) => this.parseRange(R.trim())).filter((R) => R.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const R = this.set[0];
        if (this.set = this.set.filter((b) => !m(b[0])), this.set.length === 0)
          this.set = [R];
        else if (this.set.length > 1) {
          for (const b of this.set)
            if (b.length === 1 && E(b[0])) {
              this.set = [b];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let j = 0; j < this.set.length; j++) {
          j > 0 && (this.formatted += "||");
          const M = this.set[j];
          for (let R = 0; R < M.length; R++)
            R > 0 && (this.formatted += " "), this.formatted += M[R].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(j) {
      j = j.replace(y, "");
      const R = ((this.options.includePrerelease && v) | (this.options.loose && g)) + ":" + j, b = n.get(R);
      if (b)
        return b;
      const P = this.options.loose, w = P ? u[f.HYPHENRANGELOOSE] : u[f.HYPHENRANGE];
      j = j.replace(w, B(this.options.includePrerelease)), o("hyphen replace", j), j = c(j), o("comparator trim", j), j = j.replace(u[f.TILDETRIM], h), o("tilde trim", j), j = j.replace(u[f.CARETTRIM], p), o("caret trim", j);
      let d = j.split(" ").map((x) => N(x, this.options)).join(" ").split(/\s+/).map((x) => V(x, this.options));
      P && (d = d.filter((x) => (o("loose invalid filter", x, this.options), !!x.match(u[f.COMPARATORLOOSE])))), o("range list", d);
      const $ = /* @__PURE__ */ new Map(), T = d.map((x) => new s(x, this.options));
      for (const x of T) {
        if (m(x))
          return [x];
        $.set(x.value, x);
      }
      $.size > 1 && $.has("") && $.delete("");
      const q = [...$.values()];
      return n.set(R, q), q;
    }
    intersects(j, M) {
      if (!(j instanceof t))
        throw new TypeError("a Range is required");
      return this.set.some((R) => O(R, M) && j.set.some((b) => O(b, M) && R.every((P) => b.every((w) => P.intersects(w, M)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(j) {
      if (!j)
        return !1;
      if (typeof j == "string")
        try {
          j = new a(j, this.options);
        } catch {
          return !1;
        }
      for (let M = 0; M < this.set.length; M++)
        if (Y(this.set[M], j, this.options))
          return !0;
      return !1;
    }
  }
  vf = t;
  const r = pz, n = new r(), i = mm, s = Fl(), o = Dl, a = Tt, c = Ez, {
    safeRe: u,
    src: l,
    t: f,
    tildeTrimReplace: h,
    caretTrimReplace: p
  } = ca, { FLAG_INCLUDE_PRERELEASE: v, FLAG_LOOSE: g } = js, y = new RegExp(l[f.BUILD], "g"), m = (k) => k.value === "<0.0.0-0", E = (k) => k.value === "", O = (k, j) => {
    let M = !0;
    const R = k.slice();
    let b = R.pop();
    for (; M && R.length; )
      M = R.every((P) => b.intersects(P, j)), b = R.pop();
    return M;
  }, N = (k, j) => (k = k.replace(u[f.BUILD], ""), o("comp", k, j), k = Q(k, j), o("caret", k), k = J(k, j), o("tildes", k), k = W(k, j), o("xrange", k), k = ce(k, j), o("stars", k), k), C = (k) => !k || k.toLowerCase() === "x" || k === "*", z = (k, j, M) => C(k) && !C(j) || C(j) && M && !C(M), J = (k, j) => k.trim().split(/\s+/).map((M) => le(M, j)).join(" "), le = (k, j) => {
    const M = j.loose ? u[f.TILDELOOSE] : u[f.TILDE], R = j.includePrerelease ? "-0" : "";
    return k.replace(M, (b, P, w, d, $) => {
      o("tilde", k, b, P, w, d, $);
      let T;
      return C(P) ? T = "" : C(w) ? T = `>=${P}.0.0${R} <${+P + 1}.0.0-0` : C(d) ? T = `>=${P}.${w}.0${R} <${P}.${+w + 1}.0-0` : $ ? (o("replaceTilde pr", $), T = `>=${P}.${w}.${d}-${$} <${P}.${+w + 1}.0-0`) : T = `>=${P}.${w}.${d} <${P}.${+w + 1}.0-0`, o("tilde return", T), T;
    });
  }, Q = (k, j) => k.trim().split(/\s+/).map((M) => I(M, j)).join(" "), I = (k, j) => {
    o("caret", k, j);
    const M = j.loose ? u[f.CARETLOOSE] : u[f.CARET], R = j.includePrerelease ? "-0" : "";
    return k.replace(M, (b, P, w, d, $) => {
      o("caret", k, b, P, w, d, $);
      let T;
      return C(P) ? T = "" : C(w) ? T = `>=${P}.0.0${R} <${+P + 1}.0.0-0` : C(d) ? P === "0" ? T = `>=${P}.${w}.0${R} <${P}.${+w + 1}.0-0` : T = `>=${P}.${w}.0${R} <${+P + 1}.0.0-0` : $ ? (o("replaceCaret pr", $), P === "0" ? w === "0" ? T = `>=${P}.${w}.${d}-${$} <${P}.${w}.${+d + 1}-0` : T = `>=${P}.${w}.${d}-${$} <${P}.${+w + 1}.0-0` : T = `>=${P}.${w}.${d}-${$} <${+P + 1}.0.0-0`) : (o("no pr"), P === "0" ? w === "0" ? T = `>=${P}.${w}.${d} <${P}.${w}.${+d + 1}-0` : T = `>=${P}.${w}.${d} <${P}.${+w + 1}.0-0` : T = `>=${P}.${w}.${d} <${+P + 1}.0.0-0`), o("caret return", T), T;
    });
  }, W = (k, j) => (o("replaceXRanges", k, j), k.split(/\s+/).map((M) => X(M, j)).join(" ")), X = (k, j) => {
    k = k.trim();
    const M = j.loose ? u[f.XRANGELOOSE] : u[f.XRANGE];
    return k.replace(M, (R, b, P, w, d, $) => {
      if (o("xRange", k, R, b, P, w, d, $), z(P, w, d))
        return k;
      const T = C(P), q = T || C(w), x = q || C(d), ee = x;
      return b === "=" && ee && (b = ""), $ = j.includePrerelease ? "-0" : "", T ? b === ">" || b === "<" ? R = "<0.0.0-0" : R = "*" : b && ee ? (q && (w = 0), d = 0, b === ">" ? (b = ">=", q ? (P = +P + 1, w = 0, d = 0) : (w = +w + 1, d = 0)) : b === "<=" && (b = "<", q ? P = +P + 1 : w = +w + 1), b === "<" && ($ = "-0"), R = `${b + P}.${w}.${d}${$}`) : q ? R = `>=${P}.0.0${$} <${+P + 1}.0.0-0` : x && (R = `>=${P}.${w}.0${$} <${P}.${+w + 1}.0-0`), o("xRange return", R), R;
    });
  }, ce = (k, j) => (o("replaceStars", k, j), k.trim().replace(u[f.STAR], "")), V = (k, j) => (o("replaceGTE0", k, j), k.trim().replace(u[j.includePrerelease ? f.GTE0PRE : f.GTE0], "")), B = (k) => (j, M, R, b, P, w, d, $, T, q, x, ee) => (C(R) ? M = "" : C(b) ? M = `>=${R}.0.0${k ? "-0" : ""}` : C(P) ? M = `>=${R}.${b}.0${k ? "-0" : ""}` : w ? M = `>=${M}` : M = `>=${M}${k ? "-0" : ""}`, C(T) ? $ = "" : C(q) ? $ = `<${+T + 1}.0.0-0` : C(x) ? $ = `<${T}.${+q + 1}.0-0` : ee ? $ = `<=${T}.${q}.${x}-${ee}` : k ? $ = `<${T}.${q}.${+x + 1}-0` : $ = `<=${$}`, `${M} ${$}`.trim()), Y = (k, j, M) => {
    for (let R = 0; R < k.length; R++)
      if (!k[R].test(j))
        return !1;
    if (j.prerelease.length && !M.includePrerelease) {
      for (let R = 0; R < k.length; R++)
        if (o(k[R].semver), k[R].semver !== s.ANY && k[R].semver.prerelease.length > 0) {
          const b = k[R].semver;
          if (b.major === j.major && b.minor === j.minor && b.patch === j.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return vf;
}
var _f, L$;
function Fl() {
  if (L$) return _f;
  L$ = 1;
  const e = Symbol("SemVer ANY");
  class t {
    static get ANY() {
      return e;
    }
    constructor(l, f) {
      if (f = r(f), l instanceof t) {
        if (l.loose === !!f.loose)
          return l;
        l = l.value;
      }
      l = l.trim().split(/\s+/).join(" "), o("comparator", l, f), this.options = f, this.loose = !!f.loose, this.parse(l), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, o("comp", this);
    }
    parse(l) {
      const f = this.options.loose ? n[i.COMPARATORLOOSE] : n[i.COMPARATOR], h = l.match(f);
      if (!h)
        throw new TypeError(`Invalid comparator: ${l}`);
      this.operator = h[1] !== void 0 ? h[1] : "", this.operator === "=" && (this.operator = ""), h[2] ? this.semver = new a(h[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(l) {
      if (o("Comparator.test", l, this.options.loose), this.semver === e || l === e)
        return !0;
      if (typeof l == "string")
        try {
          l = new a(l, this.options);
        } catch {
          return !1;
        }
      return s(l, this.operator, this.semver, this.options);
    }
    intersects(l, f) {
      if (!(l instanceof t))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new c(l.value, f).test(this.value) : l.operator === "" ? l.value === "" ? !0 : new c(this.value, f).test(l.semver) : (f = r(f), f.includePrerelease && (this.value === "<0.0.0-0" || l.value === "<0.0.0-0") || !f.includePrerelease && (this.value.startsWith("<0.0.0") || l.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && l.operator.startsWith(">") || this.operator.startsWith("<") && l.operator.startsWith("<") || this.semver.version === l.semver.version && this.operator.includes("=") && l.operator.includes("=") || s(this.semver, "<", l.semver, f) && this.operator.startsWith(">") && l.operator.startsWith("<") || s(this.semver, ">", l.semver, f) && this.operator.startsWith("<") && l.operator.startsWith(">")));
    }
  }
  _f = t;
  const r = mm, { safeRe: n, t: i } = ca, s = Hb, o = Dl, a = Tt, c = Rr();
  return _f;
}
const wz = Rr(), bz = (e, t, r) => {
  try {
    t = new wz(t, r);
  } catch {
    return !1;
  }
  return t.test(e);
};
var Ll = bz;
const Sz = Rr(), Pz = (e, t) => new Sz(e, t).set.map((r) => r.map((n) => n.value).join(" ").trim().split(" "));
var Tz = Pz;
const Az = Tt, Oz = Rr(), Rz = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new Oz(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === -1) && (n = o, i = new Az(n, r));
  }), n;
};
var Nz = Rz;
const Iz = Tt, Cz = Rr(), Dz = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new Cz(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === 1) && (n = o, i = new Iz(n, r));
  }), n;
};
var kz = Dz;
const Ef = Tt, Fz = Rr(), j$ = kl, Lz = (e, t) => {
  e = new Fz(e, t);
  let r = new Ef("0.0.0");
  if (e.test(r) || (r = new Ef("0.0.0-0"), e.test(r)))
    return r;
  r = null;
  for (let n = 0; n < e.set.length; ++n) {
    const i = e.set[n];
    let s = null;
    i.forEach((o) => {
      const a = new Ef(o.semver.version);
      switch (o.operator) {
        case ">":
          a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
        case "":
        case ">=":
          (!s || j$(a, s)) && (s = a);
          break;
        case "<":
        case "<=":
          break;
        default:
          throw new Error(`Unexpected operation: ${o.operator}`);
      }
    }), s && (!r || j$(r, s)) && (r = s);
  }
  return r && e.test(r) ? r : null;
};
var jz = Lz;
const Uz = Rr(), Mz = (e, t) => {
  try {
    return new Uz(e, t).range || "*";
  } catch {
    return null;
  }
};
var xz = Mz;
const Vz = Tt, Qb = Fl(), { ANY: qz } = Qb, Bz = Rr(), Hz = Ll, U$ = kl, M$ = ym, Gz = vm, zz = $m, Wz = (e, t, r, n) => {
  e = new Vz(e, n), t = new Bz(t, n);
  let i, s, o, a, c;
  switch (r) {
    case ">":
      i = U$, s = Gz, o = M$, a = ">", c = ">=";
      break;
    case "<":
      i = M$, s = zz, o = U$, a = "<", c = "<=";
      break;
    default:
      throw new TypeError('Must provide a hilo val of "<" or ">"');
  }
  if (Hz(e, t, n))
    return !1;
  for (let u = 0; u < t.set.length; ++u) {
    const l = t.set[u];
    let f = null, h = null;
    if (l.forEach((p) => {
      p.semver === qz && (p = new Qb(">=0.0.0")), f = f || p, h = h || p, i(p.semver, f.semver, n) ? f = p : o(p.semver, h.semver, n) && (h = p);
    }), f.operator === a || f.operator === c || (!h.operator || h.operator === a) && s(e, h.semver))
      return !1;
    if (h.operator === c && o(e, h.semver))
      return !1;
  }
  return !0;
};
var Em = Wz;
const Kz = Em, Yz = (e, t, r) => Kz(e, t, ">", r);
var Xz = Yz;
const Jz = Em, Qz = (e, t, r) => Jz(e, t, "<", r);
var Zz = Qz;
const x$ = Rr(), e4 = (e, t, r) => (e = new x$(e, r), t = new x$(t, r), e.intersects(t, r));
var t4 = e4;
const r4 = Ll, n4 = Or;
var i4 = (e, t, r) => {
  const n = [];
  let i = null, s = null;
  const o = e.sort((l, f) => n4(l, f, r));
  for (const l of o)
    r4(l, t, r) ? (s = l, i || (i = l)) : (s && n.push([i, s]), s = null, i = null);
  i && n.push([i, null]);
  const a = [];
  for (const [l, f] of n)
    l === f ? a.push(l) : !f && l === o[0] ? a.push("*") : f ? l === o[0] ? a.push(`<=${f}`) : a.push(`${l} - ${f}`) : a.push(`>=${l}`);
  const c = a.join(" || "), u = typeof t.raw == "string" ? t.raw : String(t);
  return c.length < u.length ? c : t;
};
const V$ = Rr(), wm = Fl(), { ANY: wf } = wm, bf = Ll, bm = Or, s4 = (e, t, r = {}) => {
  if (e === t)
    return !0;
  e = new V$(e, r), t = new V$(t, r);
  let n = !1;
  e: for (const i of e.set) {
    for (const s of t.set) {
      const o = a4(i, s, r);
      if (n = n || o !== null, o)
        continue e;
    }
    if (n)
      return !1;
  }
  return !0;
}, o4 = [new wm(">=0.0.0-0")], q$ = [new wm(">=0.0.0")], a4 = (e, t, r) => {
  if (e === t)
    return !0;
  if (e.length === 1 && e[0].semver === wf) {
    if (t.length === 1 && t[0].semver === wf)
      return !0;
    r.includePrerelease ? e = o4 : e = q$;
  }
  if (t.length === 1 && t[0].semver === wf) {
    if (r.includePrerelease)
      return !0;
    t = q$;
  }
  const n = /* @__PURE__ */ new Set();
  let i, s;
  for (const p of e)
    p.operator === ">" || p.operator === ">=" ? i = B$(i, p, r) : p.operator === "<" || p.operator === "<=" ? s = H$(s, p, r) : n.add(p.semver);
  if (n.size > 1)
    return null;
  let o;
  if (i && s) {
    if (o = bm(i.semver, s.semver, r), o > 0)
      return null;
    if (o === 0 && (i.operator !== ">=" || s.operator !== "<="))
      return null;
  }
  for (const p of n) {
    if (i && !bf(p, String(i), r) || s && !bf(p, String(s), r))
      return null;
    for (const v of t)
      if (!bf(p, String(v), r))
        return !1;
    return !0;
  }
  let a, c, u, l, f = s && !r.includePrerelease && s.semver.prerelease.length ? s.semver : !1, h = i && !r.includePrerelease && i.semver.prerelease.length ? i.semver : !1;
  f && f.prerelease.length === 1 && s.operator === "<" && f.prerelease[0] === 0 && (f = !1);
  for (const p of t) {
    if (l = l || p.operator === ">" || p.operator === ">=", u = u || p.operator === "<" || p.operator === "<=", i) {
      if (h && p.semver.prerelease && p.semver.prerelease.length && p.semver.major === h.major && p.semver.minor === h.minor && p.semver.patch === h.patch && (h = !1), p.operator === ">" || p.operator === ">=") {
        if (a = B$(i, p, r), a === p && a !== i)
          return !1;
      } else if (i.operator === ">=" && !p.test(i.semver))
        return !1;
    }
    if (s) {
      if (f && p.semver.prerelease && p.semver.prerelease.length && p.semver.major === f.major && p.semver.minor === f.minor && p.semver.patch === f.patch && (f = !1), p.operator === "<" || p.operator === "<=") {
        if (c = H$(s, p, r), c === p && c !== s)
          return !1;
      } else if (s.operator === "<=" && !p.test(s.semver))
        return !1;
    }
    if (!p.operator && (s || i) && o !== 0)
      return !1;
  }
  return !(i && u && !s && o !== 0 || s && l && !i && o !== 0 || h || f);
}, B$ = (e, t, r) => {
  if (!e)
    return t;
  const n = bm(e.semver, t.semver, r);
  return n > 0 ? e : n < 0 || t.operator === ">" && e.operator === ">=" ? t : e;
}, H$ = (e, t, r) => {
  if (!e)
    return t;
  const n = bm(e.semver, t.semver, r);
  return n < 0 ? e : n > 0 || t.operator === "<" && e.operator === "<=" ? t : e;
};
var c4 = s4;
const Sf = ca, G$ = js, l4 = Tt, z$ = Vb, u4 = Oi, f4 = rG, d4 = sG, h4 = aG, p4 = lG, m4 = dG, g4 = mG, y4 = $G, $4 = EG, v4 = Or, _4 = PG, E4 = OG, w4 = gm, b4 = CG, S4 = FG, P4 = kl, T4 = ym, A4 = qb, O4 = Bb, R4 = $m, N4 = vm, I4 = Hb, C4 = iz, D4 = dz, k4 = Fl(), F4 = Rr(), L4 = Ll, j4 = Tz, U4 = Nz, M4 = kz, x4 = jz, V4 = xz, q4 = Em, B4 = Xz, H4 = Zz, G4 = t4, z4 = i4, W4 = c4;
var K4 = {
  parse: u4,
  valid: f4,
  clean: d4,
  inc: h4,
  diff: p4,
  major: m4,
  minor: g4,
  patch: y4,
  prerelease: $4,
  compare: v4,
  rcompare: _4,
  compareLoose: E4,
  compareBuild: w4,
  sort: b4,
  rsort: S4,
  gt: P4,
  lt: T4,
  eq: A4,
  neq: O4,
  gte: R4,
  lte: N4,
  cmp: I4,
  coerce: C4,
  truncate: D4,
  Comparator: k4,
  Range: F4,
  satisfies: L4,
  toComparators: j4,
  maxSatisfying: U4,
  minSatisfying: M4,
  minVersion: x4,
  validRange: V4,
  outside: q4,
  gtr: B4,
  ltr: H4,
  intersects: G4,
  simplifyRange: z4,
  subset: W4,
  SemVer: l4,
  re: Sf.re,
  src: Sf.src,
  tokens: Sf.t,
  SEMVER_SPEC_VERSION: G$.SEMVER_SPEC_VERSION,
  RELEASE_TYPES: G$.RELEASE_TYPES,
  compareIdentifiers: z$.compareIdentifiers,
  rcompareIdentifiers: z$.rcompareIdentifiers
};
const ur = /* @__PURE__ */ Dd(K4), Y4 = Object.prototype.toString, X4 = "[object Uint8Array]", J4 = "[object ArrayBuffer]";
function Zb(e, t, r) {
  return e ? e.constructor === t ? !0 : Y4.call(e) === r : !1;
}
function Q4(e) {
  return Zb(e, Uint8Array, X4);
}
function eS(e) {
  return Zb(e, ArrayBuffer, J4);
}
function Z4(e) {
  return Q4(e) || eS(e);
}
function e6(e) {
  return eS(e) ? new Uint8Array(e) : e;
}
function tS(e) {
  if (!Z4(e))
    throw new TypeError(`Expected \`Uint8Array\` or \`ArrayBuffer\`, got \`${typeof e}\``);
}
function Pf(e, t) {
  if (e.length === 0)
    return new Uint8Array(0);
  t ?? (t = e.reduce((i, s) => i + s.byteLength, 0));
  const r = new Uint8Array(t);
  let n = 0;
  for (let i of e)
    tS(i), i = e6(i), r.set(i, n), n += i.length;
  return r;
}
const Qa = {
  utf8: new globalThis.TextDecoder("utf8")
};
function Za(e, t = "utf8") {
  return tS(e), Qa[t] ?? (Qa[t] = new globalThis.TextDecoder(t)), Qa[t].decode(e);
}
new globalThis.TextEncoder();
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
const W$ = "aes-256-cbc", ec = 4095, t6 = (e) => {
  if (e != null) {
    if (typeof e == "number") {
      if (!Number.isInteger(e) || e < 0 || e > ec)
        throw new TypeError(`The \`configFileMode\` option must be a whole number between 0 and ${ec}, got ${e}`);
      return e;
    }
    if (typeof e == "string" && /^[0-7]+$/.test(e)) {
      const t = Number.parseInt(e, 8);
      if (t > ec)
        throw new TypeError(`The \`configFileMode\` option must be a whole number between 0 and ${ec}, got \`${e}\``);
      return t;
    }
    throw new TypeError(`The \`configFileMode\` option must be a number or a string of octal digits, got ${typeof e == "string" ? `\`${e}\`` : typeof e}`);
  }
}, Tf = (e, t) => {
  if (t != null && typeof t != "object")
    throw new TypeError(`The \`${e}\` option must be an object.`);
}, r6 = (e) => {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e))
      throw new TypeError("The `migrations` option must be an object whose keys are the versions to migrate and whose values are the steps to run.");
    for (const [t, r] of Object.entries(e))
      if (typeof r != "function")
        throw new TypeError(`The \`migrations\` option must be an object of steps, got ${r === null ? "null" : typeof r} for the version \`${t}\`.`);
  }
}, K$ = /* @__PURE__ */ new Set([
  "aes-256-cbc",
  "aes-256-gcm",
  "aes-256-ctr"
]);
class tc extends Error {
}
class Af extends Error {
}
const Ht = () => /* @__PURE__ */ Object.create(null), $c = (e) => {
  const t = Object.getPrototypeOf(e), r = Object.assign(Ht(), e);
  return t !== null && Object.setPrototypeOf(r, t), r;
}, rc = (e) => Object.assign(Ht(), Object.fromEntries(Object.entries(e).filter(([, t]) => t !== void 0))), yd = (e) => e === null || typeof e != "object" || Array.isArray(e) ? Ht() : e, $d = (e) => e !== void 0, n6 = (e) => {
  const t = Object.assign(Ht(), yd(e));
  return typeof t.toJSON == "function" && delete t.toJSON, t;
};
function* i6(e) {
  for (const t of Object.keys(e)) {
    const r = e[t];
    $d(r) && (yield [t, r]);
  }
}
const s6 = /* @__PURE__ */ new Set([
  "undefined",
  "symbol",
  "function"
]), jl = 1e3, Sm = (e, t, r, n = 0) => {
  if (n > jl)
    return { at: t.join("."), type: "deep", value: e };
  if (typeof e == "bigint")
    return { at: t.join("."), type: "bigint", value: e };
  if (!(e === null || typeof e != "object") && Pm(e)) {
    if (r.has(e))
      return { at: t.join("."), type: "cycle", value: e };
    r.add(e);
    try {
      for (const [i, s] of Object.entries(e)) {
        const o = Sm(s, [...t, i], r, n + 1);
        if (o !== void 0)
          return o;
      }
    } finally {
      r.delete(e);
    }
  }
}, Js = (e, t, r) => {
  const n = typeof t;
  if (s6.has(n))
    throw new TypeError(`Setting a value of type \`${n}\` for key \`${e}\` is not allowed as it's not supported by JSON`);
  if (!r)
    return;
  const i = Sm(t, [], /* @__PURE__ */ new Set());
  i !== void 0 && rS(e, i);
}, o6 = (e) => {
  if (!(e === null || typeof e != "object"))
    for (const [t, r] of Object.entries(e)) {
      const n = Sm(r, [], /* @__PURE__ */ new Set());
      (n == null ? void 0 : n.type) === "deep" && rS(t, n);
    }
}, rS = (e, t) => {
  const r = t.at === "" ? "" : ` at \`${t.at}\``;
  throw t.type === "bigint" ? new TypeError(`Setting a value of type \`bigint\` for key \`${e}\`${r} is not allowed as it's not supported by JSON`) : t.type === "deep" ? new TypeError(`Setting a value for key \`${e}\` is not allowed as a value nested more than \`${jl}\` levels deep is not one the store can hold`) : new TypeError(`Setting a value for key \`${e}\`${r} is not allowed as a value that holds itself is not supported by JSON, which refuses one as a circular structure`);
}, Mi = (e) => {
  if (typeof e != "string")
    throw new TypeError(`Expected \`key\` to be of type \`string\`, got ${typeof e}`);
}, Qt = "__internal__", xi = `${Qt}.migrations.version`, Y$ = `${Qt}.migrations.completedRanges`, X$ = ":".codePointAt(0), vt = Symbol("missingKey"), io = (e) => {
  var t, r;
  if (!((t = ie.lstatSync(e, { throwIfNoEntry: !1 })) != null && t.isSymbolicLink()))
    return e;
  try {
    return ie.realpathSync(e);
  } catch {
    let n = e;
    const i = /* @__PURE__ */ new Set();
    for (; !i.has(n) && (i.add(n), !!((r = ie.lstatSync(n, { throwIfNoEntry: !1 })) != null && r.isSymbolicLink())); ) {
      const s = ie.readlinkSync(n);
      n = ue.resolve(ie.realpathSync(ue.dirname(n)), s);
    }
    return ie.existsSync(n) ? n : ue.join(io(ue.dirname(n)), ue.basename(n));
  }
}, Mr = (e, t = /* @__PURE__ */ new Map(), r = 0) => {
  if (typeof e != "object" || e === null || r > jl)
    return e;
  if (t.has(e))
    return t.get(e);
  if (Array.isArray(e)) {
    const s = [];
    s.length = e.length, t.set(e, s);
    for (const [o, a] of e.entries())
      o in e && (s[o] = Mr(a, t, r + 1));
    return s;
  }
  const n = Object.getPrototypeOf(e);
  if (n !== Object.prototype && n !== null)
    return e;
  const i = n === null ? Ht() : {};
  t.set(e, i);
  for (const s of Object.keys(e)) {
    const o = Mr(e[s], t, r + 1);
    s === "__proto__" ? Object.defineProperty(i, s, {
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : i[s] = o;
  }
  return i;
}, nS = (e, t = 0, r = /* @__PURE__ */ new Set()) => {
  if (typeof e != "object" || e === null || t > jl || r.has(e))
    return e;
  const n = Object.getPrototypeOf(e);
  if (!Array.isArray(e) && n !== Object.prototype && n !== null)
    return e;
  r.add(e), Object.freeze(e);
  for (const i of Object.values(e))
    nS(i, t + 1, r);
  return e;
}, jn = (e, t) => e === null || typeof e != "object" ? !1 : Object.prototype.propertyIsEnumerable.call(e, t), Wr = (e, t) => {
  if (e === null || typeof e != "object")
    return e;
  if (!t)
    return Mr(e);
  let r;
  try {
    r = JSON.stringify(e);
  } catch {
    return Mr(e);
  }
  return r === void 0 ? Mr(e) : JSON.parse(r);
}, a6 = (e) => e.slice(1).replaceAll(/~([01])/g, (t, r) => r === "0" ? "~" : "/"), c6 = ({ instancePath: e, params: t }) => {
  const { additionalProperty: r, unevaluatedProperty: n, propertyName: i } = t, s = r ?? n ?? i, o = a6(e);
  return s === void 0 ? o : o === "" ? s : `${o}/${s}`;
}, Of = (e) => e.map((t) => typeof t == "number" ? String(t) : t.replaceAll(/[\\.[\]]/g, String.raw`\$&`)).join("."), la = (e) => {
  try {
    const t = UE(e);
    return t.length > 0 ? t : void 0;
  } catch {
    throw new TypeError(`The key \`${e}\` is not a key a value can be written to.`);
  }
}, Jr = (e) => {
  try {
    return la(e);
  } catch {
    return;
  }
}, vd = "which is not a key a value can be written to.", l6 = (e) => {
  const t = Jr(e);
  if (!((t == null ? void 0 : t.length) === 1 && String(t[0]) === e))
    return t === void 0 ? vd : "which is not a key of its own. Use the `properties` of a key for the keys below the root.";
}, Pm = (e) => e === null || typeof e != "object" ? !1 : typeof e.toJSON != "function", nc = (e, t, r = 0) => {
  const n = Jr(t);
  if (n === void 0)
    return;
  let i = e, s = r > 0 ? n[r - 1] : void 0;
  for (const [o, a] of n.entries())
    if (!(o < r)) {
      if (Array.isArray(i) && typeof a != "number")
        return s;
      if (o === n.length - 1 || !jn(i, a))
        return;
      if (s = a, i = i[a], !Pm(i))
        return s;
    }
}, J$ = (e) => {
  const t = $c(e), r = /* @__PURE__ */ new Map();
  for (const n of Object.keys(t))
    t[n] = Mr(t[n], r);
  return t;
}, Q$ = /* @__PURE__ */ new Map(), u6 = (e, t) => {
  const r = e == null ? void 0 : e.patternProperties;
  return !r || typeof r != "object" ? !1 : Object.keys(r).some((n) => {
    let i = Q$.get(n);
    return i || (i = new RegExp(n), Q$.set(n, i)), i.test(t);
  });
}, Z$ = (e, t) => {
  const { additionalProperties: r, unevaluatedProperties: n } = e ?? {};
  return u6(e, t) || r !== void 0 && r !== !1 || n !== void 0 && n !== !1;
}, iS = (e, t) => {
  const r = new ur.Range(e).set.map((n) => n.map(String).join(" "));
  return r.length < 2 ? e : r.find((n) => ur.satisfies(t, n)) ?? e;
}, sS = (e, t) => {
  const r = iS(e, t);
  return r === e ? e : JSON.stringify([e, r]);
}, ev = (e, t) => {
  var i;
  const r = Object.entries(e);
  if (!t)
    return r;
  const n = /* @__PURE__ */ new Map();
  for (const [s] of r)
    n.set(s, ((i = Jr(s)) == null ? void 0 : i.length) ?? 0);
  return r.toSorted(([s], [o]) => n.get(s) - n.get(o));
}, f6 = (e, t) => {
  try {
    const r = ie.lstatSync(e), n = ie.lstatSync(t);
    return r.dev === n.dev && r.ino === n.ino;
  } catch {
    return !1;
  }
}, tv = (e, t) => t === void 0 || ws(t) || ur.gt(e, t), d6 = (e, t) => {
  var r;
  return ws(e) ? ((r = ur.minVersion(iS(e, t))) == null ? void 0 : r.version) ?? t : e;
}, ws = (e) => ur.valid(e) === null, h6 = (e, t, r) => ws(e) ? ur.satisfies(r, e) ? t === void 0 ? !0 : ur.gt(r, t) && !ur.satisfies(t, e) : !1 : !(t !== void 0 && ur.lte(e, t) || ur.gt(e, r)), p6 = (e, t, r) => ws(e) && r.has(sS(e, t)), _n = (e, t, r) => {
  const n = la(t);
  if (n === void 0)
    return r;
  let i = e;
  for (const s of n) {
    if (!jn(i, s))
      return r;
    i = i[s];
  }
  return i === void 0 ? r : i;
}, Zn = (e, t, r, n = !1) => {
  const i = la(t);
  if (i === void 0)
    return;
  const s = i.length - 1;
  let o = e;
  for (const [a, c] of i.entries()) {
    if (Array.isArray(o) && typeof c != "number")
      throw new TypeError(`The key \`${t}\` only holds the elements of an array, so \`${c}\` cannot be set on it`);
    if (a === s) {
      o[c] = r;
      return;
    }
    const u = jn(o, c) ? o[c] : void 0;
    if (u !== null && typeof u == "object") {
      if (!Pm(u))
        throw new TypeError(`The key \`${t}\` cannot be set, since the value the store holds for it cannot be written through.`);
      o = u;
      continue;
    }
    const l = i[a + 1], f = !n && typeof l == "number" ? [] : {};
    o[c] = f, o = f;
  }
}, m6 = (e, t) => {
  const r = la(t);
  if (r === void 0)
    return;
  const n = r.length - 1;
  let i = e;
  for (const [s, o] of r.entries()) {
    if (s === n) {
      if (Array.isArray(i)) {
        typeof o == "number" && i.splice(o, 1);
        return;
      }
      if (!jn(i, o))
        return;
      delete i[o];
      return;
    }
    const a = jn(i, o) ? i[o] : void 0;
    if (a === null || typeof a != "object")
      return;
    i = a;
  }
}, g6 = (e, t) => {
  let r = e;
  for (const n of t.slice(0, -1)) {
    const i = r[n];
    if (i === null || typeof i != "object")
      return;
    if (Array.isArray(i)) {
      delete r[n];
      return;
    }
    r = i;
  }
};
var Dr, us, Pn, Ce, Tn, pi, Rt, An, ar, mi, fs, On, Qr, ds, L, ri, Kr, yr, _d, vc, Ed, wd, Rn, qo, Hi, so, oo, bd, Sd, oS, Pd, aS, ao, Td, co, lo, _c, Gi, Ad, Ot, zi, cS, lS, uS, fS, dS, hS, Ec, pS, Od, ni, mS, gS, yS, $S, Rd, vS, _S;
class y6 {
  constructor(t = {}) {
    tt(this, L);
    /**
    Get the path to the config file.
    */
    he(this, "path");
    /**
    Dispatches a `change` event on every write of this instance, and when the `watch` option reports a change to the config file. `onDidChange()` and `onDidAnyChange()` listen on it, and you can also listen to it directly.
    */
    he(this, "events");
    tt(this, Dr);
    tt(this, us);
    tt(this, Pn);
    tt(this, Ce);
    // The entries of the `defaults` option in the order they are written, which every write fills in, so they are ordered once rather than on every write. An option set to `undefined` is the same as one that is not passed, so a key set to it is not among them, and what the store holds stands for it.
    tt(this, Tn);
    /**
    The mode the config file is given, with the process umask already applied to it. Absent when the caller gives no mode, which leaves the mode of a file the write creates to the kernel.
    */
    tt(this, pi);
    // A plain object would answer for the names `Object.prototype` has, such as `toString`, so `reset()` would read a function as the default.
    tt(this, Rt, Ht());
    tt(this, An);
    tt(this, ar, !1);
    // A watcher for the directory a file is in, keyed by the file. One watcher for a directory is told about the events of every file in it and answers for the name of one of them, so the config path and the file a link at it points at are each given one.
    tt(this, mi, /* @__PURE__ */ new Map());
    // The bytes the config file is last known to hold, which the watcher gives up on every change it sees, so a write of this store is the only change it does not report.
    tt(this, fs);
    tt(this, On);
    tt(this, Qr);
    // Whether a clearing of a damaged config file is in hand, which is the state a read made while the write that made it, the change it dispatched and the read that followed it are in flight finds, so that read reports the file rather than clearing it again.
    tt(this, ds, !1);
    // A text editor can save a file with a byte order mark, which is not part of the JSON. `JSON.parse` refuses it, while a JSON reader that takes a file is expected to skip it, so it is skipped here.
    tt(this, Rn, (t) => {
      const r = t.replace(/^\uFEFF/, "");
      try {
        return JSON.parse(r);
      } catch {
        throw new SyntaxError(`The config file \`${this.path}\` is not valid JSON.`);
      }
    });
    tt(this, qo, (t) => JSON.stringify(t, void 0, "	"));
    const r = H(this, L, uS).call(this, t);
    xe(this, Ce, r), xe(this, Tn, ev(r.defaults ?? {}, r.accessPropertiesByDotNotation)), H(this, L, fS).call(this, r), H(this, L, gS).call(this, r), this.events = new EventTarget(), xe(this, us, r.encryptionKey), xe(this, Pn, r.encryptionAlgorithm ?? W$);
    const n = t6(r.configFileMode);
    if (n !== void 0) {
      const i = Fe.umask();
      if (xe(this, pi, n & ~i), !(K(this, pi) & 256))
        throw new TypeError(`The \`configFileMode\` option must give the file a mode its owner can read, since a file its owner cannot read is not one the store that wrote it can read back. ${JSON.stringify(r.configFileMode)} leaves the file at mode \`0o${K(this, pi).toString(8)}\`, which has no owner read bit.`);
    }
    this.path = H(this, L, yS).call(this, r), H(this, L, vS).call(this, r), r.watch && H(this, L, oS).call(this);
  }
  get(t, r) {
    return Mi(t), H(this, L, Kr).call(this, H(this, L, zi).call(this), t, r);
  }
  set(t, r) {
    if (t === null || typeof t != "string" && typeof t != "object")
      throw new TypeError(`Expected \`key\` to be of type \`string\` or \`object\`, got ${t === null ? "null" : typeof t}`);
    if (typeof t != "object" && r === void 0)
      throw new TypeError("Use `delete()` to clear values");
    if (H(this, L, ao).call(this, t), typeof t == "object")
      for (const [i, s] of Object.entries(t))
        H(this, L, Gi).call(this, i), Js(i, s, K(this, L, Ot));
    else
      H(this, L, Gi).call(this, t), Js(t, r, K(this, L, Ot));
    const n = H(this, L, yr).call(this);
    if (typeof t == "object")
      for (const [i, s] of ev(t, K(this, Ce).accessPropertiesByDotNotation))
        H(this, L, _c).call(this, n, i, Mr(s));
    else
      H(this, L, _c).call(this, n, t, Mr(r));
    H(this, L, ri).call(this, n, !0);
  }
  has(t) {
    return Mi(t), H(this, L, Kr).call(this, H(this, L, zi).call(this), t, vt) !== vt;
  }
  appendToArray(t, r) {
    Mi(t), Js(t, r, K(this, L, Ot)), H(this, L, ao).call(this, t), H(this, L, Gi).call(this, t);
    const n = H(this, L, yr).call(this), i = H(this, L, Kr).call(this, n, t, []);
    if (!Array.isArray(i))
      throw new TypeError(`The key \`${t}\` is already set to a non-array value`);
    H(this, L, _c).call(this, n, t, [...i, Mr(r)]), H(this, L, ri).call(this, n, !0);
  }
  reset(...t) {
    for (const r of t)
      Mi(r), H(this, L, Gi).call(this, r);
    for (const r of t) {
      const n = H(this, L, Kr).call(this, K(this, Rt), r);
      $d(n) && this.set(r, n);
    }
  }
  delete(t) {
    Mi(t), H(this, L, ao).call(this, t), H(this, L, Gi).call(this, t);
    const r = H(this, L, yr).call(this);
    K(this, Ce).accessPropertiesByDotNotation ? m6(r, t) : delete r[t], H(this, L, ri).call(this, r, !0);
  }
  /**
      Delete all items.
  
      This resets known items to their default values, if defined by the `defaults` or `schema` option. The `default` values of the `schema` option are not used when `ajvOptions.useDefaults` is `false`.
      */
  clear() {
    this.store = Ht();
  }
  onDidChange(t, r) {
    if (Mi(t), typeof r != "function")
      throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof r}`);
    return H(this, L, wd).call(this, () => this.get(t), r);
  }
  /**
      Watches the whole config object, calling `callback` on any changes.
  
      A change noticed while the config file cannot be read, for example while another process is writing it, is not reported.
  
      `oldValue` and `newValue` will be the config object before and after the change, respectively. You must compare `oldValue` to `newValue` to find out what changed.
  
      @param callback - A callback function that is called on any changes.
      @returns A function that unsubscribes when called.
  
      @example
      ```
      const unsubscribe = config.onDidAnyChange(callback);
  
      unsubscribe();
      ```
      */
  onDidAnyChange(t) {
    if (typeof t != "function")
      throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof t}`);
    return H(this, L, wd).call(this, () => this.store, t);
  }
  /**
  Get the item count.
  */
  get size() {
    const t = H(this, L, zi).call(this);
    let r = 0;
    for (const n of Object.keys(t))
      $d(t[n]) && r++;
    return r;
  }
  /**
      Get all the config as an object or replace the current config with an object.
  
      @example
      ```
      console.log(config.store);
      //=> [Object: null prototype] {name: 'John', age: 30}
      ```
  
      Unlike `set()`, a whole-store write drops a function or a symbol, like `JSON.stringify` does, instead of throwing. A `bigint` still throws, unless you use a custom `serialize`.
  
      @example
      ```
      config.store = {
          hello: 'world'
      };
      ```
      */
  get store() {
    return H(this, L, zi).call(this);
  }
  set store(t) {
    H(this, L, ri).call(this, t, !1);
  }
  *[Symbol.iterator]() {
    yield* i6(H(this, L, zi).call(this));
  }
  /**
  Close the file watcher if one exists. This is useful in tests to prevent the process from hanging.
  */
  _closeWatcher() {
    var t;
    for (const r of K(this, mi).values())
      r.close();
    K(this, mi).clear(), K(this, On) && (ie.unwatchFile(this.path, K(this, On)), xe(this, On, void 0)), (t = K(this, Qr)) == null || t.cancel(), xe(this, Qr, void 0), xe(this, An, void 0);
  }
}
Dr = new WeakMap(), us = new WeakMap(), Pn = new WeakMap(), Ce = new WeakMap(), Tn = new WeakMap(), pi = new WeakMap(), Rt = new WeakMap(), An = new WeakMap(), ar = new WeakMap(), mi = new WeakMap(), fs = new WeakMap(), On = new WeakMap(), Qr = new WeakMap(), ds = new WeakMap(), L = new WeakSet(), /**
    Write the store to the config file.

    `isFromFile` says the value was read from the config file, so the bookkeeping it holds is the file's own, which is neither taken off it nor looked up in the file again. A write reads the file for itself, so that a change made by another process is not lost, and reading it once more only to bring back the bookkeeping it already has is a second parse of the whole file, and for an encrypted store a second key derivation, on every single write.
    */
ri = function(t, r) {
  if (H(this, L, so).call(this), t = yd(t), K(this, L, Ot) && typeof t.toJSON == "function") {
    const n = JSON.stringify(t);
    t = yd(n === void 0 ? void 0 : JSON.parse(n));
  }
  if (!r && !K(this, ar) && H(this, L, Td).call(this, t) && (t = $c(t), H(this, L, vc).call(this, t)), !r && !jn(t, Qt))
    try {
      const n = H(this, L, Ad).call(this);
      jn(n, Qt) && (t = $c(t), Zn(t, Qt, n[Qt]));
    } catch {
    }
  t = H(this, L, ni).call(this, t), !K(this, ar) && K(this, Dr) && (r || (t = J$(t)), H(this, L, Hi).call(this, t)), !r && K(this, L, Ot) && o6(t), H(this, L, oo).call(this, t), this.events.dispatchEvent(new Event("change"));
}, /**
    The item a store holds under a key, or `fallback` where it holds none. A key is read the way the mode writes it: as the path it names with dot notation, and as the key itself without it, which is also how the defaults a key is reset to are recorded.

    An own key can hold `undefined`, which a custom deserializer can hand back where JSON cannot, and that counts as missing in both modes.
    */
Kr = function(t, r, n) {
  if (K(this, Ce).accessPropertiesByDotNotation)
    return _n(t, r, n);
  const i = t[r];
  return i === void 0 ? n : i;
}, /**
    The store a read of the config file makes, which is a store the `defaults` option and the `default`s of its schema make where there is no file to read.

    A read made while a clearing is in hand does not clear the file again, whichever method made it, since the write of the cleared store can leave it as unreadable as the read that cleared it found it, which is what a `serialize` of the caller's that a `deserialize` does not read back does. Clearing it again would be a store that is written and cleared over and over until the stack runs out, so the read reports what it cannot read instead.
    */
yr = function(t = !0) {
  var n;
  let r;
  try {
    const i = n6(H(this, L, Ad).call(this));
    return r = i, t && !K(this, ar) && H(this, L, Hi).call(this, i), i;
  } catch (i) {
    if ((i == null ? void 0 : i.code) === "ENOENT") {
      if (H(this, L, so).call(this), !t || K(this, ar))
        return Ht();
      const s = H(this, L, ni).call(this, Ht());
      return (n = K(this, Dr)) == null || n.call(this, s), s;
    }
    if (K(this, Ce).clearInvalidConfig && !K(this, ds) && (i instanceof Af || i instanceof tc || (i == null ? void 0 : i.name) === "SyntaxError"))
      return H(this, L, lS).call(this, r);
    throw i;
  }
}, /**
The store as the user sees it. The keys this module keeps for its own bookkeeping are removed, so they never reach the public API.
*/
_d = function() {
  const t = H(this, L, yr).call(this);
  return H(this, L, vc).call(this, t), t;
}, /**
Remove the keys this module reserves for its own bookkeeping and return them, so the schema validator and the public API never see them. The passed store is changed in place, and every caller passes an object.
*/
vc = function(t) {
  const r = Ht();
  for (const n of Object.keys(t))
    H(this, L, co).call(this, n) && (r[n] = t[n], delete t[n]);
  return r;
}, /**
The plaintext of an encrypted config file. Only the legacy key salt is tried when `legacySaltOnly` is set, which `#readConfigFile()` uses for its second attempt.
*/
Ed = function(t, r, n = !1) {
  const i = K(this, Pn);
  if (t[16] !== X$) {
    if (i === "aes-256-cbc")
      return Za(t);
    throw new tc("Failed to decrypt config data.");
  }
  const s = t.slice(0, 16);
  let o = t.slice(17), a;
  if (i === "aes-256-gcm") {
    const u = o.length - 16;
    if (u < 0)
      throw new tc("Failed to decrypt config data.");
    a = o.slice(u), o = o.slice(0, u);
  }
  const c = n ? [s.toString()] : [s, s.toString()];
  for (const u of c)
    try {
      const l = qs.pbkdf2Sync(r, u, 1e4, 32, "sha512"), f = qs.createDecipheriv(i, l, s);
      return a && f.setAuthTag(a), Za(Pf([f.update(o), f.final()]));
    } catch {
    }
  if (i === "aes-256-cbc")
    return Za(t);
  throw new tc("Failed to decrypt config data.");
}, wd = function(t, r) {
  let n;
  try {
    n = t();
  } catch {
  }
  const i = () => {
    let s;
    try {
      s = t();
    } catch {
      return;
    }
    const o = n;
    zl(s, o) || (n = s, r.call(this, s, o));
  };
  return this.events.addEventListener("change", i), () => {
    this.events.removeEventListener("change", i);
  };
}, Rn = new WeakMap(), qo = new WeakMap(), Hi = function(t) {
  if (!K(this, Dr))
    return;
  const r = H(this, L, vc).call(this, t), n = K(this, Dr).call(this, t), { errors: i } = K(this, Dr);
  if (Object.assign(t, r), n || !i)
    return;
  const s = i.map((o) => `\`${c6(o)}\` ${o.message ?? ""}`);
  throw new Af("Config schema violation: " + s.join("; "));
}, so = function() {
  ie.mkdirSync(ue.dirname(this.path), { recursive: !0 });
}, oo = function(t) {
  xe(this, An, void 0);
  const r = K(this, qo).call(this, t);
  if (typeof r != "string" && !(r instanceof Uint8Array))
    throw new TypeError(`The \`serialize\` option must return a string or a \`Uint8Array\`, got ${r === null ? "null" : typeof r}`);
  let n = r;
  const i = K(this, us);
  if (i) {
    const s = qs.randomBytes(16), o = qs.pbkdf2Sync(i, s, 1e4, 32, "sha512"), a = qs.createCipheriv(K(this, Pn), o, s), c = Pf([a.update(n), a.final()]), u = [s, Uint8Array.of(X$), c];
    K(this, Pn) === "aes-256-gcm" && u.push(a.getAuthTag()), n = Pf(u);
  }
  H(this, L, bd).call(this, n, K(this, pi)), K(this, Ce).watch && xe(this, fs, n);
}, /**
Write the given bytes to the config file, atomically where the platform allows it. A `mode` is given to the file, and without one a file that is already there keeps the mode it has.
*/
bd = function(t, r) {
  if (Fe.env.SNAP)
    H(this, L, Sd).call(this, t, r);
  else
    try {
      xE(io(this.path), t, { mode: r });
    } catch (n) {
      if ((n == null ? void 0 : n.code) !== "EXDEV")
        throw n;
      H(this, L, Sd).call(this, t, r);
    }
}, /**
    Write the store without the temporary file and the rename, which the Snap workaround and the `EXDEV` fallback do.

    The write gives the mode to a file it creates, where the kernel reduces it, and leaves the mode of a file that is already there alone. A mode the caller gives is set on the second as well, since the option names the mode the file is given.
    */
Sd = function(t, r) {
  var o;
  ie.mkdirSync(ue.dirname(io(this.path)), { recursive: !0 });
  const n = (o = ie.statSync(this.path, { throwIfNoEntry: !1 })) == null ? void 0 : o.mode, i = n !== void 0 && (n & 128) === 0;
  i && ie.chmodSync(this.path, n | 128);
  let s = !1;
  try {
    ie.writeFileSync(this.path, t, { mode: r }), s = !0;
  } finally {
    ie.existsSync(this.path) && (s && r !== void 0 ? ie.chmodSync(this.path, r) : i && ie.chmodSync(this.path, n));
  }
}, oS = function() {
  H(this, L, so).call(this), ie.existsSync(this.path) || H(this, L, oo).call(this, Ht());
  const t = () => {
    xe(this, An, void 0);
    const r = K(this, fs);
    xe(this, fs, void 0), !(r !== void 0 && H(this, L, cS).call(this, r)) && this.events.dispatchEvent(new Event("change"));
  };
  if (Fe.platform === "win32" || Fe.platform === "darwin") {
    xe(this, Qr, S$(t, { wait: 100 })), H(this, L, Pd).call(this, io(this.path)), H(this, L, Pd).call(this, this.path);
    return;
  }
  xe(this, Qr, S$(t, { wait: 1e3 })), xe(this, On, () => {
    var r;
    (r = K(this, Qr)) == null || r.call(this);
  }), ie.watchFile(this.path, { persistent: !1, interval: 500 }, K(this, On));
}, /**
    Watch the directory one of the files the config is read from is in, so that a change to either of them is reported however the file itself was written. A file that already has a watcher is left as it is, since one watcher for a directory is told about the events of every file in it and answers for the name of only one of them.

    The name the watcher reports is compared as the bytes it stands for rather than as text, since a name holding half of a surrogate pair is written to the file system as a replacement character and read back as one, so the string that comes back is not the string the file was written under and every change to the file is then taken for a change to a file beside it.

    A name that is not the bytes the path was written with is still a name the file system may be holding this file under, since a volume is free to spell a name with a case and a form of its own, so the file system is asked whether the two are one file.
    */
Pd = function(t) {
  if (K(this, mi).has(t))
    return;
  const r = ue.dirname(t), n = Gl.from(ue.basename(t));
  ie.mkdirSync(r, { recursive: !0 }), K(this, mi).set(t, ie.watch(r, { persistent: !1, encoding: "buffer" }, (i, s) => {
    var o;
    s && !s.equals(n) && !f6(ue.join(r, s.toString("utf8")), t) || (o = K(this, Qr)) == null || o.call(this);
  }));
}, /**
Run the steps the store has not run yet. `storedData` is the store as the file holds it, bookkeeping included, which the caller has just read.
*/
aS = function(t, r, n, i) {
  const s = _n(i, xi), o = _n(i, Y$), a = new Set(Array.isArray(o) ? o.filter((v) => typeof v == "string") : []), c = s === void 0 || ws(s) ? void 0 : s, u = Object.keys(t).filter((v) => h6(v, c, r) && !p6(v, r, a)).map((v) => ({ version: v, toVersion: d6(v, r) })).sort((v, g) => ur.compare(v.toVersion, g.toVersion)), l = u.map(({ toVersion: v }) => v);
  let f = c ?? "0.0.0", h = i;
  for (const { version: v, toVersion: g } of u) {
    let y;
    try {
      n && n(this, {
        fromVersion: f,
        toVersion: g,
        finalVersion: r,
        // A copy, since the context is the hook's own and a hook that changes the list it is given is not telling the step after it something the pass does not run, the same way a change it makes to `fromVersion` or `toVersion` is not one.
        versions: [...l]
      });
      const m = t[v];
      if (m == null || m(this), f = g, ws(v))
        a.add(sS(v, r)), y = H(this, L, lo).call(this, Y$, [...a], H(this, L, yr).call(this));
      else {
        const E = H(this, L, yr).call(this), O = _n(E, xi);
        y = tv(v, O) ? H(this, L, lo).call(this, xi, v, E) : E;
      }
      h = y;
    } catch (m) {
      H(this, L, ri).call(this, h, !0);
      const E = m instanceof Error ? m.message : String(m);
      throw new Error(`Something went wrong during the migration! Changes applied to the store until this failed migration will be restored. ${E}`);
    }
  }
  const p = u.length > 0 ? H(this, L, yr).call(this) : i;
  tv(r, _n(p, xi)) && H(this, L, lo).call(this, xi, r, p);
}, ao = function(t) {
  if (H(this, L, Td).call(this, t))
    throw new TypeError(`Please don't use the ${Qt} key, as it's used to manage this module internal operations.`);
}, Td = function(t) {
  return typeof t == "string" ? H(this, L, co).call(this, t) : !t || typeof t != "object" ? !1 : Object.keys(t).some((r) => H(this, L, co).call(this, r));
}, /**
Whether a key that is passed to `set()` or `delete()` reaches the key this module keeps its bookkeeping under, which both refuse, and whether a key of the store is that bookkeeping itself, which `#detachReservedKeys()` takes out of the caller's view. `dot-prop` normalizes a dot-notation key before it writes, so a key such as `\__internal__` or `__internal__[0]` reaches it as well. Without dot notation the key is used as it is, so only the exact key is the module's own there, and a literal `__internal__.foo` is the caller's data.
*/
co = function(t) {
  var i;
  if (!K(this, Ce).accessPropertiesByDotNotation || !t.includes(".") && !t.includes("[") && !t.includes("]") && !t.includes("\\"))
    return t === Qt;
  const r = Jr(t);
  if (r === void 0)
    return !1;
  const [n] = r;
  return n === Qt || ((i = Jr(String(n))) == null ? void 0 : i[0]) === Qt;
}, /**
    Write a key of the module's own bookkeeping into a store the caller has read, and put that store in the file. The store is taken as an argument so that a caller which has already read the file does not read it again only to write back what it has. The store it returns is the one the write was given, which is what the file holds afterwards except where the `defaults` option filled a key into it and the write filled that into a copy instead.

    A file can hold anything under the key this module reserves for itself, and an array along the path of a bookkeeping key cannot hold the key. Such a value is no bookkeeping at all, since it holds neither the `migrations` nor the `version` to read it out of, so it is taken away first rather than refusing every write for the rest of the life of the file.
    */
lo = function(t, r, n) {
  return g6(n, UE(t)), Zn(n, t, r), H(this, L, ri).call(this, n, !0), n;
}, /**
Write one key into a store the caller has already read and is going to write back. It is what `set()` and `appendToArray()` both write through, so that the array an append reads and the one it writes are the same store rather than two reads of a file that another process can change in between.
*/
_c = function(t, r, n) {
  if (K(this, Ce).accessPropertiesByDotNotation) {
    Zn(t, r, n);
    return;
  }
  t[r] = n;
}, /**
Refuse a key the path parser cannot read, which is a question about the key and not about the store, so `set()` asks it before the file is read rather than leaving it to the write below, which has already read a file that a read may have cleared. `reset()`, `delete()` and `appendToArray()` ask the same question the same way, for the same reason. Without dot notation no key is read as a path, so there is no path for the parser to refuse.
*/
Gi = function(t) {
  K(this, Ce).accessPropertiesByDotNotation && la(t);
}, /**
The store as it is held in the config file. A wrong key salt does not always throw, since the cipher can also decrypt to data with valid padding, so a plaintext that does not deserialize is tried again with the legacy key salt.
*/
Ad = function() {
  const t = K(this, us);
  if (!t)
    return K(this, Rn).call(this, ie.readFileSync(this.path, "utf8"));
  const r = ie.readFileSync(this.path), n = H(this, L, Ed).call(this, r, t);
  try {
    return K(this, Rn).call(this, n);
  } catch (i) {
    try {
      return K(this, Rn).call(this, H(this, L, Ed).call(this, r, t, !0));
    } catch {
      if (K(this, Pn) === "aes-256-cbc")
        try {
          return K(this, Rn).call(this, Za(r));
        } catch {
        }
      throw i;
    }
  }
}, Ot = function() {
  return !K(this, Ce).serialize;
}, /**
The store the reads answer from, which is the cache itself where the `cache` option keeps one. The cache is frozen, so a caller that changes what it was handed is told so rather than changing the cache, which every later read would then be wrong about. Freezing it once costs about what one read of the file does, where a copy on every read would cost that on every read.
*/
zi = function() {
  return K(this, Ce).cache ? (K(this, An) ?? xe(this, An, nS(H(this, L, _d).call(this))), K(this, An)) : H(this, L, _d).call(this);
}, /**
Whether the config file still holds the given bytes, which is what a write of this store put in it and already dispatched a change for.
*/
cS = function(t) {
  try {
    const r = ie.readFileSync(this.path);
    return r.length === Gl.byteLength(t) && r.equals(Gl.from(t));
  } catch {
    return !1;
  }
}, /**
An empty store, written over a file that is damaged, so the damage is not read as an empty store again on every read and the file is left as a store. Nothing is written from a migration, where the file is what the migrations repair.
*/
lS = function(t) {
  var i;
  const r = H(this, L, ni).call(this, Ht());
  K(this, ar) ? (i = K(this, Dr)) == null || i.call(this, r) : H(this, L, Hi).call(this, r);
  const n = t == null ? void 0 : t[Qt];
  if (n !== void 0 && (r[Qt] = n), !K(this, ar)) {
    H(this, L, so).call(this), xe(this, ds, !0);
    try {
      return H(this, L, oo).call(this, r), this.events.dispatchEvent(new Event("change")), H(this, L, yr).call(this);
    } finally {
      xe(this, ds, !1);
    }
  }
  return r;
}, uS = function(t) {
  const r = rc(t), n = {
    ...r,
    configName: r.configName ?? "config",
    fileExtension: r.fileExtension ?? "json",
    projectSuffix: r.projectSuffix ?? "nodejs",
    clearInvalidConfig: r.clearInvalidConfig ?? !1,
    accessPropertiesByDotNotation: r.accessPropertiesByDotNotation ?? !0
  };
  if (n.defaults !== void 0 && n.defaults !== null) {
    const i = Object.entries(rc(n.defaults));
    for (const [s, o] of i)
      Js(s, o, !n.serialize);
    n.defaults = Object.fromEntries(i.map(([s, o]) => [s, Wr(o, !n.serialize)]));
  }
  if (n.encryptionAlgorithm ?? (n.encryptionAlgorithm = W$), !K$.has(n.encryptionAlgorithm))
    throw new TypeError(`The \`encryptionAlgorithm\` option must be one of: ${[...K$].join(", ")}`);
  if ("encryptionKey" in n && n.encryptionKey !== null && !n.encryptionKey)
    throw new TypeError("The `encryptionKey` option must not be empty, since an empty key leaves the store in plain text.");
  if (r6(n.migrations), !n.cwd) {
    if (!n.projectName)
      throw new Error("Please specify the `projectName` option.");
    n.cwd = KF(n.projectName, { suffix: n.projectSuffix }).config;
  }
  return n;
}, fS = function(t) {
  var a;
  if (Tf("schema", t.schema), Tf("rootSchema", t.rootSchema), Tf("ajvOptions", t.ajvOptions), !(t.schema ?? t.ajvOptions ?? t.rootSchema)) {
    H(this, L, Od).call(this, t);
    return;
  }
  if (t.rootSchema && "properties" in t.rootSchema)
    throw new TypeError("The `rootSchema` option must not contain a `properties` key. Use the `schema` option for properties.");
  const r = (a = t.rootSchema) == null ? void 0 : a.type;
  if (r !== void 0 && !(Array.isArray(r) ? r : [r]).includes("object"))
    throw new TypeError(`The \`rootSchema\` option must not name a \`type\` other than \`object\`, since a store is always an object, got \`${JSON.stringify(r)}\`.`);
  const n = rc(t.ajvOptions ?? {}), i = N9.default, s = new gV.Ajv2020({
    allErrors: !0,
    useDefaults: !0,
    ...n
  });
  i(s), H(this, L, Ec).call(this, t.schema, "", n.useDefaults !== !1), H(this, L, Od).call(this, t), H(this, L, Ec).call(this, t.schema, "", n.useDefaults !== !1);
  const o = {
    ...t.rootSchema,
    type: "object",
    properties: H(this, L, hS).call(this, t.schema)
  };
  xe(this, Dr, s.compile(o));
}, /**
The keys along a `defaults` path, named in the `properties` of the schema so a rule that covers the keys the schema does not know does not take the path for one of them. Naming a key says nothing about the value it holds, which is what keeps a store that holds something else there from being reported over a default the store could not write, and only the keys on the way to the one the path names are named, since those are the ones such a rule would take. The path is filled in by the `defaults` option and not by the validator, so none of the keys on the way is given a `default`, and a key the schema already names keeps what it says about it. The last key is given the value the option gives it as its `default`, so a `default` the schema gives it does not win where the validator fills one in. A key a rule of the level says what the value under it has to be is left to that rule instead, which checks it the way it checks a `set()` of the same value.
*/
dS = function(t, r, n, i) {
  for (const [s, o] of n.entries()) {
    const a = String(o);
    if (r[a] === void 0) {
      if (Z$(t, a))
        return;
      r[a] = !0;
    }
    let c = r[a];
    if (s === n.length - 1) {
      c !== !1 && (r[a] = c === !0 ? { default: i } : { ...c, default: i });
      return;
    }
    if (typeof c != "object" || c === null)
      return;
    if (c.default !== void 0) {
      const v = Of(n.slice(0, s + 1));
      c = { ...c, default: Wr(H(this, L, Kr).call(this, K(this, Rt), v), K(this, L, Ot)) }, r[a] = c;
    }
    const u = typeof c.properties == "object" && c.properties !== null && !Array.isArray(c.properties) ? c.properties : void 0, { additionalProperties: l, unevaluatedProperties: f } = c;
    if (u === void 0 && !(l === !1 || f === !1))
      return;
    const p = Object.assign(Ht(), u);
    t = { ...c, properties: p }, r[a] = t, r = p;
  }
}, /**
    The `properties` of the schema, where the `default` of a key the `defaults` option covers is the value the option gives it.

    The option overwrites the `default` of the schema, and the validator inserts that default for a key the store does not hold, which happens before the option is merged in. The option's value is what it inserts instead, so that key reads as the option says. The default is given a value rather than taken away, since the validator applies it before it checks a rule the default satisfies, such as `required`.
    */
hS = function(t) {
  if (!K(this, Ce).defaults)
    return t ?? void 0;
  const r = rc(t ?? {});
  for (const [n, i] of K(this, Tn)) {
    const s = K(this, Ce).accessPropertiesByDotNotation ? Jr(n) : [n];
    if (s === void 0)
      continue;
    if (K(this, Ce).accessPropertiesByDotNotation && s.length > 1) {
      H(this, L, dS).call(this, K(this, Ce).rootSchema, r, s, i);
      continue;
    }
    const o = K(this, Ce).accessPropertiesByDotNotation ? String(s[0]) : n;
    if (r[o] === !1 || r[o] === void 0 && Z$(K(this, Ce).rootSchema, o))
      continue;
    const a = r[o];
    r[o] = a === !0 || a === void 0 ? { default: i } : { ...a, default: i };
  }
  return r;
}, /**
    The `default` of every key of the schema, which is what a `reset()` or a `clear()` writes back for it.

    With dot notation the properties below the root are known by the path to them, so a `default` that sits below the root is captured under that path and a reset of it restores the value, the same as for a `default` at the root. An optional object omitted from a parent default must have a default of its own for its descendants to be captured. Without dot notation a key below the root has no key of its own to be reset through, so only the root is looked at.
    */
Ec = function(t, r, n) {
  var o;
  const i = r === "" ? vt : H(this, L, Kr).call(this, K(this, Rt), r, vt), s = Object.entries(t ?? {});
  for (const [a, c] of s) {
    if (!c || typeof c != "object")
      continue;
    const u = r === "" ? a : `${r}.${Of([a])}`;
    if (r === "" && H(this, L, co).call(this, a))
      throw new TypeError(`The \`schema\` option must not contain the key \`${u}\`, which is the one this module keeps its bookkeeping under.`);
    if (K(this, Ce).accessPropertiesByDotNotation) {
      const g = r === "" ? l6(a) : Jr(u) === void 0 ? vd : void 0;
      if (g !== void 0)
        throw new TypeError(`The \`schema\` option must not contain the key \`${u}\`, ${g}`);
    }
    const { default: l, properties: f } = c;
    Object.hasOwn(c, "default") && l !== void 0 && ((o = K(this, Ce).ajvOptions) == null ? void 0 : o.useDefaults) !== !1 && (Js(u, l, K(this, L, Ot)), n && H(this, L, pS).call(this, u, l));
    const p = H(this, L, Kr).call(this, K(this, Rt), u, vt), v = p === vt || typeof p == "object" && p !== null;
    if (K(this, Ce).accessPropertiesByDotNotation && typeof f == "object" && f !== null && !Array.isArray(f)) {
      const g = n && v && (i === vt || p !== vt);
      H(this, L, Ec).call(this, f, u, g);
    }
  }
}, /**
    A `default` of the schema stored under the key the item is known by.

    With dot notation the key names a path, and a path write below it, from a `defaults` key such as `a.b`, merges into an object stored here, so an object is stored as its own copy and the write cannot reach into the schema the caller gave.
    */
pS = function(t, r) {
  if (H(this, L, Kr).call(this, K(this, Rt), t, vt) === vt) {
    if (!K(this, Ce).accessPropertiesByDotNotation) {
      K(this, Rt)[t] = Wr(r, K(this, L, Ot));
      return;
    }
    nc(K(this, Rt), t) === void 0 && Zn(K(this, Rt), t, Wr(r, K(this, L, Ot)), !0);
  }
}, Od = function(t) {
  if (t.defaults) {
    if (H(this, L, ao).call(this, t.defaults), K(this, Ce).accessPropertiesByDotNotation) {
      for (const [r, n] of K(this, Tn)) {
        if (Jr(r) === void 0)
          throw new TypeError(`The \`defaults\` option cannot hold the key \`${r}\`, ${vd}`);
        nc(K(this, Rt), r) === void 0 && Zn(K(this, Rt), r, Wr(n, K(this, L, Ot)));
      }
      return;
    }
    Object.assign(K(this, Rt), Object.fromEntries(K(this, Tn).map(([r, n]) => [r, Wr(n, K(this, L, Ot))])));
  }
}, /**
    A copy of the given value with the `defaults` option applied for the keys it covers that the value does not hold, which is what a store that is written whole looks like.

    With dot notation the key of a default names a path, so it is looked for and written the way `get()` and `set()` take it. The copy is only made when a default is filled in, and it keeps the prototype of the value, since `JSON.stringify` uses a `toJSON` the value inherits from it. The given value is never changed, but it is returned as it is when no default is filled in, so a caller that validates the result, which writes into it, and still needs the original passes a copy in.
    */
ni = function(t) {
  const r = K(this, Ce).accessPropertiesByDotNotation;
  let n;
  for (const [i, s] of K(this, Tn)) {
    if (!(r ? _n(t, i, vt) === vt : !jn(t, i) || t[i] === void 0))
      continue;
    const a = n ?? t;
    if (r) {
      if (nc(a, i) !== void 0 || (n ?? (n = J$(t)), !H(this, L, mS).call(this, n, i)))
        continue;
      Zn(n, i, Wr(s, K(this, L, Ot)));
    } else
      n ?? (n = $c(t)), Object.defineProperty(n, i, {
        value: Wr(s, K(this, L, Ot)),
        writable: !0,
        enumerable: !0,
        configurable: !0
      });
  }
  return n ?? t;
}, /**
    Prepare the given store for a `defaults` key, and say whether the key can be written into it.

    A path below a key the schema gives a `default` to is written into that default, since the validator skips a key the store already holds and would leave the rest of the default out. The rest of the path is asked of that default on its own, rather than the default being written in first, so a path the default cannot take leaves the store exactly as it was. During migrations, only the `defaults` option is applied, since schema defaults are added after the migrations have run.
    */
mS = function(t, r) {
  if (K(this, ar))
    return !0;
  const n = Jr(r) ?? [];
  for (const [i, s] of n.entries()) {
    if (i === 0)
      continue;
    const o = Of(n.slice(0, i));
    if (_n(t, o, vt) !== vt)
      continue;
    const a = _n(K(this, Rt), o, vt);
    if (a === vt)
      continue;
    const c = Wr(a, K(this, L, Ot));
    return c === null || typeof c != "object" || nc(c, r, i) !== void 0 ? !1 : (Zn(t, o, c), !0);
  }
  return !0;
}, gS = function(t) {
  t.serialize && xe(this, qo, t.serialize), t.deserialize && xe(this, Rn, t.deserialize);
}, yS = function(t) {
  const r = ue.resolve(t.cwd), n = typeof t.fileExtension == "string" ? t.fileExtension.replace(/^\.+/, "") : "", i = n === "" ? "" : `.${n}`, s = `${t.configName ?? "config"}${i}`, o = ue.resolve(r, s);
  if (s.includes("\0"))
    throw new TypeError(`The \`configName\` and \`fileExtension\` options must not hold a NUL byte, got \`${s.replaceAll("\0", String.raw`\0`)}\`.`);
  const a = ue.relative(r, o);
  if (a === "" || a === ".." || a.startsWith(`..${ue.sep}`) || ue.isAbsolute(a))
    throw new TypeError(`The \`configName\` and \`fileExtension\` options must name a file inside \`cwd\`, got \`${s}\`, which resolves to \`${o}\`.`);
  return o;
}, /**
What the config file holds, so it can be put back after a construction that cannot finish. `'absent'` is a file that does not exist yet, and `undefined` is one that cannot be read, which is left alone rather than replaced with something else.
*/
$S = function() {
  try {
    return ie.readFileSync(this.path);
  } catch {
    return ie.existsSync(this.path) ? void 0 : "absent";
  }
}, /**
The config file put back to the state `#snapshotFile()` found it in.
*/
Rd = function(t) {
  if (t === "absent") {
    ie.rmSync(io(this.path), { force: !0 });
    return;
  }
  t !== void 0 && H(this, L, bd).call(this, t, void 0);
}, vS = function(t) {
  const r = t.migrations ? H(this, L, $S).call(this) : void 0;
  H(this, L, _S).call(this, t);
  const n = H(this, L, yr).call(this, !1), i = H(this, L, ni).call(this, Mr(n));
  try {
    H(this, L, Hi).call(this, i);
  } catch (s) {
    if (!t.clearInvalidConfig || !(s instanceof Af))
      throw H(this, L, Rd).call(this, r), s;
    try {
      const o = H(this, L, ni).call(this, Ht());
      H(this, L, Hi).call(this, o), this.store = o;
    } catch (o) {
      throw H(this, L, Rd).call(this, r), o;
    }
    return;
  }
  zl(n, i) || (this.store = n);
}, _S = function(t) {
  const { migrations: r, projectVersion: n } = t;
  if (r) {
    if (!n)
      throw new Error("Please specify the `projectVersion` option.");
    if (ur.valid(n) === null)
      throw new Error(`The \`projectVersion\` option must be a valid semantic version, got \`${n}\``);
    xe(this, ar, !0);
    try {
      const i = !ie.existsSync(this.path), s = H(this, L, yr).call(this), o = H(this, L, ni).call(this, s);
      if (i) {
        H(this, L, lo).call(this, xi, n, o);
        return;
      }
      zl(s, o) || H(this, L, oo).call(this, o), H(this, L, aS).call(this, r, n, t.beforeEachMigration, o);
    } finally {
      xe(this, ar, !1);
    }
  }
};
const { app: wc, ipcMain: Nd, shell: $6 } = Vr;
let rv = !1;
const nv = () => {
  if (!Nd || !wc)
    throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
  const e = {
    defaultCwd: wc.getPath("userData"),
    appVersion: wc.getVersion()
  };
  return rv || (Nd.on("electron-store-get-data", (t) => {
    t.returnValue = e;
  }), rv = !0), e;
};
class v6 extends y6 {
  static initRenderer() {
    nv();
  }
  constructor(t) {
    let r, n;
    if (Fe.type === "renderer") {
      const i = Vr.ipcRenderer.sendSync("electron-store-get-data");
      if (!i)
        throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
      ({ defaultCwd: r, appVersion: n } = i);
    } else if (Nd && wc)
      ({ defaultCwd: r, appVersion: n } = nv());
    else if (!(t != null && t.cwd) || !ue.isAbsolute(t.cwd))
      throw new Error("Electron Store: You can only use this module from the Electron main process or the renderer process, unless you pass an absolute `cwd`.");
    t = {
      name: "config",
      ...t
    }, t.projectVersion || (t.projectVersion = n), t.cwd ? t.cwd = ue.isAbsolute(t.cwd) ? t.cwd : ue.join(r, t.cwd) : t.cwd = r, t.configName = t.name, delete t.name, super(t);
  }
  async openInEditor() {
    const t = await $6.openPath(this.path);
    if (t)
      throw new Error(t);
  }
}
const _t = new v6({
  name: "grader-storage",
  defaults: {
    sessions: [],
    terms: [],
    classes: [],
    students: []
  }
});
class _6 {
  createSession(t) {
    const r = _t.get("sessions"), n = _t.get("terms"), i = _t.get("classes"), s = {
      id: crypto.randomUUID(),
      name: t,
      createdAt: Date.now()
    };
    return r.push(s), MF.forEach((o) => {
      const a = {
        id: crypto.randomUUID(),
        sessionId: s.id,
        name: o.name
      };
      n.push(a), LE.forEach((c) => {
        i.push({
          id: crypto.randomUUID(),
          classId: c.id,
          termId: a.id,
          sessionId: s.id,
          name: c.name
        });
      });
    }), _t.set("sessions", r), _t.set("terms", n), _t.set("classes", i), s;
  }
  createTerm() {
  }
  createClass() {
  }
  createStudent(t) {
    const r = _t.get("classes"), n = _t.get("students"), i = r.find((o) => o.id === t.classId);
    if (!i)
      throw new Error(`Class not found: ${t.classId}`);
    const s = {
      ...t,
      id: crypto.randomUUID(),
      subjects: xF.filter((o) => o.eligibleClasses.includes(i.classId)).map((o) => ({
        ...o,
        id: crypto.randomUUID(),
        isOffering: !0,
        firstCAScore: 0,
        secondCAScore: 0,
        examScore: 0
      }))
    };
    return n.push(s), _t.set("classes", r), _t.set("students", n), s;
  }
  updateStudentSubjects(t, r) {
    const n = _t.get("students"), i = n.find((a) => a.id === t);
    if (!i)
      throw new Error(`Student not found: ${t}`);
    const s = new Map(r.map((a) => [a.id, a])), o = (a, c) => Number.isFinite(a) ? Math.min(c, Math.max(0, a)) : 0;
    return i.subjects = i.subjects.map((a) => {
      const c = s.get(a.id);
      return c ? {
        ...a,
        isOffering: !!c.isOffering,
        firstCAScore: o(c.firstCAScore, nf.firstCA),
        secondCAScore: o(c.secondCAScore, nf.secondCA),
        examScore: o(c.examScore, nf.exam)
      } : a;
    }), _t.set("students", n), i;
  }
  registerIPC() {
    Cr.handle("sessions:create", async (t, { name: r }) => this.createSession(r)), Cr.handle("sessions:get", (t) => _t.get("sessions")), Cr.handle("terms:get", (t, { sessionId: r }) => _t.get("terms").filter((n) => n.sessionId === r)), Cr.handle("classes:get", (t, { termId: r }) => _t.get("classes").filter((n) => n.termId === r)), Cr.handle("students:get", (t, { classId: r }) => _t.get("students").filter((n) => n.classId === r)), Cr.handle("students:create", async (t, r) => this.createStudent(r)), Cr.handle(
      "students:update-subjects",
      async (t, { studentId: r, subjects: n }) => this.updateStudentSubjects(r, n)
    );
  }
}
const E6 = new _6(), w6 = ue.dirname(iv(import.meta.url));
process.env.APP_ROOT = ue.join(w6, "..");
const Id = process.env.VITE_DEV_SERVER_URL, e5 = ue.join(process.env.APP_ROOT, "dist-electron"), ES = ue.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = Id ? ue.join(process.env.APP_ROOT, "public") : ES;
hs.on("window-all-closed", () => {
  process.platform !== "darwin" && hs.quit();
});
hs.on("activate", () => {
  Rf.getAllWindows().length === 0 && Xr.createWindow("main");
});
hs.whenReady().then(() => {
  UF.registerIPC(), Xr.registerIPC(), E6.registerIPC(), Xr.createWindow("splash");
});
export {
  e5 as MAIN_DIST,
  ES as RENDERER_DIST,
  Id as VITE_DEV_SERVER_URL
};
