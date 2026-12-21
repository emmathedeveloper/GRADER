import { SchoolClass } from "@shared/types";
import { Card, CardHeader, CardTitle } from "@src/components/ui/card";
import { cn } from "cn";
import { useClassesStore } from "../store";
import { useStudentsStore } from "@src/features/students/store";
import { useNavigationStore } from "@src/features/navigation/store";

type ClassCardProps = {
    schoolClass: SchoolClass
}

const ClassCard = ({ schoolClass }: ClassCardProps) => {

    const { selectedClass , setSelectedClass } = useClassesStore()
    const { setSelectedStudent } = useStudentsStore()

    const { goTo, navigateCrumbsExternal } = useNavigationStore()

    const handleSelect = () => {
        if (selectedClass?.id !== schoolClass.id) {
            setSelectedStudent(null)
        }
        setSelectedClass(schoolClass)
        goTo('classes')
        navigateCrumbsExternal({ view: 'classes', data: schoolClass })
    }

    return (
        <Card
            className={cn(
                "cursor-pointer h-max",
                selectedClass?.id == schoolClass.id && "bg-primary text-primary-foreground"
            )}
            onClick={handleSelect}
        >
            <CardHeader>
                <CardTitle>{schoolClass.name}</CardTitle>
            </CardHeader>
        </Card>
    );
}

export default ClassCard;