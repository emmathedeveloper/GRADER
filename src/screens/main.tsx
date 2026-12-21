import { Button } from "@src/components/ui/button";
import NavigationCrumbs from "@src/features/navigation/components/navigation-crumbs";
import NavigationSlider from "@src/features/navigation/components/navigation-slider";
import { useNavigationStore } from "@src/features/navigation/store";
import CreateSessionDialog from "@src/features/session/components/create-session-dialog";
import { useSessionStore } from "@src/features/session/store";
import { Loader2Icon } from "lucide-react";
import { useEffect } from "react";

const MainScreen = () => {

    const { status, sessions, loadSessions } = useSessionStore()

    const { crumbData } = useNavigationStore()

    useEffect(() => {
        loadSessions()
    }, [])

    if (status == 'loading') return (
        <div className="size-full flex flex-col gap-4 items-center justify-center">
            <Loader2Icon className="animate-spin" />
            <p>Loading Sessions</p>
        </div>
    )

    if (sessions.length < 1) return (
        <div className="size-full flex flex-col gap-4 items-center justify-center">
            <h1>You don't have any sessions.</h1>
            <CreateSessionDialog>
                <Button>CREATE A SESSION</Button>
            </CreateSessionDialog>
        </div>
    )

    return (
        <div className="size-full overflow-hidden flex flex-col">
            {crumbData.length >= 1 && <NavigationCrumbs />}
            <div className="w-full flex-1">
                <NavigationSlider />
            </div>
        </div>
    );
}

export default MainScreen;