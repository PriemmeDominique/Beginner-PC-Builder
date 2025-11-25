import { Link, useLocation } from "react-router-dom";

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header/Navigation */}
      <header className="bg-secondary border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold text-lg group-hover:shadow-lg group-hover:shadow-primary/50 transition-shadow">
                ⚙
              </div>
              <span className="text-xl font-bold text-foreground hidden sm:inline">
                PCBuilder
              </span>
            </Link>

            {/* Navigation Links */}
            <nav className="flex items-center gap-1 sm:gap-2">
              <Link
                to="/"
                className={`px-3 sm:px-4 py-2 rounded text-sm font-medium transition-colors ${
                  isActive("/")
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-card"
                }`}
              >
                Recommendations
              </Link>
              <Link
                to="/search"
                className={`px-3 sm:px-4 py-2 rounded text-sm font-medium transition-colors ${
                  isActive("/search")
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-card"
                }`}
              >
                Search
              </Link>
              <Link
                to="/rankings"
                className={`px-3 sm:px-4 py-2 rounded text-sm font-medium transition-colors ${
                  isActive("/rankings")
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-card"
                }`}
              >
                Rankings
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground text-sm">
            <p>&copy; 2024 PCBuilder. Find the best CPU-GPU combinations for your budget.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
