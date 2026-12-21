import { navigationSections, useNavigationStore } from "../store";
import NavigationSlideWrapper from "./navigation-slide-wrapper";

const NavigationSlider = () => {

    const { currentView } = useNavigationStore()

    const currentViewIndex = navigationSections.findIndex(v => v.id == currentView)

    return (
        <div style={{ transform: `translateX(-${currentViewIndex * 300}px)` }} className="h-full inline-flex transition-all duration-1000">
            {navigationSections.map(s => (
                <NavigationSlideWrapper {...s} key={s.id} />
            ))}
        </div>
    );
}

export default NavigationSlider;