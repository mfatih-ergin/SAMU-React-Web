import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Atom, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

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

  const handleAnaSayfa = () => {
    setMenuOpen(false);
    if (location === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setLocation("/");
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

  const navLink = (href: string, label: string, testId: string) => (
    <Link
      href={href}
      className={`px-3 py-2 rounded-lg transition-colors ${
        isActive(href)
          ? "bg-primary/10 text-primary font-semibold"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
      data-testid={testId}
    >
      {label}
    </Link>
  );

  const mobileNavLink = (href: string, label: string) => (
    <Link
      href={href}
      onClick={() => setMenuOpen(false)}
      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
        isActive(href)
          ? "bg-primary/10 text-primary font-semibold"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
    >
      {label}
    </Link>
  );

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
            onClick={handleAnaSayfa}
            className={`px-3 py-2 rounded-lg transition-colors ${
              isActive("/")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
            data-testid="nav-anasayfa"
          >
            Ana Sayfa
          </button>
          {navLink("/konular", "Konular", "nav-konular")}
          {navLink("/ornekler", "Örnekler", "nav-ornekler")}
          {navLink("/quiz", "Quiz", "nav-quiz")}
          {navLink("/oyun", "Oyun", "nav-oyun")}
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
            onClick={handleAnaSayfa}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive("/")
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Ana Sayfa
          </button>
          {mobileNavLink("/konular", "Konular")}
          {mobileNavLink("/ornekler", "Örnekler")}
          {mobileNavLink("/quiz", "Quiz")}
          {mobileNavLink("/oyun", "Oyun")}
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
