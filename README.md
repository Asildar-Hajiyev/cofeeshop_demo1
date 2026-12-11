# Coffee House — Kofe Şop Veb Tətbiqi

Müasir, mobil-yönümlü (**mobile-first**) və responsive **Coffee House** veb layihəsi. React, Vite, Tailwind CSS v4, Redux Toolkit və React Router üzərində qurulub. Bütün məlumat (menyu və xəbərlər) MongoDB-dən gəlir.

## Xüsusiyyətlər

- **Light / Dark Rejim:** "Oat Milk & Warm Latte" (Light) və "Dark Espresso" (Dark) rəng palitrası, seçim `localStorage` üzərindən yadda saxlanılır.
- **Şüşə Effektli (Glassmorphism) Header & Mobil Menyu:** Scroll zamanı buğulu şüşə effekti, **AZE / ENG / РУС** bayraqlı dil seçimi və tam ekran hündürlüklü mobil menyu.
- **Ana Səhifə:** Ken Burns animasiyalı Hero bloku, üstünlüklər zolağı, Haqqımızda bölməsi, Populyar Məhsullar karuseli, kateqoriyalara bölünmüş məhsullar, Barista tövsiyəsi və son xəbərlər (`IntersectionObserver` scroll animasiyaları ilə).
- **Menyu (`/menu`):**
  - **Swiper Karusel:** Mobildə 1, planşetdə 2, desktopda 4 kart, sonsuz dövr (`loop`), autoplay və alt indikator animasiyası.
  - **Filtrasiya və Axtarış:** Database-dən gələn kateqoriyalar (`Hamısı`, `Espresso`, `Südlü qəhvələr`, `Soyuq qəhvələr`, `Xüsusi`, `Çay & Matcha`, `Şirniyyatlar`), ada/təsvirə görə axtarış və qiymətə görə sıralama.
  - **Məhsul Detalları Modalı:** Kart üzərinə kliklədikdə açılan şəkilli detal pəncərəsi (ölçü, mövcudluq və qiymət).
- **Əlavə Səhifələr:** Kateqoriya filtrli **Xəbərlər** (`/news`), **Haqqımızda** (`/about`) və əlaqə formlu **Əlaqə** (`/contact`).
- **Mərkəzi State İdarəsi:** Menyu və xəbər məlumatları bir dəfə yüklənir və Redux Toolkit (`menuSlice`, `newsSlice`) üzərindən bütün səhifələrdə paylaşılır.

## Texnologiyalar

- **React 19** & **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Redux Toolkit** (`@reduxjs/toolkit`, `react-redux`)
- **React Router DOM v7**
- **Axios**
- **Swiper**
- **Express 5** (API server)
- **MongoDB** (`mongodb` driver, MongoDB Atlas)

## Qovluq Strukturu

```text
├── public/
│   └── images/                 # Məhsul şəkilləri
├── scripts/
│   ├── data/coffees.json       # Menyu seed mənbəyi (public deyil)
│   ├── seed-mongodb.js         # Statik datanı MongoDB-yə yükləyir
│   └── pull-data.js            # Databasedən datanı build üçün çəkir
├── server/
│   ├── env.js                  # .env oxuyur, MONGODB_URI və MONGODB_DB verir
│   └── index.js                # Express API (/api/menu, /api/news, /api/health)
├── src/
│   ├── assets/                 # Logo və statik resurslar
│   ├── components/
│   │   ├── CategoryFilter/     # Axtarış, kateqoriya və sıralama
│   │   ├── Footer/             # Footer komponentləri
│   │   ├── Header/             # Header, dil seçimi, tema, mobil menyu
│   │   ├── Home/               # Ana səhifə bölmələri
│   │   ├── PopularCarousel/    # Populyar məhsullar Swiper karuseli
│   │   ├── Products/           # Məhsul kartları, siyahı və detal modalı
│   │   └── common/             # Ortaq UI köməkçiləri (Reveal)
│   ├── data/newsData.js        # Xəbər seed mənbəyi
│   ├── generated/siteData.json # Databasedən çəkilmiş data (build zamanı)
│   ├── i18n/                   # AZE / ENG / РУС tərcümələri
│   ├── pages/                  # Home, Products (/menu), News, About, Contact
│   ├── redux/
│   │   ├── slices/             # menuSlice, newsSlice
│   │   └── store.js
│   ├── routes/                 # React Router konfiqurasiyası
│   └── services/               # Data servisi (Api.js, generated datanı oxuyur)
├── .env.example                # Mühit dəyişənləri şablonu
├── vercel.json                 # Vercel build və SPA route ayarları
├── vite.config.js              # /api proxy → http://127.0.0.1:5000
└── package.json
```

