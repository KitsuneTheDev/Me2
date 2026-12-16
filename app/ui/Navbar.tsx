'use client'

import clsx from 'clsx';
import { useCallback, useEffect, useState } from "react";

export default function Navbar(): React.ReactNode {

    const [activeSection, setActiveSection] = useState<string>(() => "banner");

    const scrollToSection = useCallback((section: string) => {
        const sectionDOMElement: HTMLElement | null = document.getElementById(section);
        if(sectionDOMElement === null) {
            return;
        } else {
            sectionDOMElement.scrollIntoView({
                behavior: 'instant',
                block: 'start'
            });
        }
    }, []);

    useEffect(() => {
        scrollToSection('banner');
    }, [scrollToSection])

    const handleNavigationClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        const section: string | undefined = event?.currentTarget.dataset.sectionId;
        if(!section) {
            return;
        } else {
            setActiveSection(section);
            scrollToSection(section);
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
                                "border-b-2 border-b-text": activeSection === 'banner'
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
                                "border-b-2 border-b-text": activeSection === 'overview'
                            }
                        )}
                        onClick={(e) => handleNavigationClick(e)}
                        data-section-id="overview"
                    >Overview</button>
                </li>
                <li>
                    <button
                        type='button'
                        className={clsx(
                            "hover:cursor-pointer",
                            {
                                "border-b-2 border-b-text": activeSection === 'projects'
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
                                "border-b-2 border-b-text": activeSection === "notes"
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