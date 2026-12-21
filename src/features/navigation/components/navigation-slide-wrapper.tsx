import { cn } from "cn";
import { navigationSections, useNavigationStore } from "../store";

type NavigationSlideWrapperProps = { name: string , id: string , component: any }

const NavigationSlideWrapper = ({ name , id , ...props } : NavigationSlideWrapperProps) => {

    const { currentView } = useNavigationStore()

    const currentViewIndex = navigationSections.findIndex(v => v.id == currentView)

    const slideIndex = navigationSections.findIndex(v => v.id == id)

    return (
        <div className={cn(
            "h-full transition-all duration-750",
            slideIndex <= currentViewIndex ? "w-(--navigation-small-section-width)" : "w-(--navigation-large-section-width)"
        )}>
            <props.component />
        </div>
    );
}
 
export default NavigationSlideWrapper;