## Quraşdırma və İşə Salma

1. Asılılıqları quraşdırın:

```bash
npm install
```

2. `.env.example` faylını `.env` kimi kopyalayın və `MONGODB_URI` dəyərini öz Atlas bağlantı ünvanınızla doldurun:

```env
VITE_APP_NAME=Coffee House
VITE_API_BASE_URL=/api

MONGODB_URI="mongodb+srv://<istifadeci>:<sifre>@<cluster>/"
MONGODB_DB=coffee_shop
```

3. Statik datanı MongoDB-yə yükləyin (bir dəfə, sonra təkrar işlətmək dublikat yaratmır):

```bash
npm run seed:db
```

4. İnkişaf serverini başladın (API + Vite birlikdə):

```bash
npm run dev
```

Sayt: `http://localhost:5173` — API: `http://127.0.0.1:5000`

5. Digər əmrlər:

```bash
npm run server     # Yalnız API serveri (http://127.0.0.1:5000, lokal test üçün)
npm run web        # Yalnız Vite
npm run data:pull  # Databasedən datanı src/generated/siteData.json faylına çək
npm run build      # data:pull + production build (dist/)
npm run lint       # ESLint yoxlaması
npm run seed:db    # Datani MongoDB-yə yenidən yüklə
```

`npm run build` əvvəl `data:pull` işlədir. Ona görə `dist/` həmişə databasedəki son datanı daşıyır. `npm run server` `dist/` qovluğunu də təqdim edir.

## Database

Database adı: `coffee_shop`. Kolleksiyalar:

- `categories` — kateqoriyalar
- `products` — məhsullar
- `newsTags` — xəbər kateqoriyaları
- `newsItems` — xəbərlər

## Data necə gəlir

Sayt brauzerdə API çağırmır. `npm run data:pull` databasedən bütün datanı çəkir və `src/generated/siteData.json` faylına yazır. Build bu faylı JS bundle-a daxil edir.

Nəticə: production-da `/api/...` ünvanı və açıq JSON faylı yoxdur. Ona görə həmin ünvanla datanı görmək olmur.

Lokal inkişaf üçün `server/index.js` Express API-si qalır (`/api/menu`, `/api/news`, `/api/health`). O yalnız `127.0.0.1:5000` ünvanında dinləyir və deploy olunmur.

Qeyd: data brauzerə çatdığı üçün JS bundle içində görünə bilər. Heç bir üsul brauzerə göndərilən datanı tam gizlədə bilməz.

## Vercel-də deploy

1. Layihəni Vercel-ə bağlayın.
2. **Environment Variables** bölməsində əlavə edin:
   - `MONGODB_URI` — Atlas bağlantı ünvanı
   - `MONGODB_DB` — `coffee_shop`
3. Deploy edin. Vercel `npm run build` işlədir; build əvvəl datanı databasedən çəkir.

`vercel.json` build əmrini, `dist` qovluğunu və SPA route-larını (`/menu`, `/news` və s.) tənzimləyir.

## Qeydlər

- Seed skripti `id` sahəsi üzrə unikal index qurur və `upsert` edir, ona görə təkrar işlətmək təhlükəsizdir.
- Windows-da DNS SRV xətası (`querySrv ECONNREFUSED`) olarsa, skript və server ictimai DNS (`8.8.8.8`, `1.1.1.1`) istifadə edir.
- `.env` faylını git-ə əlavə etməyin.
