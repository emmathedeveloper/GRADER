import { Session } from "@shared/types";
import { Card, CardHeader, CardTitle } from "@src/components/ui/card";
import { cn } from "cn";
import { useSessionStore } from "../store";
import { useTermsStore } from "@src/features/term/store";
import { useClassesStore } from "@src/features/classes/store";
import { useStudentsStore } from "@src/features/students/store";
import { useNavigationStore } from "@src/features/navigation/store";

type SessionCardProps = {
    session: Session
}

const SessionCard = ({ session }: SessionCardProps) => {

    const { selectedSession, setSelectedSession } = useSessionStore()
    const { setSelectedTerm } = useTermsStore()
    const { setSelectedClass } = useClassesStore()
    const { setSelectedStudent } = useStudentsStore()

    const { goTo, navigateCrumbsExternal } = useNavigationStore()

    const handleSelect = () => {
        if (selectedSession?.id !== session.id) {
            setSelectedTerm(null)
            setSelectedClass(null)
            setSelectedStudent(null)
        }
        setSelectedSession(session)
        goTo('sessions')
        navigateCrumbsExternal({ view: 'sessions', data: session })
    }

    return (
        <Card
            className={cn(
                "cursor-pointer",
                selectedSession?.id == session.id && "bg-primary text-primary-foreground"
            )}
            onClick={handleSelect}
        >
            <CardHeader>
                <CardTitle>{session.name} Academic Session</CardTitle>
            </CardHeader>
        </Card>
    );
}

export default SessionCard;