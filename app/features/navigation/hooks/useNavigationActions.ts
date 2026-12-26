function scrollTo(section: string) {
    const sectionElement = document.getElementById(section);

    if(sectionElement === null) {
        return;
    } else {
        sectionElement.scrollIntoView({
            block: 'start',
            behavior: 'smooth',
        });
    }
}

const useNavigation = () => {
    return {scrollTo}
}

export { useNavigation };