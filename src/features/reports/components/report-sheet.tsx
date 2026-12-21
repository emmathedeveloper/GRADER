import { SCHOOL_INFO, SCORE_LIMITS } from "@shared/constants";
import { SchoolClass, Session, Student, Term } from "@shared/types";
import {
    computeStudentAverage,
    computeStudentTotal,
    getStudentClassPosition,
    getSubjectPosition,
    getSubjectTotal,
} from "../utils";
import AffectiveReport from "./affective-report";

const LEFT_VIRTUES = [
    "BEHAVIOUR",
    "SCHOOL ATTENDANCE",
    "ATTENDANCE IN CLASS",
    "WORK HABIT",
    "RESPECT FOR AUTHORITY",
]

const RIGHT_VIRTUES = [
    "BEHAVIOUR",
    "PUNCTUALITY",
    "CLASS ATTENDANCE",
    "PERSONAL HYGIENE",
    "ATTITUDE TO AUTHORITY",
]

type ReportSheetProps = {
    student: Student,
    classStudents: Student[],
    schoolClass: SchoolClass | null,
    term: Term | null,
    session: Session | null,
}

type FieldCellProps = {
    label: string,
    value?: string | number,
    className?: string,
}

const FieldCell = ({ label, value, className }: FieldCellProps) => (
    <div className={`flex items-baseline gap-1 border-b border-blue-700 pb-0.5 text-[11px] leading-tight text-blue-950 ${className ?? ""}`}>
        <span className="font-semibold whitespace-nowrap">{label}:</span>
        <span className="flex-1 min-w-0 font-medium">{value ?? ""}</span>
    </div>
)

