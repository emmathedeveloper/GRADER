import { Fragment } from "react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@src/components/ui/breadcrumb";
import { useTermsStore } from "@src/features/term/store";
import { useClassesStore } from "@src/features/classes/store";
import { useStudentsStore } from "@src/features/students/store";
import { CrumbData, getNavigationViewIndex, useNavigationStore } from "../store";

const NavigationCrumbs = () => {

    const { crumbData, navigateToCrumb } = useNavigationStore()
    const { setSelectedTerm } = useTermsStore()
    const { setSelectedClass } = useClassesStore()
    const { setSelectedStudent } = useStudentsStore()

    const handleCrumbClick = (crumb: CrumbData) => {
        navigateToCrumb(crumb.view)

        const viewIndex = getNavigationViewIndex(crumb.view)
        if (viewIndex < getNavigationViewIndex('terms')) setSelectedTerm(null)
        if (viewIndex < getNavigationViewIndex('classes')) setSelectedClass(null)
        if (viewIndex < getNavigationViewIndex('students')) setSelectedStudent(null)
    }

    return (
        <div className="w-full p-2 border-b border-b-secondary">
            <Breadcrumb>
                <BreadcrumbList>
                    {crumbData.map((c, i) => {
                        const isLast = i === crumbData.length - 1

                        return (
                            <Fragment key={`${c.view}-${c.data.id}`}>
                                <BreadcrumbItem>
                                    {isLast ? (
                                        <BreadcrumbPage>{c.data.name}</BreadcrumbPage>
                                    ) : (
                                        <BreadcrumbLink
                                            className="cursor-pointer"
                                            render={<button type="button" />}
                                            onClick={() => handleCrumbClick(c)}
                                        >
                                            {c.data.name}
                                        </BreadcrumbLink>
                                    )}
                                </BreadcrumbItem>
                                {!isLast && <BreadcrumbSeparator />}
                            </Fragment>
                        )
                    })}
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    );
}

export default NavigationCrumbs;
