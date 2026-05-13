import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TopicsSection } from "@/components/TopicsSection";
import { TodoDemo } from "@/components/TodoDemo";
import { CodeExamples } from "@/components/CodeExamples";
import { LearningPath } from "@/components/LearningPath";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { ImageSection } from "@/components/ImageSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main>
        <Hero />
        <ImageSection />
        <TopicsSection />
        <TodoDemo />
        <CodeExamples />
        <LearningPath />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
