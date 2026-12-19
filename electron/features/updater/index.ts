import log from "electron-log";
import { autoUpdater } from "electron-updater";
// import { windows } from "./window-management";

export class GraderUpdater {
	constructor() {
		autoUpdater.autoDownload = false;

		autoUpdater.forceDevUpdateConfig = true;

		log.transports.file.level = "debug";
		autoUpdater.logger = log;

		autoUpdater.on("checking-for-update", () => {
			log.info("Checking for update...");
			// windows.updater?.webContents.send("checking");
		});

		autoUpdater.on("update-available", (info) => {
			log.info("Update available.");
			// windows.updater?.webContents.send("available", info);
		});

		autoUpdater.on("update-not-available", () => {
			log.info("No update available.");
			// windows.updater?.webContents.send("not-available");
		});

		autoUpdater.on("error", (err) => {
			log.error("Error occurred while checking for updates.");
			// windows.updater?.webContents.send("error", err.message);
		});

		autoUpdater.on("download-progress", (progressObj) => {
			log.info(`Download progress: ${progressObj.percent}%`);
			// windows.updater?.webContents.send("download-progress", progressObj);
		});

		autoUpdater.on("update-downloaded", (info) => {
			log.info("Update downloaded.");
			// windows.updater?.webContents.send("update-downloaded", info);
			autoUpdater.quitAndInstall();
		});
	}

	checkForUpdates() {
		autoUpdater.checkForUpdates();
	}

	downloadUpdate() {
		autoUpdater.downloadUpdate();
	}
}

const appUpdater = new GraderUpdater();

export default appUpdater;