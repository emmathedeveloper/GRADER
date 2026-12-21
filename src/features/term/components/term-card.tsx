import { Term } from "@shared/types";
import { Card, CardHeader, CardTitle } from "@src/components/ui/card";
import { cn } from "cn";
import { useTermsStore } from "../store";
import { useClassesStore } from "@src/features/classes/store";
import { useStudentsStore } from "@src/features/students/store";
import { useNavigationStore } from "@src/features/navigation/store";

type TermCardProps = {
    term: Term
}

const TermCard = ({ term }: TermCardProps) => {

    const { selectedTerm , setSelectedTerm } = useTermsStore()
    const { setSelectedClass } = useClassesStore()
    const { setSelectedStudent } = useStudentsStore()

    const { goTo, navigateCrumbsExternal } = useNavigationStore()

    const handleSelect = () => {
        if (selectedTerm?.id !== term.id) {
            setSelectedClass(null)
            setSelectedStudent(null)
        }
        setSelectedTerm(term)
        goTo('terms')
        navigateCrumbsExternal({ view: 'terms', data: term })
    }

    return (
        <Card
            className={cn(
                "cursor-pointer h-max",
                selectedTerm?.id == term.id && "bg-primary text-primary-foreground"
            )}
            onClick={handleSelect}
        >
            <CardHeader>
                <CardTitle>{term.name}</CardTitle>
            </CardHeader>
        </Card>
    );
}

export default TermCard;