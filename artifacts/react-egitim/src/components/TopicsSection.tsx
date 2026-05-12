import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export function TopicsSection() {
  return (
    <section id="topics" className="py-16 md:py-24 px-4 bg-muted/30 border-y">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">React TSX Konuları</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">Modern React geliştirmede bilmeniz gereken temel kavramlar, açıklamalar ve kod örnekleri.</p>
        </div>

        <Tabs defaultValue="jsx" className="w-full" data-testid="tabs-topics">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 mb-8 gap-1">
            <TabsTrigger value="jsx" className="py-2.5 data-[state=active]:bg-background">JSX/TSX Nedir</TabsTrigger>
            <TabsTrigger value="components" className="py-2.5 data-[state=active]:bg-background">Fonksiyonel Bileşenler</TabsTrigger>
            <TabsTrigger value="props" className="py-2.5 data-[state=active]:bg-background">Props Kullanımı</TabsTrigger>
            <TabsTrigger value="state" className="py-2.5 data-[state=active]:bg-background">State ve Hooks</TabsTrigger>
          </TabsList>

          <TabsContent value="jsx">
            <Card>
              <CardContent className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-semibold">JSX ve TSX</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    JSX, JavaScript içine HTML benzeri kod yazmamızı sağlayan bir sözdizimi uzantısıdır. TSX ise bunun TypeScript destekli versiyonudur. React, bileşenleri oluştururken bu yapıyı kullanır. 
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    TSX sayesinde yazdığımız HTML benzeri kodlar derleme aşamasında normal JavaScript fonksiyonlarına (React.createElement) dönüştürülür ve tipler kontrol edilir.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="rounded-lg overflow-hidden border bg-gray-950 text-gray-50 text-sm font-mono">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 text-gray-400 text-xs flex items-center gap-2">
                      <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                      <span className="ml-2">Greeting.tsx</span>
                    </div>
                    <pre className="p-4 overflow-x-auto">
                      <code>
<span className="text-pink-400">const</span> <span className="text-blue-400">element</span> <span className="text-pink-400">=</span> (
  <span className="text-gray-300">&lt;</span><span className="text-blue-300">div</span> <span className="text-yellow-300">className</span><span className="text-gray-300">=</span><span className="text-green-300">"greeting"</span><span className="text-gray-300">&gt;</span>
    <span className="text-gray-300">&lt;</span><span className="text-blue-300">h1</span><span className="text-gray-300">&gt;</span>Merhaba Dünya!<span className="text-gray-300">&lt;/</span><span className="text-blue-300">h1</span><span className="text-gray-300">&gt;</span>
    <span className="text-gray-300">&lt;</span><span className="text-blue-300">p</span><span className="text-gray-300">&gt;</span>Bu bir TSX örneğidir.<span className="text-gray-300">&lt;/</span><span className="text-blue-300">p</span><span className="text-gray-300">&gt;</span>
  <span className="text-gray-300">&lt;/</span><span className="text-blue-300">div</span><span className="text-gray-300">&gt;</span>
);
                      </code>
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="components">
            <Card>
              <CardContent className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-semibold">Fonksiyonel Bileşenler</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    React uygulamasının temel yapı taşları bileşenlerdir (components). Modern React'te bileşenleri sınıf yerine fonksiyon olarak tanımlıyoruz. 
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Her fonksiyonel bileşen, UI'ın bir parçasını temsil eder ve ekranda ne görünmesi gerektiğini belirten JSX/TSX döndürür.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="rounded-lg overflow-hidden border bg-gray-950 text-gray-50 text-sm font-mono">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 text-gray-400 text-xs flex items-center gap-2">
                      <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                      <span className="ml-2">UserProfile.tsx</span>
                    </div>
                    <pre className="p-4 overflow-x-auto">
                      <code>
<span className="text-pink-400">export function</span> <span className="text-yellow-200">UserProfile</span>() &#123;
  <span className="text-pink-400">return</span> (
    <span className="text-gray-300">&lt;</span><span className="text-blue-300">div</span> <span className="text-yellow-300">className</span><span className="text-gray-300">=</span><span className="text-green-300">"profile-card"</span><span className="text-gray-300">&gt;</span>
      <span className="text-gray-300">&lt;</span><span className="text-blue-300">img</span> <span className="text-yellow-300">src</span><span className="text-gray-300">=</span><span className="text-green-300">"/avatar.png"</span> <span className="text-yellow-300">alt</span><span className="text-gray-300">=</span><span className="text-green-300">"Kullanıcı"</span> <span className="text-gray-300">/&gt;</span>
      <span className="text-gray-300">&lt;</span><span className="text-blue-300">h2</span><span className="text-gray-300">&gt;</span>Ahmet Yılmaz<span className="text-gray-300">&lt;/</span><span className="text-blue-300">h2</span><span className="text-gray-300">&gt;</span>
      <span className="text-gray-300">&lt;</span><span className="text-blue-300">p</span><span className="text-gray-300">&gt;</span>Yazılım Geliştirici<span className="text-gray-300">&lt;/</span><span className="text-blue-300">p</span><span className="text-gray-300">&gt;</span>
    <span className="text-gray-300">&lt;/</span><span className="text-blue-300">div</span><span className="text-gray-300">&gt;</span>
  );
&#125;
                      </code>
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="props">
            <Card>
              <CardContent className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-semibold">Props ile Veri İletimi</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Bileşenler arası veri aktarımı "props" (özellikler) aracılığıyla yapılır. Props'lar yukarıdan aşağıya (üst bileşenden alt bileşene) doğru akar ve değiştirilemezler (read-only).
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    TypeScript ile props'ların yapısını arayüzler (interfaces) aracılığıyla tanımlayarak güvenli kod yazarız.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="rounded-lg overflow-hidden border bg-gray-950 text-gray-50 text-sm font-mono">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 text-gray-400 text-xs flex items-center gap-2">
                      <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                      <span className="ml-2">Button.tsx</span>
                    </div>
                    <pre className="p-4 overflow-x-auto">
                      <code>
<span className="text-pink-400">interface</span> <span className="text-teal-300">ButtonProps</span> &#123;
  <span className="text-blue-400">text</span>: <span className="text-teal-300">string</span>;
  <span className="text-blue-400">onClick</span>?: () =&gt; <span className="text-teal-300">void</span>;
  <span className="text-blue-400">isPrimary</span>?: <span className="text-teal-300">boolean</span>;
&#125;

<span className="text-pink-400">export function</span> <span className="text-yellow-200">Button</span>(&#123; <span className="text-blue-400">text</span>, <span className="text-blue-400">onClick</span>, <span className="text-blue-400">isPrimary</span> &#125;: <span className="text-teal-300">ButtonProps</span>) &#123;
  <span className="text-pink-400">return</span> (
    <span className="text-gray-300">&lt;</span><span className="text-blue-300">button</span> 
      <span className="text-yellow-300">onClick</span><span className="text-gray-300">=</span>&#123;<span className="text-blue-400">onClick</span>&#125;
      <span className="text-yellow-300">className</span><span className="text-gray-300">=</span>&#123;<span className="text-blue-400">isPrimary</span> ? <span className="text-green-300">"btn-primary"</span> : <span className="text-green-300">"btn-default"</span>&#125;
    <span className="text-gray-300">&gt;</span>
      &#123;<span className="text-blue-400">text</span>&#125;
    <span className="text-gray-300">&lt;/</span><span className="text-blue-300">button</span><span className="text-gray-300">&gt;</span>
  );
&#125;
                      </code>
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="state">
            <Card>
              <CardContent className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-semibold">State ve Hooks</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Bileşenlerinizin zaman içinde değişen verilerini saklamak için <code>useState</code> hook'unu kullanırız. Durum (state) değiştiğinde, React bileşeni otomatik olarak yeniden oluşturur.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    TypeScript'te state'in tipini belirlemek için generic tipleri kullanırız: <code>useState&lt;number&gt;(0)</code>.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="rounded-lg overflow-hidden border bg-gray-950 text-gray-50 text-sm font-mono">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 text-gray-400 text-xs flex items-center gap-2">
                      <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                      <span className="ml-2">Counter.tsx</span>
                    </div>
                    <pre className="p-4 overflow-x-auto">
                      <code>
<span className="text-pink-400">import</span> &#123; <span className="text-blue-400">useState</span> &#125; <span className="text-pink-400">from</span> <span className="text-green-300">"react"</span>;

<span className="text-pink-400">export function</span> <span className="text-yellow-200">Counter</span>() &#123;
  <span className="text-gray-500">// TypeScript tipi otomatik olarak 'number' çıkarır</span>
  <span className="text-pink-400">const</span> [<span className="text-blue-400">count</span>, <span className="text-blue-400">setCount</span>] <span className="text-pink-400">=</span> <span className="text-yellow-200">useState</span>(<span className="text-orange-400">0</span>);

  <span className="text-pink-400">return</span> (
    <span className="text-gray-300">&lt;</span><span className="text-blue-300">div</span><span className="text-gray-300">&gt;</span>
      <span className="text-gray-300">&lt;</span><span className="text-blue-300">p</span><span className="text-gray-300">&gt;</span>Sayaç: &#123;<span className="text-blue-400">count</span>&#125;<span className="text-gray-300">&lt;/</span><span className="text-blue-300">p</span><span className="text-gray-300">&gt;</span>
      <span className="text-gray-300">&lt;</span><span className="text-blue-300">button</span> <span className="text-yellow-300">onClick</span><span className="text-gray-300">=</span>&#123;() =&gt; <span className="text-yellow-200">setCount</span>(<span className="text-blue-400">count</span> + <span className="text-orange-400">1</span>)&#125;<span className="text-gray-300">&gt;</span>
        Arttır
      <span className="text-gray-300">&lt;/</span><span className="text-blue-300">button</span><span className="text-gray-300">&gt;</span>
    <span className="text-gray-300">&lt;/</span><span className="text-blue-300">div</span><span className="text-gray-300">&gt;</span>
  );
&#125;
                      </code>
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