const ReportSheet = ({
    student,
    classStudents,
    schoolClass,
    term,
    session,
}: ReportSheetProps) => {

    const offeredSubjects = student.subjects.filter(s => s.isOffering)
    const overallTotal = computeStudentTotal(student)
    const average = computeStudentAverage(student)
    const classPosition = getStudentClassPosition(student, classStudents)

    return (
        <div
            className="mx-auto w-full max-w-[210mm] bg-blue-100 p-1 text-blue-950 shadow-md print:max-w-none print:shadow-none print:p-1"
        >
            <header className="flex w-full items-center justify-between gap-4 border-b-2 border-blue-800 pb-3 text-center">
                <img
                    src={SCHOOL_INFO.logoPath}
                    alt={`${SCHOOL_INFO.name} logo`}
                    className="h-24 w-24 shrink-0 object-contain"
                    style={{ filter: "sepia(1) hue-rotate(190deg) saturate(5)" }}
                />

                <div className="flex-1">
                    <h1 className="text-xl font-bold tracking-wide text-blue-950">
                        {SCHOOL_INFO.name}
                    </h1>
                    <p className="text-xs font-medium leading-snug text-blue-900">
                        {SCHOOL_INFO.addressLine1}
                    </p>
                    <p className="text-xs font-medium leading-snug text-blue-900">
                        {SCHOOL_INFO.addressLine2}
                    </p>
                    <small className="mt-0.5 block text-[11px] italic text-blue-900">
                        Motto: {SCHOOL_INFO.motto}
                    </small>
                </div>

                <div className="h-24 w-24 shrink-0" aria-hidden="true" />
            </header>

            <section className="mt-1 grid w-full grid-cols-4 gap-x-2 gap-y-2.5">
                <FieldCell label="NAME" value={student.name} className="col-span-2" />
                <FieldCell label="SEX" />
                <FieldCell label="AGE" />
                <FieldCell label="CLASS" value={schoolClass?.name} />
                <FieldCell label="OUTSTANDING DEBT" />
                <FieldCell label="NEXT TERM FEES" />
                <FieldCell label="RESUMPTION DATE" />
                <FieldCell label="NO. OF TIMES SCHOOL OPENED" />
                <FieldCell label="NO. OF TIMES PRESENT" />
                <FieldCell label="NO. OF TIMES ABSENT" />
                <FieldCell label="TERM" value={term?.name} />
                <FieldCell label="SESSION" value={session?.name} />
                <div className="col-span-2 grid grid-cols-2 gap-2">
                    <FieldCell label="POSITION" value={classPosition} />
                    <FieldCell label="OUT OF" value={classStudents.length} />
                </div>
            </section>

            <section className="mt-1">
                <table className="w-full border-collapse border border-blue-700 text-[11px] text-blue-950">
                    <thead>
                        <tr className="border-b border-blue-700 bg-blue-300/50 text-center">
                            <th className="w-10 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                S/N
                            </th>
                            <th className="border-r border-blue-700 px-2 py-1 text-left font-semibold">
                                SUBJECTS
                            </th>
                            <th className="w-16 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                1ST TEST ({SCORE_LIMITS.firstCA}%)
                            </th>
                            <th className="w-16 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                2ND TEST ({SCORE_LIMITS.secondCA}%)
                            </th>
                            <th className="w-16 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                EXAM ({SCORE_LIMITS.exam}%)
                            </th>
                            <th className="w-16 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                TOTAL (100%)
                            </th>
                            <th className="w-20 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                CLASS POSITION
                            </th>
                            <th className="w-28 border-r border-blue-700 px-1.5 py-1 font-semibold">
                                TEACHER&apos;S REMARK
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {offeredSubjects.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={9}
                                    className="px-2 py-6 text-center text-blue-900"
                                >
                                    No offered subjects recorded.
                                </td>
                            </tr>
                        ) : (
                            offeredSubjects.map((subject, index) => {
                                const total = getSubjectTotal(subject)
                                const position = getSubjectPosition(student, subject.name, classStudents)

                                return (
                                    <tr
                                        key={subject.id}
                                        className="h-7 border-b border-blue-700 last:border-b-0"
                                    >
                                        <td className="border-r border-blue-700 px-1.5 text-center tabular-nums">
                                            {index + 1}
                                        </td>
                                        <td className="border-r border-blue-700 px-2 font-medium">
                                            {subject.name}
                                        </td>
                                        <td className="border-r border-blue-700 px-1.5 text-center tabular-nums">
                                            {subject.firstCAScore}
                                        </td>
                                        <td className="border-r border-blue-700 px-1.5 text-center tabular-nums">
                                            {subject.secondCAScore}
                                        </td>
                                        <td className="border-r border-blue-700 px-1.5 text-center tabular-nums">
                                            {subject.examScore}
                                        </td>
                                        <td className="border-r border-blue-700 px-1.5 text-center font-semibold tabular-nums">
                                            {total}
                                        </td>
                                        <td className="border-r border-blue-700 px-1.5 text-center tabular-nums">
                                            {position}
                                        </td>
                                        <td className="border-r border-blue-700 px-1.5" />
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </section>

            <section className="mt-1 grid w-full grid-cols-2 gap-4">
                <div className="flex items-center justify-center gap-2 border border-blue-700 bg-blue-300/30 py-1 text-xs font-semibold text-blue-950">
                    <span>TOTAL:</span>
                    <span className="tabular-nums">{overallTotal}</span>
                </div>
                <div className="flex items-center justify-center gap-2 border border-blue-700 bg-blue-300/30 py-1 text-xs font-semibold text-blue-950">
                    <span>AVERAGE:</span>
                    <span className="tabular-nums">{average.toFixed(2)}</span>
                </div>
            </section>

            <section className="mt-1 flex flex-col gap-2">
                <h3 className="text-sm font-bold tracking-wide text-blue-950">
                    AFFECTIVE REPORT
                </h3>
                <small className="text-[8px] text-blue-900">
                    KEY TO RATING: 5 - Excellent, 4 - Good, 3 - Average, 2 - Below Average, 1 - Poor
                </small>
                <div className="flex w-full items-stretch gap-4">
                    <AffectiveReport virtues={LEFT_VIRTUES} />
                    <AffectiveReport virtues={RIGHT_VIRTUES} />
                </div>
            </section>

            <section className="mt-2 flex flex-col gap-2 text-[11px] text-blue-950">
                <div className="flex flex-col gap-3">
                    <div className="border-b border-blue-700 pb-0.5 font-semibold">
                        CLASS TEACHER&apos;S REMARK:
                    </div>
                    <div className="h-4 border-b border-blue-700" />
                    <div className="border-b border-blue-700 pb-0.5 font-semibold">
                        CLASS TEACHER&apos;S NAME:
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1 border-b border-blue-700 pb-0.5 font-semibold">
                            SIGNATURE:
                        </div>
                        <div className="flex-1 border-b border-blue-700 pb-0.5 font-semibold">
                            DATE:
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <div className="border-b border-blue-700 pb-0.5 font-semibold">
                        PRINCIPAL&apos;S REMARK:
                    </div>
                    <div className="h-4 border-b border-blue-700" />
                    <div className="border-b border-blue-700 pb-0.5 font-semibold">
                        PRINCIPAL&apos;S NAME:
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1 border-b border-blue-700 pb-0.5 font-semibold">
                            SIGNATURE:
                        </div>
                        <div className="flex-1 border-b border-blue-700 pb-0.5 font-semibold">
                            DATE:
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ReportSheet;
