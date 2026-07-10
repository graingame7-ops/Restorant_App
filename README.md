<div align="center">

# 🍽️ Antigravity Restoran & Kasap Platformu

**Next.js 16**, **React 19**, **Tailwind CSS v4** ve **Prisma** ile geliştirilmiş; **Telegram Bot** entegrasyonuna sahip çift konseptli (Restoran + Kasap Reyonu) yeni nesil çevrimiçi sipariş, teslimat ve yönetim platformu.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Telegram Bot](https://img.shields.io/badge/Telegram_Bot-API-2CA5E0?style=for-the-badge&logo=telegram)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## 📋 İçindekiler

- [✨ Öne Çıkan Özellikler](#-öne-çıkan-özellikler)
- [🏗️ Sistem Mimarisi ve Akış Şeması](#️-sistem-mimarisi-ve-akış-şeması)
- [🛠️ Kullanılan Teknolojiler](#️-kullanılan-teknolojiler)
- [🚀 Kurulum ve Çalıştırma](#-kurulum-ve-çalıştırma)
- [🤖 Telegram Bot Entegrasyonu Kurulumu](#-telegram-bot-entegrasyonu-kurulumu)
- [🔐 Varsayılan Giriş Bilgileri (Demo Hesaplar)](#-varsayılan-giriş-bilgileri-demo-hesaplar)
- [📁 Proje Klasör Yapısı](#-proje-klasör-yapısı)
- [📄 Lisans](#-lisans)

---

## ✨ Öne Çıkan Özellikler

### 🍔 Çift Konseptli Menü Sistemi
- **Restoran Menüsü:** Sıcak yemekler, menüler, garnitür seçimi ve opsiyonel malzeme çıkarma özellikleri.
- **Kasap Reyonu Menüsü (`/kasap`):** Gramaja göre dinamik fiyat hesaplaması (örn. 250g, 500g, 1 kg seçenekleri) ve kasap ürünlerine özel tercihler.

### 🛒 Gelişmiş Sepet ve Sipariş Yönetimi
- **Zustand State Management:** Hızlı, kalıcı ve reaktif sepet yönetimi.
- **Adres & Sipariş Notu:** Teslimat adreslerinin kaydedilmesi ve siparişlere özel not eklenebilmesi.

### 🤖 Anlık Telegram Bildirim Sistemi
- Yeni bir sipariş oluşturulduğu anda yöneticiye veya tanımlanan Telegram grubuna **Markdown** formatında anlık bildirim gönderilir.
- Bildirim içeriğinde **Sipariş Numarası**, **Müşteri İletişim Bilgileri**, **Teslimat Adresi**, **Gramaj & Malzeme Çıkarma Detayları** ve **Toplam Tutar** yer alır.

### 👑 Yönetici Paneli (`/admin`)
- Gelen siparişleri anlık takip etme, durumunu güncelleme (`HAZIRLANIYOR`, `YOLDA`, `TESLİM EDİLDİ`).
- Siparişleri kuryelere atama.
- Ürün ve kategori ekleme / düzenleme / silme.

### 🛵 Kurye Paneli (`/kurye`)
- Kuryelerin kendi hesaplarıyla giriş yaparak kendilerine atanan siparişleri görmesi.
- Teslimatı tamamlanan siparişlerin durumunu tek tıkla güncelleme.

### 👤 Müşteri Paneli (`/hesabim`, `/adreslerim`, `/siparislerim`)
- Telefon numarası tabanlı pratik sipariş ve adres takibi.

---

## 🏗️ Sistem Mimarisi ve Akış Şeması

```mermaid
graph TD
    Client[👤 Müşteri / Tarayıcı] -->|Sipariş Oluşturur / POST /api/order| AppRouter[⚡ Next.js 16 App Router]
    AppRouter -->|Kayıt & Sorgu| Prisma[(🗄️ SQLite Veritabanı)]
    AppRouter -->|Anlık Sipariş Bildirimi| TelegramBot[🤖 Telegram Bot API]
    TelegramBot -->|Mesaj İletir| TelegramChat[📱 Yönetici / Telegram Grubu]
    
    Admin[👑 Yönetici Paneli /admin] -->|Sipariş Durumu & Kurye Atama| AppRouter
    Courier[🛵 Kurye Paneli /kurye] -->|Teslimat Durumu Güncelleme| AppRouter
```

---

## 🛠️ Kullanılan Teknolojiler

| Alan | Teknoloji | Açıklama |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) | React Server Components & API Routes |
| **Arayüz (UI)** | React 19 & Tailwind CSS v4 | Modern, duyarlı (responsive) ve şık tasarım |
| **Durum Yönetimi** | Zustand | Sepet, adres ve kullanıcı durumu yönetimi |
| **Veritabanı & ORM** | Prisma ORM & SQLite | Hızlı ve ilişkisel veri modeli |
| **Bildirimler** | Telegram Bot API | Anlık sipariş bilgilendirme entegrasyonu |
| **Bildirim Toast** | React Hot Toast | Kullanıcı etkileşimi için şık bildirimler |

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları sırasıyla uygulayın:

### 1. Projeyi Klonlayın
```bash
git clone https://github.com/KULLANICI_ADINIZ/antigravityrestorant.git
cd antigravityrestorant
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
# veya
pnpm install
```

### 3. Çevre Değişkenlerini (`.env`) Ayarlayın
Proje ana dizinindeki `.env.example` dosyasını kopyalayarak `.env` dosyası oluşturun:
```bash
cp .env.example .env
```

`.env` dosyanızı açarak içeriğini doldurun:
```env
DATABASE_URL="file:./dev.db"
TELEGRAM_BOT_TOKEN="BOT_TOKENINIZI_BURAYA_YAZIN"
TELEGRAM_CHAT_ID="SOHBET_IDNIZI_BURAYA_YAZIN"
```

### 4. Veritabanını Oluşturun ve Örnek Verileri Yükleyin
Prisma şemasını veritabanına aktarın ve varsayılan yönetici/kurye hesaplarını yükleyin:
```bash
# Veritabanını oluştur
npx prisma db push

# Demo yönetici ve kurye verilerini yükle
npm run seed
```

### 5. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```
Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışmaya başlayacaktır.

---

## 🤖 Telegram Bot Entegrasyonu Kurulumu

Sipariş verildiğinde Telegram üzerinden anlık bildirim almak için aşağıdaki adımları takip edin:

### Adım 1: Bot Oluşturma (@BotFather)
1. Telegram uygulamanızda arama kısmına **@BotFather** yazın ve sohbeti başlatın.
2. `/newbot` komutunu gönderin.
3. Botunuz için bir isim (örn: `Antigravity Restoran Siparişleri`) ve kullanıcı adı (örn: `AntigravitySiparisBot`) belirleyin.
4. @BotFather size `8223401399:AAH...` formatında bir **HTTP API Token** verecektir. Bu token'ı kopyalayıp `.env` dosyasındaki `TELEGRAM_BOT_TOKEN` alanına yapıştırın.

### Adım 2: Chat ID (Sohbet ID) Öğrenme
1. Oluşturduğunuz bota Telegram üzerinden `/start` yazıp ilk mesajı gönderin (ya da botu bildirim almak istediğiniz bir gruba ekleyip bir mesaj yazın).
2. Telegram arama kısmından **@userinfobot** veya **@getidsbot** aratarak **Chat ID** numaranızı öğrenebilirsiniz.
3. Alternatif olarak tarayıcınızdan aşağıdaki URL'ye giderek mesajınızın düştüğü `chat.id` değerini görebilirsiniz:
   ```
   https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getUpdates
   ```
4. Öğrendiğiniz sayısal ID değerini `.env` dosyasındaki `TELEGRAM_CHAT_ID` alanına yazın.

### 📩 Örnek Telegram Bildirimi Çıktısı
Müşteri siparişi tamamladığında Telegram'a gelen örnek mesaj formatı:

```markdown
🔔 YENİ SİPARİŞ!
🆔 Sipariş No: `a1b2c3`

👤 Müşteri Bilgileri
İsim: Ahmet Yılmaz
Telefon: 0532 000 00 00

📍 Teslimat Adresi
Atatürk Mah. Gül Sok. No:5 Daire:3 Ataşehir/İstanbul

🛒 Sipariş Detayı
- 2x Kasap Köfte (₺560)
 ↳ Gramaj: 500g
- 1x Hamburger Menü (₺240)
 ↳ ❌ Çıkarılanlar: Turşu, Soğan

💰 Toplam Tutar: ₺800
💳 Ödeme: Kapıda Ödeme
```

---

## 🔐 Varsayılan Giriş Bilgileri (Demo Hesaplar)

Veritabanı seed (`npm run seed`) işlemi sonrasında oluşturulan demo hesaplarla giriş yapabilirsiniz:

| Yetki / Panel | Giriş URL | Kullanıcı Adı | Şifre |
| :--- | :--- | :--- | :--- |
| **Yönetici Paneli** | `/login` veya `/admin` | `admin` | `123` |
| **Kurye Paneli (Ahmet)** | `/login` veya `/kurye` | `ahmet` | `123` |
| **Kurye Paneli (Mehmet)** | `/login` veya `/kurye` | `mehmet` | `123` |

---

## 📁 Proje Klasör Yapısı

```bash
antigravityrestorant/
├── prisma/
│   └── schema.prisma         # Veritabanı modelleri (User, Order, Product, Category, Staff, Address)
├── public/                   # Statik görseller ve varlıklar
├── src/
│   ├── app/
│   │   ├── admin/            # Yönetici sipariş ve menü yönetim paneli
│   │   ├── kurye/            # Kurye sipariş teslimat paneli
│   │   ├── kasap/            # Kasap reyonu özel menü ve gramaj seçim sayfası
│   │   ├── restaurant/       # Restoran yemek menü sayfası
│   │   ├── hesabim/          # Müşteri profil ve hesap yönetimi
│   │   ├── adreslerim/       # Müşteri kayıtlı adresleri
│   │   ├── siparislerim/     # Müşteri sipariş geçmişi ve takibi
│   │   └── api/
│   │       └── order/        # Sipariş oluşturma & Telegram API entegrasyonu
│   ├── components/           # Tekrar kullanılabilir arayüz bileşenleri (Navbar, Cart vb.)
│   └── lib/                  # Prisma istemcisi, Zustand store ve yardımcı fonksiyonlar
├── .env.example              # Çevre değişkenleri örnek yapılandırması
├── .gitignore                # Git yoksayma ayarları (.env ve SQLite veritabanı yoksayılır)
├── package.json              # Proje bağımlılıkları ve komut betikleri
├── seedAdmin.ts / .js        # Başlangıç yönetici ve kurye verileri yükleme betiği
└── README.md                 # Proje dokümantasyonu
```

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Dilediğiniz gibi geliştirebilir ve kendi projelerinizde kullanabilirsiniz.
