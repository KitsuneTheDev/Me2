import { useState, useCallback } from 'react';

function useActiveSections() {
    const [activeSectionId, setActiveSectionId] = useState<string>(() => "banner");

    const observeActiveSection = useCallback(() => {
        const options: IntersectionObserverInit = {
            rootMargin: "-30% 0px -60% 0px",
            threshold: 0,
        }
        
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if(entry.isIntersecting) {
                        const newActiveSectionId = entry.target.id;
                        console.log(entry.intersectionRect, entry.boundingClientRect, entry.intersectionRatio);
                        setActiveSectionId(newActiveSectionId);
                    }
                });
            }, options
        );

        const observe = (section: Element) => observer.observe(section);

        const disconnect = () => observer.disconnect();

        return { observe, disconnect }
    }, []);

    return { activeSectionId, observeActiveSection }
    
}

export { useActiveSections };