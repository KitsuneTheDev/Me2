'use client'

import clsx from 'clsx';
import { useCallback, useEffect } from "react";
import { useNavigation } from '../hooks/useNavigationActions';
import { useActiveSections } from '../hooks/useActiveSections';

export default function Navbar(): React.ReactNode {

    const { scrollTo } = useNavigation();
    const { activeSectionId, observeActiveSection, isNavigating, startNavigating, stopNavigating, navigateToSection } = useActiveSections();

    const handleScrollEnd = useCallback(() => {
        console.log("scroll end");
        stopNavigating();
    }, [stopNavigating])

    useEffect(() => {
        window.addEventListener('scrollend', handleScrollEnd);

        return () => window.removeEventListener('scrollend', handleScrollEnd);
    }, [handleScrollEnd]); 

    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");
        const { observe, disconnect } = observeActiveSection();
        sections.forEach((section) => observe(section));

        return () => disconnect();
    }, [observeActiveSection, isNavigating]);

    const handleNavigationClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        const section: string | undefined = event?.currentTarget.dataset.sectionId;
        if(!section) {
            return;
        } else {
            startNavigating();
            navigateToSection(section);
            scrollTo(section);
        }
        
    }

    return(
        <nav className="h-full text-[10px] md:text-detail leading-page">
            <ul className="h-full w-full flex justify-center items-center gap-4 md:justify-between">
                <li>
                    <button
                        type='button'
                        className={clsx(
                            "hover:cursor-pointer",
                            {
                                "border-b-2 border-b-text": activeSectionId === 'banner'
                            }
                        )}
                        onClick={(e) => handleNavigationClick(e)}
                        data-section-id="banner"
                    >Home</button>
                </li>
                <li>
                    <button
                        type='button'
                        className={clsx(
                            "hover:cursor-pointer",
                            {
                                "border-b-2 border-b-text": activeSectionId === 'features'
                            }
                        )}
                        onClick={(e) => handleNavigationClick(e)}
                        data-section-id="features"
                    >Features</button>
                </li>
                <li>
                    <button
                        type='button'
                        className={clsx(
                            "hover:cursor-pointer",
                            {
                                "border-b-2 border-b-text": activeSectionId === 'projects'
                            }
                        )}
                        onClick={(e) => handleNavigationClick(e)}
                        data-section-id="projects"
                    >Projects</button>
                </li>
                <li>
                    <button
                        type='button'
                        className={clsx(
                            "hover:cursor-pointer",
                            {
                                "border-b-2 border-b-text": activeSectionId === "notes"
                            }
                        )}
                        onClick={(e) => handleNavigationClick(e)}
                        data-section-id="notes"
                    >Notes</button>
                </li>
            </ul>
        </nav>
    );
}