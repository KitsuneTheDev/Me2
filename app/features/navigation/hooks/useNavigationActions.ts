import { useCallback } from "react";

function useNavigation() {

    const scrollTo = useCallback((section:string) => {
        const sectionElement = document.getElementById(section);

        if(sectionElement === null) {
            return;
        } else {
            sectionElement.scrollIntoView({
                block: 'start',
                behavior: 'smooth',
            });
        }
    }, []);

    return { scrollTo }
}

export { useNavigation };