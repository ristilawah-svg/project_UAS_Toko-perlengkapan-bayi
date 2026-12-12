# BabyKu Store

Aplikasi web toko online perlengkapan bayi. Dibuat sebagai tugas UAS mata kuliah Pemrograman Web 1 (E-Commerce Toko Perlengkapan Bayi).

Tampilannya dibuat lembut dan hangat dengan nuansa pastel khas dunia bayi: hero bertema "Little things, big love", kartu produk yang rapi, ikon hati dan pita sebagai aksen, serta promo pilihan dengan hitung mundur waktu.

🔗 **Demo:** [ristilawah-svg.github.io/project_UAS_Toko-perlengkapan-bayi](https://ristilawah-svg.github.io/project_UAS_Toko-perlengkapan-bayi/)

## Fitur

| Halaman | Fitur |
|:---:|---|
| **Beranda** (`index.html`) | Hero sambutan, tombol "Belanja Sekarang", dan keunggulan toko (pengiriman aman, produk pilihan, belanja mudah) |
| **Produk** (`produk.html`) | 24 produk dalam 6 kategori, pencarian produk, filter kategori, produk favorit, pengurutan (rekomendasi, termurah, termahal, rating tertinggi, paling laris), promo pilihan dengan hitung mundur, dan detail produk lewat dialog |
| **Keranjang** (`keranjang.html`) | Tambah, kurangi, dan hapus produk, kode voucher (`BAYI10` dan `PINK20`), serta ringkasan subtotal dan total belanja |
| **Pesan** (`pesan.html`) | Formulir pemesanan dengan validasi, pilihan kurir dan metode pembayaran, gratis ongkir untuk belanja minimal Rp200.000, dan riwayat pesanan |

## Teknologi

- HTML5 dengan Semantic HTML
- CSS3 responsif (Grid, Flexbox, CSS variables)
- JavaScript (function, selection, looping, object)
- DOM dan EventListener
- jQuery 3.7.1 untuk pencarian dan filter produk, efek animasi (fade, slide), serta pengelolaan keranjang dan form
- LocalStorage untuk menyimpan keranjang, favorit, voucher, dan riwayat pesanan di browser
- GitHub Pages (hosting)

## Struktur Folder

```
project_UAS_Toko-perlengkapan-bayi/
├── index.html
├── produk.html
├── keranjang.html
├── pesan.html
├── style.css
├── app.js
└── images/
```

## Cara Menjalankan

1. Clone repository ini:
   ```bash
   git clone https://github.com/ristilawah-svg/project_UAS_Toko-perlengkapan-bayi.git
   ```
2. Buka folder proyek.
3. Buka `index.html` di browser, atau gunakan ekstensi **Live Server** di VS Code.

## Pembuat

Dibuat oleh **ristilawah-svg** untuk proyek UAS Pemrograman Web 1.
