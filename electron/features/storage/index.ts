import { SchoolClass, Session, Student, Term } from "@shared/types"
import Store from "electron-store"

type StorageDataType = {
    sessions: Session[]
    terms: Term[]
    classes: SchoolClass[]
    students: Student[]
}

const storage = new Store<StorageDataType>({
    name: 'grader-storage',
    defaults: {
        sessions: [],
        terms: [],
        classes: [],
        students: []
    }
})

export default storage