import { Session, Term } from "@shared/types";
import { ipcMain } from "electron";
import { termsList } from "./terms";
import { classList } from "./classes";

const sessions: Session[] = []

const terms: Term[] = []

export default class GraderAPI {


    createSession(){

    }

    createTerm(){

    }

    createClass(){

    }

    registerIPC(){
        ipcMain.handle("session:create" , async (_, { name }) => {
            const newSession = {
                id: crypto.randomUUID(),
                name,
            };
            sessions.push(newSession);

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
                        name: cls.name,
                    })
                })
            })

            return newSession;
        })

        ipcMain.handle("sessions:get" , (_) => {
            return sessions
        })

        ipcMain.handle("terms:get" , (_ , { sessionId }) => {
            return terms.filter(term => term.sessionId === sessionId)
        })

        ipcMain.handle("classes:get" , (_ , { termId }) => {
            return classes.filter(cls => cls.termId === termId)
        })
    }
}

const classes = [
    {
        id: "class-1",
        classId: "jss1",
        termId: "term-1",
        name: "JSS 1",
    },
    {
        id: "class-1",
        classId: "jss1",
        termId: "term-1",
        name: "JSS 1",
    },
    {
        id: "class-1",
        classId: "jss1",
        termId: "term-1",
        name: "JSS 1",
    },
]
