import { Student, StudentSubjectUpdate } from "@shared/types";
import { create } from "zustand";

type StudentStoreType = {
    students: Student[],
    selectedStudent: Student | null,

    getStudentsForClass: (classId: string) => Promise<Student[]>,
    setSelectedStudent: (s: Student | null) => void,
    createStudent: (data: Omit<Student, 'subjects' | 'id'>) => Promise<Student | undefined>,
    updateStudentSubjects: (studentId: string, subjects: StudentSubjectUpdate[]) => Promise<Student | undefined>
}

export const useStudentsStore = create<StudentStoreType>((set) => ({
    students: [],
    selectedStudent: null,

    async getStudentsForClass(classId) {
        try {
            const students: Student[] = await window.ipcRenderer.invoke("students:get", { classId })

            set({ students })

            return students
        } catch (error) {
            console.log(error)
            return []
        }
    },

    async createStudent(data) {
        try {
            const student: Student = await window.ipcRenderer.invoke("students:create", data)

            set(p => ({ ...p, students: [student, ...p.students] }))

            return student
        } catch (error) {
            console.log(error)
        }
    },

    async updateStudentSubjects(studentId, subjects) {
        try {
            const updated: Student = await window.ipcRenderer.invoke("students:update-subjects", {
                studentId,
                subjects,
            })

            set(p => ({
                ...p,
                students: p.students.map(s => (s.id === updated.id ? updated : s)),
                selectedStudent: p.selectedStudent?.id === updated.id ? updated : p.selectedStudent,
            }))

            return updated
        } catch (error) {
            console.log(error)
        }
    },

    setSelectedStudent(s) {
        set({ selectedStudent: s })
    },
}))
