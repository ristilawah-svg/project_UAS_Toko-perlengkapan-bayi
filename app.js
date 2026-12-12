const produk = [
  // POP0K & KEBERSIHAN
  {
    id: 1,
    nama: "Popok Pants Bayi",
    kat: "Popok & Kebersihan",
    harga: 75000,
    disc: 15,
    rating: 4.8,
    stok: 40,
    jual: 1200,
    gambar: "images/popok-pants.jpg",
    desc: "Popok pants lembut dan nyaman untuk menemani aktivitas si kecil."
  },
  {
    id: 2,
    nama: "Popok Tape Newborn",
    kat: "Popok & Kebersihan",
    harga: 60000,
    disc: 0,
    rating: 4.6,
    stok: 25,
    jual: 640,
    gambar: "images/popok-tape.jpg",
    desc: "Popok perekat untuk bayi baru lahir dengan bahan lembut."
  },
  {
    id: 3,
    nama: "Tisu Basah Bayi",
    kat: "Popok & Kebersihan",
    harga: 18000,
    disc: 10,
    rating: 4.7,
    stok: 70,
    jual: 980,
    gambar: "images/tisu-basah.jpg",
    desc: "Tisu basah praktis untuk membersihkan kulit bayi."
  },
  {
    id: 4,
    nama: "Kapas Bayi",
    kat: "Popok & Kebersihan",
    harga: 15000,
    disc: 0,
    rating: 4.5,
    stok: 60,
    jual: 430,
    gambar: "images/kapas-bayi.jpg",
    desc: "Kapas lembut untuk kebutuhan perawatan harian bayi."
  },

  // PAKAIAN BAYI
  {
    id: 5,
    nama: "Jumper Bayi",
    kat: "Pakaian Bayi",
    harga: 65000,
    disc: 10,
    rating: 4.8,
    stok: 30,
    jual: 900,
    gambar: "images/jumper-bayi.jpg",
    desc: "Jumper bayi dengan bahan nyaman untuk aktivitas sehari-hari."
  },
  {
    id: 6,
    nama: "Baju Bayi Katun",
    kat: "Pakaian Bayi",
    harga: 55000,
    disc: 5,
    rating: 4.7,
    stok: 50,
    jual: 850,
    gambar: "images/baju-bayi.jpg",
    desc: "Baju berbahan katun yang lembut dan nyaman."
  },
  {
    id: 7,
    nama: "Kaos Kaki Bayi",
    kat: "Pakaian Bayi",
    harga: 20000,
    disc: 25,
    rating: 4.4,
    stok: 80,
    jual: 1500,
    gambar: "images/kaos-kaki.jpg",
    desc: "Kaos kaki bayi dengan bahan halus dan elastis."
  },
  {
    id: 8,
    nama: "Topi Bayi",
    kat: "Pakaian Bayi",
    harga: 25000,
    disc: 0,
    rating: 4.5,
    stok: 45,
    jual: 520,
    gambar: "images/topi-bayi.jpg",
    desc: "Topi mungil untuk melindungi kepala bayi."
  },

  // MAKAN & MINUM
  {
    id: 9,
    nama: "Botol Susu 240ml",
    kat: "Makan & Minum",
    harga: 55000,
    disc: 20,
    rating: 4.9,
    stok: 60,
    jual: 2100,
    gambar: "images/botol-susu.jpg",
    desc: "Botol susu praktis untuk kebutuhan minum si kecil."
  },
  {
    id: 10,
    nama: "Dot Botol Susu",
    kat: "Makan & Minum",
    harga: 22000,
    disc: 0,
    rating: 4.6,
    stok: 50,
    jual: 760,
    gambar: "images/dot-susu.jpg",
    desc: "Dot silikon lembut sebagai perlengkapan botol susu."
  },
  {
    id: 11,
    nama: "Set Peralatan Makan",
    kat: "Makan & Minum",
    harga: 85000,
    disc: 12,
    rating: 4.8,
    stok: 25,
    jual: 620,
    gambar: "images/set-makan.jpg",
    desc: "Set peralatan makan untuk menemani waktu MPASI."
  },
  {
    id: 12,
    nama: "Wadah MPASI",
    kat: "Makan & Minum",
    harga: 40000,
    disc: 5,
    rating: 4.5,
    stok: 35,
    jual: 480,
    gambar: "images/wadah-mpasi.jpg",
    desc: "Wadah penyimpanan makanan pendamping ASI."
  },

  // MANDI & PERAWATAN
  {
    id: 13,
    nama: "Sabun Mandi Bayi",
    kat: "Mandi & Perawatan",
    harga: 40000,
    disc: 0,
    rating: 4.8,
    stok: 45,
    jual: 1750,
    gambar: "images/sabun-bayi.jpg",
    desc: "Sabun mandi dengan formula lembut untuk bayi."
  },
  {
    id: 14,
    nama: "Sampo Bayi",
    kat: "Mandi & Perawatan",
    harga: 38000,
    disc: 10,
    rating: 4.7,
    stok: 40,
    jual: 1120,
    gambar: "images/sampo-bayi.jpg",
    desc: "Sampo bayi untuk membantu membersihkan rambut si kecil."
  },
  {
    id: 15,
    nama: "Minyak Telon",
    kat: "Mandi & Perawatan",
    harga: 28000,
    disc: 30,
    rating: 4.9,
    stok: 70,
    jual: 3000,
    gambar: "images/minyak-telon.jpg",
    desc: "Minyak telon untuk perlengkapan perawatan bayi."
  },
  {
    id: 16,
    nama: "Handuk Bayi",
    kat: "Mandi & Perawatan",
    harga: 50000,
    disc: 5,
    rating: 4.6,
    stok: 30,
    jual: 690,
    gambar: "images/handuk-bayi.jpg",
    desc: "Handuk lembut untuk mengeringkan tubuh bayi."
  },

  // TIDUR & BEPERGIAN
  {
    id: 17,
    nama: "Selimut Bayi",
    kat: "Tidur & Bepergian",
    harga: 90000,
    disc: 15,
    rating: 4.8,
    stok: 25,
    jual: 780,
    gambar: "images/selimut-bayi.jpg",
    desc: "Selimut lembut untuk menemani waktu istirahat bayi."
  },
  {
    id: 18,
    nama: "Kelambu Bayi",
    kat: "Tidur & Bepergian",
    harga: 120000,
    disc: 0,
    rating: 4.5,
    stok: 18,
    jual: 300,
    gambar: "images/kelambu-bayi.jpg",
    desc: "Kelambu untuk membantu melindungi bayi dari nyamuk."
  },
  {
    id: 19,
    nama: "Stroller Lipat",
    kat: "Tidur & Bepergian",
    harga: 850000,
    disc: 20,
    rating: 4.7,
    stok: 8,
    jual: 210,
    gambar: "images/boneka-teether.jpg",
    desc: "Stroller praktis yang dapat dilipat untuk bepergian."
  },
  {
    id: 20,
    nama: "Gendongan Bayi",
    kat: "Tidur & Bepergian",
    harga: 250000,
    disc: 10,
    rating: 4.8,
    stok: 15,
    jual: 350,
    gambar: "images/mainan-rattle.jpg",
    desc: "Gendongan bayi untuk membantu orang tua membawa si kecil."
  },
  {
    id: 23,
    nama: "Bantal Bayi Karakter Beruang",
    kat: "Tidur & Bepergian",
    harga: 65000,
    disc: 10,
    rating: 4.6,
    stok: 22,
    jual: 290,
    gambar: "images/stroller.jpg",
    desc: "Bantal bayi berbentuk karakter beruang yang lembut dan nyaman."
  },

  // MAINAN & AKSESORI
  {
    id: 21,
    nama: "Boneka Teether",
    kat: "Mainan & Aksesori",
    harga: 45000,
    disc: 22,
    rating: 4.6,
    stok: 35,
    jual: 520,
    gambar: "images/gantungan-mainan.jpg",
    desc: "Mainan teether lucu untuk menemani masa tumbuh gigi."
  },
  {
    id: 22,
    nama: "Mainan Rattle",
    kat: "Mainan & Aksesori",
    harga: 30000,
    disc: 0,
    rating: 4.3,
    stok: 55,
    jual: 410,
    gambar: "images/playmat.jpg",
    desc: "Mainan rattle dengan bunyi gemerincing untuk bayi."
  },
  {
    id: 24,
    nama: "Playmat Bayi",
    kat: "Mainan & Aksesori",
    harga: 180000,
    disc: 15,
    rating: 4.9,
    stok: 12,
    jual: 440,
    gambar: "images/gendongan-bayi.jpg",
    desc: "Alas bermain empuk untuk menemani waktu bermain si kecil."
  }
];


