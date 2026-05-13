export function Footer() {
  return (
    <footer className="border-t py-12 px-4 bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img src="/react.svg" alt="Logo" className="w-6 h-6" />
            <span className="font-bold text-lg tracking-tight">React Öğren</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
            Modern web geliştirme dünyasına adım atmak isteyen Türkçe konuşan geliştiriciler için interaktif, temiz ve anlaşılır bir React öğrenme platformu.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Kaynaklar</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="https://react.dev" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                React Dökümantasyonu
              </a>
            </li>
            <li>
              <a href="https://www.typescriptlang.org/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                TypeScript Dökümantasyonu
              </a>
            </li>
            <li>
              <a href="https://vitejs.dev/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                Vite
              </a>
            </li>
            <li>
              <a href="https://tailwindcss.com/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                Tailwind CSS
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} React Öğren. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}
