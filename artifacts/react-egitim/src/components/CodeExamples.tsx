import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function CodeExamples() {
  const examples = [
    {
      id: 1,
      title: "Props ile Component",
      desc: "TypeScript arayüzü ile props alan bileşen",
      code: `interface CardProps {
  title: string;
  count: number;
}

export const StatsCard = ({ title, count }: CardProps) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="text-2xl font-bold">{count}</p>
    </div>
  );
};`,
      badge: "Temel"
    },
    {
      id: 2,
      title: "useState ve Generics",
      desc: "State hook'unu TypeScript ile güvenli kullanma",
      code: `import { useState } from 'react';

interface User {
  id: string;
  name: string;
}

export const UserProfile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // ...
};`,
      badge: "State"
    },
    {
      id: 3,
      title: "useEffect ve Cleanup",
      desc: "Yan etkileri (side effects) yönetme",
      code: `import { useEffect, useState } from 'react';

export const WindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    // Temizlik (Cleanup) fonksiyonu
    return () => window.removeEventListener('resize', handleResize);
  }, []); // Boş dizi: sadece ilk render'da çalışır

  return <div>Genişlik: {width}px</div>;
};`,
      badge: "Efektler"
    }
  ];

  return (
    <section id="examples" className="py-16 md:py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Kod Örnekleri</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Günlük React geliştirmede sıkça karşılaşacağınız desenler ve yapılar.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examples.map(example => (
          <Card key={example.id} className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md hover:border-primary/50">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary">{example.badge}</Badge>
              </div>
              <CardTitle className="text-xl">{example.title}</CardTitle>
              <CardDescription>{example.desc}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <div className="h-full bg-gray-950 text-gray-50 text-xs md:text-sm font-mono overflow-x-auto">
                <pre className="p-4 h-full">
                  <code dangerouslySetInnerHTML={{ __html: highlightCode(example.code) }} />
                </pre>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

// Simple regex-based syntax highlighter for display purposes
function highlightCode(code: string) {
  let highlighted = code
    .replace(/import|export|const|return|interface|let|var/g, '<span class="text-pink-400">$&</span>')
    .replace(/useState|useEffect|window|document/g, '<span class="text-blue-400">$&</span>')
    .replace(/string|number|boolean|null/g, '<span class="text-teal-300">$&</span>')
    .replace(/([a-zA-Z0-9_]+Props)/g, '<span class="text-yellow-200">$&</span>')
    .replace(/('[^']*'|"[^"]*")/g, '<span class="text-green-300">$&</span>')
    .replace(/(&lt;)(.*?)(&gt;)/g, '<span class="text-gray-300">$1</span><span class="text-blue-300">$2</span><span class="text-gray-300">$3</span>')
    .replace(/\/\/.*/g, '<span class="text-gray-500">$&</span>');
  return highlighted;
}
