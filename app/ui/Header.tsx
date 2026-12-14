import Navbar from "./Navbar";
import PowerButton from "./PowerButton";

export default function Header(): React.ReactNode {
    return(
        <header className="w-full h-fit flex justify-center items-center sticky top-0 bg-bone z-10">
            <nav className="flex justify-center pt-3">
                <Navbar />
            </nav>
            <div className="fixed right-0 top-0">
                <PowerButton />
            </div>
        </header>
    );
}