import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FaqSection() {
  const faqs = [
    {
      q: "React nedir ve neden kullanılır?",
      a: "React, Facebook (Meta) tarafından geliştirilen açık kaynaklı bir JavaScript kütüphanesidir. Kullanıcı arayüzleri (UI) oluşturmak için kullanılır. Bileşen bazlı mimarisi ve sanal DOM (Virtual DOM) özelliği sayesinde hızlı, tekrar kullanılabilir ve bakımı kolay web uygulamaları geliştirmeyi sağlar."
    },
    {
      q: "TypeScript React projelerine ne katar?",
      a: "TypeScript, JavaScript'in tip korumalı (type-safe) bir üst kümesidir. React projelerinde kullanıldığında geliştirme aşamasında hataları yakalar, daha iyi otomatik tamamlama (intellisense) sunar ve props/state gibi verilerin yapısını belirginleştirerek kodun okunabilirliğini ve güvenilirliğini artırır."
    },
    {
      q: "JSX ile TSX arasındaki fark nedir?",
      a: "JSX (JavaScript XML), React'te JavaScript içine HTML benzeri kod yazmamızı sağlayan formattır. TSX ise JSX'in TypeScript destekli versiyonudur. TSX dosyalarında TypeScript tiplerini, arayüzlerini ve tip kontrollerini JSX kodlarıyla birlikte kullanabiliriz."
    },
    {
      q: "useState hook nasıl kullanılır?",
      a: "useState, fonksiyonel bileşenlerde durum (state) yönetimi için kullanılır. İki değer döndüren bir dizi döner: mevcut durum değeri ve bu durumu güncellemek için kullanılacak fonksiyon. Örnek: `const [isim, setIsim] = useState('Ahmet')`."
    },
    {
      q: "Props ve State arasındaki fark nedir?",
      a: "Props, verileri üst bileşenden alt bileşene aktarmak için kullanılır ve salt okunurdur (değiştirilemez). State ise bileşenin kendi içinde tuttuğu, zamanla değişebilen verilerdir. State değiştiğinde React o bileşeni tekrar render eder."
    },
    {
      q: "Bileşen (Component) nedir ve nasıl oluşturulur?",
      a: "Bileşenler, kullanıcı arayüzünü oluşturan bağımsız ve tekrar kullanılabilir parçalardır. Modern React'te genellikle fonksiyonlar olarak oluşturulurlar. Bir fonksiyon oluşturup JSX/TSX döndürerek ve `export` ederek bir bileşen yaratabilirsiniz."
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Sık Sorulan Sorular</h2>
        <p className="text-muted-foreground text-lg">React ve TypeScript hakkında en çok merak edilen konular.</p>
      </div>

      <Accordion type="single" collapsible className="w-full" data-testid="accordion-faq">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left font-medium text-lg">{faq.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-base">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
