import { Student, StudentSubject } from "@shared/types";

export const getSubjectTotal = (subject: StudentSubject) =>
    subject.firstCAScore + subject.secondCAScore + subject.examScore

export const computeStudentTotal = (student: Student) =>
    student.subjects
        .filter(s => s.isOffering)
        .reduce((sum, s) => sum + getSubjectTotal(s), 0)

export const computeStudentAverage = (student: Student) => {
    const offered = student.subjects.filter(s => s.isOffering)
    if (offered.length === 0) return 0
    return offered.reduce((sum, s) => sum + getSubjectTotal(s), 0) / offered.length
}

export const formatOrdinal = (position: number) => {
    const mod100 = position % 100
    if (mod100 >= 11 && mod100 <= 13) return `${position}th`

    switch (position % 10) {
        case 1:
            return `${position}st`
        case 2:
            return `${position}nd`
        case 3:
            return `${position}rd`
        default:
            return `${position}th`
    }
}

export const rankScore = (score: number, allScores: number[]) => {
    const higherCount = allScores.filter(other => other > score).length
    return formatOrdinal(higherCount + 1)
}

export const getStudentClassPosition = (student: Student, classStudents: Student[]) => {
    if (classStudents.length === 0) return "—"
    const allTotals = classStudents.map(computeStudentTotal)
    return rankScore(computeStudentTotal(student), allTotals)
}

export const getSubjectPosition = (
    student: Student,
    subjectName: string,
    classStudents: Student[]
) => {
    const targetSubject = student.subjects.find(s => s.name === subjectName && s.isOffering)
    if (!targetSubject) return "—"

    const allSubjectTotals = classStudents
        .map(s => s.subjects.find(sub => sub.name === subjectName && sub.isOffering))
        .filter((sub): sub is StudentSubject => Boolean(sub))
        .map(getSubjectTotal)

    if (allSubjectTotals.length === 0) return "—"
    return rankScore(getSubjectTotal(targetSubject), allSubjectTotals)
}
