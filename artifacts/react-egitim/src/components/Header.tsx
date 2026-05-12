import { useState, useEffect } from "react";
import { Atom, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isDark, setIsDark] = useState(false);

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
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2" data-testid="logo-header">
          <Atom className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg tracking-tight">React Öğren</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <button onClick={() => scrollToSection('hero')} className="hover:text-foreground transition-colors" data-testid="nav-giris">Giriş</button>
          <button onClick={() => scrollToSection('topics')} className="hover:text-foreground transition-colors" data-testid="nav-konular">Konular</button>
          <button onClick={() => scrollToSection('demo')} className="hover:text-foreground transition-colors" data-testid="nav-demo">Canlı Demo</button>
          <button onClick={() => scrollToSection('examples')} className="hover:text-foreground transition-colors" data-testid="nav-ornekler">Örnekler</button>
          <button onClick={() => scrollToSection('faq')} className="hover:text-foreground transition-colors" data-testid="nav-sss">SSS</button>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleTheme} data-testid="button-theme-toggle">
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            <span className="sr-only">Tema Değiştir</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
