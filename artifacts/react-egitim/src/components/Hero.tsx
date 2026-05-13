import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";

export function Hero() {
  const scrollToTopics = () => {
    const element = document.getElementById("topics");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="py-24 md:py-32 px-4 max-w-6xl mx-auto flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <motion.img
          src="/react.svg"
          alt="React Logo"
          className="w-24 h-24 md:w-32 md:h-32 mb-8 drop-shadow-[0_0_25px_rgba(83,193,222,0.4)]"
          animate={{ rotate: 360 }} // animasyonun ne yapacağını belirler (360 derece döner)
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }} // animasyonun süresini, sonsuz tekrarını ve hızını belirler
        />

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-foreground">
          React ve TypeScript ile <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Modern Web Geliştirme</span>
        </h1>

        <p className="max-w-[42rem] mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
          Sıfırdan başlayarak JSX/TSX sözdizimini, modern fonksiyonel bileşenleri ve güçlü React hook'larını interaktif örneklerle öğrenin.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="w-full sm:w-auto gap-2" onClick={scrollToTopics} data-testid="button-start-learning">
            Öğrenmeye Başla <ArrowRight className="h-4 w-4" />
          </Button>
          {/* <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2" asChild data-testid="button-docs">
            <a href="https://react.dev" target="_blank" rel="noreferrer">
              <BookOpen className="h-4 w-4" /> Dökümantasyon
            </a>
          </Button> */}
        </div>
      </motion.div>
    </section>
  );
}
