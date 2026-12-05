<div align="center">
  <img src="./public/favicon.svg" alt="Logo KodingKu Digital" width="72" height="72" />
  <h1>KodingKu Digital — Productized Digital Service Storefront</h1>
  <p>
    Platform E-Commerce jasa pembuatan website &amp; aplikasi bisnis harga paket tetap (<em>fixed-price</em>) untuk UMKM, startup tahap awal, dan kreator Indonesia — dilengkapi pelacakan proyek real-time serta kepatuhan keamanan data standar <strong>UU PDP No. 27 Tahun 2022</strong>, <strong>PCI-DSS</strong>, dan <strong>OWASP Top 10</strong>.
  </p>

  <p>
    <a href="https://github.com/FFF9ep/kodingkudigital_storefront/actions/workflows/deploy.yml">
      <img src="https://img.shields.io/github/actions/workflow/status/FFF9ep/kodingkudigital_storefront/deploy.yml?branch=main&label=CI%2FCD%20Deploy&logo=githubactions&logoColor=white&style=for-the-badge" alt="GitHub Workflow Status" />
    </a>
    <a href="https://vercel.com">
      <img src="https://img.shields.io/badge/Vercel-Production%20Ready-0F172A?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Production Status" />
    </a>
    <img src="https://img.shields.io/badge/React%2019%20%2B%20TypeScript-0D9488?style=for-the-badge&logo=react&logoColor=white" alt="React and TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS%20v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=5EEAD4" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Security-UU%20PDP%20%26%20OWASP%20Ready-EA580C?style=for-the-badge&logo=shield&logoColor=white" alt="UU PDP and OWASP Ready" />
  </p>

  <p>
    <a href="#fitur-utama"><strong>[Fitur Utama]</strong></a> •
    <a href="#arsitektur--cicd"><strong>[Arsitektur &amp; CI/CD]</strong></a> •
    <a href="#business-model-canvas"><strong>[Business Model Canvas]</strong></a> •
    <a href="#keamanan-data"><strong>[Keamanan Data]</strong></a> •
    <a href="#instalasi"><strong>[Instalasi]</strong></a>
  </p>
</div>

---

## Ringkasan Eksekutif & Identitas Brand

**KodingKu Digital** mengubah model agensi konvensional yang penuh negosiasi panjang menjadi storefront e-commerce layanan digital (*productized service*) berdesain **Swiss-Grid Engineering Precision**:

- **Modular Code Monogram (`<BrandLogo />`):** Emblem vektor geometris `40×40` dua kurung sudut arsitektural (`#0F172A` & `#0D9488`) yang mengapit nodus produk digital (`#EA580C`), dipadukan dengan tipografi `Plus Jakarta Sans` ExtraBold dan lencana monospace `JetBrains Mono`.
- **Interactive Brand Kit Downloader:** Pengguna/presenter dapat langsung mengunduh aset **Logo Vector (`.SVG`)** maupun **Avatar Instagram `1080×1080` (`.PNG`)** yang dirender secara *client-side* melalui HTML5 `<canvas>` dari menu **Unduh Aset Logo**.

---

<a id="fitur-utama"></a>
## Fitur Utama Storefront

| Modul | Kapabilitas Utama | Implementasi Komponen |
| :--- | :--- | :--- |
| **Hero & Live Configurator** | Pratinjau wireframe arsitektural interaktif, pengubah paket cepat, toggle Payment Gateway, dan kalkulator SLA real-time. | `src/components/HeroSection.jsx` |
| **Katalog Paket Fixed-Price** | Filter kategori (`Website Bisnis`, `Toko Online`, `Aplikasi Mobile`), 4 paket inti (`Rp 1,5 jt` – `Rp 6,5 jt`), dan toggle add-on dinamis. | `src/components/CatalogSection.jsx` |
| **Slide-Over Cart & Checkout** | 4 langkah terstruktur: Ringkasan + PPN 11%, Formulir Project Brief, Simulasi Payment Gateway (`QRIS`, `VA BCA`, `VA Mandiri`), serta persetujuan wajib UU PDP & NDA Digital. | `src/components/CartCheckoutDrawer.jsx` |
| **Real-Time CRM Tracker** | Pelacakan proyek 4 tahap (`Selesai`, `Sedang Berjalan`, `Menunggu`), preset demo `#KKD-2026-8841`, dan dukungan pelacakan langsung untuk Order ID baru hasil checkout. | `src/components/ProjectTrackerSection.jsx` |
| **Brand System & Kit** | Komponen `<BrandLogo />` multi-varian (`light`/`dark`), favicon vektor, serta modal unduhan `.SVG` dan avatar `.PNG` `1080×1080`. | `src/components/BrandLogo.tsx`, `src/components/BrandKitModal.tsx` |

