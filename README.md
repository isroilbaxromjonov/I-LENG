# I lang — Ingliz tili, IELTS, CEFR va Multilevel Platformasi

**I lang** — ingliz tilini boshlang‘ich (Beginner) darajadan Upper-Intermediate darajasigacha bosqichma-bosqich o‘rgatuvchi hamda **IELTS**, **CEFR (A1–C1)** va **O‘zbekiston Milliy Sertifikat (Multilevel)** imtihonlariga tayyorlovchi to‘liq o‘quv platforma.

## Asosiy imkoniyatlar

- **9 bosqichli Learn dasturi:** Beginner 1–3, Elementary 1–3, Pre-Intermediate, Intermediate va Upper-Intermediate bosqichlari.
- **99 ta grammatika mavzusi:** batafsil tushuntirishlar, inglizcha misollar va mashqlar.
- **Bosqich yakuniy testlari (20 savol):** keyingi bosqichga o‘tish uchun kamida **17/20** ball talab qilinadi; har bir savol uchun to‘g‘ri/noto‘g‘ri javob tahlili va o‘zbekcha izoh ko‘rsatiladi.
- **3 ta mustaqil imtihon yo‘nalishi:** IELTS (Band 0.0–9.0), CEFR (A1–C1, 0–100%), Multilevel (0–75 ball).
- **4 ta skill mashg‘ulotlari va Full Mock:** Listening, Reading, Writing (AI tahlil) va Speaking (ovozli AI imtihon xonasi).
- **Lug‘at va frazalar bazasi:** har bir yo‘nalish uchun **1,500+ asosiy so‘z**, bosiladigan sinonimlar, **500+ foydali fraza**, Flashcard mashqlari va shaxsiy frazalar ro‘yxati.
- **Firebase Authentication & Firestore:** Google va Email/Parol orqali kirish, natijalar va shaxsiy sozlamalarni bulutda saqlash.
- **Moslashuvchan dizayn (Emerald & Gold):** Telefon, Planshet va Kompyuter ekranlari hamda Light / Dark rejimlarni qo‘llab-quvvatlaydi.

## Texnologiyalar

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons, Motion
- **Backend / Serverless:** Express (`server.ts`, `server/createApiApp.ts`) va Netlify Functions (`netlify/functions/api.ts`)
- **AI & Audio:** Google Gemini (`@google/genai`) — server tomonidan (`/api/*` orqali) ishlaydi
- **Auth & Database:** Firebase Authentication & Cloud Firestore

---

## Loyihani lokal kompyuterda ishga tushirish

1. Repozitoriyni klonlang va kutubxonalarni o‘rnating:
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd <REPO_FOLDER>
   npm install
   ```

2. `.env` faylini yarating (`.env.example` asosida):
   ```bash
   cp .env.example .env
   ```
   `.env` ichiga haqiqiy `GEMINI_API_KEY` qiymatini kiriting. **Hech qachon `.env` faylini GitHubga yuklamang.**

3. Dasturni ishga tushiring:
   ```bash
   npm run dev
   ```
   Ilova `http://localhost:3000` manzilida ochiladi.

4. Production build tekshiruvi:
   ```bash
   npm run lint
   npm run build
   ```

---

## Netlify ga deploy qilish

Loyiha **Netlify** uchun to‘liq sozlangan (`netlify.toml` va `netlify/functions/api.ts` mavjud):

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Functions directory:** `netlify/functions` (avtomatik `netlify.toml` orqali o‘qiladi)
- **SPA Redirects:** barcha ichki yo‘llar (`/*`) `index.html` ga (`200`), `/api/*` so‘rovlari esa `/.netlify/functions/api/:splat` serverless funksiyasiga yo‘naltiriladi.

### Netlify Environment Variables

Netlify Dashboard → **Site configuration → Environment variables** bo‘limiga quyidagi o‘zgaruvchini qo‘shing:

- `GEMINI_API_KEY` — Google Gemini API kalitingiz (server-side AI Speaking, Writing, Audio TTS va Transcribe uchun majburiy).

*(Ixtiyoriy)* Agar `APP_URL` talab qilinsa:
- `APP_URL` — saytingizning Netlify URL manzili (masalan, `https://your-site.netlify.app`).

### Firebase Authorized Domains (Muhim)

Deploy tugagach, Google orqali kirish va email havolalari ishlashi uchun:
1. **Firebase Console → Authentication → Settings → Authorized domains** bo‘limiga kiring.
2. **Add domain** tugmasini bosib Netlify domeningizni (masalan `your-site.netlify.app`) qo‘shing.

### GitHub ga yuklashdan oldin tekshiruv (Netlify `Failed to resolve /src/main.tsx` xatosining oldini olish)

Agar Netlify deploy paytida `Error: Failed to resolve /src/main.tsx from /opt/build/repo/index.html` xatosi chiqsa, bu GitHub repozitoriyning `main` branchida `src/` papkasi yoki `src/main.tsx` fayli ildiz katalogda mavjud emasligini anglatadi. GitHub ga yuklaganda barcha fayllar (ayniqsa `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `netlify.toml`, `src/main.tsx`, `src/`, `server/`, `netlify/`, `public/`) ichki papkaga solinmasdan to‘g‘ridan-to‘g‘ri repozitoriy ildizida joylashganiga ishonch hosil qiling.

