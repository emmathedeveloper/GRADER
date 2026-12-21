import { BrowserWindow } from "electron"

export type SupportedAppWindows = 'splash' | 'updater' | 'main'

export type AppWindowConfig = {
  options: Electron.BrowserWindowConstructorOptions,
  window: BrowserWindow | null,
  afterCreate?: (win: BrowserWindow, others: AppWindowConfigMap) => void

}

export type AppWindowConfigMap = Record<SupportedAppWindows, AppWindowConfig>

export interface Session {
  id: string;
  name: string;

  createdAt: number
}

export interface Term {
  id: string;
  sessionId: string;
  name: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  classId: string,
  termId: string,
  sessionId: string
}

export interface Subject {
  name: string;
  eligibleClasses: string[];
  isTrade: boolean;
}

export type StudentSubject = Subject & {
  id: string,
  isOffering: boolean,
  firstCAScore: number,
  secondCAScore: number,
  examScore: number,
}

export type StudentSubjectUpdate = Pick<
  StudentSubject,
  "id" | "isOffering" | "firstCAScore" | "secondCAScore" | "examScore"
>

export interface Student {
  id: string,
  name: string,
  termId: string,
  sessionId: string,
  classId: string,
  subjects: StudentSubject[]
}
