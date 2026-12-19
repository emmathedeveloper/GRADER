import type { ProgressInfo, UpdateInfo } from "electron-updater";
import { Calendar, NotebookIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { bytesToMB } from "@src/lib/utils";
import { Button } from "@src/components/ui/button";

const UpdaterScreen = () => {
	const [status, setStatus] = useState<
		| "checking"
		| "available"
		| "not-available"
		| "error"
		| "download-progress"
		| "update-downloaded"
	>("checking");
	const [updateInfo, setUpdateInfo] = useState<UpdateInfo | null>(null);
	const [progressInfo, setProgressInfo] = useState<ProgressInfo | null>(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const handleGoToMainWindow = () => {
		window.ipcRenderer.send("goto-window" , { name: 'main' , closeSender: true });
	};

	const handleDownload = () => {
		window.ipcRenderer.send("download-update");
	};

	const handleCheckForUpdate = () => {
		window.ipcRenderer.send("check-for-update");
	};

	const formatDate = (dateString: string) =>
		new Intl.DateTimeFormat("en-US", {
			dateStyle: "medium",
			timeStyle: "short",
		}).format(new Date(dateString));

	useEffect(() => {
		window.ipcRenderer.on("checking", () => setStatus("checking"));

		window.ipcRenderer.on("available", (_, info: UpdateInfo) => {
			setStatus("available");
			setUpdateInfo(info);
		});

		window.ipcRenderer.on("not-available", () => {
			setStatus("not-available");

			setTimeout(() => {
				handleGoToMainWindow();
			}, 2000);
		});

		window.ipcRenderer.on("error", (_, message: string) => {
			setStatus("error");
			setErrorMessage(message);
		});

		window.ipcRenderer.on("download-progress", (_, info: ProgressInfo) => {
			setStatus("download-progress");
			setProgressInfo(info);
		});

		window.ipcRenderer.on("update-downloaded", (_, info: ProgressInfo) => {
			setStatus("update-downloaded");
			setProgressInfo(info);
		});

		// Check for updates when the component mounts
		handleCheckForUpdate();

		// Clean up listeners on unmount
		return () => {
			window.ipcRenderer.removeAllListeners("checking");
			window.ipcRenderer.removeAllListeners("available");
			window.ipcRenderer.removeAllListeners("not-available");
			window.ipcRenderer.removeAllListeners("error");
			window.ipcRenderer.removeAllListeners("download-progress");
			window.ipcRenderer.removeAllListeners("update-downloaded");
		};
	}, []);

	return (
		<div className="size-full overflow-hidden no-scrollbar flex flex-col items-center justify-center gap-4">
			{status === "checking" && (
				<p className="animate-pulse">Checking for updates...</p>
			)}
			{status === "available" && (
				<div className="size-full flex flex-col items-center justify-center gap-4 py-4">
					<h3 className="text-xl font-bold">v{updateInfo?.version}</h3>
					<p className="text-center">
						A new version of Grader is available.
					</p>
					<small className="text-center flex items-center gap-2">
						<Calendar size={15} /> {formatDate(updateInfo?.releaseDate!)}
					</small>
					{typeof updateInfo?.releaseNotes === "string" ? (
						<div className="flex flex-col items-center justify-center gap-2">
							<small className="flex items-center bg-secondary text-secondary-foreground px-2 gap-1 rounded-full">
								<NotebookIcon size={15} />
								Notes
							</small>
							<div
								dangerouslySetInnerHTML={{ __html: updateInfo.releaseNotes }}
								className="w-full *:[ul]:list-disc *:[ul]:pl-6 *:[ul]:my-2 *:[a]:text-primary flex flex-col items-center"
							></div>
						</div>
					) : (
						<div className="size-full flex flex-col items-start justify-center gap-2">
							<h2>Release Notes:</h2>
							<div
								dangerouslySetInnerHTML={{
									__html: updateInfo?.releaseNotes?.slice(0, 3).join("<br />")!,
								}}
								className="w-full *:[ul]:list-disc *:[ul]:pl-6 *:[ul]:my-2 *:[a]:text-primary flex flex-col items-center"
							></div>
						</div>
					)}

					<div className="flex flex-col items-center justify-center gap-2">
						<Button
                         onClick={handleDownload} className={'w-full'}>Download Update</Button>
						<Button onClick={handleGoToMainWindow} className={'w-full'} variant={"secondary"}>
							I'll do it later
						</Button>
					</div>
				</div>
			)}
			{status === "not-available" && (
				<p className="text-center">
					No updates available. <br /> Proceeding to app.
				</p>
			)}
			{status === "error" && (
				<div className="size-full flex flex-col items-center justify-center gap-2">
					<p className="text-center">
						Error occurred while checking for updates.
					</p>
					<small className="text-center">
						Make sure you have an active internet connection and try again.
					</small>
					{errorMessage && (
						<small className="text-red-500 text-center">{errorMessage}</small>
					)}

					<div className="flex flex-col items-center justify-center gap-2 mt-10">
						<Button onClick={handleCheckForUpdate} className={'w-full'}>Try Again</Button>
						<Button onClick={handleGoToMainWindow} className={'w-full'} variant={"secondary"}>
							I'll do it later
						</Button>
					</div>
				</div>
			)}
			{status === "download-progress" && progressInfo && (
				<div className="size-full flex flex-col items-center justify-center gap-4 p-4">
					<h1 className="text-3xl font-bold">
						{progressInfo.percent.toFixed(2)}%
					</h1>
					<p>Downloading v{updateInfo?.version}...</p>
					<ProgressBar progress={progressInfo} />
					<small>
						{bytesToMB(progressInfo.transferred)} MB /{" "}
						{bytesToMB(progressInfo.total)} MB
					</small>
				</div>
			)}
			{status === "update-downloaded" && (
				<div className="size-full flex flex-col items-center justify-center gap-4 p-4">
					<h1 className="text-3xl font-bold text-center">Update Downloaded</h1>
					<p className="text-center">
						v{updateInfo?.version} has been downloaded and will be installed
						now.
					</p>
					<ProgressBar progress={progressInfo!} />
				</div>
			)}
		</div>
	);
};

const ProgressBar = ({ progress }: { progress: ProgressInfo }) => {
	return (
		<div className="w-full h-2 bg-secondary overflow-hidden">
			<div
				className="h-full bg-primary"
				style={{ width: `${progress.percent}%` }}
			></div>
		</div>
	);
};

export default UpdaterScreen;