import { SCORE_LIMITS } from "@shared/constants";
import { StudentSubject } from "@shared/types";
import { Input } from "@src/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@src/components/ui/table";
import { cn } from "cn";

export type ScoreField = "firstCAScore" | "secondCAScore" | "examScore"

type ReportTableProps = {
    subjects: StudentSubject[],
    offeredCount: number,
    overallTotal: number,
    average: number,
    onToggleOffering: (subjectId: string) => void,
    onScoreChange: (subjectId: string, field: ScoreField, value: number) => void,
}

const parseScoreInput = (raw: string, max: number) => {
    if (raw === "") return 0
    const parsed = Number(raw)
    if (!Number.isFinite(parsed)) return 0
    return Math.min(max, Math.max(0, parsed))
}

const ReportTable = ({
    subjects,
    offeredCount,
    overallTotal,
    average,
    onToggleOffering,
    onScoreChange,
}: ReportTableProps) => {

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-16 text-center">Offer</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="w-28 text-right">1st CA ({SCORE_LIMITS.firstCA})</TableHead>
                    <TableHead className="w-28 text-right">2nd CA ({SCORE_LIMITS.secondCA})</TableHead>
                    <TableHead className="w-28 text-right">Exam ({SCORE_LIMITS.exam})</TableHead>
                    <TableHead className="w-24 text-right">Total (100)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {subjects.map(subject => {
                    const rowTotal = subject.firstCAScore + subject.secondCAScore + subject.examScore

                    return (
                        <TableRow
                            key={subject.id}
                            className={cn(!subject.isOffering && "opacity-50")}
                        >
                            <TableCell className="text-center">
                                <input
                                    type="checkbox"
                                    checked={subject.isOffering}
                                    onChange={() => onToggleOffering(subject.id)}
                                    aria-label={`Offering ${subject.name}`}
                                    className="size-4 cursor-pointer accent-primary align-middle"
                                />
                            </TableCell>
                            <TableCell className="font-medium">
                                <span>{subject.name}</span>
                                {subject.isTrade && (
                                    <span className="ml-2 bg-secondary px-1.5 py-0.5 text-[10px] text-secondary-foreground">
                                        Trade
                                    </span>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                <Input
                                    type="number"
                                    min={0}
                                    max={SCORE_LIMITS.firstCA}
                                    value={subject.firstCAScore}
                                    disabled={!subject.isOffering}
                                    onChange={e =>
                                        onScoreChange(
                                            subject.id,
                                            "firstCAScore",
                                            parseScoreInput(e.target.value, SCORE_LIMITS.firstCA)
                                        )
                                    }
                                    aria-label={`${subject.name} 1st CA score`}
                                    className="ml-auto w-20 text-right tabular-nums"
                                />
                            </TableCell>
                            <TableCell className="text-right">
                                <Input
                                    type="number"
                                    min={0}
                                    max={SCORE_LIMITS.secondCA}
                                    value={subject.secondCAScore}
                                    disabled={!subject.isOffering}
                                    onChange={e =>
                                        onScoreChange(
                                            subject.id,
                                            "secondCAScore",
                                            parseScoreInput(e.target.value, SCORE_LIMITS.secondCA)
                                        )
                                    }
                                    aria-label={`${subject.name} 2nd CA score`}
                                    className="ml-auto w-20 text-right tabular-nums"
                                />
                            </TableCell>
                            <TableCell className="text-right">
                                <Input
                                    type="number"
                                    min={0}
                                    max={SCORE_LIMITS.exam}
                                    value={subject.examScore}
                                    disabled={!subject.isOffering}
                                    onChange={e =>
                                        onScoreChange(
                                            subject.id,
                                            "examScore",
                                            parseScoreInput(e.target.value, SCORE_LIMITS.exam)
                                        )
                                    }
                                    aria-label={`${subject.name} exam score`}
                                    className="ml-auto w-20 text-right tabular-nums"
                                />
                            </TableCell>
                            <TableCell className="text-right font-medium tabular-nums">
                                {subject.isOffering ? rowTotal : "—"}
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={2}>
                        Summary ({offeredCount} / {subjects.length} subjects offered)
                    </TableCell>
                    <TableCell colSpan={3} className="text-right tabular-nums">
                        Average: {average.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                        {overallTotal}
                    </TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    );
}

export default ReportTable;
