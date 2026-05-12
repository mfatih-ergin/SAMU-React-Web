import { useState } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ChevronRight, BookOpen, Layers, Code2, Zap, Navigation, Globe,
  Plus, Trash2, Check, RefreshCw
} from "lucide-react";

interface Category {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  examples: Example[];
}

interface Example {
  title: string;
  description: string;
  code: string;
  demo?: React.ReactNode;
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-gray-950 text-green-300 font-mono text-sm rounded-xl p-5 overflow-x-auto leading-relaxed border border-gray-800">
      <code>{code}</code>
    </pre>
  );
}

// ─── Canlı demolar ───────────────────────────────────────────────────────────

function SayacDemo() {
  const [sayi, setSayi] = useState(0);
  return (
    <div className="flex items-center gap-3 mt-4 p-4 bg-muted/50 rounded-xl border">
      <Button size="sm" variant="outline" data-testid="button-azalt" onClick={() => setSayi(s => s - 1)}>−</Button>
      <span className="text-2xl font-black w-12 text-center text-primary">{sayi}</span>
      <Button size="sm" variant="outline" data-testid="button-artir" onClick={() => setSayi(s => s + 1)}>+</Button>
      <Button size="sm" variant="ghost" data-testid="button-sifirla" onClick={() => setSayi(0)}>Sıfırla</Button>
    </div>
  );
}

function PropsDemo() {
  const renkler = ["violet", "cyan", "emerald", "orange"];
  const [aktif, setAktif] = useState(0);

  interface EtiketProps { metin: string; renk: string; }
  function Etiket({ metin, renk }: EtiketProps) {
    return (
      <span className={`inline-block px-3 py-1 rounded-full text-white text-sm font-medium bg-${renk}-500`}>
        {metin}
      </span>
    );
  }

  return (
    <div className="mt-4 p-4 bg-muted/50 rounded-xl border space-y-3">
      <div className="flex flex-wrap gap-2">
        {renkler.map((r, i) => (
          <button key={r} data-testid={`button-renk-${i}`} onClick={() => setAktif(i)}
            className={`px-3 py-1 rounded-full text-sm font-medium border transition-all ${i === aktif ? "border-primary bg-primary text-white" : "border-border text-muted-foreground"}`}>
            {r}
          </button>
        ))}
      </div>
      <Etiket metin={`Seçili renk: ${renkler[aktif]}`} renk={renkler[aktif]} />
    </div>
  );
}

interface TodoItemType { id: number; metin: string; tamamlandi: boolean; }

