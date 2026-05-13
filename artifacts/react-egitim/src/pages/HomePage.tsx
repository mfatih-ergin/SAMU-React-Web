import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TodoDemo } from "@/components/TodoDemo";
import { LearningPath } from "@/components/LearningPath";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { ImageSection } from "@/components/ImageSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main>
        <Hero />
        <ImageSection />
        <LearningPath />
        <FaqSection />
        <TodoDemo />
      </main>
      <Footer />
    </div>
  );
}
