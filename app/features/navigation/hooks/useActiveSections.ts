import { useState, useCallback, useRef, useEffect } from 'react';

function useActiveSections() {
    const [activeSectionId, setActiveSectionId] = useState<string>(() => "banner");
    const [isNavigating, setIsNavigating] = useState<boolean>(false);
    const isNavigatingRef = useRef<boolean>(isNavigating);
    
    useEffect(() => {
        isNavigatingRef.current = isNavigating;
    }, [isNavigating]);

    const startNavigating = () => {
        setIsNavigating(true);
    }

    const stopNavigating = () => {
        setIsNavigating(false);
    }

    const navigateToSection = (sectionId: string) => {
        setActiveSectionId(sectionId);
    }

    const observeActiveSection = useCallback(() => {
        const options: IntersectionObserverInit = {
            rootMargin: "-40% 0px -45% 0px",
            threshold: 0,
        }
        
        const observer = new IntersectionObserver(
            (entries) => {
                if(isNavigatingRef.current) return;

                entries.forEach((entry) => {
                    if(entry.isIntersecting) {
                        const newActiveSectionId = entry.target.id;
                        setActiveSectionId(newActiveSectionId);
                    }
                });
            }, options
        );

        const observe = (section: Element) => observer.observe(section);

        const disconnect = () => observer.disconnect();

        return { observe, disconnect }
    }, []);

    return { 
        isNavigating, 
        startNavigating,
        stopNavigating,
        navigateToSection,
        activeSectionId, 
        observeActiveSection
    }
    
}

export { useActiveSections };