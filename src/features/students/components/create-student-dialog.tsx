import { FormFieldInfo } from "@src/components/shared/form-field-info";
import { Button } from "@src/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@src/components/ui/dialog";
import { Input } from "@src/components/ui/input";
import { useForm } from "@tanstack/react-form"
import z from "zod";
import { useStudentsStore } from "../store";
import { ReactElement, useId, useState } from "react";

type CreateStudentDialogProps = {
    classId: string,
    termId: string,
    sessionId: string,
    children: ReactElement
}

const CreateStudentDialog = ({ 
    classId,
    termId,
    sessionId,
    children
}: CreateStudentDialogProps) => {

    const { createStudent } = useStudentsStore()

    const [ open , setOpen ] = useState(false)
    const formId = useId()

    const form = useForm({
        defaultValues: {
            name: '',
            classId,
            termId,
            sessionId
        },
        async onSubmit({ value }) {
            const created = await createStudent(value)
            if (created) {
                form.reset()
                setOpen(false)
            }
        },
        validators: {
            onChange: z.object({
                name: z.string().min(3),
                classId: z.uuid(),
                termId: z.uuid(),
                sessionId: z.uuid(),
            })
        }
    })



    return (
        <Dialog
            open={open}
            onOpenChange={(nextOpen) => {
                setOpen(nextOpen)
                if (!nextOpen) form.reset()
            }}
        >
            <DialogTrigger render={children} />

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Student</DialogTitle>
                    <DialogDescription>Add a new student in this class.</DialogDescription>
                </DialogHeader>

                <form
                    id={formId}
                    onSubmit={e => {
                        e.preventDefault()
                        e.stopPropagation()
                        form.handleSubmit()
                    }}
                    className="flex flex-col gap-2"
                >
                    <form.Field 
                        name="name"
                        children={(field) => (
                            <div className="flex flex-col gap-1">
                                <Input 
                                    placeholder="Student's Name"
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={e => field.handleChange(e.target.value.toUpperCase())}
                                />
                                <FormFieldInfo field={field}/>
                            </div>
                        )}
                    />
                </form>

                <DialogFooter>
                    <form.Subscribe
                        selector={(state) => [state.canSubmit, state.isSubmitting]}
                    >
                        {([canSubmit, isSubmitting]) => (
                            <Button
                                type="submit"
                                form={formId}
                                disabled={!canSubmit || isSubmitting}
                            >
                                {isSubmitting ? "ADDING..." : "ADD"}
                            </Button>
                        )}
                    </form.Subscribe>
                    <DialogClose
                        render={<Button type="button" variant="secondary">CANCEL</Button>}
                    />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default CreateStudentDialog;