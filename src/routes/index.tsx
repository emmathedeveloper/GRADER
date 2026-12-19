import MainScreen from "@screens/main";
import SplashScreen from "@screens/splash";
import UpdaterScreen from "@screens/updater";
import { createFileRoute } from "@tanstack/react-router";
import z from "zod";


export const Route = createFileRoute("/")({
	component: RouteComponent,
	validateSearch: z.object({
		view: z
			.enum([
				"splash",
				"main",
				"updater",
			])
			.default("splash"),
		returnTo: z.string().optional(),
	}),
});

function RouteComponent() {
	const { view, returnTo } = Route.useSearch();


	if (view == "splash") return <SplashScreen />;

	if (view == "updater") return <UpdaterScreen />;

	return <MainScreen />
}