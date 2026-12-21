import { Student, StudentSubjectUpdate } from "@shared/types";
import { SCORE_LIMITS } from "@shared/constants";
import { ipcMain } from "electron";
import { termsList } from "./terms";
import { classList } from "./classes";
import { subjects } from "./subjects";
import storage from "../storage";

class GraderAPI {


    createSession(name: string) {

        const sessions = storage.get('sessions')

        const terms = storage.get('terms')

        const classes = storage.get('classes')

        const newSession = {
            id: crypto.randomUUID(),
            name,
            createdAt: Date.now()
        };

        sessions.push(newSession)

        termsList.forEach(term => {

            const termWithId = {
                id: crypto.randomUUID(),
                sessionId: newSession.id,
                name: term.name,
            }

            terms.push(termWithId)

            classList.forEach(cls => {
                classes.push({
                    id: crypto.randomUUID(),
                    classId: cls.id,
                    termId: termWithId.id,
                    sessionId: newSession.id,
                    name: cls.name,
                })
            })
        })

        storage.set('sessions' , sessions)
        storage.set('terms' , terms)
        storage.set('classes' , classes)

        return newSession;
    }

    createTerm() {

    }

    createClass() {

    }

    createStudent(data: Omit<Student, 'subjects' | 'id'>): Student {

        const classes = storage.get('classes')
        const students = storage.get('students')

        const schoolClass = classes.find(c => c.id === data.classId)

        if (!schoolClass) {
            throw new Error(`Class not found: ${data.classId}`)
        }

        const student: Student = {
            ...data,
            id: crypto.randomUUID(),
            subjects: subjects
                .filter(s => s.eligibleClasses.includes(schoolClass.classId))
                .map(s => ({
                    ...s,
                    id: crypto.randomUUID(),
                    isOffering: true,
                    firstCAScore: 0,
                    secondCAScore: 0,
                    examScore: 0,
                }))
        }

        students.push(student)

        storage.set('classes' , classes)
        storage.set('students' , students)

        return student
    }

    updateStudentSubjects(studentId: string, updates: StudentSubjectUpdate[]): Student {

        const students = storage.get('students')

        const student = students.find(s => s.id === studentId)

        if (!student) {
            throw new Error(`Student not found: ${studentId}`)
        }

        const updateMap = new Map(updates.map(u => [u.id, u]))
        const clamp = (value: number, max: number) => {
            if (!Number.isFinite(value)) return 0
            return Math.min(max, Math.max(0, value))
        }

        student.subjects = student.subjects.map(subject => {
            const next = updateMap.get(subject.id)
            if (!next) return subject

            return {
                ...subject,
                isOffering: Boolean(next.isOffering),
                firstCAScore: clamp(next.firstCAScore, SCORE_LIMITS.firstCA),
                secondCAScore: clamp(next.secondCAScore, SCORE_LIMITS.secondCA),
                examScore: clamp(next.examScore, SCORE_LIMITS.exam),
            }
        })

        storage.set('students' , students)

        return student
    }

    registerIPC() {
        ipcMain.handle("sessions:create", async (_, { name }) => {
            return this.createSession(name)
        })

        ipcMain.handle("sessions:get", (_) => {
            return storage.get('sessions')
        })

        ipcMain.handle("terms:get", (_, { sessionId }) => {
            return storage.get('terms').filter(term => term.sessionId === sessionId)
        })

        ipcMain.handle("classes:get", (_, { termId }) => {
            return storage.get('classes').filter(cls => cls.termId === termId)
        })

        ipcMain.handle("students:get", (_, { classId }: { classId: string }) => {
            return storage.get('students').filter(student => student.classId === classId)
        })

        ipcMain.handle("students:create", async (_, data: Omit<Student, 'subjects' | 'id'>) => {
            return this.createStudent(data)
        })

        ipcMain.handle(
            "students:update-subjects",
            async (_, { studentId, subjects }: { studentId: string; subjects: StudentSubjectUpdate[] }) => {
                return this.updateStudentSubjects(studentId, subjects)
            }
        )
    }
}


export const graderAPI = new GraderAPI()