export const CATEGORIES = [
  'Semua Paket',
  'Website Bisnis',
  'Toko Online',
  'Aplikasi Mobile',
];

export const ADD_ONS = [
  {
    id: 'addon-payment-gateway',
    label: 'Integrasi Payment Gateway Midtrans/Xendit',
    shortLabel: 'Payment Gateway Midtrans/Xendit',
    price: 500000,
    extraSlaDays: 1,
    description: 'Aktifkan pembayaran otomatis QRIS, Virtual Account, dan e-Wallet tersertifikasi PCI-DSS.',
  },
  {
    id: 'addon-multilang',
    label: 'Fitur Multi-Bahasa ID/EN',
    shortLabel: 'Multi-Bahasa ID/EN',
    price: 400000,
    extraSlaDays: 1,
    description: 'Peralihan antarmuka Bahasa Indonesia & Inggris untuk menjangkau pasar ekspor/global.',
  },
  {
    id: 'addon-maintenance',
    label: 'Paket Maintenance & Backup Bulanan',
    shortLabel: 'Maintenance & Backup Bulanan',
    price: 250000,
    extraSlaDays: 0,
    description: 'Pemantauan uptime 24/7, patching keamanan berkala, dan backup terenkripsi AES-256 harian.',
  },
];

export const PACKAGES = [
  {
    id: 'pkg-landing-umkm',
    sku: 'KKD-WEB-01',
    name: 'Landing Page Konversi UMKM',
    category: 'Website Bisnis',
    price: 1500000,
    slaDays: 3,
    slaText: '3 Hari Kerja',
    badge: 'Paling Hemat',
    wireframeType: 'landing',
    shortTagline: 'Fokus konversi cepat untuk kampanye iklan, profil produk unggulan, dan order langsung via WhatsApp.',
    features: [
      'Desain responsif 1 halaman panjang terstruktur',
      'Integrasi tombol order & pelacakan klik WhatsApp',
      'Optimasi kecepatan Core Web Vitals & SEO dasar',
      'Gratis domain .com/.id + sertifikat SSL 1 tahun',
    ],
    deliverables: [
      'Source code & akses penuh repository',
      'Sertifikat SSL/TLS aktif (HTTPS)',
      'Panduan pengelolaan konten singkat (PDF)',
      'Garansi perbaikan bug 30 hari kalender',
    ],
    idealFor: 'UMKM kuliner, jasa lokal, klinik, dan kampanye produk baru.',
  },
  {
    id: 'pkg-company-pro',
    sku: 'KKD-WEB-02',
    name: 'Company Profile & Katalog Pro',
    category: 'Website Bisnis',
    price: 2800000,
    slaDays: 5,
    slaText: '5 Hari Kerja',
    badge: 'Terlaris UMKM',
    wireframeType: 'compro',
    shortTagline: 'Tingkatkan kredibilitas perusahaan & startup dengan 6 halaman profesional plus panel admin CMS.',
    features: [
      'Hingga 6 halaman (Beranda, Tentang, Layanan, Portofolio, Blog, Kontak)',
      'CMS admin panel mudah dikelola tanpa coding',
      'Integrasi Google Analytics 4 & formulir prospek terenkripsi',
      'Gratis domain + cloud hosting performa tinggi 1 tahun',
    ],
    deliverables: [
      'Panel Admin CMS berbasis RBAC + 2FA',
      'Konfigurasi DNS, SSL, dan cloud hosting 1 tahun',
      'Sesi serah terima & pelatihan admin 45 menit',
      'Garansi perbaikan bug 30 hari kalender',
    ],
    idealFor: 'Startup tahap awal, agensi B2B, kontraktor, konsultan, dan lembaga pendidikan.',
  },
  {
    id: 'pkg-ecommerce-auto',
    sku: 'KKD-ECO-03',
    name: 'Web E-Commerce Otomatis',
    category: 'Toko Online',
    price: 4500000,
    slaDays: 10,
    slaText: '10 Hari Kerja',
    badge: 'Siap Scale-Up',
    wireframeType: 'ecommerce',
    shortTagline: 'Toko online mandiri bebas potongan komisi marketplace, lengkap dengan QRIS, VA, dan hitung ongkir.',
    features: [
      'Katalog produk & manajemen varian tanpa batas',
      'Keranjang belanja & integrasi Payment Gateway (QRIS & Virtual Account)',
      'Hitung ongkos kirim otomatis seluruh ekspedisi Indonesia',
      'Dasbor laporan penjualan, stok, dan ekspor CSV',
    ],
    deliverables: [
      'Storefront e-commerce & dasbor manajemen pesanan',
      'Audit kerentanan OWASP Top 10 sebelum rilis',
      'Isolasi transaksi PCI-DSS via gateway resmi',
      'Garansi perbaikan bug 30 hari kalender',
    ],
    idealFor: 'Brand fashion, skincare, distributor grosir, dan toko ritel multi-kategori.',
  },
  {
    id: 'pkg-android-kasir',
    sku: 'KKD-MOB-04',
    name: 'Aplikasi Mobile Android Kasir & UMKM',
    category: 'Aplikasi Mobile',
    price: 6500000,
    slaDays: 14,
    slaText: '14 Hari Kerja',
    badge: 'Solusi POS & Cloud',
    wireframeType: 'mobile',
    shortTagline: 'Aplikasi kasir & operasional toko berbasis Android dengan sinkronisasi cloud dan cetak struk Bluetooth.',
    features: [
      'Aplikasi Android (APK & siap rilis Google Play Store)',
      'Manajemen stok barang, kasir POS, dan riwayat shift',
      'Sinkronisasi database cloud real-time terenkripsi AES-256',
      'Cetak struk thermal Bluetooth + pelatihan tim kasir',
    ],
    deliverables: [
      'File APK signed & Android App Bundle (AAB)',
      'Backend API & dasbor monitoring cloud',
      'Sesi onboarding & pelatihan tim operasional',
      'Garansi perbaikan bug 30 hari kalender',
    ],
    idealFor: 'Kedai kopi, minimarket, barbershop, laundry, dan jaringan outlet waralaba.',
  },
];