---

<a id="arsitektur--cicd"></a>
## Arsitektur Sistem & Pipeline CI/CD

### 1. Alur Transaksi & Keamanan Pelanggan

```mermaid
flowchart LR
    IG["Social Commerce (Instagram @kodingku.digital)"] --> CAT["Storefront Catalog (4 Paket Fixed-Price)"]
    CAT --> ADD["Konfigurator Add-On & Keranjang"]
    ADD --> BRIEF["Formulir Project Brief (TLS 1.3)"]
    BRIEF --> CONSENT["Persetujuan Wajib UU PDP & Digital NDA"]
    CONSENT --> PAY["Simulasi Payment Gateway PCI-DSS (QRIS / VA)"]
    PAY --> VAULT["Credential Vault AES-256 & Order ID"]
    VAULT --> TRACK["Live Client Project Tracker (4 Milestone)"]
```

### 2. Pipeline CI/CD GitHub Actions ke Vercel Production

```mermaid
flowchart TD
    PUSH["git push origin main / Pull Request"] --> GHA["GitHub Actions Runner (ubuntu-latest, Node 20)"]
    GHA --> CI["npm ci & npm run build (Verifikasi Bundle)"]
    CI --> CLI["Install Vercel CLI & vercel pull"]
    CLI --> VBUILD["vercel build (Prebuilt Artifacts)"]
    VBUILD --> BRANCH{"Target Branch?"}
    BRANCH -- "push ke main" --> PROD["vercel deploy --prebuilt --prod"]
    BRANCH -- "pull_request ke main" --> PREV["vercel deploy --prebuilt (Preview URL)"]
    PROD --> SEC["Production URL + Security Headers (vercel.json)"]
```

---

<a id="business-model-canvas"></a>
<a id="keamanan-data"></a>
## Dokumentasi Bisnis, Keamanan & Deployment Interaktif

<details open>
<summary><strong>📋 Ringkasan 9 Elemen Business Model Canvas (BMC)</strong></summary>

<br />

| Elemen BMC | Penjelasan Strategis KodingKu Digital |
| :--- | :--- |
| **1. Customer Segments** | UMKM Indonesia (kuliner, fesyen, klinik, ritel), startup tahap awal, dan kreator/brand digital yang membutuhkan website atau aplikasi POS tanpa biaya agensi mahal. |
| **2. Value Propositions** | Harga paket tetap (*fixed-price*), estimasi waktu jelas (SLA 3–14 hari kerja), sudah termasuk domain + cloud hosting + SSL, serta kepatuhan hukum **UU PDP** & **Digital NDA** otomatis. |
| **3. Channels** | Social Commerce (`Instagram @kodingku.digital`, `TikTok @kodingku.digital`), WhatsApp Business (`+62 812-0000-0000`), dan Web Storefront langsung. |
| **4. Customer Relationships** | Konsultasi gratis pra-pemesanan (`Rp 0`), *Real-Time Project Tracker* 4 tahap berbasis Order ID, garansi perbaikan bug 30 hari, serta paket *maintenance* bulanan. |
| **5. Revenue Streams** | Penjualan 4 paket inti (`Rp 1.500.000` – `Rp 6.500.000`), modul *add-on* (`Payment Gateway +Rp 500rb`, `Multi-Bahasa +Rp 400rb`), dan langganan *Maintenance & Backup* (`Rp 250rb/bln`). |
| **6. Key Resources** | Tim *Product Engineer* & UI/UX, arsitektur template modular terstandarisasi, infrastruktur *Credential Vault AES-256*, dan aset sistem merek resmi. |
| **7. Key Activities** | Analisis *project brief*, perancangan wireframe responsif, pengembangan sistem & integrasi API, audit kerentanan OWASP Top 10, dan *deployment* produksi. |
| **8. Key Partners** | Mitra Payment Gateway tersertifikasi PCI-DSS (Midtrans & Xendit), penyedia registrar domain `.id`/`.com`, dan penyedia cloud infrastructure (Vercel / Cloud VPS). |
| **9. Cost Structure** | Kompensasi tim engineering/desain, biaya registrasi domain & cloud hosting tahunan, lisensi layanan monitoring keamanan, serta akuisisi pelanggan via konten Social Commerce. |

