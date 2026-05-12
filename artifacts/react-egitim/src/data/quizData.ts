export interface QuizQuestion {
  id: number;
  type: "code" | "verbal";
  question: string;
  code?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface QuizTopic {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  questions: QuizQuestion[];
}

export const quizTopics: QuizTopic[] = [
  {
    id: 1,
    title: "React Temelleri",
    subtitle: "JSX, DOM ve Virtual DOM",
    color: "bg-violet-500",
    questions: [
      {
        id: 101,
        type: "verbal",
        question: "React'te Virtual DOM'un amacı nedir?",
        options: [
          "Tarayıcının DOM'unu tamamen değiştirmek",
          "Sadece değişen kısımları tespit edip gerçek DOM'u verimli güncellemek",
          "Sunucu tarafında render işlemi yapmak",
          "CSS animasyonlarını hızlandırmak",
        ],
        answer: 1,
        explanation:
          "Virtual DOM, gerçek DOM'un hafif bir kopyasıdır. React değişiklikleri önce Virtual DOM'da yapar, ardından diffing algoritmasıyla yalnızca değişen kısımları gerçek DOM'a uygular.",
      },
      {
        id: 102,
        type: "code",
        question: "Aşağıdaki JSX kodu tarayıcıda ne üretir?",
        code: `const isim = "Ali";
const element = <h1>Merhaba, {isim}!</h1>;`,
        options: [
          "<h1>Merhaba, {isim}!</h1>",
          "<h1>Merhaba, Ali!</h1>",
          "<h1>Merhaba, isim!</h1>",
          "Hata fırlatır",
        ],
        answer: 1,
        explanation:
          "JSX'te süslü parantez {} içindeki ifadeler JavaScript olarak değerlendirilir. {isim} ifadesi 'Ali' değerine çözümlenir.",
      },
      {
        id: 103,
        type: "code",
        question: "Bu kod çalıştırıldığında ne olur?",
        code: `function Selam() {
  return (
    <p>Merhaba</p>
    <p>Dünya</p>
  );
}`,
        options: [
          "İki paragraf yan yana gösterilir",
          "Sözdizimi hatası — JSX tek kök element döndürmeli",
          "Yalnızca ilk paragraf gösterilir",
          "İki paragraf alt alta gösterilir",
        ],
        answer: 1,
        explanation:
          "JSX bileşenleri tek bir kök element döndürmek zorundadır. İki ayrı element döndürmek sözdizimi hatasına yol açar. Çözüm: Fragment (<>...</>) veya bir sarmalayıcı div kullanmak.",
      },
      {
        id: 104,
        type: "verbal",
        question: "JSX'te HTML'den farklı olarak hangi attribute kullanılır?",
        options: [
          "class yerine className",
          "id yerine identifier",
          "style yerine cssStyle",
          "href yerine link",
        ],
        answer: 0,
        explanation:
          "JSX, JavaScript'in bir uzantısı olduğundan 'class' anahtar kelimesi yerine 'className' kullanılır. Ayrıca 'for' yerine 'htmlFor' kullanılır.",
      },
      {
        id: 105,
        type: "code",
        question: "Aşağıdaki kod ne çıktısı verir?",
        code: `function Kutu({ aktif }: { aktif: boolean }) {
  return <div>{aktif ? "Açık" : "Kapalı"}</div>;
}

// Kullanım:
<Kutu aktif={true} />`,
        options: [
          "<div>true</div>",
          "<div>Kapalı</div>",
          "<div>Açık</div>",
          "<div>{aktif}</div>",
        ],
        answer: 2,
        explanation:
          "aktif={true} olduğundan üçlü operatör 'Açık' değerini döner. Bileşen <div>Açık</div> render eder.",
      },
      {
        id: 106,
        type: "verbal",
        question: "React'te bir bileşen ne zaman yeniden render edilir?",
        options: [
          "Sadece sayfa yenilendiğinde",
          "Her 5 saniyede bir otomatik olarak",
          "State veya props değiştiğinde",
          "Yalnızca kullanıcı bir butona tıkladığında",
        ],
        answer: 2,
        explanation:
          "React bileşenleri, state veya props değiştiğinde otomatik olarak yeniden render edilir. Bu sayede UI her zaman güncel verilerle senkronize kalır.",
      },
      {
        id: 107,
        type: "code",
        question: "Bu JSX ifadesinin çıktısı ne olur?",
        code: `const sayi = 0;
return <div>{sayi && <p>Merhaba</p>}</div>;`,
        options: [
          "<div><p>Merhaba</p></div>",
          "<div></div>",
          "<div>0</div>",
          "<div>false</div>",
        ],
        answer: 2,
        explanation:
          "JavaScript'te 0 falsy bir değerdir ama React onu ekrana '0' olarak yazar. Bu yaygın bir hatadır. Doğru kullanım: {sayi > 0 && <p>Merhaba</p>} veya {!!sayi && <p>Merhaba</p>}",
      },
      {
        id: 108,
        type: "verbal",
        question: "React bileşen isimleri nasıl başlamalıdır?",
        options: [
          "Küçük harfle (örn: myComponent)",
          "Alt çizgi ile (örn: _Component)",
          "Büyük harfle (örn: MyComponent)",
          "react_ öneki ile (örn: react_Component)",
        ],
        answer: 2,
        explanation:
          "React bileşen isimleri büyük harfle başlamalıdır. Bu sayede React, <div> gibi HTML etiketlerini <MyComponent> gibi React bileşenlerinden ayırt edebilir.",
      },
      {
        id: 109,
        type: "code",
        question: "Aşağıdaki liste render kodu çalışır mı?",
        code: `const meyveler = ["Elma", "Armut", "Muz"];

function Liste() {
  return (
    <ul>
      {meyveler.map((m) => (
        <li>{m}</li>
      ))}
    </ul>
  );
}`,
        options: [
          "Çalışır ve liste düzgün gösterilir",
          "Çalışır ama konsola 'key' uyarısı verir",
          "Hata fırlatır, map kullanılamaz",
          "Sadece ilk elemanı gösterir",
        ],
        answer: 1,
        explanation:
          "Kod çalışır ve listeyi gösterir, ancak React her liste elemanına benzersiz bir key prop beklediğinden konsola uyarı verir. Doğru kullanım: <li key={index}>{m}</li>",
      },
      {
        id: 110,
        type: "verbal",
        question: "JSX, tarayıcıya gönderilmeden önce neye dönüştürülür?",
        options: [
          "HTML ve CSS'e",
          "TypeScript'e",
          "Saf JavaScript (React.createElement çağrılarına)",
          "WebAssembly'e",
        ],
        answer: 2,
        explanation:
          "JSX, Babel gibi araçlar tarafından derleme aşamasında React.createElement() çağrılarına dönüştürülür. Tarayıcı hiçbir zaman JSX görmez, yalnızca saf JavaScript görür.",
      },
    ],
  },
  {
    id: 2,
    title: "Bileşenler",
    subtitle: "Fonksiyonel bileşenler oluşturma",
    color: "bg-blue-500",
    questions: [
      {
        id: 201,
        type: "verbal",
        question: "Fonksiyonel bileşenin temel tanımı nedir?",
        options: [
          "Bir class'tan türetilen ve render() metodu olan yapı",
          "JSX döndüren bir JavaScript fonksiyonu",
          "Yalnızca stil bilgisi içeren bileşen",
          "Sadece sayı ve string döndüren fonksiyon",
        ],
        answer: 1,
        explanation:
          "Fonksiyonel bileşen, JSX döndüren basit bir JavaScript fonksiyonudur. Modern React'te sınıf bileşenlerinin yerini almıştır.",
      },
      {
        id: 202,
        type: "code",
        question: "Bu bileşen arayüzde ne gösterir?",
        code: `interface KartProps {
  baslik: string;
  puan: number;
}

function Kart({ baslik, puan }: KartProps) {
  return (
    <div>
      <h2>{baslik}</h2>
      <p>Puan: {puan * 2}</p>
    </div>
  );
}

// Kullanım:
<Kart baslik="Sınav" puan={45} />`,
        options: [
          "Başlık: Sınav, Puan: 45",
          "Başlık: Sınav, Puan: 90",
          "Başlık: Sınav, Puan: 452",
          "Hata — puan tipi yanlış",
        ],
        answer: 1,
        explanation:
          "puan={45} ve bileşen içinde {puan * 2} ifadesi kullanıldığından 45 × 2 = 90 ekranda gösterilir.",
      },
      {
        id: 203,
        type: "code",
        question: "children prop nasıl kullanılır?",
        code: `import { ReactNode } from "react";

interface KutuProps {
  children: ReactNode;
}

function Kutu({ children }: KutuProps) {
  return <div className="kutu">{children}</div>;
}

// Kullanım:
<Kutu>
  <p>İçerik</p>
</Kutu>`,
        options: [
          "Hata — children prop tanımlanamaz",
          "Boş bir div render eder",
          "<div class='kutu'><p>İçerik</p></div> render eder",
          "Yalnızca metin içerik kabul eder",
        ],
        answer: 2,
        explanation:
          "children prop, bileşen etiketleri arasına yazılan her şeyi temsil eder. ReactNode tipi metin, JSX elementi veya bunların dizisini kabul eder.",
      },
      {
        id: 204,
        type: "verbal",
        question: "İsteğe bağlı (optional) prop nasıl tanımlanır?",
        options: [
          "prop tipinin sonuna ? eklenir: renk?: string",
          "prop 'optional' anahtar kelimesiyle işaretlenir",
          "prop tipi 'maybe<string>' olarak yazılır",
          "İsteğe bağlı prop tanımlanamaz",
        ],
        answer: 0,
        explanation:
          "TypeScript'te ? operatörü ile isteğe bağlı prop tanımlanır: renk?: string. Bu prop geçilmezse undefined olur; varsayılan değer için = operatörü kullanılır.",
      },
      {
        id: 205,
        type: "code",
        question: "Bu bileşen ne render eder?",
        code: `function Mesaj({ metin = "Varsayılan" }: { metin?: string }) {
  return <p>{metin.toUpperCase()}</p>;
}

// Kullanım:
<Mesaj />`,
        options: [
          "<p></p>",
          "<p>undefined</p>",
          "<p>VARSAYILAN</p>",
          "Hata — metin undefined",
        ],
        answer: 2,
        explanation:
          "metin prop geçilmediğinden varsayılan değer 'Varsayılan' kullanılır. toUpperCase() metodu bunu 'VARSAYILAN' yapar.",
      },
      {
        id: 206,
        type: "verbal",
        question: "Bileşen kompozisyonu (composition) ne anlama gelir?",
        options: [
          "Bileşenleri CSS ile şekillendirmek",
          "Küçük bileşenleri birleştirerek daha büyük bileşenler oluşturmak",
          "Bileşenleri sunucuda render etmek",
          "Bileşenler arasında veri taşımak",
        ],
        answer: 1,
        explanation:
          "Kompozisyon, küçük ve tek sorumluluklu bileşenleri bir araya getirerek daha karmaşık arayüzler oluşturma yaklaşımıdır. React'in temel tasarım prensiplerindendir.",
      },
      {
        id: 207,
        type: "code",
        question: "Bu kod TypeScript'te hata verir mi?",
        code: `interface DugmeProps {
  etiket: string;
  tikla: () => void;
}

function Dugme({ etiket, tikla }: DugmeProps) {
  return <button onClick={tikla}>{etiket}</button>;
}

// Kullanım:
<Dugme etiket="Kaydet" tikla={() => console.log("Tıklandı")} />`,
        options: [
          "Evet — onClick doğrudan atılamaz",
          "Evet — tikla tipi yanlış tanımlanmış",
          "Hayır — kod geçerli ve doğru",
          "Evet — etiket string olamaz",
        ],
        answer: 2,
        explanation:
          "Kod tamamen geçerlidir. DugmeProps interface'i doğru tanımlanmış, props destructer edilmiş ve kullanım da interface'e uygun.",
      },
      {
        id: 208,
        type: "verbal",
        question: "React'te bileşenleri ayrı dosyalarda tutmanın ana avantajı nedir?",
        options: [
          "Uygulamayı daha hızlı çalıştırır",
          "Yeniden kullanılabilirlik ve okunabilirlik sağlar",
          "TypeScript hatalarını azaltır",
          "CSS dosyalarına gerek kalmaz",
        ],
        answer: 1,
        explanation:
          "Her bileşeni ayrı dosyada tutmak, kodun yeniden kullanılabilirliğini ve okunabilirliğini artırır. Ayrıca takım çalışmasında çakışmaları minimize eder.",
      },
      {
        id: 209,
        type: "code",
        question: "Bu bileşen kaç kez render edilir?",
        code: `function Uygulama() {
  return (
    <div>
      <Mesaj metin="Birinci" />
      <Mesaj metin="İkinci" />
      <Mesaj metin="Üçüncü" />
    </div>
  );
}`,
        options: [
          "1 kez — sadece Uygulama render edilir",
          "3 kez — her Mesaj bileşeni ayrı render",
          "4 kez — Uygulama + 3 Mesaj",
          "0 kez — Mesaj tanımlı değil",
        ],
        answer: 2,
        explanation:
          "Uygulama bileşeni 1 kez, içindeki 3 Mesaj bileşeni de birer kez render edilir. Toplam 4 render işlemi gerçekleşir.",
      },
      {
        id: 210,
        type: "verbal",
        question: "Props'un temel özelliği nedir?",
        options: [
          "Props bileşenin içinden değiştirilebilir",
          "Props her render'da sıfırlanır",
          "Props salt okunurdur — bileşen kendi props'larını değiştiremez",
          "Props yalnızca sayı ve string taşıyabilir",
        ],
        answer: 2,
        explanation:
          "Props, React'in tek yönlü veri akışı prensibinin temelidir. Bir bileşen kendi props'larını asla değiştiremez — bu saf fonksiyon prensibiyle uyumludur.",
      },
    ],
  },
  {
    id: 3,
    title: "State ve Props",
    subtitle: "Veri akışı ve durum yönetimi",
    color: "bg-cyan-500",
    questions: [
      {
        id: 301,
        type: "code",
        question: "Bu kodun çıktısı nedir?",
        code: `import { useState } from "react";

function Sayac() {
  const [sayi, setSayi] = useState(0);
  return (
    <div>
      <p>{sayi}</p>
      <button onClick={() => setSayi(sayi + 1)}>+</button>
    </div>
  );
}`,
        options: [
          "Başlangıçta hata verir",
          "Başlangıçta '0' gösterir, butona tıklayınca artar",
          "Başlangıçta 'undefined' gösterir",
          "Butona tıklayınca '0' gösterir",
        ],
        answer: 1,
        explanation:
          "useState(0) başlangıç değerini 0 olarak ayarlar. Her butona tıklamada setSayi(sayi+1) çağrılır, state güncellenir ve bileşen yeniden render edilir.",
      },
      {
        id: 302,
        type: "verbal",
        question: "State ve Props arasındaki temel fark nedir?",
        options: [
          "State sayısal, Props metin değeri tutar",
          "State bileşenin kendi içinde yönettiği veri, Props dışarıdan gelen salt okunur veri",
          "State sunucudan, Props istemciden gelir",
          "Fark yoktur, ikisi de aynı şeydir",
        ],
        answer: 1,
        explanation:
          "State bileşenin kendi içinde tutuğu ve değiştirebileceği veridir. Props ise parent bileşenden gelen, child tarafından değiştirilemeyen salt okunur veridir.",
      },
      {
        id: 303,
        type: "code",
        question: "Nesne state'ini doğru güncellemek için hangisi kullanılmalı?",
        code: `const [kullanici, setKullanici] = useState({ isim: "Ali", yas: 25 });

// Yaşı 26 yapmak için:`,
        options: [
          "kullanici.yas = 26",
          "setKullanici({ yas: 26 })",
          "setKullanici({ ...kullanici, yas: 26 })",
          "kullanici = { ...kullanici, yas: 26 }",
        ],
        answer: 2,
        explanation:
          "Nesne state'ini güncellerken spread operatörü (...) ile mevcut özellikleri kopyalayıp değiştirilecek alanı geçmeliyiz. Direkt mutasyon (kullanici.yas=26) React'in değişikliği algılamasını engeller.",
      },
      {
        id: 304,
        type: "code",
        question: "Bu kod ne yapar?",
        code: `const [liste, setListe] = useState<string[]>([]);

const ekle = (yeni: string) => {
  setListe(onceki => [...onceki, yeni]);
};`,
        options: [
          "Listeyi sıfırlar ve yalnızca yeni elemanı ekler",
          "Hata verir — spread operatörü state'te kullanılamaz",
          "Mevcut listeye yeni elemanı ekler",
          "Sadece son elemanı günceller",
        ],
        answer: 2,
        explanation:
          "Fonksiyonel güncelleme formu (onceki => ...) kullanılarak önceki state değerine güvenli erişim sağlanır. Spread ile mevcut liste kopyalanıp yeni eleman eklenir.",
      },
      {
        id: 305,
        type: "verbal",
        question: "useState hook'un döndürdüğü değerler nelerdir?",
        options: [
          "Tek bir değer döner",
          "[mevcut değer, güncelleme fonksiyonu] çifti döner",
          "{deger, guncelle} nesnesi döner",
          "Sadece güncelleme fonksiyonu döner",
        ],
        answer: 1,
        explanation:
          "useState bir dizi döner: ilk eleman mevcut state değeri, ikinci eleman state'i güncelleyen fonksiyondur. Genellikle destructuring ile kullanılır: const [deger, setDeger] = useState(ilkDeger)",
      },
      {
        id: 306,
        type: "code",
        question: "Veri akışı açısından bu kod nasıl çalışır?",
        code: `function Ebeveyn() {
  const [renk, setRenk] = useState("mavi");
  return <Cocuk renk={renk} />;
}

function Cocuk({ renk }: { renk: string }) {
  return <p>Renk: {renk}</p>;
}`,
        options: [
          "Cocuk bileşeni renk'i kendisi yönetir",
          "Ebeveyn'den Cocuk'a tek yönlü veri akışı",
          "Cocuk'tan Ebeveyn'e veri akışı",
          "İki yönlü veri bağlantısı",
        ],
        answer: 1,
        explanation:
          "React'te veri yalnızca yukarıdan aşağıya (parent'tan child'a) akar. Ebeveyn state'i tutar ve child'a props olarak iletir.",
      },
      {
        id: 307,
        type: "code",
        question: "State güncellemesi synchronous mu asynchronous mu?",
        code: `const [sayi, setSayi] = useState(0);

const artir = () => {
  setSayi(sayi + 1);
  console.log(sayi); // Ne yazdırır?
};`,
        options: [
          "1 — state hemen güncellenir",
          "0 — state güncellemesi asynchronous, console.log eski değeri görür",
          "undefined",
          "Hata fırlatır",
        ],
        answer: 1,
        explanation:
          "State güncellemeleri asynchronous'tur. setSayi çağrıldıktan hemen sonra sayi değişkeni eski değeri (0) tutar. Yeni değer bir sonraki render'da geçerli olur.",
      },
      {
        id: 308,
        type: "verbal",
        question: "Çocuk bileşenin parent'ın state'ini değiştirmesi için ne gerekir?",
        options: [
          "Doğrudan parent'ın state'ine erişebilir",
          "Parent, state güncelleme fonksiyonunu prop olarak child'a geçmelidir",
          "Global bir değişken kullanılmalıdır",
          "Bu mümkün değildir",
        ],
        answer: 1,
        explanation:
          "React'te veri tek yönlü akar. Child parent'ın state'ini doğrudan değiştiremez. Parent, setState fonksiyonunu callback prop olarak geçer ve child bunu çağırır.",
      },
      {
        id: 309,
        type: "code",
        question: "Bu kod doğru mu?",
        code: `function Sayac() {
  const [sayi, setSayi] = useState(0);

  if (sayi > 0) {
    const [bonus, setBonus] = useState(0); // ?
  }

  return <p>{sayi}</p>;
}`,
        options: [
          "Doğru — koşullu hook kullanımı geçerlidir",
          "Yanlış — Hook'lar koşul içinde kullanılamaz",
          "Doğru — ama yalnızca TypeScript'te çalışır",
          "Doğru — bonus state yalnızca sayi > 0 iken oluşturulur",
        ],
        answer: 1,
        explanation:
          "Hook'lar Kuralları'na göre hook'lar yalnızca bileşenin en üst seviyesinde çağrılabilir. Döngüler, koşullar veya iç içe fonksiyonlar içinde hook kullanımı yasaktır.",
      },
      {
        id: 310,
        type: "verbal",
        question: "Hangi durumda state yerine props kullanmak daha doğrudur?",
        options: [
          "Veri zamanla değişecekse",
          "Kullanıcı etkileşimiyle güncellenecekse",
          "Veri parent'tan geliyor ve değişmiyorsa",
          "Sunucudan alınan veri tutulacaksa",
        ],
        answer: 2,
        explanation:
          "Eğer veri parent'tan geliyor ve bileşen içinde değiştirme ihtiyacı yoksa props kullanmak doğrudur. State yalnızca bileşenin kendi yönetmesi gereken ve değişen veriler için kullanılır.",
      },
    ],
  },
  {
    id: 4,
    title: "Hooks",
    subtitle: "useState, useEffect ve özel hook'lar",
    color: "bg-yellow-500",
    questions: [
      {
        id: 401,
        type: "verbal",
        question: "useEffect hook'unun amacı nedir?",
        options: [
          "State güncellemelerini optimize etmek",
          "Bileşenin dışına çıkan yan etkileri (API çağrısı, abonelik vb.) yönetmek",
          "CSS animasyonlarını kontrol etmek",
          "Props değişikliklerini engellemek",
        ],
        answer: 1,
        explanation:
          "useEffect, bileşenin render döngüsü dışında gerçekleşen işlemleri (yan etkiler) yönetir: API çağrıları, event listener'lar, zamanlayıcılar, DOM manipülasyonları.",
      },
      {
        id: 402,
        type: "code",
        question: "Bu useEffect ne zaman çalışır?",
        code: `useEffect(() => {
  console.log("Çalıştı!");
}, []);`,
        options: [
          "Her render'da çalışır",
          "Yalnızca ilk render'da (mount) çalışır",
          "Hiçbir zaman çalışmaz",
          "Sadece state değiştiğinde çalışır",
        ],
        answer: 1,
        explanation:
          "Bağımlılık dizisi boş [] olduğunda useEffect yalnızca bileşen ilk kez monte edildiğinde çalışır. Bu, componentDidMount davranışına eşdeğerdir.",
      },
      {
        id: 403,
        type: "code",
        question: "useEffect'in cleanup fonksiyonu ne işe yarar?",
        code: `useEffect(() => {
  const interval = setInterval(() => {
    console.log("Tick");
  }, 1000);

  return () => clearInterval(interval); // ?
}, []);`,
        options: [
          "interval'ı daha hızlı çalıştırır",
          "Bileşen unmount edildiğinde interval'ı temizler",
          "Interval'ı bir kez çalıştırıp durdurur",
          "Hata — return kullanılamaz",
        ],
        answer: 1,
        explanation:
          "useEffect'ten döndürülen fonksiyon cleanup (temizleme) fonksiyonudur. Bileşen unmount edildiğinde veya bağımlılıklar değiştiğinde çalışır. Bellek sızıntısını önler.",
      },
      {
        id: 404,
        type: "code",
        question: "Bu useEffect ne zaman çalışır?",
        code: `const [sayi, setSayi] = useState(0);

useEffect(() => {
  console.log("sayi değişti:", sayi);
}, [sayi]);`,
        options: [
          "Yalnızca ilk render'da",
          "Hiçbir zaman",
          "İlk render'da ve sayi her değiştiğinde",
          "Yalnızca sayi > 0 olduğunda",
        ],
        answer: 2,
        explanation:
          "Bağımlılık dizisinde [sayi] varsa effect, ilk render'da ve sayi değişkeninin her güncellendiğinde çalışır.",
      },
      {
        id: 405,
        type: "verbal",
        question: "useRef hook'unun useState'ten farkı nedir?",
        options: [
          "useRef string, useState sayı tutar",
          "useRef değeri değiştiğinde bileşeni yeniden render etmez",
          "useRef yalnızca DOM elementleri için kullanılır",
          "Fark yoktur",
        ],
        answer: 1,
        explanation:
          "useRef, render'lar arasında veri saklar ama değeri değiştiğinde bileşeni yeniden render tetiklemez. useState ise her değişiklikte render tetikler.",
      },
      {
        id: 406,
        type: "code",
        question: "Bu özel hook ne döner?",
        code: `function useEsitlik(a: number, b: number) {
  const [esit, setEsit] = useState(a === b);

  useEffect(() => {
    setEsit(a === b);
  }, [a, b]);

  return esit;
}

// Kullanım:
const sonuc = useEsitlik(5, 5);`,
        options: [
          "false",
          "true",
          "undefined",
          "Hata — özel hook bu şekilde yazılamaz",
        ],
        answer: 1,
        explanation:
          "useEsitlik(5, 5) çağrıldığında a === b (5 === 5) true olur. useState(true) ile başlar ve useEffect de true olarak günceller. sonuc = true.",
      },
      {
        id: 407,
        type: "verbal",
        question: "Hangi isim özel (custom) hook için geçerlidir?",
        options: [
          "fetchData",
          "getData",
          "useFetchData",
          "hookFetchData",
        ],
        answer: 2,
        explanation:
          "Özel hook'lar 'use' önekiyle başlamalıdır. Bu kural, React'in hook kurallarını lint araçlarıyla kontrol edebilmesi için zorunludur.",
      },
      {
        id: 408,
        type: "code",
        question: "Bu useEffect ne sıklıkla çalışır?",
        code: `useEffect(() => {
  console.log("Render!");
});`,
        options: [
          "Yalnızca ilk render'da",
          "Asla çalışmaz",
          "Her render'dan sonra çalışır",
          "Yalnızca state değiştiğinde",
        ],
        answer: 2,
        explanation:
          "Bağımlılık dizisi (ikinci parametre) hiç verilmezse useEffect her render'dan sonra çalışır. Sonsuz döngüye yol açabilir; dikkatli kullanılmalıdır.",
      },
      {
        id: 409,
        type: "verbal",
        question: "useMemo hook'u ne için kullanılır?",
        options: [
          "API isteklerini önbelleğe almak için",
          "Pahalı hesaplamaları memoize ederek gereksiz yeniden hesaplamaları önlemek",
          "Bileşenleri lazy load etmek için",
          "State güncellemelerini birleştirmek için",
        ],
        answer: 1,
        explanation:
          "useMemo, pahalı bir hesaplama sonucunu önbelleğe alır ve yalnızca bağımlılıkları değiştiğinde yeniden hesaplar. Performans optimizasyonu için kullanılır.",
      },
      {
        id: 410,
        type: "code",
        question: "Bu kod doğru mu ve neden?",
        code: `function Bileşen() {
  for (let i = 0; i < 3; i++) {
    const [deger, setDeger] = useState(i);
  }
  return <div />;
}`,
        options: [
          "Doğru — döngüde useState kullanılabilir",
          "Yanlış — hook'lar döngü içinde kullanılamaz",
          "Doğru — ama sadece i < 3 iken çalışır",
          "Doğru — TypeScript bu hatayı düzeltir",
        ],
        answer: 1,
        explanation:
          "Hooks Kuralları'na göre hook'lar döngüler, koşullar veya iç içe fonksiyonlar içinde çağrılamaz. React, hook'ların çağrılma sırasına göre state'i takip eder; döngü bu sırayı bozar.",
      },
    ],
  },
  {
    id: 5,
    title: "Router",
    subtitle: "Sayfalar arası gezinme",
    color: "bg-green-500",
    questions: [
      {
        id: 501,
        type: "verbal",
        question: "Client-side routing ile sunucu taraflı routing arasındaki fark nedir?",
        options: [
          "Client-side routing daha yavaştır",
          "Client-side routing sayfayı yenilemeden URL'i ve içeriği değiştirir",
          "Sunucu taraflı routing daha az veri kullanır",
          "Fark yoktur",
        ],
        answer: 1,
        explanation:
          "Client-side routing ile tarayıcı sayfayı yenilemez; JavaScript URL'yi değiştirir ve ilgili bileşeni render eder. Bu çok daha hızlı ve akıcı bir deneyim sağlar.",
      },
      {
        id: 502,
        type: "code",
        question: "Wouter'da bir Route nasıl tanımlanır?",
        code: `import { Switch, Route } from "wouter";
import AnaSayfa from "./AnaSayfa";

function Uygulama() {
  return (
    <Switch>
      <Route path="/" component={AnaSayfa} />
    </Switch>
  );
}`,
        options: [
          "Hata — component prop kullanılamaz",
          "Doğru — '/' yoluna AnaSayfa bileşeni eşlenir",
          "Hata — Switch gerekmez",
          "Doğru ama yalnızca tek route tanımlanabilir",
        ],
        answer: 1,
        explanation:
          "Wouter'da Route bileşeni path ve component prop'larını alır. Switch içinde kullanıldığında yalnızca eşleşen ilk Route render edilir.",
      },
      {
        id: 503,
        type: "code",
        question: "Link bileşeni ne işe yarar?",
        code: `import { Link } from "wouter";

<Link href="/hakkinda">Hakkında</Link>`,
        options: [
          "<a href='/hakkinda'> ile aynıdır ve sayfayı yeniler",
          "Sayfayı yenilemeden /hakkinda yoluna gider",
          "Sadece external URL'ler için kullanılır",
          "Hata — href yerine to kullanılmalı",
        ],
        answer: 1,
        explanation:
          "Link bileşeni, HTML <a> etiketinin React router versiyonudur. Sayfayı yenilemeden URL'yi değiştirir ve ilgili Route'u render eder.",
      },
      {
        id: 504,
        type: "code",
        question: "URL parametresi nasıl okunur?",
        code: `import { useParams } from "wouter";

// Route: /kullanici/:id
function KullaniciDetay() {
  const { id } = useParams<{ id: string }>();
  return <p>ID: {id}</p>;
}

// URL: /kullanici/42`,
        options: [
          "ID: :id",
          "ID: undefined",
          "ID: 42",
          "Hata — useParams kullanılamaz",
        ],
        answer: 2,
        explanation:
          "useParams hook'u URL'deki dinamik segmentleri nesne olarak döner. /kullanici/42 URL'inde id parametresi '42' string değerini alır.",
      },
      {
        id: 505,
        type: "verbal",
        question: "useLocation hook'u ne döner?",
        options: [
          "Kullanıcının coğrafi konumunu",
          "Mevcut URL (location) ve navigate fonksiyonu",
          "Tüm route listesini",
          "Sadece query string parametrelerini",
        ],
        answer: 1,
        explanation:
          "useLocation, [mevcut konum, setLocation] çifti döner. setLocation fonksiyonu programatik yönlendirme için kullanılır.",
      },
      {
        id: 506,
        type: "code",
        question: "Programatik yönlendirme nasıl yapılır?",
        code: `import { useLocation } from "wouter";

function GirisFormu() {
  const [, setLocation] = useLocation();

  const giris = () => {
    // Giriş başarılı
    setLocation("/panel");
  };

  return <button onClick={giris}>Giriş Yap</button>;
}`,
        options: [
          "Hata — setLocation ile yönlendirme yapılamaz",
          "Butona tıklanınca /panel sayfasına yönlendirilir",
          "Sayfa yenilenerek /panel açılır",
          "Yalnızca external URL'lere yönlendirme yapılabilir",
        ],
        answer: 1,
        explanation:
          "setLocation, wouter'ın programatik yönlendirme fonksiyonudur. Sayfa yenilenmeden belirtilen route'a geçiş sağlar.",
      },
      {
        id: 507,
        type: "verbal",
        question: "Switch bileşeni ne işe yarar?",
        options: [
          "Birden fazla route'u aynı anda gösterir",
          "Yalnızca ilk eşleşen route'u render eder",
          "Route'ları alfabetik sıralar",
          "404 sayfasını otomatik oluşturur",
        ],
        answer: 1,
        explanation:
          "Switch, içindeki Route'ları sırayla kontrol eder ve URL ile eşleşen ilk Route'u render eder. Bu, daha genel path'lerin daha spesifik path'lerin yerine geçmesini önler.",
      },
      {
        id: 508,
        type: "code",
        question: "Bu routing yapısında /urun/kitap URL'si hangi bileşeni render eder?",
        code: `<Switch>
  <Route path="/" component={AnaSayfa} />
  <Route path="/urun/:kategori" component={UrunListesi} />
  <Route path="/hakkinda" component={Hakkinda} />
  <Route component={BulunamadiSayfasi} />
</Switch>`,
        options: [
          "AnaSayfa",
          "Hakkinda",
          "UrunListesi",
          "BulunamadiSayfasi",
        ],
        answer: 2,
        explanation:
          "/urun/kitap URL'si /urun/:kategori pattern'ı ile eşleşir. UrunListesi bileşeni render edilir ve kategori parametresi 'kitap' değerini alır.",
      },
      {
        id: 509,
        type: "verbal",
        question: "React uygulamalarında hangi routing kütüphanesi yaygın kullanılır?",
        options: [
          "express-router",
          "react-router-dom ve wouter",
          "next-router",
          "vue-router",
        ],
        answer: 1,
        explanation:
          "React için en yaygın routing kütüphaneleri react-router-dom (kapsamlı) ve wouter (hafif)'dir. Bu projede wouter kullanılmaktadır.",
      },
      {
        id: 510,
        type: "code",
        question: "Bu kod ne yapar?",
        code: `<Route path="/admin">
  {isAdmin ? <AdminPanel /> : <YetkiYok />}
</Route>`,
        options: [
          "Hata — Route içinde koşullu render yapılamaz",
          "isAdmin true ise AdminPanel, false ise YetkiYok render eder",
          "Her zaman AdminPanel render eder",
          "Route'u tamamen gizler",
        ],
        answer: 1,
        explanation:
          "Route içinde normal JSX yazılabilir. isAdmin değerine göre farklı bileşenler render edilir. Bu yetki kontrolü için yaygın bir pattern'dır.",
      },
    ],
  },
  {
    id: 6,
    title: "API Bağlantısı",
    subtitle: "Dış servislerle iletişim",
    color: "bg-red-500",
    questions: [
      {
        id: 601,
        type: "verbal",
        question: "React'te API çağrıları genellikle nerede yapılır?",
        options: [
          "Doğrudan JSX içinde",
          "useEffect hook'u içinde",
          "Bileşen dışında, dosyanın en üstünde",
          "Event handler olmadan yapılamaz",
        ],
        answer: 1,
        explanation:
          "API çağrıları yan etkidir ve useEffect içinde yapılmalıdır. Bu sayede bileşenin render döngüsünden izole edilir ve doğru yaşam döngüsünde çalışır.",
      },
      {
        id: 602,
        type: "code",
        question: "Bu fetch kodu hata durumunu doğru işliyor mu?",
        code: `fetch("https://api.ornek.com/veri")
  .then(res => res.json())
  .then(data => setVeri(data))
  .catch(err => setHata(err.message));`,
        options: [
          "Hayır — .catch() kullanılamaz",
          "Evet — hata durumunda setHata çağrılır",
          "Hayır — .catch() yalnızca ağ hatalarını yakalar, HTTP hatalarını yakalamaz",
          "Evet — her türlü hata yakalanır",
        ],
        answer: 2,
        explanation:
          ".catch() yalnızca ağ hatalarını (bağlantı sorunu vb.) yakalar. 404 veya 500 gibi HTTP hata kodları için res.ok kontrolü gerekir: if (!res.ok) throw new Error(...)",
      },
      {
        id: 603,
        type: "code",
        question: "async/await ile doğru fetch kullanımı hangisidir?",
        code: `// Hangi seçenek doğrudur?`,
        options: [
          "const veri = await fetch(url).json();",
          "const res = await fetch(url); const veri = await res.json();",
          "const veri = fetch(url).then(r => r.json());",
          "const { veri } = await fetch(url);",
        ],
        answer: 1,
        explanation:
          "fetch() bir Response nesnesi döner. Önce await ile Response alınır, sonra .json() metodu da Promise döndürdüğünden tekrar await ile çözülür.",
      },
      {
        id: 604,
        type: "code",
        question: "Yükleme durumunu doğru yöneten kod hangisidir?",
        code: `// Hangi yapı yükleme durumunu doğru yönetir?`,
        options: [
          `const [veri, setVeri] = useState(null);
// useEffect içinde: setVeri(data)`,
          `const [veri, setVeri] = useState(null);
const [yukleniyor, setYukleniyor] = useState(true);
// useEffect içinde: setVeri(data); setYukleniyor(false);`,
          `const veri = fetch(url).json();`,
          `const [veri] = useState(fetch(url));`,
        ],
        answer: 1,
        explanation:
          "İyi bir API entegrasyonu veri, yükleniyor ve hata state'lerini ayrı ayrı yönetir. finally() bloğunda setYukleniyor(false) çağrılması yaygın ve doğru bir pattern'dır.",
      },
      {
        id: 605,
        type: "verbal",
        question: "POST isteği gönderirken hangi header zorunludur?",
        options: [
          "Authorization: Bearer token",
          "Content-Type: application/json",
          "Accept: application/json",
          "X-Requested-With: XMLHttpRequest",
        ],
        answer: 1,
        explanation:
          "JSON veri gönderirken Content-Type: application/json header'ı zorunludur. Bu, sunucunun gövde verisini JSON olarak parse etmesini sağlar.",
      },
      {
        id: 606,
        type: "code",
        question: "POST isteği için fetch nasıl yapılandırılır?",
        code: `fetch("https://api.ornek.com/gonder", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ isim: "Ali", yas: 25 }),
})`,
        options: [
          "Hata — body string olmalı, nesne olamaz",
          "Hata — POST yerine PUT kullanılmalı",
          "Doğru — nesne JSON string'e dönüştürülerek gönderilir",
          "Hata — headers fetch'te kullanılamaz",
        ],
        answer: 2,
        explanation:
          "JSON.stringify() nesneyi JSON formatına dönüştürür. method: 'POST' ile HTTP metodu belirtilir ve Content-Type header'ı sunucuya verinin formatını söyler.",
      },
      {
        id: 607,
        type: "verbal",
        question: "API çağrısında CORS hatası neden alınır?",
        options: [
          "JavaScript sözdizimi hatası",
          "API yanıt vermiyor",
          "Tarayıcı, farklı origin'den gelen yanıtı güvenlik nedeniyle engeller",
          "fetch() yerine XMLHttpRequest kullanılmadığı için",
        ],
        answer: 2,
        explanation:
          "CORS (Cross-Origin Resource Sharing), tarayıcının farklı domain'den gelen API yanıtlarını engelleyen güvenlik mekanizmasıdır. Sunucu tarafında uygun CORS header'ları ayarlanmalıdır.",
      },
      {
        id: 608,
        type: "code",
        question: "Bu özel hook doğru mu?",
        code: `function useVeriCek<T>(url: string) {
  const [veri, setVeri] = useState<T | null>(null);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(setVeri)
      .finally(() => setYukleniyor(false));
  }, [url]);

  return { veri, yukleniyor };
}`,
        options: [
          "Hata — generic type useState ile kullanılamaz",
          "Doğru — url değiştiğinde otomatik yeniden fetch yapılır",
          "Hata — finally() fetch'te desteklenmez",
          "Doğru ama hata yönetimi eksik",
        ],
        answer: 1,
        explanation:
          "Bu geçerli bir custom hook'tur. Generic T tipi ile herhangi bir veri tipi için kullanılabilir. [url] bağımlılığı sayesinde url değiştiğinde yeniden fetch yapılır. (Not: hata yönetimi de eklenebilir.)",
      },
      {
        id: 609,
        type: "verbal",
        question: "useEffect'te async/await doğrudan kullanılabilir mi?",
        options: [
          "Evet, useEffect'e async fonksiyon geçilebilir",
          "Hayır — useEffect callback'i async olamaz; içinde ayrı async fonksiyon tanımlanmalı",
          "Evet ama yalnızca TypeScript'te",
          "Hayır, fetch yerine axios kullanılmalı",
        ],
        answer: 1,
        explanation:
          "useEffect callback'i Promise döndüremez (döndürürse hata). Bunun yerine useEffect içinde ayrı bir async fonksiyon tanımlayıp çağırmalısınız: const fetchVeri = async () => {...}; fetchVeri();",
      },
      {
        id: 610,
        type: "code",
        question: "Bu kod hangi HTTP durumunda hata fırlatır?",
        code: `const yanit = await fetch(url);
if (!yanit.ok) {
  throw new Error(\`HTTP hatası: \${yanit.status}\`);
}
const veri = await yanit.json();`,
        options: [
          "Yalnızca ağ bağlantısı kesildiğinde",
          "Hiçbir zaman hata fırlatmaz",
          "HTTP durum kodu 200-299 aralığı dışındaysa (404, 500 vb.)",
          "Yalnızca 500 Internal Server Error'da",
        ],
        answer: 2,
        explanation:
          "yanit.ok, HTTP durum kodu 200-299 aralığında olduğunda true'dur. 404, 500 gibi hata kodlarında false olur ve throw ile hata fırlatılır. Bu pattern, HTTP hatalarını da doğru şekilde yakalamayı sağlar.",
      },
    ],
  },
];
