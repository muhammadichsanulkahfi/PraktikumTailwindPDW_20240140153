# 🏵️ Batik Nusantara — PraktikumTailwindPDW

Website toko batik premium berbasis Tailwind CSS, DOM manipulation, dan JSON data loading.

## 📁 Struktur Project

```
batik-boutique/
├── index.html          ← Halaman Beranda (Home)
├── koleksi.html        ← Halaman Koleksi (Product listing + filter + search)
├── tentang.html        ← Halaman Tentang Kami + Kontak
├── data/
│   └── produk.json     ← Data produk (9 produk batik)
├── js/
│   └── main.js         ← Shared utility functions
└── README.md
```

## 🖥️ 3 Halaman

| Halaman | Deskripsi | Fitur DOM & JSON |
|---------|-----------|-----------------|
| `index.html` | Beranda / Landing page | Load 3 produk featured dari JSON, animasi counter |
| `koleksi.html` | Katalog lengkap produk | Load ALL produk dari JSON, filter kategori, search, sort, cart drawer, modal detail |
| `tentang.html` | Tentang kami & kontak | Render timeline sejarah, tim, nilai perusahaan dari data JS array, form validasi |

## ✅ Ketentuan yang Dipenuhi

- [x] **3 halaman** — index, koleksi, tentang
- [x] **Tailwind CSS** via CDN (`https://cdn.tailwindcss.com`)
- [x] **DOM Manipulation** — `innerHTML`, `classList`, event listeners, animasi counter
- [x] **Load data dari JSON** — `fetch('data/produk.json')` di index & koleksi
- [x] **Tema berbeda dari villa** — Toko Batik Nusantara, Yogyakarta
- [x] Responsive (mobile-friendly)
- [x] Fitur tambahan: filter, search, sort, cart, modal, form validasi, toast notifikasi

## 🚀 Cara Deploy ke GitHub Pages

### 1. Buat repo baru di GitHub
```
Nama repo: PraktikumTailwindPDW_[NIM]
```

### 2. Upload semua file
```bash
git init
git add .
git commit -m "Initial commit - Batik Nusantara PDW Tailwind"
git branch -M main
git remote add origin https://github.com/[username]/PraktikumTailwindPDW_[NIM].git
git push -u origin main
```

### 3. Aktifkan GitHub Pages
1. Buka repo → Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: `main`, Folder: `/ (root)`
4. Save → Tunggu beberapa menit
5. URL GitHub Pages: `https://[username].github.io/PraktikumTailwindPDW_[NIM]/`

### ⚠️ PENTING: GitHub Pages & fetch()
Karena `koleksi.html` dan `index.html` menggunakan `fetch('data/produk.json')`,
file **HARUS** diakses melalui server (tidak bisa dibuka langsung sebagai file lokal `file://`).

GitHub Pages otomatis serve via HTTPS, jadi tidak ada masalah saat deploy.

Untuk testing lokal, gunakan salah satu cara:
```bash
# Python
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code: Install "Live Server" extension → klik "Go Live"
```

## 🎨 Teknologi

- **Tailwind CSS** v3 CDN
- **Google Fonts** — Playfair Display + DM Sans
- **Vanilla JavaScript** (ES6+)
- **Fetch API** untuk load JSON
- **localStorage** untuk cart

## 👤 Info

- **Tema**: Batik Nusantara Boutique — Yogyakarta
- **Mata Kuliah**: Pengembangan Web (PDW)
- **Deadline**: Senin, 11 Mei 2026 pukul 23.59
