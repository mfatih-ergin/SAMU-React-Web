# React Eğitim Sitesi

Bu proje, React ve TypeScript tabanlı modern bir eğitim platformudur. Uygulama, hızlı geliştirme ve performans için Vite, stillendirme için Tailwind CSS kullanarak geliştirilmiştir.

## Gereksinimler

Projeyi kendi bilgisayarınızda çalıştırabilmek için aşağıdaki yazılımların sisteminizde kurulu olması gerekmektedir:

- [Node.js](https://nodejs.org/) (En güncel LTS sürümü önerilir)
- [pnpm](https://pnpm.io/) (Paket yöneticisi olarak pnpm kullanılmaktadır)

> Eğer bilgisayarınızda `pnpm` yüklü değilse, Node.js kurduktan sonra terminalinizden aşağıdaki komutla global olarak yükleyebilirsiniz:
> ```bash
> npm install -g pnpm
> ```

## Kurulum ve Başlatma

Projeyi GitHub'dan bilgisayarınıza indirdikten (clone) sonra çalıştırmak oldukça kolaydır. 

### Otomatik Başlatma (Windows için En Kolay Yöntem)

Projenin ana dizininde yer alan **`baslat.bat`** dosyasını çalıştırarak projeyi tek bir tıkla ayağa kaldırabilirsiniz. Terminalden çalıştırmak için:

```bash
.\baslat.bat
```

Bu script dosyası otomatik olarak:
1. Eksik paketleri tarayıp indirecek (`pnpm install`).
2. Ana React projesinin geliştirici sunucusunu başlatacaktır (`pnpm dev`).

### Manuel Başlatma

Eğer script dosyasını kullanmak istemiyorsanız, projeyi terminal üzerinden manuel olarak da başlatabilirsiniz:

1. **Bağımlılıkları Yükleyin:**
   Proje ana dizininde bir terminal penceresi açın ve paketleri indirin:
   ```bash
   pnpm install
   ```

2. **Uygulamayı Başlatın:**
   Paket kurulumu tamamlandıktan sonra geliştirici sunucusunu (dev server) ayağa kaldırmak için aşağıdaki komutu girin:
   ```bash
   pnpm --filter @workspace/react-egitim dev
   ```

Komutu çalıştırdıktan sonra terminalde belirtilen yerel adresi (genellikle `http://localhost:5173` veya `http://localhost:5174` gibi) internet tarayıcınızda açarak projenizi görüntüleyebilirsiniz.

## Proje Yapısı Hakkında

Bu proje "monorepo" mimarisiyle tasarlanmıştır. Bu yüzden kodların büyük bir bölümü `artifacts` klasörü altında izole edilmiştir:
- **`artifacts/react-egitim/`**: Kullanıcının gördüğü önyüz (frontend) kodlarının ve React bileşenlerinin bulunduğu ana dizindir. Dosya düzenlemelerinizi büyük çoğunlukla bu klasör altında yapacaksınız.
- **`artifacts/api-server/`**: Projenin veri işlemlerini ve API isteklerini karşılayan arka uç (backend) sunucu klasörüdür.
