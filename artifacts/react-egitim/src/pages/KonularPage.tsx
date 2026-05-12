import { useState } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronRight, BookOpen, Code2, Layers, Zap, Navigation, Globe } from "lucide-react";

interface Topic {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  sections: Section[];
}

interface Section {
  heading: string;
  body: string;
  code?: string;
}

const topics: Topic[] = [
  {
    id: 1,
    slug: "react-temelleri",
    title: "React Temelleri",
    subtitle: "JSX, DOM ve Virtual DOM kavramları",
    icon: <BookOpen className="h-5 w-5" />,
    color: "bg-violet-500",
    sections: [
      {
        heading: "React Nedir?",
        body: "React, Meta (Facebook) tarafından geliştirilen ve kullanıcı arayüzleri oluşturmak için kullanılan açık kaynaklı bir JavaScript kütüphanesidir. 2013 yılında tanıtılan React, bileşen (component) tabanlı mimarisi sayesinde büyük ve karmaşık uygulamaları yönetilebilir parçalara bölmeyi mümkün kılar.",
      },
      {
        heading: "DOM ve Virtual DOM",
        body: "Tarayıcı, bir HTML sayfasını işlerken Document Object Model (DOM) adı verilen ağaç yapısı oluşturur. Geleneksel yaklaşımda JavaScript ile DOM doğrudan güncellenir; ancak bu işlem yavaş ve maliyetlidir. React, Virtual DOM adı verilen hafif bir DOM kopyasını bellekte tutar. Bir değişiklik olduğunda React önce Virtual DOM üzerinde güncelleme yapar, ardından gerçek DOM ile karşılaştırarak (diffing) yalnızca değişen kısımları günceller. Bu yaklaşım performansı önemli ölçüde artırır.",
        code: `// Geleneksel DOM manipülasyonu (vanilla JS)
document.getElementById("title").innerHTML = "Merhaba Dünya";

// React yaklaşımı — sadece değişen kısmı günceller
function Baslik() {
  return <h1>Merhaba Dünya</h1>;
}`,
      },
      {
        heading: "JSX Nedir?",
        body: "JSX (JavaScript XML), JavaScript içinde HTML benzeri sözdizimi yazmanızı sağlayan bir JavaScript uzantısıdır. JSX, tarayıcı tarafından doğrudan çalıştırılamaz; Babel gibi araçlar tarafından saf JavaScript'e dönüştürülür. TSX ise TypeScript ile JSX'in birleşimidir ve tip güvenliği ekler.",
        code: `// JSX görünüm
const element = <h1 className="baslik">Merhaba, {kullanici.isim}!</h1>;

// Babel'in ürettiği gerçek JS kodu
const element = React.createElement(
  "h1",
  { className: "baslik" },
  "Merhaba, " + kullanici.isim + "!"
);`,
      },
      {
        heading: "JSX Kuralları",
        body: "JSX yazarken dikkat edilmesi gereken bazı temel kurallar vardır: tek bir kök element dönmek zorundasınız (veya Fragment kullanmalısınız), HTML'den farklı olarak class yerine className, for yerine htmlFor kullanılır ve her etiketin kapatılması gerekir.",
        code: `// Dogru: tek kök element veya Fragment
function BilesenOrnegi() {
  return (
    <>
      <h1 className="baslik">Başlık</h1>
      <p>Paragraf metni.</p>
    </>
  );
}

// Dogru: self-closing etiketler kapatılmalı
function Form() {
  return (
    <form>
      <input type="text" />
      <img src="logo.png" alt="Logo" />
    </form>
  );
}`,
      },
    ],
  },
  {
    id: 2,
    slug: "bilesen",
    title: "Bileşenler",
    subtitle: "Fonksiyonel bileşenler oluşturma",
    icon: <Layers className="h-5 w-5" />,
    color: "bg-blue-500",
    sections: [
      {
        heading: "Bileşen Nedir?",
        body: "Bileşenler, React uygulamalarının yapı taşlarıdır. Her bileşen, kendi mantığını ve görünümünü kapsülleyen bağımsız ve yeniden kullanılabilir bir kod parçasıdır. Bir bileşeni, JSX döndüren bir JavaScript fonksiyonu olarak düşünebilirsiniz.",
      },
      {
        heading: "Fonksiyonel Bileşen Yapısı",
        body: "Modern React'te bileşenler fonksiyon olarak yazılır. Bileşen isimleri büyük harfle başlamalıdır — bu sayede React, bileşenler ile HTML etiketlerini ayırt eder. TypeScript ile birlikte kullanıldığında bileşen props'larını tip güvenli şekilde tanımlayabilirsiniz.",
        code: `// Basit bir fonksiyonel bileşen (TSX)
function SelamVer() {
  return <h1>Merhaba!</h1>;
}

// Props alan bileşen
interface KartProps {
  baslik: string;
  aciklama: string;
  renk?: string; // isteğe bağlı prop
}

function Kart({ baslik, aciklama, renk = "mavi" }: KartProps) {
  return (
    <div className={\`kart kart--\${renk}\`}>
      <h2>{baslik}</h2>
      <p>{aciklama}</p>
    </div>
  );
}`,
      },
      {
        heading: "Bileşen Kullanımı",
        body: "Oluşturduğunuz bileşenler HTML etiketleri gibi kullanılır. Bileşenleri birbirinin içine yerleştirerek (composition) daha karmaşık arayüzler oluşturabilirsiniz.",
        code: `// Bileşen kullanımı
function Uygulama() {
  return (
    <div>
      <SelamVer />
      <Kart
        baslik="React Temelleri"
        aciklama="JSX, bileşenler ve Virtual DOM hakkında her şey."
        renk="mor"
      />
      <Kart
        baslik="State ve Props"
        aciklama="Veri akışı ve durum yönetimi."
      />
    </div>
  );
}`,
      },
      {
        heading: "Bileşen Dosya Yapısı",
        body: "Her bileşeni kendi dosyasında tutmak okunabilirliği ve yeniden kullanılabilirliği artırır. Genel kabul gören yaklaşım, bileşen adıyla aynı isimde .tsx dosyası oluşturmaktır.",
        code: `// src/components/Kart.tsx
interface KartProps {
  baslik: string;
  aciklama: string;
}

export function Kart({ baslik, aciklama }: KartProps) {
  return (
    <div className="kart">
      <h2>{baslik}</h2>
      <p>{aciklama}</p>
    </div>
  );
}

// src/pages/AnaSayfa.tsx
import { Kart } from "@/components/Kart";

export default function AnaSayfa() {
  return (
    <main>
      <Kart baslik="Merhaba" aciklama="İlk bileşenim!" />
    </main>
  );
}`,
      },
    ],
  },
  {
    id: 3,
    slug: "state-props",
    title: "State ve Props",
    subtitle: "Veri akışı ve durum yönetimi",
    icon: <Code2 className="h-5 w-5" />,
    color: "bg-cyan-500",
    sections: [
      {
        heading: "Props Nedir?",
        body: "Props (properties), bir bileşenden diğerine veri aktarmanın yoludur. Veriler her zaman yukarıdan aşağıya (parent'tan child'a) akar. Props salt okunurdur — bir bileşen kendi props'larını değiştiremez.",
        code: `interface KullaniciBilgisiProps {
  isim: string;
  yas: number;
  aktif: boolean;
}

function KullaniciBilgisi({ isim, yas, aktif }: KullaniciBilgisiProps) {
  return (
    <div>
      <h3>{isim}</h3>
      <p>Yaş: {yas}</p>
      <span>{aktif ? "Çevrimiçi" : "Çevrimdışı"}</span>
    </div>
  );
}

// Kullanım
<KullaniciBilgisi isim="Ali" yas={25} aktif={true} />`,
      },
      {
        heading: "State Nedir?",
        body: "State, bir bileşenin kendi içinde tuttuğu ve zaman içinde değişebilen veridir. State değiştiğinde React bileşeni otomatik olarak yeniden render eder. Fonksiyonel bileşenlerde state yönetimi için useState hook'u kullanılır.",
        code: `import { useState } from "react";

function Sayac() {
  // [mevcut değer, güncelleme fonksiyonu]
  const [sayi, setSayi] = useState<number>(0);

  return (
    <div>
      <p>Sayı: {sayi}</p>
      <button onClick={() => setSayi(sayi + 1)}>Artır</button>
      <button onClick={() => setSayi(sayi - 1)}>Azalt</button>
      <button onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
  );
}`,
      },
      {
        heading: "Props ve State Farkı",
        body: "Props dışarıdan gelir ve değiştirilemez; state ise bileşenin kendi içinde yönettiği ve değişebilen veridir. Props parent bileşenden aktarılır, state ise useState ile tanımlanır.",
        code: `// Props: parent'tan geliyor, değiştirilemez
function GostergePaneli({ renk }: { renk: string }) {
  return <div style={{ backgroundColor: renk }} />;
}

// State: bileşenin kendisi yönetiyor
function RenkSecici() {
  const [seciliRenk, setSeciliRenk] = useState<string>("mavi");

  return (
    <div>
      <GostergePaneli renk={seciliRenk} />
      <button onClick={() => setSeciliRenk("kirmizi")}>Kırmızı</button>
      <button onClick={() => setSeciliRenk("yesil")}>Yeşil</button>
    </div>
  );
}`,
      },
      {
        heading: "State ile Nesne ve Dizi Güncelleme",
        body: "State bir nesne veya dizi olduğunda, değeri doğrudan değiştirmek yerine her zaman yeni bir kopya oluşturarak güncelleyin. React, referans eşitliğiyle değişiklikleri takip eder.",
        code: `interface Kullanici {
  isim: string;
  yas: number;
}

function ProfilDuzenle() {
  const [kullanici, setKullanici] = useState<Kullanici>({
    isim: "Ali",
    yas: 25,
  });

  const yasGuncelle = () => {
    // DOGRU: spread ile yeni nesne oluştur
    setKullanici({ ...kullanici, yas: kullanici.yas + 1 });
    // YANLIS: kullanici.yas = kullanici.yas + 1
  };

  const [liste, setListe] = useState<string[]>(["elma", "armut"]);

  const elemanEkle = (yeniEleman: string) => {
    setListe([...liste, yeniEleman]);
  };

  return <div>{kullanici.isim} — Yaş: {kullanici.yas}</div>;
}`,
      },
    ],
  },
  {
    id: 4,
    slug: "hooks",
    title: "Hooks",
    subtitle: "useState, useEffect ve diğer hook'lar",
    icon: <Zap className="h-5 w-5" />,
    color: "bg-yellow-500",
    sections: [
      {
        heading: "Hook Nedir?",
        body: "Hook'lar, fonksiyonel bileşenler içinde React özelliklerini kullanmanızı sağlayan özel fonksiyonlardır. React 16.8 ile tanıtılan hook'lar, 'use' önekiyle başlar ve yalnızca bileşenlerin en üst düzeyinde çağrılabilir — döngüler veya koşullar içinde kullanılamazlar.",
      },
      {
        heading: "useState",
        body: "useState, bir bileşene yerel state eklemenin temel yoludur. Başlangıç değeri alır ve mevcut değer ile güncelleme fonksiyonunu içeren bir dizi döner.",
        code: `import { useState } from "react";

function Sepet() {
  const [urunler, setUrunler] = useState<string[]>([]);
  const [toplam, setToplam] = useState<number>(0);

  const urunEkle = (urun: string, fiyat: number) => {
    setUrunler(onceki => [...onceki, urun]);
    setToplam(onceki => onceki + fiyat);
  };

  return (
    <div>
      <ul>{urunler.map((u, i) => <li key={i}>{u}</li>)}</ul>
      <p>Toplam: {toplam} TL</p>
      <button onClick={() => urunEkle("Elma", 5)}>Elma Ekle</button>
    </div>
  );
}`,
      },
      {
        heading: "useEffect",
        body: "useEffect, bileşenin dışına çıkan işlemleri (yan etkiler) yönetmek için kullanılır: API çağrıları, abonelikler, DOM manipülasyonları gibi. İkinci parametre olan bağımlılık dizisi, effect'in ne zaman çalışacağını belirler.",
        code: `import { useState, useEffect } from "react";

interface Gonderi {
  id: number;
  baslik: string;
}

function GonderiListesi() {
  const [gonderiler, setGonderiler] = useState<Gonderi[]>([]);
  const [yukleniyor, setYukleniyor] = useState<boolean>(true);

  useEffect(() => {
    // [] = yalnızca ilk render'da çalışır
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => {
        setGonderiler(data);
        setYukleniyor(false);
      });

    // Temizleme fonksiyonu (cleanup)
    return () => {
      setGonderiler([]);
    };
  }, []);

  if (yukleniyor) return <p>Yükleniyor...</p>;

  return (
    <ul>
      {gonderiler.map(g => (
        <li key={g.id}>{g.baslik}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        heading: "useRef",
        body: "useRef, render'lar arasında değerini koruyan ancak değiştiğinde yeniden render tetiklemeyen bir referans oluşturur. En yaygın kullanımı DOM elementlerine doğrudan erişimdir.",
        code: `import { useRef, useEffect } from "react";

function OtomatikOdak() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Sayfa açıldığında input'a odaklan
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} placeholder="Otomatik odaklanıyor..." />;
}`,
      },
      {
        heading: "Özel Hook (Custom Hook)",
        body: "Kendi hook'larınızı yazarak mantığı bileşenler arasında paylaşabilirsiniz. Özel hook'lar 'use' önekiyle başlar ve içlerinde diğer hook'ları kullanabilirler.",
        code: `import { useState, useEffect } from "react";

// Özel hook: API'den veri çekme
function useVeriCek<T>(url: string) {
  const [veri, setVeri] = useState<T | null>(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setVeri)
      .catch(err => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, [url]);

  return { veri, yukleniyor, hata };
}

// Kullanım
function KullaniciProfili({ id }: { id: number }) {
  const { veri, yukleniyor } = useVeriCek<{ name: string }>(
    \`https://jsonplaceholder.typicode.com/users/\${id}\`
  );

  if (yukleniyor) return <p>Yükleniyor...</p>;
  return <p>{veri?.name}</p>;
}`,
      },
    ],
  },
  {
    id: 5,
    slug: "router",
    title: "Router",
    subtitle: "Sayfalar arası gezinme",
    icon: <Navigation className="h-5 w-5" />,
    color: "bg-green-500",
    sections: [
      {
        heading: "Client-Side Routing Nedir?",
        body: "Geleneksel web sitelerinde her sayfa geçişinde sunucuya yeni bir istek yapılır. React uygulamalarında ise client-side routing ile sayfa yenilenmeden URL değiştirilir ve ilgili bileşen gösterilir. Bu yaklaşım çok daha hızlı ve akıcı bir kullanıcı deneyimi sunar.",
      },
      {
        heading: "Wouter ile Routing",
        body: "Wouter, React uygulamaları için hafif ve TypeScript destekli bir routing kütüphanesidir. Route, Link ve useLocation gibi temel araçları sağlar. Bu projede de wouter kullanılmaktadır.",
        code: `import { Switch, Route, Link, useLocation } from "wouter";

function Uygulama() {
  return (
    <Switch>
      <Route path="/" component={AnaSayfa} />
      <Route path="/hakkimda" component={Hakkimda} />
      <Route path="/kullanici/:id" component={KullaniciDetay} />
      <Route>404 - Sayfa Bulunamadı</Route>
    </Switch>
  );
}

// Link bileşeni — <a> gibi davranır ama sayfayı yenilemez
function Navigasyon() {
  return (
    <nav>
      <Link href="/">Ana Sayfa</Link>
      <Link href="/hakkimda">Hakkımda</Link>
    </nav>
  );
}`,
      },
      {
        heading: "Dinamik Parametreler",
        body: "Route path'ine :parametre yazarak URL'den değer okuyabilirsiniz. useParams hook'u bu değerlere erişmenizi sağlar.",
        code: `import { useParams } from "wouter";

interface KullaniciParams {
  id: string;
}

function KullaniciDetay() {
  const { id } = useParams<KullaniciParams>();

  return (
    <div>
      <h1>Kullanıcı #{id}</h1>
    </div>
  );
}

// URL: /kullanici/42 → id = "42"`,
      },
      {
        heading: "Programatik Yönlendirme",
        body: "Kullanıcı bir işlem yaptıktan sonra (form gönderme, giriş yapma gibi) programatik olarak sayfa yönlendirmesi yapabilirsiniz. Bunun için useLocation hook'undan setLocation fonksiyonunu kullanın.",
        code: `import { useLocation } from "wouter";

function GirisFormu() {
  const [, setLocation] = useLocation();

  const girisYap = async () => {
    // API çağrısı...
    const basarili = true;

    if (basarili) {
      setLocation("/panel"); // /panel sayfasına yönlendir
    }
  };

  return (
    <form onSubmit={girisYap}>
      <button type="submit">Giriş Yap</button>
    </form>
  );
}`,
      },
    ],
  },
  {
    id: 6,
    slug: "api",
    title: "API Bağlantısı",
    subtitle: "Dış servislerle iletişim",
    icon: <Globe className="h-5 w-5" />,
    color: "bg-red-500",
    sections: [
      {
        heading: "Fetch API ile Veri Çekme",
        body: "React bileşenlerinde harici API'lerden veri çekmek için tarayıcının yerleşik fetch fonksiyonu kullanılır. API çağrıları genellikle useEffect içinde yapılır ve sonuçlar state'e kaydedilir.",
        code: `import { useState, useEffect } from "react";

interface Gonderi {
  id: number;
  baslik: string;
  govde: string;
}

function GonderiListesi() {
  const [gonderiler, setGonderiler] = useState<Gonderi[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then(res => {
        if (!res.ok) throw new Error("Veri alınamadı");
        return res.json();
      })
      .then((data: Gonderi[]) => setGonderiler(data))
      .catch(err => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) return <p>Yükleniyor...</p>;
  if (hata) return <p>Hata: {hata}</p>;

  return (
    <ul>
      {gonderiler.map(g => <li key={g.id}>{g.baslik}</li>)}
    </ul>
  );
}`,
      },
      {
        heading: "POST İsteği Gönderme",
        body: "Sunucuya yeni veri göndermek için fetch'i POST yöntemiyle kullanabilirsiniz. Content-Type başlığını ve JSON body'yi doğru şekilde ayarlamanız gerekir.",
        code: `interface YeniGonderi {
  baslik: string;
  govde: string;
  kullaniciId: number;
}

async function gonderiOlustur(gonderi: YeniGonderi): Promise<void> {
  const yanit = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(gonderi),
  });

  if (!yanit.ok) {
    throw new Error("Gönderi oluşturulamadı");
  }

  const olusturulan = await yanit.json();
  console.log("Oluşturuldu:", olusturulan);
}

// Bileşende kullanım
function YeniGonderiFormu() {
  const [baslik, setBaslik] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);

  const gonder = async () => {
    setGonderiliyor(true);
    try {
      await gonderiOlustur({ baslik, govde: "", kullaniciId: 1 });
      setBaslik("");
    } finally {
      setGonderiliyor(false);
    }
  };

  return (
    <div>
      <input value={baslik} onChange={e => setBaslik(e.target.value)} />
      <button onClick={gonder} disabled={gonderiliyor}>
        {gonderiliyor ? "Gönderiliyor..." : "Gönder"}
      </button>
    </div>
  );
}`,
      },
      {
        heading: "async/await Kullanımı",
        body: "Modern JavaScript'te async/await sözdizimi, Promise zinciri yerine daha okunabilir asenkron kod yazmanızı sağlar. try/catch bloğu ile hatalar temiz bir şekilde yakalanır.",
        code: `import { useState, useEffect } from "react";

interface Kullanici {
  id: number;
  name: string;
  email: string;
}

function KullaniciBilgisi({ id }: { id: number }) {
  const [kullanici, setKullanici] = useState<Kullanici | null>(null);

  useEffect(() => {
    // useEffect içindeki async fonksiyon
    const kullaniciyiGetir = async () => {
      try {
        const yanit = await fetch(
          \`https://jsonplaceholder.typicode.com/users/\${id}\`
        );
        if (!yanit.ok) throw new Error("Kullanıcı bulunamadı");
        const veri: Kullanici = await yanit.json();
        setKullanici(veri);
      } catch (hata) {
        console.error(hata);
      }
    };

    kullaniciyiGetir();
  }, [id]);

  if (!kullanici) return <p>Yükleniyor...</p>;

  return (
    <div>
      <h2>{kullanici.name}</h2>
      <p>{kullanici.email}</p>
    </div>
  );
}`,
      },
    ],
  },
];

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-gray-950 text-green-300 font-mono text-sm rounded-xl p-5 overflow-x-auto leading-relaxed border border-gray-800 mt-4">
      <code>{code}</code>
    </pre>
  );
}