// ==================================================
// 2. DATA VOUCHER
// ==================================================

const VOUCHER = {
  BAYI10: {
    tipe: "persen",
    nilai: 10
  },
  PINK20: {
    tipe: "nominal",
    nilai: 20000
  }
};

let katAktif = "Semua";


// ==================================================
// 3. FUNGSI DASAR
// ==================================================

const rp = n =>
  "Rp" + Math.round(n).toLocaleString("id-ID");

const ambil = (k, d) => {
  try {
    const v = localStorage.getItem(k);
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};

const simpan = (k, v) =>
  localStorage.setItem(k, JSON.stringify(v));

const hargaAkhir = p =>
  Math.round(p.harga * (1 - p.disc / 100));

const bintang = r =>
  "★".repeat(Math.round(r)) +
  "☆".repeat(5 - Math.round(r)) +
  " " + r;

const cari = id =>
  produk.find(p => p.id === Number(id));


// ==================================================
// 4. BADGE KERANJANG
// ==================================================

function updateBadge() {
  const el = document.getElementById("badge");

  if (el) {
    el.textContent = ambil("cart", [])
      .reduce((s, i) => s + i.qty, 0);
  }
}


// ==================================================
// 5. NOTIFIKASI
// ==================================================

function toast(pesan) {
  const el = document.createElement("div");

  el.className = "toast";
  el.textContent = pesan;

  document.body.appendChild(el);

  setTimeout(() => el.remove(), 1900);
}


// ==================================================
// 6. KARTU PRODUK
// ==================================================

function kartu(p) {
  const favorit = ambil("fav", []).includes(p.id);

  return `
    <article class="product-card">

      ${p.disc
        ? `<span class="discount-tag">-${p.disc}%</span>`
        : ""}

      <button class="wish ${favorit ? "on" : ""}"
        data-wish="${p.id}"
        aria-label="Favorit">
        ♥
      </button>

      <button class="product-photo"
        data-detail="${p.id}"
        aria-label="Lihat ${p.nama}">

        <img
          src="${p.gambar}"
          alt="${p.nama}"
          loading="lazy"
          onerror="this.src='https://placehold.co/500x400/fff0f6/c56b91?text=Foto+Produk'">

      </button>

      <div class="product-info">

        <span class="product-category">${p.kat}</span>

        <h3>${p.nama}</h3>

        <div class="rating">
          ${bintang(p.rating)}
          <small>(${p.jual} terjual)</small>
        </div>

        <p class="price">
          ${p.disc ? `<del>${rp(p.harga)}</del>` : ""}
          <strong>${rp(hargaAkhir(p))}</strong>
        </p>

        <button class="btn btn-full"
          data-add="${p.id}"
          ${p.stok <= 0 ? "disabled" : ""}>

          ${p.stok <= 0 ? "Stok Habis" : "+ Keranjang"}

        </button>

      </div>
    </article>
  `;
}


// ==================================================
// 7. RENDER KATALOG
// ==================================================

function renderKatalog() {
  const grid = document.getElementById("grid");

  if (!grid) return;

  const kata = ($("#cari").val() || "")
    .toLowerCase()
    .trim();

  const fav = ambil("fav", []);

  let hasil = produk.filter(p =>
    (
      katAktif === "Semua" ||
      (
        katAktif === "❤ Favorit"
          ? fav.includes(p.id)
          : p.kat === katAktif
      )
    ) &&
    (
      p.nama.toLowerCase().includes(kata) ||
      p.kat.toLowerCase().includes(kata)
    )
  );

  const urut = $("#urut").val();

  if (urut === "murah") {
    hasil.sort((a, b) =>
      hargaAkhir(a) - hargaAkhir(b)
    );
  }

  if (urut === "mahal") {
    hasil.sort((a, b) =>
      hargaAkhir(b) - hargaAkhir(a)
    );
  }

  if (urut === "rating") {
    hasil.sort((a, b) =>
      b.rating - a.rating
    );
  }

  if (urut === "laris") {
    hasil.sort((a, b) =>
      b.jual - a.jual
    );
  }

  grid.innerHTML = hasil.map(kartu).join("") ||
    `<div class="empty-state">
      Produk tidak ditemukan. Coba kata kunci lain ya ♡
    </div>`;

  $("#hitung").text(
    `${hasil.length} dari ${produk.length} produk ditampilkan`
  );

  $("#flash").html(
    produk
      .filter(p => p.disc >= 20)
      .slice(0, 4)
      .map(kartu)
      .join("")
  );
}


// ==================================================
// 8. KATEGORI PRODUK
// ==================================================

function renderKategori() {
  const box = document.getElementById("kategori");

  if (!box) return;

  box.innerHTML = "";

  const daftarKategori = [
    "Semua",
    "❤ Favorit",
    ...new Set(produk.map(p => p.kat))
  ];

  daftarKategori.forEach(k => {
    const b = document.createElement("button");

    b.className =
      "category-btn" + (k === katAktif ? " aktif" : "");

    b.textContent = k;

    b.addEventListener("click", () => {
      katAktif = k;

      renderKategori();
      renderKatalog();
    });

    box.appendChild(b);
  });
}


// ==================================================
// 9. DETAIL PRODUK
// ==================================================

function bukaModal(id) {
  const p = cari(id);

  if (!p) return;

  $("#isiModal").html(`
    <div class="detail-layout">

      <img
        src="${p.gambar}"
        alt="${p.nama}"
        onerror="this.src='https://placehold.co/500x400/fff0f6/c56b91?text=Foto+Produk'">

      <div>

        <span class="product-category">${p.kat}</span>

        <h2>${p.nama}</h2>

        <div class="rating">
          ${bintang(p.rating)}
        </div>

        <p>${p.desc}</p>

        <p class="stock-info">
          Stok tersedia: ${p.stok}
        </p>

        <p class="price detail-price">
          ${p.disc ? `<del>${rp(p.harga)}</del>` : ""}
          <strong>${rp(hargaAkhir(p))}</strong>
        </p>

        <button class="btn"
          data-add="${p.id}"
          ${p.stok <= 0 ? "disabled" : ""}>

          ${p.stok <= 0
            ? "Stok Habis"
            : "+ Tambah ke Keranjang"}

        </button>

      </div>
    </div>
  `);

  $("#modal").addClass("buka");
}


// ==================================================
// 10. TIMER FLASH SALE
// ==================================================

function timerFlash() {
  const el = document.getElementById("timer");

  if (!el) return;

  const update = () => {
    const now = new Date();
    const end = new Date();

    end.setHours(24, 0, 0, 0);

    const s = Math.max(
      0,
      Math.floor((end - now) / 1000)
    );

    const f = n =>
      String(n).padStart(2, "0");

    el.textContent =
      `${f(Math.floor(s / 3600))}:` +
      `${f(Math.floor(s % 3600 / 60))}:` +
      `${f(s % 60)}`;
  };

  update();
  setInterval(update, 1000);
}


// ==================================================
// 11. TAMBAH PRODUK KE KERANJANG
// ==================================================

function tambah(id) {
  const p = cari(id);

  if (!p || p.stok <= 0) {
    return toast("Produk sedang habis");
  }

  const cart = ambil("cart", []);
  const ada = cart.find(i => i.id === p.id);

  if (ada && ada.qty >= p.stok) {
    return toast("Jumlah melebihi stok");
  }

  if (ada) {
    ada.qty++;
  } else {
    cart.push({
      id: p.id,
      qty: 1
    });
  }

  simpan("cart", cart);

  updateBadge();
  toast("Produk ditambahkan ke keranjang ♡");
}


// ==================================================
// 12. HITUNG TOTAL BELANJA
// ==================================================

function hitung() {
  const sub = ambil("cart", []).reduce((s, i) => {
    const p = cari(i.id);

    return s + (p ? hargaAkhir(p) * i.qty : 0);
  }, 0);

  const kode = ambil("voucher", "");
  const v = VOUCHER[kode];

  const potong = v
    ? (
        v.tipe === "persen"
          ? sub * v.nilai / 100
          : Math.min(v.nilai, sub)
      )
    : 0;

  return {
    sub,
    potong,
    total: sub - potong
  };
}


// ==================================================
// 13. RINGKASAN BELANJA
// ==================================================

function ringkas(ongkir = 0) {
  const h = hitung();

  $("#sub").text(rp(h.sub));
  $("#potong").text("-" + rp(h.potong));

  if (document.getElementById("ongkir")) {
    $("#ongkir").text(
      ongkir ? rp(ongkir) : "GRATIS"
    );
  }

  $("#total").text(rp(h.total + ongkir));

  return h.total + ongkir;
}


// ==================================================
// 14. RENDER KERANJANG
// ==================================================

function renderKeranjang() {
  const box = document.getElementById("isiKeranjang");

  if (!box) return;

  const cart = ambil("cart", []);

  box.innerHTML = cart.length
    ? cart.map(i => {
        const p = cari(i.id);

        if (!p) return "";

        return `
          <article class="cart-item">

            <img src="${p.gambar}" alt="${p.nama}">

            <div class="cart-item-info">

              <span class="product-category">
                ${p.kat}
              </span>

              <h3>${p.nama}</h3>

              <b>${rp(hargaAkhir(p))}</b>

              <div class="quantity">

                <button
                  data-aksi="kurang"
                  data-id="${p.id}">
                  −
                </button>

                <span>${i.qty}</span>

                <button
                  data-aksi="tambah"
                  data-id="${p.id}">
                  +
                </button>

                <button
                  class="remove-btn"
                  data-aksi="hapus"
                  data-id="${p.id}">
                  Hapus
                </button>

              </div>
            </div>

            <b class="item-total">
              ${rp(hargaAkhir(p) * i.qty)}
            </b>

          </article>
        `;
      }).join("")
    : `
      <div class="empty-state">
        Keranjang kamu masih kosong ♡<br>
        <a href="index.html#produk">
          Yuk pilih produk dulu
        </a>
      </div>
    `;

  ringkas();
  updateBadge();
}


// ==================================================
// 15. UBAH JUMLAH PRODUK
// ==================================================

function ubahQty(id, aksi) {
  let cart = ambil("cart", []);

  const item = cart.find(i => i.id === Number(id));
  const p = cari(id);

  if (!item || !p) return;

  if (aksi === "tambah") {
    if (item.qty >= p.stok) {
      return toast("Jumlah melebihi stok");
    }

    item.qty++;
  } else if (aksi === "kurang") {
    item.qty--;
  } else if (aksi === "hapus") {
    item.qty = 0;
  }

  cart = cart.filter(i => i.qty > 0);

  simpan("cart", cart);
  renderKeranjang();
}


// ==================================================
// 16. VALIDASI FORM PEMESANAN
// ==================================================

function validasi() {
  const nama = $("#nama").val().trim();
  const hp = $("#hp").val().trim();
  const alamat = $("#alamat").val().trim();

  $("#eNama").text(
    nama.length < 3
      ? "Nama minimal 3 karakter."
      : ""
  );

  $("#eHp").text(
    /^08\d{8,11}$/.test(hp)
      ? ""
      : "Nomor HP harus diawali 08 dan terdiri dari 10–13 digit."
  );

  $("#eAlamat").text(
    alamat.length < 10
      ? "Alamat minimal 10 karakter."
      : ""
  );

  return !$("#formPesan .err")
    .filter(function() {
      return $(this).text().length > 0;
    }).length;
}


// ==================================================
// 17. ONGKIR
// ==================================================

const ongkirNow = () =>
  hitung().sub >= 200000
    ? 0
    : Number($("#kurir").val() || 0);


// ==================================================
// 18. RIWAYAT PESANAN
// ==================================================

function renderRiwayat() {
  const box = document.getElementById("riwayat");

  if (!box) return;

  const data = ambil("pesanan", []);

  box.innerHTML = data.length
    ? data.slice().reverse().map(o => `
        <div class="history-item">

          <div>
            <b>#${o.id} · ${o.nama}</b>
            <small>
              ${o.tanggal} · ${o.qty} barang · ${o.bayar}
            </small>
          </div>

          <strong>${rp(o.total)}</strong>

          <span class="status">
            ${o.status}
          </span>

        </div>
      `).join("")
    : `<p class="helper">Belum ada riwayat pesanan.</p>`;
}


// ==================================================
// 19. EVENT LISTENER UTAMA
// ==================================================

document.addEventListener("DOMContentLoaded", () => {

  updateBadge();

  const halaman = document.body.dataset.page;


  // EVENT KLIK PRODUK
  document.addEventListener("click", e => {

    const add = e.target.closest("[data-add]");
    const wish = e.target.closest("[data-wish]");
    const detail = e.target.closest("[data-detail]");


    // TAMBAH KERANJANG
    if (add) {
      tambah(Number(add.dataset.add));

      if (halaman === "keranjang") {
        renderKeranjang();
      }

      return;
    }


    // PRODUK FAVORIT
    if (wish) {
      const id = Number(wish.dataset.wish);

      let fav = ambil("fav", []);

      fav = fav.includes(id)
        ? fav.filter(x => x !== id)
        : [...fav, id];

      simpan("fav", fav);

      renderKatalog();

      return;
    }


    // DETAIL PRODUK
    if (detail && halaman === "katalog") {
      bukaModal(Number(detail.dataset.detail));
    }

  });


  // ==================================================
  // HALAMAN KATALOG
  // ==================================================

  if (halaman === "katalog") {

    renderKategori();
    renderKatalog();
    timerFlash();

    $("#cari").on("input", renderKatalog);
    $("#urut").on("change", renderKatalog);

    $("#tutup").on("click", () => {
      $("#modal").removeClass("buka");
    });

    $("#modal").on("click", e => {
      if (e.target.id === "modal") {
        $("#modal").removeClass("buka");
      }
    });

  }


  // ==================================================
  // HALAMAN KERANJANG
  // ==================================================

  if (halaman === "keranjang") {

    renderKeranjang();

    $("#kode").val(ambil("voucher", ""));

    document
      .getElementById("isiKeranjang")
      .addEventListener("click", e => {

        const btn = e.target.closest("[data-aksi]");

        if (btn) {
          ubahQty(
            Number(btn.dataset.id),
            btn.dataset.aksi
          );
        }

      });


    // KOSONGKAN KERANJANG
    $("#kosongkan").on("click", () => {
      simpan("cart", []);
      renderKeranjang();
    });


    // GUNAKAN VOUCHER
    $("#pakai").on("click", () => {

      const kode = $("#kode")
        .val()
        .trim()
        .toUpperCase();

      if (VOUCHER[kode]) {

        simpan("voucher", kode);

        $("#pVoucher")
          .text("Voucher berhasil digunakan ♡")
          .css("color", "#27845b");

      } else {

        simpan("voucher", "");

        $("#pVoucher")
          .text("Kode voucher tidak valid.")
          .css("color", "#c64d75");

      }

      ringkas();

    });

  }


  // ==================================================
  // HALAMAN PEMESANAN
  // ==================================================

  if (halaman === "pesan") {

    ringkas(ongkirNow());
    renderRiwayat();

    $("#kurir").on("change", () => {
      ringkas(ongkirNow());
    });


    // PROSES FORM PEMESANAN
    document
      .getElementById("formPesan")
      .addEventListener("submit", e => {

        e.preventDefault();

        const cart = ambil("cart", []);

        if (!cart.length) {
          alert(
            "Keranjang masih kosong. Silakan pilih produk terlebih dahulu."
          );

          return;
        }

        if (!validasi()) return;

        const total = ringkas(ongkirNow());

        const riwayat = ambil("pesanan", []);


        riwayat.push({
          id: riwayat.length + 1,
          nama: $("#nama").val().trim(),
          bayar: $("#bayar").val(),
          total,
          qty: cart.reduce((s, i) => s + i.qty, 0),
          status: "Diproses",
          tanggal: new Date().toLocaleDateString("id-ID")
        });


        // SIMPAN PESANAN
        simpan("pesanan", riwayat);

        // KOSONGKAN KERANJANG DAN VOUCHER
        simpan("cart", []);
        simpan("voucher", "");

        e.target.reset();

        updateBadge();
        renderRiwayat();
        ringkas(0);

        $("#info").text(
          "Pesanan berhasil dibuat! Terima kasih sudah berbelanja di BabyKu Store ♡"
        );

      });

  }

});
