import { BrowserWindow } from "electron"

export type SupportedAppWindows = 'splash' | 'updater' | 'main'

export type AppWindowConfig = {
    options: Electron.BrowserWindowConstructorOptions,
    window: BrowserWindow | null,
    afterCreate?: (win: BrowserWindow , others: AppWindowConfigMap) => void
    
} 

export type AppWindowConfigMap = Record<SupportedAppWindows, AppWindowConfig> 

export interface Session {
  id: string;
  name: string;
}

export interface Term {
  id: string;
  sessionId: string;
  name: string;
}

export interface SchoolClass {
  id: string;
  name: string;
}

export interface Subject {
  name: string;
  eligibleClasses: string[];
  isTrade: boolean;
}