function TodoDemo() {
  const [liste, setListe] = useState<TodoItemType[]>([
    { id: 1, metin: "useState öğren", tamamlandi: true },
    { id: 2, metin: "useEffect öğren", tamamlandi: false },
  ]);
  const [girdi, setGirdi] = useState("");

  const ekle = () => {
    if (!girdi.trim()) return;
    setListe(l => [...l, { id: Date.now(), metin: girdi.trim(), tamamlandi: false }]);
    setGirdi("");
  };

  const toggle = (id: number) =>
    setListe(l => l.map(item => item.id === id ? { ...item, tamamlandi: !item.tamamlandi } : item));

  const sil = (id: number) => setListe(l => l.filter(item => item.id !== id));

  return (
    <div className="mt-4 p-4 bg-muted/50 rounded-xl border space-y-3">
      <div className="flex gap-2">
        <input
          data-testid="input-todo"
          value={girdi}
          onChange={e => setGirdi(e.target.value)}
          onKeyDown={e => e.key === "Enter" && ekle()}
          placeholder="Yeni görev..."
          className="flex-1 px-3 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Button size="sm" data-testid="button-todo-ekle" onClick={ekle}><Plus className="h-4 w-4" /></Button>
      </div>
      <ul className="space-y-2">
        {liste.map(item => (
          <li key={item.id} className="flex items-center gap-2 text-sm">
            <button data-testid={`button-toggle-${item.id}`} onClick={() => toggle(item.id)}
              className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${item.tamamlandi ? "bg-primary border-primary" : "border-border"}`}>
              {item.tamamlandi && <Check className="h-3 w-3 text-white" />}
            </button>
            <span className={item.tamamlandi ? "line-through text-muted-foreground" : ""}>{item.metin}</span>
            <button data-testid={`button-sil-${item.id}`} onClick={() => sil(item.id)} className="ml-auto text-muted-foreground hover:text-destructive transition-colors">
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HooksDemo() {
  const [sayi, setSayi] = useState(0);
  const [gecmis, setGecmis] = useState<number[]>([]);

  const artir = () => {
    setGecmis(g => [...g.slice(-4), sayi]);
    setSayi(s => s + 1);
  };
  const sifirla = () => { setSayi(0); setGecmis([]); };

  return (
    <div className="mt-4 p-4 bg-muted/50 rounded-xl border space-y-3">
      <div className="flex items-center gap-3">
        <span className="text-3xl font-black text-primary">{sayi}</span>
        <Button size="sm" data-testid="button-hooks-artir" onClick={artir}>Artır</Button>
        <Button size="sm" variant="ghost" data-testid="button-hooks-sifirla" onClick={sifirla}>
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
      {gecmis.length > 0 && (
        <div className="text-sm text-muted-foreground">
          Geçmiş: {gecmis.map((v, i) => (
            <span key={i} className="inline-block px-2 py-0.5 rounded bg-muted text-xs font-mono mr-1">{v}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function RouterDemo() {
  const [aktifSayfa, setAktifSayfa] = useState("anasayfa");
  const sayfalar = [
    { id: "anasayfa", label: "Ana Sayfa", icerik: "Ana sayfa içeriği buraya gelir." },
    { id: "hakkinda", label: "Hakkında", icerik: "Bu uygulama React ile yapılmıştır." },
    { id: "iletisim", label: "İletişim", icerik: "bizimle@iletisim.com adresinden ulaşın." },
  ];

  return (
    <div className="mt-4 border rounded-xl overflow-hidden">
      <div className="flex border-b bg-muted/30">
        {sayfalar.map(s => (
          <button
            key={s.id}
            data-testid={`button-route-${s.id}`}
            onClick={() => setAktifSayfa(s.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${aktifSayfa === s.id ? "bg-background text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="p-4 text-sm text-muted-foreground">
        <code className="text-xs bg-muted px-2 py-0.5 rounded font-mono text-primary">/{aktifSayfa}</code>
        <p className="mt-2">{sayfalar.find(s => s.id === aktifSayfa)?.icerik}</p>
      </div>
    </div>
  );
}

function ApiDemo() {
  const [durum, setDurum] = useState<"bosta" | "yukleniyor" | "basarili" | "hata">("bosta");
  const [veri, setVeri] = useState<{ title: string } | null>(null);

  const veriCek = async () => {
    setDurum("yukleniyor");
    try {
      const yanit = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const json = await yanit.json();
      setVeri(json);
      setDurum("basarili");
    } catch {
      setDurum("hata");
    }
  };

  return (
    <div className="mt-4 p-4 bg-muted/50 rounded-xl border space-y-3">
      <Button size="sm" data-testid="button-api-cek" onClick={veriCek} disabled={durum === "yukleniyor"}>
        {durum === "yukleniyor" ? "Yükleniyor..." : "API'den Veri Çek"}
      </Button>
      {durum === "basarili" && veri && (
        <div className="text-sm p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-700 dark:text-green-400">
          <strong>Başarılı:</strong> {veri.title}
        </div>
      )}
      {durum === "hata" && (
        <div className="text-sm p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-700 dark:text-red-400">
          Bağlantı hatası. Tekrar deneyin.
        </div>
      )}
    </div>
  );
}

// ─── Veri ────────────────────────────────────────────────────────────────────

const categories: Category[] = [
  {
    id: 1,
    title: "React Temelleri",
    subtitle: "JSX, DOM ve Virtual DOM",
    icon: <BookOpen className="h-5 w-5" />,
    color: "bg-violet-500",
    examples: [
      {
        title: "İlk JSX Bileşeni",
        description: "JSX ile basit bir React bileşeni nasıl yazılır. HTML benzeri sözdiziminin JavaScript'e dönüştürülmesi.",
        code: `// Basit JSX bileşeni
function SelamVer() {
  const isim = "Dünya";
  return (
    <div>
      <h1>Merhaba, {isim}!</h1>
      <p>Bu bir JSX bileşenidir.</p>
    </div>
  );
}

// JSX'te ifadeler süslü parantez içinde
function Hesapla() {
  const a = 10;
  const b = 20;
  return <p>{a} + {b} = {a + b}</p>;
}`,
      },
      {
        title: "Koşullu Render",
        description: "Koşula bağlı olarak farklı içerik gösterme. Üçlü operatör ve kısa devre değerlendirme.",
        code: `function HavaDurumu({ sicaklik }: { sicaklik: number }) {
  return (
    <div>
      {sicaklik > 30
        ? <p>Hava çok sıcak!</p>
        : <p>Hava normal.</p>
      }
      {sicaklik < 0 && <p>Don uyarısı!</p>}
    </div>
  );
}

// Kullanım
<HavaDurumu sicaklik={35} />  // "Hava çok sıcak!" gösterir
<HavaDurumu sicaklik={-5} />  // "Don uyarısı!" gösterir`,
      },
      {
        title: "Liste Render",
        description: "Dizi verilerini JSX listesine dönüştürme. key prop'unun önemi.",
        code: `const meyveler = ["Elma", "Armut", "Muz", "Çilek"];

function MeyveListesi() {
  return (
    <ul>
      {meyveler.map((meyve, index) => (
        // key prop her liste elemanında zorunlu
        <li key={index}>{meyve}</li>
      ))}
    </ul>
  );
}

// Nesne dizisiyle
interface Urun { id: number; ad: string; fiyat: number; }
const urunler: Urun[] = [
  { id: 1, ad: "React Kitabı", fiyat: 150 },
  { id: 2, ad: "TypeScript Kursu", fiyat: 299 },
];

function UrunListesi() {
  return (
    <ul>
      {urunler.map(urun => (
        <li key={urun.id}>{urun.ad} — {urun.fiyat} TL</li>
      ))}
    </ul>
  );
}`,
      },
    ],
  },
  {
    id: 2,
    title: "Bileşenler",
    subtitle: "Fonksiyonel bileşenler oluşturma",
    icon: <Layers className="h-5 w-5" />,
    color: "bg-blue-500",
    examples: [
      {
        title: "Props ile Bileşen",
        description: "TypeScript interface kullanarak prop tiplerini tanımlama ve bileşenler arası veri aktarımı. Aşağıdaki demoda farklı renk seçerek props değişimini gözlemleyin.",
        code: `interface EtiketProps {
  metin: string;
  renk: string;
  boyut?: "kucuk" | "orta" | "buyuk";
}

function Etiket({ metin, renk, boyut = "orta" }: EtiketProps) {
  return (
    <span className={\`etiket etiket--\${renk} etiket--\${boyut}\`}>
      {metin}
    </span>
  );
}

// Kullanım
<Etiket metin="Yeni" renk="yesil" />
<Etiket metin="Önemli" renk="kirmizi" boyut="buyuk" />`,
        demo: <PropsDemo />,
      },
      {
        title: "Bileşen Kompozisyonu",
        description: "Küçük bileşenleri birleştirerek daha karmaşık arayüzler oluşturma (composition pattern).",
        code: `interface KartProps {
  baslik: string;
  icerik: string;
  altBilgi?: string;
}

function KartBaslik({ metin }: { metin: string }) {
  return <h3 className="kart-baslik">{metin}</h3>;
}

function KartIcerik({ metin }: { metin: string }) {
  return <p className="kart-icerik">{metin}</p>;
}

function Kart({ baslik, icerik, altBilgi }: KartProps) {
  return (
    <div className="kart">
      <KartBaslik metin={baslik} />
      <KartIcerik metin={icerik} />
      {altBilgi && <small>{altBilgi}</small>}
    </div>
  );
}`,
      },
      {
        title: "children Prop",
        description: "React'te children prop'u, bileşen etiketleri arasındaki içeriği almak için kullanılır.",
        code: `import { ReactNode } from "react";

interface SarmalayiciProps {
  baslik: string;
  children: ReactNode;
}

function Sarmalayici({ baslik, children }: SarmalayiciProps) {
  return (
    <section className="sarmalayici">
      <h2>{baslik}</h2>
      <div className="icerik">{children}</div>
    </section>
  );
}

// Kullanım
function Sayfa() {
  return (
    <Sarmalayici baslik="Haberler">
      <p>İlk haber...</p>
      <p>İkinci haber...</p>
    </Sarmalayici>
  );
}`,
      },
    ],
  },
  {
    id: 3,
    title: "State ve Props",
    subtitle: "Veri akışı ve durum yönetimi",
    icon: <Code2 className="h-5 w-5" />,
    color: "bg-cyan-500",
    examples: [
      {
        title: "Sayaç (useState)",
        description: "useState hook'unu kullanarak basit bir sayaç bileşeni. State değiştikçe bileşen otomatik olarak yeniden render edilir.",
        code: `import { useState } from "react";

function Sayac() {
  const [sayi, setSayi] = useState<number>(0);

  return (
    <div>
      <p>Sayı: {sayi}</p>
      <button onClick={() => setSayi(sayi + 1)}>+</button>
      <button onClick={() => setSayi(sayi - 1)}>−</button>
      <button onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
  );
}`,
        demo: <SayacDemo />,
      },
      {
        title: "Form State Yönetimi",
        description: "Kontrollü form elemanları ile input değerlerini state'te tutma.",
        code: `import { useState } from "react";

interface FormVeri {
  isim: string;
  email: string;
}

function IletisimFormu() {
  const [form, setForm] = useState<FormVeri>({
    isim: "",
    email: "",
  });

  const guncelle = (alan: keyof FormVeri, deger: string) => {
    setForm(onceki => ({ ...onceki, [alan]: deger }));
  };

  const gonder = () => {
    console.log("Form verisi:", form);
    setForm({ isim: "", email: "" }); // formu temizle
  };

  return (
    <form>
      <input
        value={form.isim}
        onChange={e => guncelle("isim", e.target.value)}
        placeholder="İsminiz"
      />
      <input
        value={form.email}
        onChange={e => guncelle("email", e.target.value)}
        placeholder="E-posta"
      />
      <button type="button" onClick={gonder}>Gönder</button>
    </form>
  );
}`,
      },
      {
        title: "Görev Listesi",
        description: "State ile dizi yönetimi — ekleme, tamamlama ve silme işlemleri.",
        code: `import { useState } from "react";

interface Gorev {
  id: number;
  metin: string;
  tamamlandi: boolean;
}

function GorevListesi() {
  const [gorevler, setGorevler] = useState<Gorev[]>([]);
  const [girdi, setGirdi] = useState("");

  const ekle = () => {
    if (!girdi.trim()) return;
    setGorevler(g => [
      ...g,
      { id: Date.now(), metin: girdi, tamamlandi: false }
    ]);
    setGirdi("");
  };

  const toggle = (id: number) =>
    setGorevler(g =>
      g.map(item =>
        item.id === id
          ? { ...item, tamamlandi: !item.tamamlandi }
          : item
      )
    );

  const sil = (id: number) =>
    setGorevler(g => g.filter(item => item.id !== id));

  return ( /* JSX... */ );
}`,
        demo: <TodoDemo />,
      },
    ],
  },
  {
    id: 4,
    title: "Hooks",
    subtitle: "useState, useEffect ve özel hook'lar",
    icon: <Zap className="h-5 w-5" />,
    color: "bg-yellow-500",
    examples: [
      {
        title: "Geçmiş Takibi (useState)",
        description: "useState ile değer geçmişini tutma — fonksiyonel güncelleme ve dizi state'i.",
        code: `import { useState } from "react";

function GecmisliSayac() {
  const [sayi, setSayi] = useState(0);
  const [gecmis, setGecmis] = useState<number[]>([]);

  const artir = () => {
    // Fonksiyonel güncelleme: önceki değerden türetme
    setGecmis(g => [...g.slice(-4), sayi]);
    setSayi(s => s + 1);
  };

  return (
    <div>
      <p>Mevcut: {sayi}</p>
      <p>Geçmiş: {gecmis.join(" → ")}</p>
      <button onClick={artir}>Artır</button>
    </div>
  );
}`,
        demo: <HooksDemo />,
      },
      {
        title: "useEffect ile Zamanlayıcı",
        description: "useEffect'te setInterval kurma ve cleanup fonksiyonu ile temizleme.",
        code: `import { useState, useEffect } from "react";

function Zamanlayici() {
  const [saniye, setSaniye] = useState(0);
  const [calisiyor, setCalisiyor] = useState(false);

  useEffect(() => {
    if (!calisiyor) return;

    const interval = setInterval(() => {
      setSaniye(s => s + 1);
    }, 1000);

    // Cleanup: bileşen unmount edildiğinde veya
    // calisiyor değiştiğinde interval temizlenir
    return () => clearInterval(interval);
  }, [calisiyor]);

  return (
    <div>
      <p>{saniye} saniye</p>
      <button onClick={() => setCalisiyor(c => !c)}>
        {calisiyor ? "Durdur" : "Başlat"}
      </button>
    </div>
  );
}`,
      },
      {
        title: "Özel Hook: useLocalStorage",
        description: "Tarayıcı localStorage ile senkronize çalışan, yeniden kullanılabilir özel hook.",
        code: `import { useState } from "react";

function useLocalStorage<T>(anahtar: string, ilkDeger: T) {
  const [deger, setDeger] = useState<T>(() => {
    try {
      const kayitli = localStorage.getItem(anahtar);
      return kayitli ? JSON.parse(kayitli) : ilkDeger;
    } catch {
      return ilkDeger;
    }
  });

  const guncelle = (yeniDeger: T) => {
    setDeger(yeniDeger);
    localStorage.setItem(anahtar, JSON.stringify(yeniDeger));
  };

  return [deger, guncelle] as const;
}

// Kullanım
function TemaSecici() {
  const [tema, setTema] = useLocalStorage<"acik" | "koyu">(
    "tema",
    "acik"
  );

  return (
    <button onClick={() => setTema(tema === "acik" ? "koyu" : "acik")}>
      Mevcut tema: {tema}
    </button>
  );
}`,
      },
    ],
  },
  {
    id: 5,
    title: "Router",
    subtitle: "Sayfalar arası gezinme",
    icon: <Navigation className="h-5 w-5" />,
    color: "bg-green-500",
    examples: [
      {
        title: "Temel Routing Yapısı",
        description: "Wouter ile çok sayfalı uygulama kurulumu. Switch, Route ve Link bileşenlerinin kullanımı. Aşağıdaki demoda sekme geçişlerini simüle edin.",
        code: `import { Switch, Route, Link } from "wouter";
import AnaSayfa from "@/pages/AnaSayfa";
import Hakkinda from "@/pages/Hakkinda";
import Iletisim from "@/pages/Iletisim";

function Uygulama() {
  return (
    <>
      <nav>
        <Link href="/">Ana Sayfa</Link>
        <Link href="/hakkinda">Hakkında</Link>
        <Link href="/iletisim">İletişim</Link>
      </nav>

      <Switch>
        <Route path="/" component={AnaSayfa} />
        <Route path="/hakkinda" component={Hakkinda} />
        <Route path="/iletisim" component={Iletisim} />
        <Route>404 - Sayfa bulunamadı</Route>
      </Switch>
    </>
  );
}`,
        demo: <RouterDemo />,
      },
      {
        title: "Dinamik Route Parametreleri",
        description: "URL parametrelerinden veri okuma ve useParams hook'u.",
        code: `import { useParams } from "wouter";
import { useState, useEffect } from "react";

interface Kullanici {
  id: number;
  name: string;
  email: string;
}

function KullaniciDetay() {
  const { id } = useParams<{ id: string }>();
  const [kullanici, setKullanici] = useState<Kullanici | null>(null);

  useEffect(() => {
    fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`)
      .then(r => r.json())
      .then(setKullanici);
  }, [id]);

  if (!kullanici) return <p>Yükleniyor...</p>;

  return (
    <div>
      <h2>{kullanici.name}</h2>
      <p>{kullanici.email}</p>
    </div>
  );
}

// App.tsx'te:
// <Route path="/kullanici/:id" component={KullaniciDetay} />
// Erişim: /kullanici/1, /kullanici/2, ...`,
      },
      {
        title: "Programatik Yönlendirme",
        description: "useLocation hook'u ile formdan sonra veya login akışında yönlendirme.",
        code: `import { useLocation } from "wouter";
import { useState } from "react";

function GirisFormu() {
  const [, setLocation] = useLocation();
  const [gonderiliyor, setGonderiliyor] = useState(false);

  const girisYap = async (e: React.FormEvent) => {
    e.preventDefault();
    setGonderiliyor(true);

    // API çağrısı simülasyonu
    await new Promise(r => setTimeout(r, 1000));

    // Başarılı giriş → panel sayfasına yönlendir
    setLocation("/panel");
  };

  return (
    <form onSubmit={girisYap}>
      <input type="email" placeholder="E-posta" required />
      <input type="password" placeholder="Şifre" required />
      <button type="submit" disabled={gonderiliyor}>
        {gonderiliyor ? "Giriş yapılıyor..." : "Giriş Yap"}
      </button>
    </form>
  );
}`,
      },
    ],
  },
  {
    id: 6,
    title: "API Bağlantısı",
    subtitle: "Dış servislerle iletişim",
    icon: <Globe className="h-5 w-5" />,
    color: "bg-red-500",
    examples: [
      {
        title: "Fetch ile GET İsteği",
        description: "useEffect içinde API'den veri çekme, yükleme ve hata durumlarını yönetme. 'API'den Veri Çek' butonuna tıklayın.",
        code: `import { useState, useEffect } from "react";

interface Gonderi {
  id: number;
  title: string;
  body: string;
}

function GonderiListesi() {
  const [gonderi, setGonderi] = useState<Gonderi | null>(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => {
        if (!res.ok) throw new Error("Veri alınamadı");
        return res.json();
      })
      .then(setGonderi)
      .catch(err => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) return <p>Yükleniyor...</p>;
  if (hata) return <p>Hata: {hata}</p>;
  return <h2>{gonderi?.title}</h2>;
}`,
        demo: <ApiDemo />,
      },
      {
        title: "POST İsteği ve Form",
        description: "Yeni veri oluşturmak için fetch ile POST isteği gönderme.",
        code: `import { useState } from "react";

interface YeniGonderi { baslik: string; icerik: string; }

async function gonderiOlustur(veri: YeniGonderi) {
  const yanit = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: veri.baslik, body: veri.icerik }),
    }
  );
  if (!yanit.ok) throw new Error("Gönderi oluşturulamadı");
  return yanit.json();
}

function YeniGonderiFormu() {
  const [baslik, setBaslik] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [sonuc, setSonuc] = useState<string | null>(null);

  const gonder = async () => {
    setGonderiliyor(true);
    try {
      const yanit = await gonderiOlustur({ baslik, icerik: "" });
      setSonuc(\`Oluşturuldu! ID: \${yanit.id}\`);
      setBaslik("");
    } catch (err) {
      setSonuc("Hata oluştu.");
    } finally {
      setGonderiliyor(false);
    }
  };

  return (
    <div>
      <input value={baslik} onChange={e => setBaslik(e.target.value)} />
      <button onClick={gonder} disabled={gonderiliyor}>
        {gonderiliyor ? "Gönderiliyor..." : "Oluştur"}
      </button>
      {sonuc && <p>{sonuc}</p>}
    </div>
  );
}`,
      },
      {
        title: "Özel useApi Hook'u",
        description: "API çağrılarını kapsülleyen, yeniden kullanılabilir generic hook.",
        code: `import { useState, useEffect } from "react";

interface ApiDurumu<T> {
  veri: T | null;
  yukleniyor: boolean;
  hata: string | null;
  yenile: () => void;
}

function useApi<T>(url: string): ApiDurumu<T> {
  const [veri, setVeri] = useState<T | null>(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);
  const [sayac, setSayac] = useState(0);

  useEffect(() => {
    setYukleniyor(true);
    setHata(null);

    fetch(url)
      .then(res => res.json())
      .then(setVeri)
      .catch(err => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, [url, sayac]);

  const yenile = () => setSayac(s => s + 1);

  return { veri, yukleniyor, hata, yenile };
}

// Kullanım — herhangi bir tip ile çalışır
interface Kullanici { name: string; email: string; }

function KullaniciProfili() {
  const { veri, yukleniyor, yenile } = useApi<Kullanici>(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  if (yukleniyor) return <p>Yükleniyor...</p>;

  return (
    <div>
      <p>{veri?.name}</p>
      <button onClick={yenile}>Yenile</button>
    </div>
  );
}`,
      },
    ],
  },
];

