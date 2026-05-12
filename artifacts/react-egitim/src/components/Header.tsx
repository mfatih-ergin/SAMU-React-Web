import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Atom, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    if (location !== "/") return;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0" data-testid="logo-header">
          <Atom className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg tracking-tight">React Öğren</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <button
            onClick={() => scrollToSection("hero")}
            className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            data-testid="nav-giris"
          >
            Giriş
          </button>

          <Link
            href="/konular"
            className={`px-3 py-2 rounded-lg transition-colors ${
              isActive("/konular")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
            data-testid="nav-konular"
          >
            Konular
          </Link>

          <Link
            href="/ornekler"
            className={`px-3 py-2 rounded-lg transition-colors ${
              isActive("/ornekler")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
            data-testid="nav-ornekler"
          >
            Örnekler
          </Link>

          <Link
            href="/quiz"
            className={`px-3 py-2 rounded-lg transition-colors ${
              isActive("/quiz")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
            data-testid="nav-quiz"
          >
            Quiz
          </Link>

          <button
            onClick={() => scrollToSection("demo")}
            className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            data-testid="nav-demo"
          >
            Demo
          </button>

          <button
            onClick={() => scrollToSection("faq")}
            className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            data-testid="nav-sss"
          >
            SSS
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            <span className="sr-only">Tema Değiştir</span>
          </Button>

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t bg-background px-4 py-3 space-y-1">
          <button
            onClick={() => scrollToSection("hero")}
            className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            Giriş
          </button>
          <Link
            href="/konular"
            onClick={() => setMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive("/konular")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Konular
          </Link>
          <Link
            href="/ornekler"
            onClick={() => setMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive("/ornekler")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Örnekler
          </Link>
          <Link
            href="/quiz"
            onClick={() => setMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive("/quiz")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Quiz
          </Link>
          <button
            onClick={() => scrollToSection("demo")}
            className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            Demo
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            SSS
          </button>
        </div>
      )}
    </header>
  );
}
