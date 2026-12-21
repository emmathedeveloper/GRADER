import { useMemo, useState } from "react";
import { Button } from "@src/components/ui/button";
import { Input } from "@src/components/ui/input";
import { useSessionStore } from "../store";
import SessionCard from "./session-card";
import CreateSessionDialog from "./create-session-dialog";

const SessionList = () => {

    const { sessions } = useSessionStore()

    const [searchQuery, setSearchQuery] = useState("")

    const filteredSessions = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return sessions
        return sessions.filter(s => s.name.toLowerCase().includes(query))
    }, [sessions, searchQuery])

    return (
        <div className="size-full border-r border-r-secondary flex flex-col gap-4 p-2">
            <div className="flex flex-col gap-2 border-b border-b-secondary py-4">
                <Input
                    className="w-full"
                    placeholder="Search sessions..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />
                <CreateSessionDialog>
                    <Button className={'w-full'}>ADD NEW SESSION</Button>
                </CreateSessionDialog>
            </div>
            <div className="flex-1 w-full overflow-y-scroll space-y-2">
                {filteredSessions.map(s => (
                    <SessionCard key={s.id} session={s} />
                ))}
                {searchQuery.trim() && filteredSessions.length === 0 && (
                    <p className="text-muted-foreground py-4 text-center text-xs">No matching sessions.</p>
                )}
            </div>
        </div>
    );
}

export default SessionList;