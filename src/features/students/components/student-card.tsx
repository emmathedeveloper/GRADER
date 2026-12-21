import { Student } from "@shared/types";
import { Card, CardHeader, CardTitle } from "@src/components/ui/card";
import { cn } from "cn";
import { useStudentsStore } from "../store";
import { useNavigationStore } from "@src/features/navigation/store";

type StudentCardProps = {
    student: Student
}

const StudentCard = ({ student }: StudentCardProps) => {

    const { selectedStudent, setSelectedStudent } = useStudentsStore()

    const { goTo, navigateCrumbsExternal } = useNavigationStore()

    return (
        <Card
            className={cn(
                "cursor-pointer h-max",
                selectedStudent?.id == student.id && "bg-primary text-primary-foreground"
            )}
            onClick={() => {
                setSelectedStudent(student)
                goTo('students')
                navigateCrumbsExternal({ view: 'students', data: student })
            }}
        >
            <CardHeader>
                <CardTitle>{student.name}</CardTitle>
            </CardHeader>
        </Card>
    );
}

export default StudentCard;
