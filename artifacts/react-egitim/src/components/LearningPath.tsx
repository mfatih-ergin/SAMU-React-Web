import { CheckCircle2, Circle } from "lucide-react";

export function LearningPath() {
  const steps = [
    { id: 1, title: "React Temelleri", desc: "JSX, DOM ve Virtual DOM kavramları" },
    { id: 2, title: "Bileşenler", desc: "Fonksiyonel bileşenler oluşturma" },
    { id: 3, title: "State ve Props", desc: "Veri akışı ve durum yönetimi" },
    { id: 4, title: "Hooks", desc: "useState, useEffect kullanımı" },
    { id: 5, title: "Router", desc: "Sayfalar arası gezinme" },
    { id: 6, title: "API Bağlantısı", desc: "Dış servislerle iletişim" }
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-muted/30 border-y">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Öğrenme Yolu</h2>
          <p className="text-muted-foreground text-lg">Adım adım React ve TypeScript uzmanlığına giden yol haritası.</p>
        </div>

        <div className="relative">
          {/* Mobile vertical line */}
          <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-border md:hidden" />
          
          {/* Desktop horizontal line */}
          <div className="absolute top-[27px] left-8 right-8 h-0.5 bg-border hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-4 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-row md:flex-col items-start md:items-center gap-4 relative">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-background border-2 border-primary shadow-sm">
                  <span className="text-xl font-bold text-primary">{step.id}</span>
                </div>
                
                <div className="pt-2 md:pt-0 md:text-center flex-1">
                  <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
