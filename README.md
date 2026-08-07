# Komando Apps Assets CDN 🎖️

Repository untuk mengelola dan mendistribusikan assets statis project Komando Apps melalui berbagai Content Delivery Network (CDN).

## 📋 Daftar Isi

- [Tentang Project](#tentang-project)
- [Pilihan CDN](#pilihan-cdn)
- [Content Security Policy (CSP) Support](#content-security-policy-csp-support)
- [Struktur Direktori](#struktur-direktori)
- [Palet Warna Tema](#palet-warna-tema)
- [Cara Penggunaan](#cara-penggunaan)
- [Rekomendasi Implementasi](#rekomendasi-implementasi)
- [Versioning](#versioning)
- [Kontribusi](#kontribusi)

---

## 🎯 Tentang Project

Repository ini menyediakan assets statis (JavaScript libraries, CSS frameworks, fonts, images, tema aplikasi) untuk aplikasi Komando Apps dengan akses melalui multiple CDN untuk reliability dan performance optimization.

**Repository:** `KomandoLand/assets`
**Version:** 1.0.0

**Isi Repository:**
- `vendors/` — 31 library pihak ketiga (jQuery, Bootstrap, Chart.js, DataTables, TinyMCE, dll.)
- `themes/modern/` — tema aplikasi Komando (CSS, JS, color schemes, fonts)
- `images/` & `icons/` — logo, avatar default, dan icon set PWA

**Tech Stack:**
- jQuery
- Bootstrap 5 + Bootswatch
- Font Awesome & Bootstrap Icons
- Chart.js / ApexCharts / ECharts
- DataTables, Select2, SweetAlert2, TinyMCE

---

## 🌐 Pilihan CDN

Project ini tersedia melalui 3 (tiga) CDN berbeda dengan karakteristik masing-masing:

### 1. jsDelivr (Recommended) ✅

**Status:** ✅ **CSP SUPPORT**

```
https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/jquery/jquery.min.js?r=1782870997
```

**Keunggulan:**
- ✅ Mendukung Content Security Policy (CSP)
- ✅ Global CDN dengan multiple mirrors
- ✅ Auto-fallback jika mirror gagal
- ✅ Cache optimal dengan versioning
- ✅ Support Subresource Integrity (SRI)
- ✅ CORS headers yang tepat

**Use Case:** Production environment dengan strict security policies

---

### 2. GitHub Pages ⚠️

**Status:** ❌ **NOT SUPPORT CSP**

```
https://komandoland.github.io/assets/vendors/jquery/jquery.min.js
```

**Keterbatasan:**
- ❌ Tidak mendukung CSP
- ❌ Akan di-block oleh strict CSP policies
- ❌ Tidak ada integrity hash support
- ⚠️ CORS headers terbatas

**Use Case:** Development/testing lokal tanpa CSP requirements

> Butuh GitHub Pages diaktifkan pada repository (Settings → Pages → Branch `main` / root).

---

### 3. StaticDelivr ✅

**Status:** ✅ **CSP SUPPORT**

```
https://cdn.staticdelivr.com/gh/KomandoLand/assets/1.0.0/vendors/jquery/jquery.min.js
```

**Keunggulan:**
- ✅ **CSP Compatible** - Dapat digunakan dalam situs dengan Content Security Policy
- ✅ **Multi-CDN Architecture** - Menggunakan beberapa CDN untuk ketersediaan dan performa tinggi
- ✅ **Consistent Domain** - Semua aset di-host melalui domain konsisten yang dapat di-whitelist CSP
- ✅ **WordPress Integration** - Plugin otomatis untuk rewrite URL aset (CSS, JS, images, Google Fonts)
- ✅ **Auto Fallback System** - Fallback otomatis ke server asal jika CDN gagal atau blocked CSP
- ✅ **Security Policy Compliant** - Tetap kompatibel dengan kebijakan keamanan modern

**Use Case:** Production alternative dengan CSP support dan auto-fallback capability

---

## 🔒 Content Security Policy (CSP) Support

### Mengapa CSP Penting?

Content Security Policy adalah security header yang melindungi aplikasi dari:
- Cross-Site Scripting (XSS) attacks
- Code injection attacks
- Clickjacking
- Unauthorized data access

### CSP Configuration untuk jsDelivr

Untuk menggunakan jsDelivr dengan CSP, tambahkan header berikut di server configuration:

```apache
# Apache .htaccess
Header set Content-Security-Policy "script-src 'self' https://cdn.jsdelivr.net; style-src 'self' https://cdn.jsdelivr.net;"
```

```nginx
# Nginx
add_header Content-Security-Policy "script-src 'self' https://cdn.jsdelivr.net; style-src 'self' https://cdn.jsdelivr.net;" always;
```

```php
// PHP Header
header("Content-Security-Policy: script-src 'self' https://cdn.jsdelivr.net; style-src 'self' https://cdn.jsdelivr.net;");
```

### CSP Configuration untuk StaticDelivr

StaticDelivr juga mendukung CSP dengan domain konsisten yang dapat di-whitelist:

```apache
# Apache .htaccess
Header set Content-Security-Policy "script-src 'self' https://cdn.staticdelivr.com; style-src 'self' https://cdn.staticdelivr.com;"
```

```nginx
# Nginx
add_header Content-Security-Policy "script-src 'self' https://cdn.staticdelivr.com; style-src 'self' https://cdn.staticdelivr.com;" always;
```

```php
// PHP Header
header("Content-Security-Policy: script-src 'self' https://cdn.staticdelivr.com; style-src 'self' https://cdn.staticdelivr.com;");
```

**Catatan:** StaticDelivr memiliki fitur auto-fallback. Jika aset gagal dimuat karena CSP atau masalah jaringan, sistem otomatis fallback ke server asal tanpa merusak situs.

### Mengapa GitHub Pages Tidak Support CSP?

- GitHub Pages tidak menyediakan CORS headers yang kompatibel dengan strict CSP
- Tidak mendukung nonce-based atau hash-based CSP
- Tidak ada support untuk `'strict-dynamic'` directive
- Tidak memiliki fallback mechanism untuk CSP blocking

---

## 📁 Struktur Direktori

```
assets_komando/
├── vendors/                        # 31 library pihak ketiga
│   ├── jquery/
│   │   └── jquery.min.js
│   ├── bootstrap/
│   │   ├── css/
│   │   └── js/
│   ├── bootswatch/                 # 20+ varian tema bootstrap
│   ├── fontawesome/
│   │   ├── css/
│   │   ├── webfonts/
│   │   └── js/
│   ├── chartjs/ apexcharts/ echarts/
│   ├── datatables/ select2/ sweetalert2/ tinymce/
│   └── ...
├── themes/
│   └── modern/
│       ├── builtin/
│       │   ├── css/
│       │   │   ├── site.css                # Layout utama
│       │   │   ├── bootstrap-custom.css    # Override komponen bootstrap
│       │   │   ├── dark-theme.css          # Mode gelap
│       │   │   ├── color-schemes/          # Skema warna (army-green, dll.)
│       │   │   └── fonts/
│       │   ├── fonts/
│       │   ├── images/
│       │   └── js/
│       ├── css/                    # CSS per-halaman (dashboard, gallery, dll.)
│       └── js/                     # JS per-halaman (dashboard.js, app.js, dll.)
├── images/                         # Logo, avatar, upload default
├── icons/                          # Icon set PWA (72px - 512px + SVG)
├── index.html                      # Dokumentasi visual interaktif
└── README.md                       # Dokumentasi ini
```

---

## 🎨 Palet Warna Tema

Tema Komando memakai empat warna dasar. Seluruh komponen (kartu dashboard, tombol, chart, sidebar, badge) mengacu pada palet ini:

| Warna | Hex | Penggunaan |
|---|---|---|
| Army Green | `#4b5320` | Warna primer — header, tombol utama, aksen |
| Navy | `#373d53` | Warna sekunder — sidebar, kartu mode gelap |
| Slate | `#8e96a3` | Netral terang — teks muted, border, latar logo |
| Charcoal | `#1a1a1a` | Netral gelap — latar body, teks utama |

Skema warna ini didefinisikan di:
- `themes/modern/builtin/css/site.css` → CSS variable `--primary-color`
- `themes/modern/builtin/css/color-schemes/army-green.css` → header, sidebar, logo
- `themes/modern/css/dashboard.css` → kartu statistik & alert dashboard
- `themes/modern/js/dashboard.js` → `window.KOMANDO_PALETTE` untuk warna chart

---

## 🚀 Cara Penggunaan

### Option 1: jsDelivr (Production)

```html
<!DOCTYPE html>
<html>
<head>
    <!-- CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/bootstrap/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/themes/modern/builtin/css/site.css">

    <!-- JavaScript -->
    <script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/jquery/jquery.min.js?r=1782870997"></script>
    <script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/bootstrap/js/bootstrap.bundle.min.js"></script>
</head>
<body>
    <!-- Your content -->
</body>
</html>
```

### Option 2: GitHub Pages (Development)

```html
<!DOCTYPE html>
<html>
<head>
    <!-- CSS -->
    <link rel="stylesheet" href="https://komandoland.github.io/assets/vendors/bootstrap/css/bootstrap.min.css">

    <!-- JavaScript -->
    <script src="https://komandoland.github.io/assets/vendors/jquery/jquery.min.js"></script>
    <script src="https://komandoland.github.io/assets/vendors/bootstrap/js/bootstrap.bundle.min.js"></script>
</head>
<body>
    <!-- Your content -->
</body>
</html>
```

### Option 3: Fallback Chain (Recommended)

```html
<!DOCTYPE html>
<html>
<head>
    <!-- Primary: jsDelivr -->
    <script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/jquery/jquery.min.js?r=1782870997"></script>

    <!-- Fallback jika primary gagal -->
    <script>
        if (typeof jQuery === 'undefined') {
            document.write('<script src="https://komandoland.github.io/assets/vendors/jquery/jquery.min.js"><\/script>');
        }
    </script>
</head>
<body>
    <!-- Your content -->
</body>
</html>
```

### Integrasi dengan Komando Apps (CodeIgniter)

`app/Views/themes/modern/header.php` memuat assets dari CDN hanya ketika `ENVIRONMENT !== 'development'`. Pola URL yang dipakai saat ini adalah **raw.githack** dengan commit SHA yang di-pin:

```php
<link rel="stylesheet" href="https://rawcdn.githack.com/<owner>/assets/<commit-sha>/themes/modern/builtin/css/site.css?r=<?=time()?>"/>
```

> ⚠️ Karena SHA di-pin, perubahan yang sudah di-push ke repository **belum otomatis tayang**. Update SHA di `header.php` setelah push, atau migrasikan ke jsDelivr dengan tag versi agar cukup menaikkan nomor versi.

---

## 💡 Rekomendasi Implementasi

### Production Environment

✅ **Pilihan 1: jsDelivr (Primary)**
- Global CDN dengan multiple mirrors
- Auto-fallback antar mirrors
- Aktifkan CSP headers di server
- Gunakan versioning (`@1.0.0`)
- Tambahkan cache buster parameter (`?r=timestamp`)

```html
<script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/jquery/jquery.min.js?r=1782870997"></script>
```

✅ **Pilihan 2: StaticDelivr (Alternative)**
- Multi-CDN architecture untuk high availability
- Auto-fallback ke server asal jika CDN gagal
- WordPress integration ready
- CSP compatible dengan consistent domain

```html
<script src="https://cdn.staticdelivr.com/gh/KomandoLand/assets/1.0.0/vendors/jquery/jquery.min.js"></script>
```

### Development Environment

✅ **Bisa menggunakan GitHub Pages**
- Lebih cepat untuk testing lokal
- Tidak perlu konfigurasi CSP (untuk dev)
- Mudah di-debug

```html
<script src="https://komandoland.github.io/assets/vendors/jquery/jquery.min.js"></script>
```

✅ **Atau StaticDelivr untuk testing dengan CSP**
- Test CSP compatibility di development
- Simulate production behavior

### Staging Environment

✅ **Gunakan jsDelivr atau StaticDelivr**
- Test CSP compatibility
- Validate cache behavior
- Performance testing
- Fallback mechanism testing (khusus StaticDelivr)

---

## 🏷️ Versioning

Project ini menggunakan semantic versioning:

```
MAJOR.MINOR.PATCH
```

**Current Version:** `1.0.0`

### Membuat Tag Versi

jsDelivr dan StaticDelivr membaca versi dari git tag. Setelah push perubahan, buat tag baru:

```bash
git tag -a 1.0.0 -m "Initial asset release"
git push origin 1.0.0
```

### Version History

- `1.0.0` - Rilis awal: vendors, tema modern, palet Komando (army green)

### Menggunakan Version Spesifik

```html
<!-- Latest version -->
<script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@latest/vendors/jquery/jquery.min.js"></script>

<!-- Version spesifik (recommended for production) -->
<script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1.0.0/vendors/jquery/jquery.min.js"></script>

<!-- Major version -->
<script src="https://cdn.jsdelivr.net/gh/KomandoLand/assets@1/vendors/jquery/jquery.min.js"></script>
```

---

## 🤝 Kontribusi

### Guidelines

1. **Testing**: Pastikan semua assets sudah di-test di local sebelum commit
2. **Minification**: Selalu provide versi `.min.js` dan `.min.css`
3. **Documentation**: Update README.md jika ada perubahan struktur
4. **Versioning**: Ikuti semantic versioning rules
5. **Security**: Scan assets untuk vulnerabilities sebelum publish
6. **Sinkronisasi**: Perubahan pada `themes/` harus sejalan dengan folder `public/` di repository `komando-apps`

### Workflow

```bash
# Clone repository
git clone https://github.com/KomandoLand/assets.git
cd assets

# Buat branch baru
git checkout -b feature/new-asset

# Tambahkan assets
# ...

# Commit changes
git add .
git commit -m "Add: new vendor library xyz"

# Push & create PR
git push origin feature/new-asset
```

---

## 📞 Support

Jika ada pertanyaan atau issue:

1. Buka [index.html](./index.html) untuk dokumentasi interaktif
2. Check [GitHub Issues](https://github.com/KomandoLand/assets/issues)

---

## 📄 License

Project ini dilisensikan untuk internal use Komando Apps.

---

**Maintained by:** Komando Apps Development Team
