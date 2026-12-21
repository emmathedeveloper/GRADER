import { Term } from "@shared/types";
import { create } from "zustand";

type TermsStoreType = {
    selectedTerm: Term | null,

    getTermsForSession: (sessionId: string) => Promise<Term[]>,
    setSelectedTerm: (term: Term | null) => void
}

export const useTermsStore = create<TermsStoreType>((set) => ({
    selectedTerm: null,

    async getTermsForSession(sessionId) {
        try {
            const terms = await window.ipcRenderer.invoke("terms:get" , { sessionId })
            
            return terms
        } catch (error) {
            console.log('error')
        }
    },

    setSelectedTerm(term) {
        set({ selectedTerm: term })
    }
}))