import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftIcon, PrinterIcon } from "lucide-react";
import { StudentSubject } from "@shared/types";
import { Button } from "@src/components/ui/button";
import { useSessionStore } from "@src/features/session/store";
import { useTermsStore } from "@src/features/term/store";
import { useClassesStore } from "@src/features/classes/store";
import { useStudentsStore } from "@src/features/students/store";
import ReportTable, { ScoreField } from "./report-table";
import ReportSheet from "./report-sheet";

const areSubjectsEqual = (a: StudentSubject[], b: StudentSubject[]) => {
    if (a.length !== b.length) return false
    return a.every((subject, index) => {
        const other = b[index]
        return (
            subject.id === other.id &&
            subject.isOffering === other.isOffering &&
            subject.firstCAScore === other.firstCAScore &&
            subject.secondCAScore === other.secondCAScore &&
            subject.examScore === other.examScore
        )
    })
}

const ReportView = () => {

    const { selectedSession } = useSessionStore()
    const { selectedTerm } = useTermsStore()
    const { selectedClass } = useClassesStore()
    const { students, selectedStudent, updateStudentSubjects } = useStudentsStore()

    const [draftSubjects, setDraftSubjects] = useState<StudentSubject[]>([])
    const [isSaving, setIsSaving] = useState(false)
    const [isPreviewOpen, setIsPreviewOpen] = useState(false)

    useEffect(() => {
        setDraftSubjects(selectedStudent ? selectedStudent.subjects.map(s => ({ ...s })) : [])
        setIsPreviewOpen(false)
    }, [selectedStudent])

    const isDirty = useMemo(() => {
        if (!selectedStudent) return false
        return !areSubjectsEqual(draftSubjects, selectedStudent.subjects)
    }, [draftSubjects, selectedStudent])

    const { offeredCount, overallTotal, average } = useMemo(() => {
        const offered = draftSubjects.filter(s => s.isOffering)
        const total = offered.reduce(
            (sum, s) => sum + s.firstCAScore + s.secondCAScore + s.examScore,
            0
        )
        return {
            offeredCount: offered.length,
            overallTotal: total,
            average: offered.length > 0 ? total / offered.length : 0,
        }
    }, [draftSubjects])

    const handleToggleOffering = (subjectId: string) => {
        setDraftSubjects(prev =>
            prev.map(subject =>
                subject.id === subjectId
                    ? { ...subject, isOffering: !subject.isOffering }
                    : subject
            )
        )
    }

    const handleScoreChange = (subjectId: string, field: ScoreField, value: number) => {
        setDraftSubjects(prev =>
            prev.map(subject =>
                subject.id === subjectId
                    ? { ...subject, [field]: value }
                    : subject
            )
        )
    }

    const handleDiscard = () => {
        if (!selectedStudent) return
        setDraftSubjects(selectedStudent.subjects.map(s => ({ ...s })))
    }

    const handleSave = async () => {
        if (!selectedStudent || !isDirty) return
        setIsSaving(true)
        try {
            await updateStudentSubjects(
                selectedStudent.id,
                draftSubjects.map(({ id, isOffering, firstCAScore, secondCAScore, examScore }) => ({
                    id,
                    isOffering,
                    firstCAScore,
                    secondCAScore,
                    examScore,
                }))
            )
        } finally {
            setIsSaving(false)
        }
    }

    const previewStudent = useMemo(() => {
        if (!selectedStudent) return null
        return { ...selectedStudent, subjects: draftSubjects }
    }, [selectedStudent, draftSubjects])

    const classStudentsForPreview = useMemo(() => {
        if (!previewStudent) return students
        return students.map(s => (s.id === previewStudent.id ? previewStudent : s))
    }, [students, previewStudent])

    if (!selectedStudent) {
        return (
            <div className="size-full flex items-center justify-center p-4">
                <p className="text-muted-foreground">Select a student to view and edit their report.</p>
            </div>
        )
    }

    if (isPreviewOpen && previewStudent) {
        return (
            <div className="size-full flex flex-col gap-4 p-4 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-b-secondary pb-4 print:hidden">
                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => setIsPreviewOpen(false)}
                        >
                            <ArrowLeftIcon data-icon="inline-start" />
                            BACK TO EDIT
                        </Button>
                        {isDirty && (
                            <span className="text-xs text-muted-foreground">
                                Preview includes unsaved changes
                            </span>
                        )}
                    </div>

                    <Button
                        type="button"
                        onClick={() => window.print()}
                    >
                        <PrinterIcon data-icon="inline-start" />
                        PRINT
                    </Button>
                </div>

                <div className="h-[calc(100%-700px)] overflow-y-auto pb-6 print:hidden">
                    <ReportSheet
                        student={previewStudent}
                        classStudents={classStudentsForPreview}
                        schoolClass={selectedClass}
                        term={selectedTerm}
                        session={selectedSession}
                    />
                </div>

                {createPortal(
                    <div id="report-print-portal" className="hidden print:block">
                        <ReportSheet
                            student={previewStudent}
                            classStudents={classStudentsForPreview}
                            schoolClass={selectedClass}
                            term={selectedTerm}
                            session={selectedSession}
                        />
                    </div>,
                    document.body
                )}
            </div>
        )
    }

    return (
        <div className="size-full flex flex-col gap-4 p-4 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-b-secondary pb-4">
                <div className="flex flex-col gap-1">
                    <h2>{selectedStudent.name}</h2>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span>Subjects Offered: {offeredCount} / {draftSubjects.length}</span>
                        <span>Overall Total: {overallTotal}</span>
                        <span>Average: {average.toFixed(2)}</span>
                        {isDirty && (
                            <span className="text-foreground">Unsaved changes</span>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsPreviewOpen(true)}
                    >
                        <PrinterIcon data-icon="inline-start" />
                        PREVIEW / PRINT
                    </Button>
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={!isDirty || isSaving}
                        onClick={handleDiscard}
                    >
                        DISCARD
                    </Button>
                    <Button
                        type="button"
                        disabled={!isDirty || isSaving}
                        onClick={handleSave}
                    >
                        {isSaving ? "SAVING..." : "SAVE"}
                    </Button>
                </div>
            </div>

            <div className="overflow-y-auto h-[calc(100%-250px)]">
                {draftSubjects.length === 0 ? (
                    <p className="text-muted-foreground py-8 text-center text-xs">
                        No subjects assigned to this student.
                    </p>
                ) : (
                    <ReportTable
                        subjects={draftSubjects}
                        offeredCount={offeredCount}
                        overallTotal={overallTotal}
                        average={average}
                        onToggleOffering={handleToggleOffering}
                        onScoreChange={handleScoreChange}
                    />
                )}
            </div>
        </div>
    );
}

export default ReportView;
