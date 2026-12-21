import { SchoolClass } from "@shared/types";
import { create } from "zustand";

type ClassesStoreType = {
    selectedClass: SchoolClass | null,

    getClassesForTerm: (termId: string) => Promise<SchoolClass[]>,
    setSelectedClass: (c: SchoolClass | null) => void
}

export const useClassesStore = create<ClassesStoreType>((set) => ({
    selectedClass: null,

    async getClassesForTerm(termId) {
        try {
            const classes = await window.ipcRenderer.invoke("classes:get" , { termId })
            
            return classes
        } catch (error) {
            console.log('error')
        }
    },

    setSelectedClass(c) {
        set({ selectedClass: c })
    }
}))