function TopicCard({ topic, isSelected, onClick }: {
  topic: Topic;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      data-testid={`topic-card-${topic.id}`}
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
        isSelected
          ? "border-primary bg-primary/5 shadow-md"
          : "border-border hover:border-primary/40 hover:bg-muted/50"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`${topic.color} text-white rounded-lg p-2 flex-shrink-0`}>
          {topic.icon}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs shrink-0">{topic.id}</Badge>
            <span className={`font-semibold text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
              {topic.title}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{topic.subtitle}</p>
        </div>
        <ChevronRight className={`h-4 w-4 ml-auto shrink-0 transition-transform ${isSelected ? "rotate-90 text-primary" : "text-muted-foreground"}`} />
      </div>
    </button>
  );
}

export default function KonularPage() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const selectedTopic = topics.find(t => t.id === selectedId)!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">Konular</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-3">React Konuları</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            React ve TypeScript'in temel kavramlarını adım adım öğrenin. Her konu, açıklamalar ve gerçek kod örnekleriyle desteklenmektedir.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sol: konu listesi */}
          <aside className="lg:w-72 shrink-0">
            <div className="space-y-2 lg:sticky lg:top-24">
              {topics.map(topic => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  isSelected={topic.id === selectedId}
                  onClick={() => setSelectedId(topic.id)}
                />
              ))}
            </div>
          </aside>

          {/* Sağ: konu detayı */}
          <article className="flex-1 min-w-0">
            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-0">
                <div className="flex items-center gap-3 mb-8">
                  <div className={`${selectedTopic.color} text-white rounded-xl p-3`}>
                    {selectedTopic.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={`${selectedTopic.color} text-white border-0 text-xs`}>
                        Konu {selectedTopic.id}
                      </Badge>
                    </div>
                    <h2 className="text-2xl font-black">{selectedTopic.title}</h2>
                    <p className="text-muted-foreground">{selectedTopic.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-10">
                  {selectedTopic.sections.map((section, i) => (
                    <div key={i}>
                      <h3 className="text-xl font-bold mb-3 text-foreground">{section.heading}</h3>
                      <p className="text-muted-foreground leading-relaxed">{section.body}</p>
                      {section.code && <CodeBlock code={section.code} />}
                      {i < selectedTopic.sections.length - 1 && (
                        <Separator className="mt-10" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t">
                  <button
                    data-testid="button-prev-topic"
                    onClick={() => selectedId > 1 && setSelectedId(selectedId - 1)}
                    disabled={selectedId === 1}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="h-4 w-4 rotate-180" />
                    Önceki Konu
                  </button>
                  <button
                    data-testid="button-next-topic"
                    onClick={() => selectedId < topics.length && setSelectedId(selectedId + 1)}
                    disabled={selectedId === topics.length}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Sonraki Konu
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
