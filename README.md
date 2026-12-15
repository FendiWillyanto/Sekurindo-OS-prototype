# Sekurindo OS — Vite + React + TypeScript (Offline Demo)

Paket frontend mandiri untuk demo Sekurindo OS. Tidak membutuhkan Express, PostgreSQL, migration, seed, atau file `.env`.

## Stack
- Vite
- React + TypeScript
- Lucide React
- Prototipe UI operasional pada `public/app.html`

## Menjalankan di Windows

```powershell
npm install
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Build untuk deployment static

```powershell
npm run build
npm run preview
```

Hasil production ada di folder `dist/`. Upload seluruh isi `dist/` ke Netlify, Hostinger static hosting, Cloudflare Pages, atau layanan static hosting lain.

## Data demo dan penyimpanan

Prototipe di `public/app.html` menjalankan demo tanpa database. Data demo dan perubahan lokal bergantung pada mekanisme penyimpanan browser di prototipe, sehingga tidak tersinkron antarperangkat atau antar-user. Jangan masukkan data pribadi kandidat/karyawan sungguhan ke deployment publik tanpa backend, autentikasi, dan penyimpanan dokumen yang aman.

## Struktur

```text
Sekurindo-OS-Vite-TS-Offline/
├─ public/
│  └─ app.html       # UI Sekurindo OS offline demo
├─ src/
│  ├─ main.tsx       # React entry
│  ├─ shell.tsx      # Vite/React app shell
│  └─ styles.css
├─ index.html
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts
```

Catatan: UI lama dipertahankan di `public/app.html` agar fitur demo yang sudah dibuat tidak hilang. React + TypeScript menjadi entry point Vite yang memuat prototipe tersebut. Modul UI dapat dimigrasikan bertahap menjadi komponen React/TSX tanpa perlu mengubah stack build.
