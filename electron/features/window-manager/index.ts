import { AppWindowConfigMap } from "@shared/types"
import { Menu } from "electron"
import WindowManager from "./manager";

let windowManager: WindowManager;

const desktopMinSize =
    process.platform !== "linux" ? { minHeight: 800, minWidth: 1200 } : {};

export const appWindowConfigs: AppWindowConfigMap = {
    splash: {
        window: null,
        options: {
            title: "Grader Splash",
            titleBarStyle: "hidden",
            frame: false,
            height: 400,
            width: 750,
        },

        afterCreate: (win) => {
            win.webContents.on("did-finish-load", () => {
                setTimeout(() => {
                    win.close();
                    windowManager.createWindow('updater');
                }, 5000);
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
            width: 400,
        },
    },
    main: {
        options: {
            title: "Grader",
            ...desktopMinSize,
        },
        window: null,
        afterCreate: (win) => { 
            WindowManager.maximizeAndShow(win);
        }
    },
}

Menu.setApplicationMenu(null)

windowManager = new WindowManager(appWindowConfigs)

export default windowManager