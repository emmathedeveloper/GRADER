import { BrowserWindow } from "electron"

export type SupportedAppWindows = 'splash' | 'updater' | 'main'

export type AppWindowConfig = {
    options: Electron.BrowserWindowConstructorOptions,
    window: BrowserWindow | null,
    afterCreate?: (win: BrowserWindow , others: AppWindowConfigMap) => void
    
} 

export type AppWindowConfigMap = Record<SupportedAppWindows, AppWindowConfig> 