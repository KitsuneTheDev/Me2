import Navbar from "./Navbar";
import PowerButton from "./PowerButton";

export default function Header(): React.ReactNode {
    return(
        <header className="w-full h-fit grid grid-cols-[1fr_auto] sticky top-0 bg-bone z-10">
            <nav className="flex justify-center pt-3">
                <Navbar />
            </nav>
            <div>
                <PowerButton />
            </div>
        </header>
    );
}