</details>

<details>
<summary><strong>🛡️ Implementasi 5 Lapisan Keamanan Data Nasabah & Header HTTP</strong></summary>

<br />

1. **Enkripsi Transit & Penyimpanan (`HTTPS/TLS 1.3 + AES-256`)**: Seluruh kredensial server, cPanel, API key, dan database klien dienkripsi menggunakan standar AES-256 serta hashing kata sandi Argon2id.
2. **Isolasi Transaksi (`PCI-DSS Level 1 Payment Gateway`)**: Storefront tidak pernah menyimpan nomor kartu kredit maupun CVV pelanggan; seluruh alur pembayaran diproses melalui tokenisasi mitra tersertifikasi PCI-DSS (Midtrans/Xendit).
3. **Kontrol Akses Ketat (`RBAC & Mandatory 2FA`)**: Penerapan *Role-Based Access Control* berbasis prinsip *Least Privilege* dan autentikasi dua faktor wajib bagi tim developer maupun akun admin klien.
4. **Kepatuhan Hukum (`UU No. 27 Tahun 2022 / UU PDP & Digital NDA`)**: Checkout dikunci secara sistematis (*submit button disabled*) hingga pengguna menyetujui pemrosesan data UU PDP dan Perjanjian Kerahasiaan (Digital NDA) secara eksplisit.
5. **Audit Kerentanan & Security Headers (`OWASP Top 10` + `vercel.json`)**: Pengujian celah SQL Injection/XSS sebelum serah terima, pencadangan terenkripsi harian, serta penegakan header produksi melalui `vercel.json`:
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

</details>

<details>
<summary><strong>🚀 Panduan Konfigurasi Secrets CI/CD Vercel (GitHub Actions)</strong></summary>

<br />

Workflow otomatis di `.github/workflows/deploy.yml` memerlukan 3 buah **Repository Secrets** pada GitHub (`Settings` → `Secrets and variables` → `Actions` → `New repository secret`):

