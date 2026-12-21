import { create } from "zustand"
import SessionList from "../session/components/session-list"
import TermsList from "../term/components/term-list"
import ClassList from "../classes/components/classes-list"
import StudentList from "../students/components/student-list"
import ReportView from "../reports/components/report-view"

export type NavigationViews = 'sessions' | 'terms' | 'classes' | 'students' | 'report-view'

export type CrumbItemData = {
    id: string,
    name: string,
}

export type CrumbData<T extends CrumbItemData = CrumbItemData> = {
    view: NavigationViews,
    data: T
}

type NavigationStoreType = {
    currentView: NavigationViews,
    viewData: any,
    crumbData: CrumbData[]

    goTo: (v: NavigationViews) => void
    navigateCrumbsExternal: <T extends CrumbItemData>(d: CrumbData<T>) => void
    navigateToCrumb: (view: NavigationViews) => void
}

export const navigationSections = [
    { name: 'Sessions', id: 'sessions' , component: SessionList },
    { name: 'Terms', id: 'terms',  component: TermsList },
    { name: 'Classes', id: 'classes' , component: ClassList },
    { name: 'Students', id: 'students' , component: StudentList },
    { name: 'Report View', id: 'report-view' , component: ReportView }
]

export const getNavigationViewIndex = (view: NavigationViews) =>
    navigationSections.findIndex(s => s.id === view)

export const useNavigationStore = create<NavigationStoreType>((set) => ({
    currentView: 'sessions',
    viewData: null,
    crumbData: [],

    goTo(v){
        set({ currentView: v })
    },

    navigateCrumbsExternal(d) {
        set((state) => {
            const targetIndex = getNavigationViewIndex(d.view)
            const parentCrumbs = state.crumbData.filter(
                c => getNavigationViewIndex(c.view) < targetIndex
            )
            return {
                crumbData: [...parentCrumbs, d],
            }
        })
    },

    navigateToCrumb(view) {
        set((state) => {
            const targetIndex = getNavigationViewIndex(view)
            return {
                currentView: view,
                crumbData: state.crumbData.filter(
                    c => getNavigationViewIndex(c.view) <= targetIndex
                ),
            }
        })
    },
}))