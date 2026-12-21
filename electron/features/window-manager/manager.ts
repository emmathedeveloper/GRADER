import { AppWindowConfigMap, SupportedAppWindows } from "@shared/types"
import { BrowserWindow, app, ipcMain } from "electron"
import { VITE_DEV_SERVER_URL, RENDERER_DIST } from "../../main"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const icon = () => path.join(app.getAppPath(), 'build/icons/win/icon.ico');

const preload = path.join(__dirname, "preload.mjs");

export default class WindowManager {

    windowConfigs: AppWindowConfigMap

    constructor(windowConfigs: AppWindowConfigMap) {
        this.windowConfigs = windowConfigs
    }

    createWindow(name: SupportedAppWindows) {

        const win = this.makeWindow(this.windowConfigs[name].options)

        this.loadView(win, name)

        this.windowConfigs[name].afterCreate?.(win, this.windowConfigs)

        this.windowConfigs[name].window = win

        win.on("closed", () => {
            this.windowConfigs[name].window = null
        });
    }


    loadView(
        win: BrowserWindow,
        view: SupportedAppWindows,
        query: Record<string, string> = {},
    ) {
        const search = new URLSearchParams({ view, ...query }).toString();

        if (VITE_DEV_SERVER_URL) {
            win.loadURL(`${VITE_DEV_SERVER_URL}?${search}`);
        } else {
            win.loadFile(path.join(RENDERER_DIST, "index.html"), {
                query: { view, ...query },
            });
        }
    }

    makeWindow(
        options: Electron.BrowserWindowConstructorOptions,
    ): BrowserWindow {

        const isDevPlan = !app.isPackaged
        // const isDevPlan = true

        const win = new BrowserWindow({
            autoHideMenuBar: true,
            ...(app.isPackaged ? {} : { icon: icon() }),
            ...options,
            webPreferences: {
                preload,
                devTools: isDevPlan,
                ...options.webPreferences,
                ...(isDevPlan ? {} : { devTools: false }),
            },
        });

        win.webContents.on('before-input-event', (event, input) => {
            if (input.control && input.shift && input.key.toLowerCase() === 'i' && isDevPlan) {
                win.webContents.toggleDevTools();
                event.preventDefault();
            }

            if (input.control && input.shift && input.key.toLowerCase() === 'r' && isDevPlan) {
                win.webContents.reload();
                event.preventDefault();
            }
        });

        return win
    }

    static maximizeAndShow(win: BrowserWindow) {
        win.once("ready-to-show", () => {
            win.maximize();
            win.show();
        });
    }

    registerIPC(){

        ipcMain.on("goto-window", (event, { name, closeSender }) => {
            this.createWindow(name);

            if (closeSender) {
                const senderWindow = BrowserWindow.fromWebContents(event.sender);
                if (senderWindow) {
                    senderWindow.close();
                }
            }
        })
    }
}