// ─── Bileşen ─────────────────────────────────────────────────────────────────

function ExampleCard({ example, index }: { example: Example; index: number }) {
  return (
    <Card className="overflow-hidden border border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Badge variant="outline" className="text-xs mb-2">Örnek {index + 1}</Badge>
            <CardTitle className="text-lg font-bold">{example.title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{example.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-2">
        <CodeBlock code={example.code} />
        {example.demo && (
          <>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pt-2">Canlı Demo</p>
            {example.demo}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function OrneklerPage() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const selectedCat = categories.find(c => c.id === selectedId)!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">Örnekler</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-3">Kod Örnekleri</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Her konuya ait gerçek, çalışan kod örnekleri. Bazı örnekler sayfada doğrudan çalışır — deneyin.
          </p>
        </div>

        {/* Kategori sekmeleri */}
        <div className="flex gap-2 flex-wrap mb-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              data-testid={`button-category-${cat.id}`}
              onClick={() => setSelectedId(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                selectedId === cat.id
                  ? "border-primary bg-primary text-white shadow-md"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <span className={`${cat.color} text-white rounded p-0.5`}>{cat.icon}</span>
              <span className="hidden sm:inline">{cat.title}</span>
              <span className="sm:hidden">{cat.id}</span>
            </button>
          ))}
        </div>

        {/* Kategori başlığı */}
        <div className="flex items-center gap-3 mb-8">
          <div className={`${selectedCat.color} text-white rounded-xl p-3`}>
            {selectedCat.icon}
          </div>
          <div>
            <Badge className={`${selectedCat.color} text-white border-0 text-xs mb-1`}>
              Konu {selectedCat.id}
            </Badge>
            <h2 className="text-2xl font-black">{selectedCat.title}</h2>
            <p className="text-muted-foreground text-sm">{selectedCat.subtitle}</p>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Örnek kartları */}
        <div className="space-y-8">
          {selectedCat.examples.map((example, i) => (
            <ExampleCard key={i} example={example} index={i} />
          ))}
        </div>

        {/* Alt navigasyon */}
        <div className="flex justify-between mt-12 pt-8 border-t">
          <button
            data-testid="button-prev-category"
            onClick={() => selectedId > 1 && setSelectedId(selectedId - 1)}
            disabled={selectedId === 1}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4 rotate-180" />
            Önceki Konu
          </button>
          <button
            data-testid="button-next-category"
            onClick={() => selectedId < categories.length && setSelectedId(selectedId + 1)}
            disabled={selectedId === categories.length}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Sonraki Konu
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