| Nama Secret | Cara Mendapatkan Nilai | Fungsi di Pipeline |
| :--- | :--- | :--- |
| `VERCEL_TOKEN` | Buka [Vercel Account Settings → Tokens](https://vercel.com/account/tokens), klik **Create Token**, lalu salin token yang dihasilkan. | Autentikasi Vercel CLI (`vercel pull`, `vercel build`, `vercel deploy`). |
| `VERCEL_ORG_ID` | Jalankan `npx vercel link` secara lokal di direktori proyek, lalu buka file `.vercel/project.json` dan salin nilai `orgId`. | Menentukan organisasi/tim pemilik proyek di Vercel. |
| `VERCEL_PROJECT_ID` | Dari file `.vercel/project.json` yang sama, salin nilai `projectId`. | Mengarahkan hasil *prebuilt deployment* ke proyek Vercel yang tepat. |

> **Catatan:** Pastikan `package-lock.json` ikut di-commit ke repositori agar langkah `npm ci` di GitHub Actions berjalan deterministik dan cepat.

</details>

<details>
<summary><strong>🎓 Checklist Skenario Demo Ujian Akhir (End-to-End Flow)</strong></summary>

<br />

- [x] **Langkah 1 — Identitas Brand & Social Commerce:** Buka modal **Unduh Aset Logo** dari Navbar/Footer, tunjukkan logo vektor SVG serta unduh avatar `1080×1080 PNG` (`kodingku-ig-avatar.png`) yang digunakan di profil Instagram `@kodingku.digital`.
- [x] **Langkah 2 — Eksplorasi Hero & Katalog Paket:** Uji **Live Package Configurator** di Hero untuk melihat perubahan estimasi SLA & harga secara instan, lalu filter kategori di `#katalog`.
- [x] **Langkah 3 — Konfigurasi Add-On & Keranjang:** Aktifkan add-on pada paket *Web E-Commerce Otomatis* dan klik **Tambah ke Keranjang** untuk memicu toast notifikasi & pembaruan lencana `Keranjang [1]`.
- [x] **Langkah 4 — Checkout Aman & Kepatuhan UU PDP / NDA:** Buka drawer keranjang, klik **Isi Contoh Demo** pada Project Brief, pilih metode pembayaran (`QRIS Instan` / `VA BCA`), buktikan tombol **Konfirmasi & Bayar Sekarang** terkunci sebelum kedua persetujuan **UU PDP** & **Digital NDA** dicentang, lalu selesaikan pembayaran.
- [x] **Langkah 5 — Invoice & Live Project Tracker:** Verifikasi kemunculan `<BrandLogo />` pada header **Official Invoice & NDA Receipt**, klik **Pantau Progres Proyek Ini**, serta uji preset `#KKD-2026-8841` beserta modal pratinjau Figma/Staging.

</details>

---

<a id="instalasi"></a>
## Quickstart Pengembangan Lokal

### Prasyarat
- **Node.js** `v20+` (disertai `npm`)
- **Git**

### Menjalankan Secara Lokal

```bash
# 1. Clone repositori
git clone https://github.com/FFF9ep/kodingkudigital_storefront.git
cd kodingkudigital_storefront

# 2. Pasang seluruh dependensi
npm install

# 3. Jalankan server pengembangan Vite
npm run dev

# 4. Uji build produksi
npm run build
```

### Struktur Direktori Proyek

```text
kodingkudigital_storefront/
├── .github/
│   └── workflows/
│       └── deploy.yml                # Pipeline CI/CD GitHub Actions ke Vercel
├── public/
│   └── favicon.svg                   # Favicon SVG emblem geometris KodingKu Digital
├── src/
│   ├── components/
│   │   ├── ArchitecturalWireframe.jsx # Pratinjau UI blueprint berbasis CSS/SVG
│   │   ├── BrandKitModal.tsx         # Modal pratinjau & unduh SVG + PNG 1080x1080
│   │   ├── BrandLogo.tsx             # Sistem logo Modular Code Monogram (light/dark)
│   │   ├── CartCheckoutDrawer.jsx    # Drawer keranjang, brief, PCI-DSS & UU PDP/NDA
│   │   ├── CatalogSection.jsx        # Katalog 4 paket + filter & add-on interaktif
│   │   ├── Footer.jsx                # Footer gelap + kanal Social Commerce & Brand Kit
│   │   ├── HeroSection.jsx           # Hero split layout + Live Package Configurator
│   │   ├── Modals.jsx                # Modal Kebijakan Privasi, NDA, Konsultasi, Detail
│   │   ├── Navbar.jsx                # Navigasi sticky responsif
│   │   ├── ProjectTrackerSection.jsx # Pelacak progres proyek 4 tahap (CRM)
│   │   └── SecuritySection.jsx       # Grid 5 pilar keamanan data pelanggan
│   ├── data/
│   │   └── storefrontData.js         # Data paket, add-on, keamanan, dan preset order
│   ├── utils/
│   │   └── formatters.js             # Format Rupiah, PPN 11%, dan generator Order ID
│   ├── App.jsx                       # State utama aplikasi & orkestrasi modal/toast
│   ├── index.css                     # Konfigurasi Tailwind CSS v4 & Swiss-grid tokens
│   └── main.jsx                      # Entry point React
├── index.html                        # HTML root dengan Google Fonts & favicon.svg
├── package.json                      # Konfigurasi dependensi & skrip Vite
├── vercel.json                       # SPA rewrites & HTTP security headers produksi
└── README.md                         # Dokumentasi proyek & panduan CI/CD
```