export const SECURITY_PILLARS = [
  {
    id: 'sec-aes',
    code: 'SEC-01',
    protocol: 'HTTPS/TLS 1.3 + AES-256',
    title: 'Enkripsi Transit & Penyimpanan',
    description:
      'Seluruh kredensial server, cPanel, API key, dan database klien dienkripsi dengan AES-256 serta hashing kata sandi Argon2id.',
    metric: '256-bit Vault',
    iconName: 'Lock',
  },
  {
    id: 'sec-pcidss',
    code: 'SEC-02',
    protocol: 'PCI-DSS LEVEL 1 PARTNER',
    title: 'Isolasi Transaksi Payment Gateway',
    description:
      'KodingKu Digital tidak pernah menyimpan nomor kartu kredit atau CVV pelanggan; pembayaran diproses penuh oleh mitra tersertifikasi PCI-DSS (Midtrans/Xendit).',
    metric: 'Zero Card Storage',
    iconName: 'CreditCard',
  },
  {
    id: 'sec-rbac',
    code: 'SEC-03',
    protocol: 'RBAC + MANDATORY 2FA',
    title: 'Kontrol Akses Ketat',
    description:
      'Penerapan Role-Based Access Control (prinsip Least Privilege) dan autentikasi dua faktor wajib bagi tim developer maupun akun admin klien.',
    metric: 'Least Privilege',
    iconName: 'UserCheck',
  },
  {
    id: 'sec-uupdp',
    code: 'SEC-04',
    protocol: 'UU NO. 27/2022 + DIGITAL NDA',
    title: 'Kepatuhan Hukum UU PDP & NDA',
    description:
      'Persetujuan eksplisit pengumpulan data sesuai UU No. 27 Tahun 2022 (UU PDP) dan perlindungan kerahasiaan ide bisnis/source code melalui Digital NDA otomatis.',
    metric: 'UU PDP Compliant',
    iconName: 'FileSignature',
  },
  {
    id: 'sec-owasp',
    code: 'SEC-05',
    protocol: 'OWASP TOP 10 + DAILY BACKUP',
    title: 'Audit Kerentanan & Backup',
    description:
      'Pengujian celah keamanan (SQL Injection, XSS, CSRF) sebelum serah terima proyek serta pencadangan terenkripsi harian otomatis.',
    metric: 'Zero Critical CVE',
    iconName: 'ShieldCheck',
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'qris',
    name: 'QRIS Instan',
    provider: 'Midtrans PCI-DSS Gateway',
    badge: 'Otomatis < 10 Detik',
    feeNote: 'Bebas biaya admin',
    instructions: 'Scan QR dinamis dari GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.',
  },
  {
    id: 'va-bca',
    name: 'Virtual Account BCA',
    provider: 'Xendit Virtual Account',
    badge: 'Verifikasi Real-Time',
    feeNote: 'Bebas biaya transfer sesama BCA',
    instructions: 'Nomor VA unik dienkripsi untuk transaksi pesanan ini melalui myBCA / KlikBCA.',
  },
  {
    id: 'va-mandiri',
    name: 'Virtual Account Mandiri',
    provider: 'Xendit Virtual Account',
    badge: 'Verifikasi Real-Time',
    feeNote: 'Aktif via Livin’ by Mandiri',
    instructions: 'Pembayaran multipayment terverifikasi otomatis tanpa perlu unggah bukti transfer.',
  },
];

