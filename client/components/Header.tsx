import { Link } from "react-router-dom";
import { Monitor, Search } from "lucide-react";

export function Header() {
    return (
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link to="/" className="mr-6 flex items-center space-x-2">
                        <Monitor className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">
                            PC Builder
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link
                            to="/"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Recommendations
                        </Link>
                        <Link
                            to="/search"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Search Parts
                        </Link>
                    </nav>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <Link to="/search">
                        <div className="relative w-full md:w-64 md:hidden">
                            <Search className="h-4 w-4" />
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
}
