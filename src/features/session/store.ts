import { Session } from "@shared/types";
import { create } from "zustand";

type StoreStatus = 'loading' | 'done' | 'error'

type SessionStoreType = {
    status: StoreStatus,
    sessions: Session[],
    selectedSession: Session | null

    loadSessions: () => Promise<void>,
    createSession: (sessionName: string) => Promise<Session>
    setSelectedSession: (session: Session) => void
}

export const useSessionStore = create<SessionStoreType>((set) => ({
    status: 'loading',
    sessions: [],
    selectedSession: null,

    setSelectedSession(session){
        set({ selectedSession: session })
    },

    async loadSessions() {
        try {
            set({ status: 'loading' })

            const sessions = await window.ipcRenderer.invoke("sessions:get")
            
            set({ sessions , status: 'done' })
        } catch (error) {
            console.log('error')
        }
    },

    async createSession(name){
        try {
            const session = await window.ipcRenderer.invoke("sessions:create" , { name })

            set(p => ({ ...p , sessions: [session , ...p.sessions] }))

            return session
        } catch (error) {
            console.log(error)
        }
    },

    deleteSession(){

    }
}))