export const INITIAL_ORDERS = {
  '#KKD-2026-8841': {
    orderId: '#KKD-2026-8841',
    clientName: 'Kopi Nusantara Roastery',
    email: 'halo@kopinusantara.id',
    whatsapp: '0812-3456-7890',
    domain: 'kopinusantara.id',
    packageName: 'Web E-Commerce Otomatis',
    addOns: ['Integrasi Payment Gateway Midtrans/Xendit', 'Paket Maintenance & Backup Bulanan'],
    paymentMethod: 'QRIS Instan',
    totalAmount: 5827500,
    createdAt: '02 Des 2026, 10:14 WIB',
    estimatedCompletion: '12 Des 2026',
    vaultStatus: 'AES-256 Vault Locked • NDA #NDA-8841 Signed',
    stagingUrl: 'staging.kopinusantara.id',
    figmaPreviewTitle: 'Wireframe E-Commerce Kopi Nusantara v2.4',
    milestones: [
      {
        step: 1,
        title: 'Analisis Brief & Penguncian NDA',
        status: 'Selesai',
        progress: 100,
        timestamp: '02 Des 2026 • 11:00 WIB',
        detail: 'Kredensial domain & API Midtrans diamankan di Vault AES-256 dengan akses RBAC.',
        artifactType: 'vault',
      },
      {
        step: 2,
        title: 'Desain UI/UX & Wireframe Responsif',
        status: 'Selesai',
        progress: 100,
        timestamp: '04 Des 2026 • 16:30 WIB',
        detail: 'Tautan preview Figma disetujui klien untuk tampilan desktop & mobile.',
        artifactType: 'figma',
      },
      {
        step: 3,
        title: 'Pengembangan Sistem & Integrasi API',
        status: 'Sedang Berjalan (75%)',
        progress: 75,
        timestamp: 'Aktif Sekarang',
        detail: 'Staging server aktif. Integrasi ongkir otomatis & webhook QRIS dalam tahap uji coba.',
        artifactType: 'staging',
      },
      {
        step: 4,
        title: 'Audit Keamanan OWASP Top 10 & Serah Terima',
        status: 'Menunggu',
        progress: 0,
        timestamp: 'Estimasi 12 Des 2026',
        detail: 'Uji penetrasi SQLi/XSS, aktivasi backup harian, dan transfer penuh akun admin.',
        artifactType: 'audit',
      },
    ],
  },
  '#KKD-2026-7910': {
    orderId: '#KKD-2026-7910',
    clientName: 'Klinik Gigi Sehat Sentosa',
    email: 'admin@kliniksentosa.co.id',
    whatsapp: '0813-9876-5432',
    domain: 'kliniksentosa.co.id',
    packageName: 'Company Profile & Katalog Pro',
    addOns: ['Fitur Multi-Bahasa ID/EN'],
    paymentMethod: 'Virtual Account BCA',
    totalAmount: 3552000,
    createdAt: '27 Nov 2026, 14:20 WIB',
    estimatedCompletion: '04 Des 2026',
    vaultStatus: 'AES-256 Vault Verified • NDA #NDA-7910 Signed',
    stagingUrl: 'kliniksentosa.co.id',
    figmaPreviewTitle: 'Desain Sistem Klinik Gigi Sentosa Final',
    milestones: [
      {
        step: 1,
        title: 'Analisis Brief & Penguncian NDA',
        status: 'Selesai',
        progress: 100,
        timestamp: '27 Nov 2026 • 15:00 WIB',
        detail: 'Kredensial hosting & dokumen UU PDP pasien diverifikasi dan dienkripsi.',
        artifactType: 'vault',
      },
      {
        step: 2,
        title: 'Desain UI/UX & Wireframe Responsif',
        status: 'Selesai',
        progress: 100,
        timestamp: '29 Nov 2026 • 13:15 WIB',
        detail: 'Wireframe 6 halaman & switch bahasa ID/EN disetujui.',
        artifactType: 'figma',
      },
      {
        step: 3,
        title: 'Pengembangan Sistem & Integrasi API',
        status: 'Selesai',
        progress: 100,
        timestamp: '02 Des 2026 • 17:45 WIB',
        detail: 'CMS jadwal dokter & formulir reservasi aktif di server produksi.',
        artifactType: 'staging',
      },
      {
        step: 4,
        title: 'Audit Keamanan OWASP Top 10 & Serah Terima',
        status: 'Selesai',
        progress: 100,
        timestamp: '04 Des 2026 • 09:30 WIB',
        detail: 'Lolos audit XSS/SQLi, sertifikat SSL aktif, akses 2FA diserahkan ke klien.',
        artifactType: 'audit',
      },
    ],
  },
};

