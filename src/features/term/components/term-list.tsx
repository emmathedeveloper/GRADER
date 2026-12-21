import { useSessionStore } from "@src/features/session/store";
import { useTermsStore } from "../store";
import { useEffect, useMemo, useState } from "react";
import { Term } from "@shared/types";
import { Input } from "@src/components/ui/input";
import TermCard from "./term-card";
import { cn } from "cn";
import { navigationSections, useNavigationStore } from "@src/features/navigation/store";

const TermsList = () => {

    const { currentView } = useNavigationStore()

    const { selectedSession } = useSessionStore()

    const { getTermsForSession } = useTermsStore()

    const [terms, setTerms] = useState<Term[]>([])

    const [searchQuery, setSearchQuery] = useState("")

    const currentViewIndex = navigationSections.findIndex(v => v.id == currentView)

    useEffect(() => {
        setSearchQuery("")
        if (selectedSession) getTermsForSession(selectedSession.id).then(setTerms)
    }, [selectedSession, getTermsForSession])

    const filteredTerms = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return terms
        return terms.filter(t => t.name.toLowerCase().includes(query))
    }, [terms, searchQuery])

    return (
        <div className="size-full border-r border-r-secondary flex flex-col gap-4 p-2">
            {selectedSession && currentView == 'sessions' && (
                <div className="w-full">
                    <h1>{selectedSession.name} Academic Session</h1>
                </div>
            )}
            {selectedSession && (
                <div className="flex gap-2 border-b border-b-secondary py-4">
                    <Input
                        className="w-full"
                        placeholder="Search terms..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                </div>
            )}
            <div className="flex-1 w-full overflow-y-scroll">
                <div className={cn(
                    "h-max",
                    currentViewIndex == 0 ? "grid grid-cols-3 gap-2" : "space-y-2"
                )}>
                    {filteredTerms.map(t => (
                        <TermCard key={t.id} term={t} />
                    ))}
                </div>
                {searchQuery.trim() && filteredTerms.length === 0 && (
                    <p className="text-muted-foreground py-4 text-center text-xs">No matching terms.</p>
                )}
            </div>
        </div>
    );
}

export default TermsList;