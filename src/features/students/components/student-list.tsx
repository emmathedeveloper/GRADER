import { useEffect, useMemo, useState } from "react";
import { cn } from "cn";
import { Button } from "@src/components/ui/button";
import { useClassesStore } from "@src/features/classes/store";
import { navigationSections, useNavigationStore } from "@src/features/navigation/store";
import { useStudentsStore } from "../store";
import CreateStudentDialog from "./create-student-dialog";
import StudentCard from "./student-card";
import { Input } from "@src/components/ui/input";

const StudentList = () => {

    const { currentView } = useNavigationStore()

    const { selectedClass } = useClassesStore()

    const { students, getStudentsForClass } = useStudentsStore()

    const [searchQuery, setSearchQuery] = useState("")

    const currentViewIndex = navigationSections.findIndex(v => v.id == currentView)

    useEffect(() => {
        setSearchQuery("")
        if (selectedClass) {
            getStudentsForClass(selectedClass.id)
        }
    }, [selectedClass, getStudentsForClass])

    const filteredStudents = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return students
        return students.filter(s => s.name.toLowerCase().includes(query))
    }, [students, searchQuery])

    return (
        <div className="size-full border-r border-r-secondary flex flex-col gap-4 p-2">
            {selectedClass && currentView == 'classes' && (
                <div className="w-full flex flex-col gap-2">
                    <h1>{selectedClass.name}</h1>
                </div>
            )}
            {selectedClass && (
                <div className={cn(
                    "flex gap-2 border-b border-b-secondary py-4",
                    currentViewIndex == 2 ? "flex-row" : "flex-col"
                )}>
                    <Input
                        className={currentViewIndex == 2 ? "flex-1" : "w-full"}
                        placeholder="Search students..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                    <CreateStudentDialog
                        key={selectedClass.id}
                        classId={selectedClass.id}
                        termId={selectedClass.termId}
                        sessionId={selectedClass.sessionId}
                    >
                        <Button>ADD NEW STUDENT</Button>
                    </CreateStudentDialog>
                </div>
            )}
            <div className="flex-1 w-full overflow-y-scroll">
                <div className={cn(
                    "h-max",
                    currentViewIndex == 2 ? "grid grid-cols-3 gap-2" : "space-y-2"
                )}>
                    {filteredStudents.map(s => (
                        <StudentCard key={s.id} student={s} />
                    ))}
                </div>
                {searchQuery.trim() && filteredStudents.length === 0 && (
                    <p className="text-muted-foreground py-4 text-center text-xs">No matching students.</p>
                )}
            </div>
        </div>
    );
}

export default StudentList;
