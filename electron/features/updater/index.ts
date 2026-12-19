import { ipcMain } from "electron";
import log from "electron-log";
import { autoUpdater } from "electron-updater";
import windowManager from "../window-manager";

export class GraderUpdater {
	constructor() {
		autoUpdater.autoDownload = false;

		autoUpdater.forceDevUpdateConfig = true;

		log.transports.file.level = "debug";
		autoUpdater.logger = log;

		autoUpdater.on("checking-for-update", () => {
			log.info("Checking for update...");
			windowManager.windowConfigs.updater.window?.webContents.send("checking");
		});

		autoUpdater.on("update-available", (info) => {
			log.info("Update available.");
			windowManager.windowConfigs.updater.window?.webContents.send("available", info);
		});

		autoUpdater.on("update-not-available", () => {
			log.info("No update available.");
			windowManager.windowConfigs.updater.window?.webContents.send("not-available");
		});

		autoUpdater.on("error", (err) => {
			log.error("Error occurred while checking for updates.");
			windowManager.windowConfigs.updater.window?.webContents.send("error", err.message);
		});

		autoUpdater.on("download-progress", (progressObj) => {
			log.info(`Download progress: ${progressObj.percent}%`);
			windowManager.windowConfigs.updater.window?.webContents.send("download-progress", progressObj);
		});

		autoUpdater.on("update-downloaded", (info) => {
			log.info("Update downloaded.");
			windowManager.windowConfigs.updater.window?.webContents.send("update-downloaded", info);
			autoUpdater.quitAndInstall();
		});
	}

	checkForUpdates() {
		autoUpdater.checkForUpdates();
	}

	downloadUpdate() {
		autoUpdater.downloadUpdate();
	}

	registerIPC() {
		ipcMain.on("check-for-update", (_) => {
			this.checkForUpdates();
		});

		ipcMain.on("download-update", (_) => {
			this.downloadUpdate();
		});
	}
}

const appUpdater = new GraderUpdater();

export default appUpdater;