export const PRIVACY_POLICY_SECTIONS = [
  {
    title: '1. Dasar Hukum & Ruang Lingkup (UU No. 27 Tahun 2022)',
    content:
      'KodingKu Digital bertindak sebagai Pengendali Data Pribadi sesuai ketentuan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP). Kebijakan ini berlaku atas seluruh data yang dikumpulkan melalui formulir konsultasi, pemesanan paket, dan pelacakan proyek.',
  },
  {
    title: '2. Jenis Data yang Dikumpulkan & Tujuan Pemrosesan',
    content:
      'Kami hanya mengumpulkan data yang relevan secara langsung (data minimisation): Nama/Nama Usaha, Email Bisnis, Nomor WhatsApp, preferensi nama domain, serta catatan kebutuhan sistem. Data digunakan semata-mata untuk eksekusi kontrak pengembangan, penerbitan invoice, dan pembaruan progres proyek.',
  },
  {
    title: '3. Standar Enkripsi & Isolasi Pembayaran',
    content:
      'Seluruh data dikirim melalui protokol HTTPS/TLS 1.3 dan kredensial teknis disimpan dalam Vault terenkripsi AES-256 dengan kontrol akses RBAC + 2FA. Data finansial pembayaran diproses oleh mitra Payment Gateway tersertifikasi PCI-DSS sehingga kami tidak pernah menyimpan nomor kartu atau CVV Anda.',
  },
  {
    title: '4. Hak Subjek Data & Retensi',
    content:
      'Anda berhak mengakses, memperbarui, menarik persetujuan, atau meminta penghapusan data pribadi kapan saja setelah serah terima proyek selesai melalui kanal resmi privasi@kodingku.digital. Log akses keamanan disimpan maksimal 12 bulan sesuai kebutuhan audit.',
  },
];

export const DIGITAL_NDA_SECTIONS = [
  {
    clause: 'Pasal 1 — Definisi Informasi Rahasia',
    content:
      'Mencakup seluruh dokumen brief proyek, model bisnis, daftar produk/harga internal, source code khusus, kredensial server/domain, dan API Key yang diserahkan Pelanggan kepada KodingKu Digital.',
  },
  {
    clause: 'Pasal 2 — Kewajiban Perlindungan & Non-Disclosure',
    content:
      'KodingKu Digital dilarang menyebarluaskan, menjual, atau menggunakan ulang aset intelektual dan kredensial Pelanggan untuk pihak ketiga mana pun. Akses internal dibatasi dengan prinsip Least Privilege (RBAC) dan dicatat dalam audit log.',
  },
  {
    clause: 'Pasal 3 — Kepemilikan Source Code & Serah Terima',
    content:
      'Setelah pelunasan dan penyelesaian tahap Audit OWASP Top 10, hak kepemilikan penuh atas website/aplikasi dan konfigurasi domain menjadi milik Pelanggan 100%.',
  },
  {
    clause: 'Pasal 4 — Masa Berlaku & Pemusnahan Kredensial Sementara',
    content:
      'Perjanjian Kerahasiaan (Digital NDA) ini mengikat secara otomatis sejak tombol konfirmasi checkout disetujui dan tetap berlaku selama 3 (tiga) tahun setelah proyek diserahkan. Kredensial akses developer akan dicabut segera setelah serah terima selesai.',
  },
];
