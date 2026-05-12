export interface BlankAnswer {
  answers: string[];
  placeholder: string;
}

export interface GameChallenge {
  id: number;
  title: string;
  description: string;
  hint: string;
  codeParts: string[];
  blanks: BlankAnswer[];
  points: number;
}

export interface GameTopic {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  challenges: GameChallenge[];
}

export const gameTopics: GameTopic[] = [
  {
    id: 1,
    title: "React Temelleri",
    subtitle: "JSX ve bileşen yapısı",
    color: "bg-violet-500",
    challenges: [
      {
        id: 101,
        title: "Temel Bileşen",
        description: "Bir React fonksiyon bileşeni JSX döndürmek için hangi anahtar kelimeyi kullanır?",
        hint: "Fonksiyondan değer döndürmek için kullanılan JavaScript anahtar kelimesidir.",
        codeParts: [
          "function SelamVer() {\n  ",
          " (\n    <h1>Merhaba, Dünya!</h1>\n  );\n}",
        ],
        blanks: [
          { answers: ["return"], placeholder: "anahtar kelime" },
        ],
        points: 10,
      },
      {
        id: 102,
        title: "className Kullanımı",
        description: "JSX'te HTML'deki 'class' attribute'ü yerine ne kullanılır?",
        hint: "JavaScript'te 'class' zaten bir keyword olduğundan JSX farklı bir isim kullanır.",
        codeParts: [
          "function Kutu() {\n  return (\n    <div ",
          '="kirmizi-kutu">\n      İçerik\n    </div>\n  );\n}',
        ],
        blanks: [
          { answers: ["className"], placeholder: "attribute adı" },
        ],
        points: 10,
      },
      {
        id: 103,
        title: "JSX İfadesi",
        description: "JSX içinde JavaScript değişkenlerini göstermek için hangi semboller kullanılır?",
        hint: "Şablon literal değil — JSX'e özgü süslü parantez sözdizimi.",
        codeParts: [
          "function Karsilama() {\n  const isim = \"Ali\";\n  return <h1>Merhaba, ",
          "isim",
          "!</h1>;\n}",
        ],
        blanks: [
          { answers: ["{"], placeholder: "açılış" },
          { answers: ["}"], placeholder: "kapanış" },
        ],
        points: 10,
      },
      {
        id: 104,
        title: "Fragment Kullanımı",
        description: "İki element döndürmek için gereksiz div eklemeden hangi sözdizimi kullanılır?",
        hint: "React.Fragment'ın kısa yazımıdır — boş etiketlerden oluşur.",
        codeParts: [
          "function IkiliIcerik() {\n  return (\n    ",
          "\n      <h1>Başlık</h1>\n      <p>Paragraf</p>\n    ",
          "\n  );\n}",
        ],
        blanks: [
          { answers: ["<>", "<React.Fragment>"], placeholder: "açılış" },
          { answers: ["</>", "</React.Fragment>"], placeholder: "kapanış" },
        ],
        points: 15,
      },
      {
        id: 105,
        title: "Koşullu Render",
        description: "Üçlü operatörü kullanarak koşullu render yapısını tamamla.",
        hint: "condition ? true_value : false_value — JavaScript üçlü operatör sözdizimi.",
        codeParts: [
          "function Durum({ aktif }: { aktif: boolean }) {\n  return (\n    <p>{aktif ",
          ' "Açık" ',
          ' "Kapalı"}</p>\n  );\n}',
        ],
        blanks: [
          { answers: ["?"], placeholder: "operatör" },
          { answers: [":"], placeholder: "operatör" },
        ],
        points: 15,
      },
      {
        id: 106,
        title: "Liste Render",
        description: "Diziyi JSX listesine dönüştürmek için hangi dizi metodu kullanılır?",
        hint: "Her elemanı dönüştürmek için JavaScript'in temel dizi metodunu düşün.",
        codeParts: [
          'const meyveler = ["Elma", "Armut", "Muz"];\n\nfunction Liste() {\n  return (\n    <ul>\n      {meyveler.',
          "((m, i) => <li key={i}>{m}</li>)}\n    </ul>\n  );\n}",
        ],
        blanks: [
          { answers: ["map"], placeholder: "metod adı" },
        ],
        points: 10,
      },
    ],
  },
  {
    id: 2,
    title: "Bileşenler",
    subtitle: "Props ve bileşen tasarımı",
    color: "bg-blue-500",
    challenges: [
      {
        id: 201,
        title: "Interface Tanımı",
        description: "TypeScript'te props tipini tanımlamak için hangi anahtar kelime kullanılır?",
        hint: "TypeScript'te nesne şeklindeki tip tanımları için kullanılan yapı.",
        codeParts: [
          "",
          " KartProps {\n  baslik: string;\n  puan: number;\n}",
        ],
        blanks: [
          { answers: ["interface"], placeholder: "anahtar kelime" },
        ],
        points: 10,
      },
      {
        id: 202,
        title: "Props Destructuring",
        description: "Props nesnesini parametre olarak destructure ederek al.",
        hint: "JavaScript destructuring sözdizimini fonksiyon parametresinde kullan.",
        codeParts: [
          "interface KartProps {\n  baslik: string;\n}\n\nfunction Kart(",
          " baslik ",
          ": KartProps) {\n  return <h2>{baslik}</h2>;\n}",
        ],
        blanks: [
          { answers: ["{"], placeholder: "açılış" },
          { answers: ["}"], placeholder: "kapanış" },
        ],
        points: 10,
      },
      {
        id: 203,
        title: "İsteğe Bağlı Prop",
        description: "TypeScript'te isteğe bağlı (optional) bir prop nasıl işaretlenir?",
        hint: "TypeScript'te ? operatörü prop adından hemen sonra eklenir.",
        codeParts: [
          "interface DugmeProps {\n  etiket: string;\n  renk",
          ": string;\n}",
        ],
        blanks: [
          { answers: ["?"], placeholder: "sembol" },
        ],
        points: 10,
      },
      {
        id: 204,
        title: "Varsayılan Prop Değeri",
        description: "Prop geçilmediğinde 'Tıkla' varsayılan değerini kullan.",
        hint: "JavaScript parametrelerinde = ile varsayılan değer atanır.",
        codeParts: [
          "function Dugme({ etiket ",
          ' "Tıkla" }: { etiket?: string }) {\n  return <button>{etiket}</button>;\n}',
        ],
        blanks: [
          { answers: ["="], placeholder: "operatör" },
        ],
        points: 10,
      },
      {
        id: 205,
        title: "Children Prop",
        description: "Bileşenin children prop'unu doğru TypeScript tipiyle tanımla.",
        hint: "React'te JSX içerebilen prop tipi için özel bir tip kullanılır.",
        codeParts: [
          'import { ',
          " } from \"react\";\n\ninterface SarmalayiciProps {\n  children: ReactNode;\n}",
        ],
        blanks: [
          { answers: ["ReactNode"], placeholder: "tip adı" },
        ],
        points: 10,
      },
      {
        id: 206,
        title: "Bileşen Export",
        description: "Bileşeni dışarıdan import edilebilir şekilde varsayılan olarak export et.",
        hint: "Bir modülden tek bir varsayılan dışa aktarım için kullanılan sözdizimi.",
        codeParts: [
          "function Kart() {\n  return <div>Kart</div>;\n}\n\n",
          " ",
          " Kart;",
        ],
        blanks: [
          { answers: ["export"], placeholder: "kelime 1" },
          { answers: ["default"], placeholder: "kelime 2" },
        ],
        points: 10,
      },
    ],
  },
  {
    id: 3,
    title: "State ve Props",
    subtitle: "useState ve veri akışı",
    color: "bg-cyan-500",
    challenges: [
      {
        id: 301,
        title: "useState İmport",
        description: "useState hook'unu React'ten import et.",
        hint: "Hook'lar 'react' paketi içinden named export olarak alınır.",
        codeParts: [
          "import { ",
          ' } from "react";',
        ],
        blanks: [
          { answers: ["useState"], placeholder: "hook adı" },
        ],
        points: 10,
      },
      {
        id: 302,
        title: "useState Başlatma",
        description: "sayı adında, başlangıç değeri 0 olan bir state oluştur.",
        hint: "useState bir dizi döner: [değer, güncelleyici]. Destructuring ile al.",
        codeParts: [
          "const [",
          ", setSayi] = useState(",
          ");",
        ],
        blanks: [
          { answers: ["sayi"], placeholder: "state adı" },
          { answers: ["0"], placeholder: "başlangıç" },
        ],
        points: 10,
      },
      {
        id: 303,
        title: "State Güncelleme",
        description: "Butona tıklandığında sayı state'ini 1 artır.",
        hint: "Setter fonksiyonu yeni değeri argüman olarak alır.",
        codeParts: [
          "const [sayi, setSayi] = useState(0);\n\nreturn (\n  <button onClick={() => ",
          "(sayi + 1)}>Artır</button>\n);",
        ],
        blanks: [
          { answers: ["setSayi"], placeholder: "fonksiyon adı" },
        ],
        points: 10,
      },
      {
        id: 304,
        title: "Nesne State Güncelleme",
        description: "Nesne state'ini spread operatörüyle doğru şekilde güncelle.",
        hint: "Eski state'i kaybetmemek için spread ... kullanarak kopyala.",
        codeParts: [
          "const [kullanici, setKullanici] = useState({ isim: \"Ali\", yas: 25 });\n\n// Sadece yaşı güncelle:\nsetKullanici({ ",
          "kullanici, yas: 26 });",
        ],
        blanks: [
          { answers: ["..."], placeholder: "operatör" },
        ],
        points: 15,
      },
      {
        id: 305,
        title: "TypeScript ile useState",
        description: "String dizisi tutan state'in TypeScript tipini belirt.",
        hint: "useState generic tip parametresi köşeli parantez içinde verilir.",
        codeParts: [
          "const [liste, setListe] = useState",
          "([]);",
        ],
        blanks: [
          { answers: ["<string[]>"], placeholder: "<tip>" },
        ],
        points: 15,
      },
      {
        id: 306,
        title: "Fonksiyonel Güncelleme",
        description: "Dizi state'ine güvenli şekilde yeni eleman ekle.",
        hint: "Önceki state'e bağlı güncellemelerde callback form kullanılır.",
        codeParts: [
          "const [liste, setListe] = useState<string[]>([]);\n\nconst ekle = (yeni: string) => {\n  setListe(",
          " => [...",
          ", yeni]);\n};",
        ],
        blanks: [
          { answers: ["onceki", "prev", "önceki"], placeholder: "parametre" },
          { answers: ["onceki", "prev", "önceki"], placeholder: "dizi adı" },
        ],
        points: 15,
      },
    ],
  },
  {
    id: 4,
    title: "Hooks",
    subtitle: "useEffect, useRef ve özel hook'lar",
    color: "bg-yellow-500",
    challenges: [
      {
        id: 401,
        title: "useEffect İmport",
        description: "useState ve useEffect hook'larını birlikte import et.",
        hint: "Named export olarak virgülle ayrılarak import edilir.",
        codeParts: [
          'import { useState, ',
          ' } from "react";',
        ],
        blanks: [
          { answers: ["useEffect"], placeholder: "hook adı" },
        ],
        points: 10,
      },
      {
        id: 402,
        title: "useEffect Bağımlılık Dizisi",
        description: "useEffect'i yalnızca ilk render'da çalışacak şekilde ayarla.",
        hint: "Boş bağımlılık dizisi geçildiğinde effect yalnızca mount'ta çalışır.",
        codeParts: [
          'useEffect(() => {\n  console.log("Hazır!");\n}, ',
          ");",
        ],
        blanks: [
          { answers: ["[]"], placeholder: "bağımlılık" },
        ],
        points: 10,
      },
      {
        id: 403,
        title: "useEffect Cleanup",
        description: "useEffect içinde interval'ı temizleyen cleanup fonksiyonunu ekle.",
        hint: "useEffect'ten döndürülen fonksiyon unmount sırasında çağrılır.",
        codeParts: [
          "useEffect(() => {\n  const id = setInterval(() => console.log(\"tick\"), 1000);\n  \n  ",
          " () => clearInterval(id);\n}, []);",
        ],
        blanks: [
          { answers: ["return"], placeholder: "anahtar kelime" },
        ],
        points: 15,
      },
      {
        id: 404,
        title: "useRef Başlatma",
        description: "Bir input elementine referans oluştur.",
        hint: "useRef'e başlangıç değeri null geçilir ve generic tipi belirtilir.",
        codeParts: [
          "const inputRef = useRef",
          "(null);",
        ],
        blanks: [
          { answers: ["<HTMLInputElement>"], placeholder: "<tip>" },
        ],
        points: 15,
      },
      {
        id: 405,
        title: "Özel Hook İsimlendirme",
        description: "Veri çekme işlemini kapsülleyen özel hook'un adını doğru yaz.",
        hint: "React hook kuralı: özel hook'lar 'use' önekiyle başlamalıdır.",
        codeParts: [
          "function ",
          "VeriCek(url: string) {\n  const [veri, setVeri] = useState(null);\n  // ...\n  return veri;\n}",
        ],
        blanks: [
          { answers: ["use"], placeholder: "önek" },
        ],
        points: 10,
      },
      {
        id: 406,
        title: "useEffect Bağımlılık",
        description: "userId değiştiğinde tekrar fetch yapacak şekilde bağımlılığı ekle.",
        hint: "Bağımlılık dizisine hangi değer eklenirse o değer değiştiğinde effect yeniden çalışır.",
        codeParts: [
          "function KullaniciDetay({ userId }: { userId: number }) {\n  useEffect(() => {\n    fetch(`/api/users/${userId}`);\n  }, [",
          "]);\n}",
        ],
        blanks: [
          { answers: ["userId"], placeholder: "bağımlılık" },
        ],
        points: 10,
      },
    ],
  },
  {
    id: 5,
    title: "Router",
    subtitle: "Wouter ile sayfa navigasyonu",
    color: "bg-green-500",
    challenges: [
      {
        id: 501,
        title: "Link Bileşeni",
        description: "Wouter'dan Link bileşenini import et.",
        hint: "Wouter paketi 'wouter' adıyla import edilir.",
        codeParts: [
          'import { ',
          ' } from "wouter";',
        ],
        blanks: [
          { answers: ["Link"], placeholder: "bileşen adı" },
        ],
        points: 10,
      },
      {
        id: 502,
        title: "Link href",
        description: "Hakkında sayfasına giden bir Link bileşeni oluştur.",
        hint: "Wouter'da Link bileşeni 'href' prop'unu kullanır (react-router'daki 'to' değil).",
        codeParts: [
          '<Link ',
          '="/hakkinda">Hakkında</Link>',
        ],
        blanks: [
          { answers: ["href"], placeholder: "prop adı" },
        ],
        points: 10,
      },
      {
        id: 503,
        title: "Route Tanımlama",
        description: "/urunler yoluna UrunListesi bileşenini bağla.",
        hint: "Route'un path ve component prop'larını doldur.",
        codeParts: [
          '<Route path="',
          '" component={UrunListesi} />',
        ],
        blanks: [
          { answers: ["/urunler"], placeholder: "path" },
        ],
        points: 10,
      },
      {
        id: 504,
        title: "useParams",
        description: "URL'deki :id parametresini oku.",
        hint: "useParams bir nesne döner; destructuring ile parametreyi çek.",
        codeParts: [
          "const { ",
          ' } = useParams<{ id: string }>();',
        ],
        blanks: [
          { answers: ["id"], placeholder: "parametre adı" },
        ],
        points: 10,
      },
      {
        id: 505,
        title: "Programatik Yönlendirme",
        description: "Kullanıcıyı /panel sayfasına yönlendir.",
        hint: "useLocation'ın döndürdüğü setter fonksiyonunu hedef path ile çağır.",
        codeParts: [
          "const [, setLocation] = useLocation();\n\n// Yönlendirme:\nsetLocation(",
          ");",
        ],
        blanks: [
          { answers: ['"/panel"', "'/panel'"], placeholder: "path" },
        ],
        points: 10,
      },
      {
        id: 506,
        title: "Switch Kullanımı",
        description: "Birden fazla route'u Switch içinde tanımla.",
        hint: "Switch sadece ilk eşleşen Route'u render eder.",
        codeParts: [
          "import { ",
          ", Route } from \"wouter\";\n\nfunction Router() {\n  return (\n    <Switch>\n      <Route path=\"/\" component={AnaSayfa} />\n    </Switch>\n  );\n}",
        ],
        blanks: [
          { answers: ["Switch"], placeholder: "bileşen adı" },
        ],
        points: 10,
      },
    ],
  },
  {
    id: 6,
    title: "API Bağlantısı",
    subtitle: "fetch ve async/await",
    color: "bg-red-500",
    challenges: [
      {
        id: 601,
        title: "fetch Çağrısı",
        description: "JSONPlaceholder API'sinden gönderi listesini çek.",
        hint: "Tarayıcının yerleşik HTTP istemcisi fonksiyon adıdır.",
        codeParts: [
          "const yanit = await ",
          '("https://jsonplaceholder.typicode.com/posts");',
        ],
        blanks: [
          { answers: ["fetch"], placeholder: "fonksiyon" },
        ],
        points: 10,
      },
      {
        id: 602,
        title: "JSON Parse",
        description: "fetch yanıtını JSON olarak parse et.",
        hint: "Response nesnesinin JSON'a dönüştüren metodu Promise döner.",
        codeParts: [
          "const yanit = await fetch(url);\nconst veri = await yanit.",
          "();",
        ],
        blanks: [
          { answers: ["json"], placeholder: "metod adı" },
        ],
        points: 10,
      },
      {
        id: 603,
        title: "HTTP Hata Kontrolü",
        description: "HTTP hata kodlarını (404, 500) kontrol et ve hata fırlat.",
        hint: "Response nesnesinin HTTP başarı durumunu boolean olarak dönen özelliği.",
        codeParts: [
          "const yanit = await fetch(url);\nif (!yanit.",
          ") {\n  throw new Error(`HTTP Hatası: ${yanit.status}`);\n}",
        ],
        blanks: [
          { answers: ["ok"], placeholder: "özellik adı" },
        ],
        points: 15,
      },
      {
        id: 604,
        title: "POST İsteği",
        description: "fetch ile POST isteği gönder — method'u belirt.",
        hint: "HTTP yöntemini belirtmek için 'method' seçeneği kullanılır.",
        codeParts: [
          'fetch(url, {\n  ',
          ': "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(veri),\n});',
        ],
        blanks: [
          { answers: ["method"], placeholder: "seçenek adı" },
        ],
        points: 10,
      },
      {
        id: 605,
        title: "JSON Stringify",
        description: "JavaScript nesnesini JSON string'e dönüştür.",
        hint: "JSON sınıfının serileştirme metodu.",
        codeParts: [
          "fetch(url, {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: ",
          ".stringify({ isim: \"Ali\" }),\n});",
        ],
        blanks: [
          { answers: ["JSON"], placeholder: "sınıf adı" },
        ],
        points: 10,
      },
      {
        id: 606,
        title: "useEffect içinde async",
        description: "useEffect içinde async API çağrısı için doğru pattern'ı tamamla.",
        hint: "useEffect callback'i async olamaz — içinde ayrı bir async fonksiyon tanımlanır.",
        codeParts: [
          "useEffect(() => {\n  const veriGetir = ",
          " () => {\n    const res = await fetch(url);\n    setVeri(await res.json());\n  };\n  veriGetir();\n}, []);",
        ],
        blanks: [
          { answers: ["async"], placeholder: "anahtar kelime" },
        ],
        points: 15,
      },
    ],
  },
];
