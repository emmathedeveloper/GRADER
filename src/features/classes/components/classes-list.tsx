import { useClassesStore } from "../store";
import { useEffect, useMemo, useState } from "react";
import { SchoolClass } from "@shared/types";
import { Input } from "@src/components/ui/input";
import ClassCard from "./classes-card";
import { cn } from "cn";
import { navigationSections, useNavigationStore } from "@src/features/navigation/store";
import { useTermsStore } from "@src/features/term/store";

const ClassList = () => {

    const { currentView } = useNavigationStore()

    const { selectedTerm } = useTermsStore()

    const { getClassesForTerm } = useClassesStore()

    const [classes, setClasses] = useState<SchoolClass[]>([])

    const [searchQuery, setSearchQuery] = useState("")

    const currentViewIndex = navigationSections.findIndex(v => v.id == currentView)

    useEffect(() => {
        setSearchQuery("")
        if (selectedTerm) getClassesForTerm(selectedTerm.id).then(setClasses)
    }, [selectedTerm, getClassesForTerm])

    const filteredClasses = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return classes
        return classes.filter(c => c.name.toLowerCase().includes(query))
    }, [classes, searchQuery])

    return (
        <div className="size-full border-r border-r-secondary flex flex-col gap-4 p-2">
            <div className="w-full">
                {/* <Button className={'w-full'}>ADD NEW SESSION</Button> */}
                {selectedTerm && currentView == 'terms' && (
                    <h1>{selectedTerm.name}</h1>
                )}
            </div>
            {selectedTerm && (
                <div className="flex gap-2 border-b border-b-secondary py-4">
                    <Input
                        className="w-full"
                        placeholder="Search classes..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                </div>
            )}
            <div className={cn(
                "flex-1 w-full overflow-y-scroll",
            )}>
                <div className={cn(
                    "h-max",
                    currentViewIndex == 1 ? "grid grid-cols-3 gap-2" : "space-y-2"
                )}>
                    {filteredClasses.map(c => (
                        <ClassCard key={c.id} schoolClass={c} />
                    ))}
                </div>
                {searchQuery.trim() && filteredClasses.length === 0 && (
                    <p className="text-muted-foreground py-4 text-center text-xs">No matching classes.</p>
                )}
            </div>
        </div>
    );
}

export default ClassList;