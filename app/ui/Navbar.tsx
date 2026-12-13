export default function Navbar(): React.ReactNode {
    return(
        <nav className="h-full text-detail leading-page pt-2 pb-2 ">
            <ul className="h-full w-full flex justify-center items-center gap-4 md:justify-between">
                <li className="h-fit">
                    <a href="#system-overview">Overview</a>
                </li>
                <li className="h-fit">
                    <a href="#projects">Projects</a>
                </li>
                <li className="h-fit">
                    <a href="#blog">Blog</a>
                </li>
            </ul>
        </nav>
    );
}