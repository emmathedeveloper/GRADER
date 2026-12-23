import { sessionsList } from "@shared/constants";
import { Button } from "@src/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@src/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@src/components/ui/select";
import { ReactElement, useState } from "react";
import { useSessionStore } from "../store";


const CreateSessionDialog = ({ children } : { children: ReactElement }) => {

    const [open , setOpen] = useState(false)

    const [selectedSession, setSelectedSession] = useState('')

    const { createSession , sessions } = useSessionStore()

    const handleCreate = () => {
        createSession(selectedSession)
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={children} />

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Session</DialogTitle>
                    <DialogDescription>A session contains terms.</DialogDescription>
                </DialogHeader>


                <Select value={selectedSession} onValueChange={(v: string | null) => v ? setSelectedSession(v) : null}>
                    <SelectTrigger className={"w-full"}>
                        <SelectValue placeholder="Select a session"/>
                    </SelectTrigger>

                    <SelectContent>
                        {sessionsList.filter(s => !sessions.map(b => b.name).includes(s)).map((s , i) => (
                            <SelectItem value={s} key={i}>{s} Session</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <DialogFooter>
                    <Button onClick={handleCreate} disabled={!selectedSession.trim()}>CREATE</Button>
                    <DialogClose>
                        <Button variant={'secondary'}>CANCEL</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default CreateSessionDialog;
