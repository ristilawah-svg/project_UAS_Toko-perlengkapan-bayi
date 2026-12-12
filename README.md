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

## Cara kerja singkat

- Setiap halaman memuat `app.js`. Fungsi yang dijalankan ditentukan dari atribut `data-page` pada tag `<body>` (`beranda`, `katalog`, `keranjang`, dan `pesan`).
- Data produk (24 produk) dan data voucher ada di dalam `app.js`.
- Keranjang, favorit, voucher, dan riwayat pesanan disimpan di LocalStorage dengan kunci `cart`, `fav`, `voucher`, dan `pesanan`.
- Saat produk ditambahkan ke keranjang, jumlahnya dicek terhadap stok sehingga tidak bisa melebihi stok yang tersedia.
- Ongkos kirim mengikuti kurir yang dipilih, dan otomatis gratis jika subtotal belanja minimal Rp200.000.

## Validasi form

- Nama lengkap minimal 3 karakter.
- Nomor handphone diawali `08` dan terdiri dari 10 sampai 13 digit.
- Alamat lengkap minimal 10 karakter.
- Pesanan tidak bisa dibuat jika keranjang masih kosong.
- Kode voucher harus valid (`BAYI10` atau `PINK20`).
- Jumlah produk di keranjang tidak boleh melebihi stok.

## Catatan

- jQuery dimuat dari CDN, jadi dibutuhkan koneksi internet saat pertama kali dibuka.
- Jika gambar produk tidak ditemukan, aplikasi otomatis menampilkan gambar pengganti dari internet.
- Stok produk diambil dari data di `app.js` dan belum berkurang otomatis setelah pesanan dibuat.
- Data tersimpan per browser dan per perangkat karena memakai LocalStorage.

## Pembuat
Nama: ristilawah
NIM: 241091700744
Mata kuliah: Pemrograman Web 1
