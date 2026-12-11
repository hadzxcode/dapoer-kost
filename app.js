// ---------- DATA ----------
// Semua menu ada di sini. Ganti harga, deskripsi, atau tandai habis cukup ubah satu baris.
// unggulan: true membuat kartu berwarna aksen (cukup satu menu).
//
// ===== TEMPLATE TAMBAH MENU BARU =====
// 1. Taruh foto di folder img/ (nama tanpa spasi, ukuran bebas, dipotong otomatis jadi kotak).
// 2. Salin baris di bawah, tempel di akhir daftar MENU (sebelum tanda ];), lalu ubah isinya:
//    { id: 9, nama: "Nama Menu", harga: 10000, kategori: "pepes", foto: "img/nama-file.jpg", habis: false, unggulan: false, deskripsi: "Satu kalimat singkat." },
// Aturan:
//    id        angka unik, jangan sama dengan menu lain
//    harga     angka tanpa titik dan tanpa "Rp"
//    kategori  "pepes", "goreng", atau "botok" (kategori baru butuh satu tombol tab di index.html)
//    habis     true menandai menu kehabisan, tombolnya nonaktif otomatis
// ======================================
const NOMOR_WA = "6285700388545";

const MENU = [
    { id: 1, nama: "Pepes Telur Cumi",      harga: 10000, kategori: "pepes",  foto: "img/pepes-cumi.jpg",       habis: false, unggulan: true,  deskripsi: "Pepes telur cumi berbumbu rempah, gurih dan harum daun." },
    { id: 2, nama: "Pepes Telur Demang",    harga: 10000, kategori: "pepes",  foto: "img/pepes-demang.jpg",     habis: false, unggulan: false, deskripsi: "Pepes telur demang, bumbunya meresap sampai ke dalam." },
    { id: 3, nama: "Pepes Telur Kakap",     harga: 12000, kategori: "pepes",  foto: "img/pepes-kakap.jpg",      habis: false, unggulan: false, deskripsi: "Pepes telur kakap, lembut dengan bumbu rempah yang pas." },
    { id: 4, nama: "Pepes Telur Manyung",   harga: 15000, kategori: "pepes",  foto: "img/pepes-manyung.jpg",    habis: false, unggulan: false, deskripsi: "Pepes telur manyung, porsi puas dengan rasa yang pekat." },
    { id: 5, nama: "Pepes Telur Sembilang", harga: 13000, kategori: "pepes",  foto: "img/pepes-sembilang.jpg",  habis: false, unggulan: false, deskripsi: "Pepes telur sembilang, gurih legit untuk lauk nasi." },
    { id: 6, nama: "Telur Lele Goreng",     harga: 12000, kategori: "goreng", foto: "img/lele-goreng.jpg",      habis: false, unggulan: false, deskripsi: "Telur lele digoreng, garing di luar dan gurih di dalam." },
    { id: 7, nama: "Blanak Ngendog Goreng", harga: 15000, kategori: "goreng", foto: "img/blanak-goreng.jpg",    habis: false, unggulan: false, deskripsi: "Blanak ngendog goreng, renyah dan cocok dengan sambal." },
    { id: 8, nama: "Botok Telur Asin",      harga: 10000, kategori: "botok",  foto: "img/botok-telur-asin.jpg", habis: false, unggulan: false, deskripsi: "Botok telur asin, gurih asin dengan aroma daun." },
];

const IKON_KERANJANG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z"></path><path d="M9 7a3 3 0 0 1 6 0"></path></svg>';

// keranjang disimpan sebagai { idMenu: jumlah }
let keranjang = {};
let kategoriAktif = "semua";
let kataKunci = "";


// ---------- ELEMEN ----------
const menuGrid = document.getElementById("menu-grid");
const menuKosong = document.getElementById("menu-kosong");
const tabMenu = document.getElementById("tab-menu");
const cari = document.getElementById("cari");
const panel = document.getElementById("keranjang");
const overlay = document.getElementById("overlay");
const btnKeranjang = document.getElementById("btn-keranjang");
const btnTutup = document.getElementById("btn-tutup");
const btnMenu = document.getElementById("btn-menu");
const links = document.getElementById("links");
const badge = document.getElementById("jumlah-keranjang");
const daftar = document.getElementById("daftar-keranjang");
const kosong = document.getElementById("kosong");
const totalEl = document.getElementById("total");
const btnPesan = document.getElementById("btn-pesan");
const formPesan = document.getElementById("form-pesan");
const inputNama = document.getElementById("nama");
const inputNomor = document.getElementById("nomor");
const inputJam = document.getElementById("jam");
const inputCatatan = document.getElementById("catatan");
const pengingat = document.getElementById("pengingat");
const teksPesan = document.getElementById("teks-pesan");
const btnSalin = document.getElementById("btn-salin");
const tautanCadangan = document.getElementById("tautan-cadangan");
const tanyaPosisi = document.getElementById("tanya-posisi");
const navbar = document.getElementById("navbar");


// ---------- BANTUAN ----------
function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// escape supaya nama menu/teks aman masuk ke innerHTML
function aman(teks) {
    const div = document.createElement("div");
    div.textContent = teks;
    return div.innerHTML;
}

function cariMenu(id) {
    return MENU.find(function (m) { return m.id === id; });
}

function totalHarga() {
    return Object.keys(keranjang).reduce(function (jumlah, id) {
        return jumlah + cariMenu(Number(id)).harga * keranjang[id];
    }, 0);
}

function totalItem() {
    return Object.keys(keranjang).reduce(function (jumlah, id) {
        return jumlah + keranjang[id];
    }, 0);
}

// ambil angka saja dari nomor, ubah awalan 0 jadi 62
function bersihkanNomor(nomor) {
    let angka = nomor.replace(/\D/g, "");
    if (angka.startsWith("0")) angka = "62" + angka.slice(1);
    return angka;
}

// kalau foto belum ada, hilangkan ikon rusak, tulisan "Foto menu" yang tampil
function sembunyikanFotoRusak(wadah) {
    wadah.addEventListener("error", function (e) {
        if (e.target.tagName === "IMG") e.target.remove();
    }, true);
}

function klikTambah(wadah) {
    wadah.addEventListener("click", function (e) {
        const tombol = e.target.closest("button[data-id]");
        if (!tombol) return;

        tambah(Number(tombol.dataset.id));

        // ulang animasi "tekan" setiap kali diklik
        tombol.classList.remove("ditekan");
        void tombol.offsetWidth;
        tombol.classList.add("ditekan");
    });
}


// ---------- MENU ----------
function renderMenu() {
    const tampil = MENU.filter(function (m) {
        const cocokKategori = kategoriAktif === "semua" || m.kategori === kategoriAktif;
        const cocokCari = m.nama.toLowerCase().includes(kataKunci);
        return cocokKategori && cocokCari;
    });

    menuKosong.hidden = tampil.length > 0;

    menuGrid.innerHTML = tampil.map(function (m) {
        return `
            <article class="kartu-menu ${m.unggulan ? "unggulan" : ""} ${m.habis ? "habis" : ""}">
                <div class="kartu-foto">
                    ${m.unggulan ? '<span class="label-pilihan">Pilihan</span>' : ""}
                    ${m.habis ? '<span class="label-habis">Habis</span>' : ""}
                    <img src="${m.foto}" alt="${aman(m.nama)}" loading="lazy">
                </div>
                <h3>${aman(m.nama)}</h3>
                <p class="kartu-desk">${aman(m.deskripsi)}</p>
                <div class="kartu-bawah">
                    <p class="harga">${rupiah(m.harga)}</p>
                    <button class="btn-tambah" type="button" data-id="${m.id}"
                        aria-label="${m.habis ? aman(m.nama) + " habis" : "Tambah " + aman(m.nama) + " ke keranjang"}"
                        ${m.habis ? "disabled" : ""}>${IKON_KERANJANG}<span>${m.habis ? "Habis" : "Tambah"}</span></button>
                </div>
            </article>
        `;
    }).join("");

    // kartu masuk satu per satu, tiap baris mulai dari awal
    menuGrid.querySelectorAll(".kartu-menu").forEach(function (kartu, i) {
        pantau(kartu, i % 4);
    });
}

sembunyikanFotoRusak(menuGrid);
klikTambah(menuGrid);

// dipakai tab dan kartu banner, sekalian mengosongkan kolom cari
function tandaiTab() {
    tabMenu.querySelectorAll(".tab").forEach(function (t) {
        const aktif = t.dataset.kategori === kategoriAktif;
        t.classList.toggle("aktif", aktif);
        t.setAttribute("aria-pressed", aktif);
    });
}

function setKategori(kategori) {
    kategoriAktif = kategori;
    kataKunci = "";
    cari.value = "";
    tandaiTab();
    renderMenu();
}

tabMenu.addEventListener("click", function (e) {
    const tab = e.target.closest(".tab");
    if (tab) setKategori(tab.dataset.kategori);
});

document.querySelectorAll("[data-filter]").forEach(function (a) {
    a.addEventListener("click", function () { setKategori(a.dataset.filter); });
});

cari.addEventListener("input", function () {
    kataKunci = cari.value.trim().toLowerCase();
    // pencarian selalu menyisir semua kategori
    kategoriAktif = "semua";
    tandaiTab();
    renderMenu();
    // geser ke katalog saat mulai mengetik supaya hasilnya terlihat
    if (kataKunci.length === 1) {
        document.getElementById("menu").scrollIntoView({ behavior: kurangiGerak ? "auto" : "smooth" });
    }
});


// ---------- KERANJANG ----------
function tambah(id) {
    const m = cariMenu(id);
    if (!m || m.habis) return;
    keranjang[id] = (keranjang[id] || 0) + 1;
    renderKeranjang();
}

function ubahJumlah(id, selisih) {
    keranjang[id] = (keranjang[id] || 0) + selisih;
    if (keranjang[id] <= 0) delete keranjang[id];
    renderKeranjang();
}

function hapus(id) {
    delete keranjang[id];
    renderKeranjang();
}

function renderKeranjang() {
    const ids = Object.keys(keranjang);

    daftar.innerHTML = ids.map(function (id) {
        const m = cariMenu(Number(id));
        const jumlah = keranjang[id];
        return `
            <li class="item-keranjang">
                <div>
                    <div class="item-nama">${aman(m.nama)}</div>
                    <div class="item-harga">${rupiah(m.harga)}</div>
                </div>
                <div class="item-subtotal">${rupiah(m.harga * jumlah)}</div>
                <div class="jumlah-kontrol">
                    <button type="button" data-aksi="kurang" data-id="${id}" aria-label="Kurangi ${aman(m.nama)}">&minus;</button>
                    <span aria-live="polite">${jumlah}</span>
                    <button type="button" data-aksi="tambah" data-id="${id}" aria-label="Tambah ${aman(m.nama)}">+</button>
                </div>
                <button type="button" class="btn-hapus" data-aksi="hapus" data-id="${id}">Hapus</button>
            </li>
        `;
    }).join("");

    kosong.hidden = ids.length > 0;
    const jumlahBaru = totalItem();
    if (String(jumlahBaru) !== badge.textContent) {
        badge.textContent = jumlahBaru;
        badge.classList.remove("loncat");
        void badge.offsetWidth;
        badge.classList.add("loncat");
    }
    totalEl.textContent = rupiah(totalHarga());
    pengingat.hidden = true;
    cekForm();
}

daftar.addEventListener("click", function (e) {
    const tombol = e.target.closest("button[data-aksi]");
    if (!tombol) return;

    const id = Number(tombol.dataset.id);
    if (tombol.dataset.aksi === "tambah") ubahJumlah(id, 1);
    if (tombol.dataset.aksi === "kurang") ubahJumlah(id, -1);
    if (tombol.dataset.aksi === "hapus") hapus(id);
});

// tombol pesan aktif kalau keranjang terisi, nama ada, nomor WA masuk akal
function cekForm() {
    const nomor = bersihkanNomor(inputNomor.value);
    const valid = totalItem() > 0
        && inputNama.value.trim() !== ""
        && nomor.length >= 10 && nomor.length <= 15;
    btnPesan.disabled = !valid;
}

formPesan.addEventListener("input", function () {
    pengingat.hidden = true;
    cekForm();
});
formPesan.addEventListener("submit", function (e) { e.preventDefault(); });


// ---------- BUKA TUTUP PANEL ----------
function bukaPanel() {
    panel.classList.add("buka");
    overlay.classList.add("buka");
    panel.setAttribute("aria-hidden", "false");
    btnTutup.focus();
}

function tutupPanel() {
    panel.classList.remove("buka");
    overlay.classList.remove("buka");
    panel.setAttribute("aria-hidden", "true");
    btnKeranjang.focus();
}

btnKeranjang.addEventListener("click", bukaPanel);
btnTutup.addEventListener("click", tutupPanel);
overlay.addEventListener("click", tutupPanel);

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        if (panel.classList.contains("buka")) tutupPanel();
        tutupNavigasi();
    }
});


// ---------- NAVBAR MOBILE ----------
function tutupNavigasi() {
    links.classList.remove("buka");
    btnMenu.setAttribute("aria-expanded", "false");
}

btnMenu.addEventListener("click", function () {
    const terbuka = links.classList.toggle("buka");
    btnMenu.setAttribute("aria-expanded", terbuka);
});

links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") tutupNavigasi();
});

// sentuh area di luar menu dan tombol hamburger, menu menutup sendiri
document.addEventListener("click", function (e) {
    if (!links.classList.contains("buka")) return;
    if (links.contains(e.target) || btnMenu.contains(e.target)) return;
    tutupNavigasi();
});


// ---------- KIRIM KE WHATSAPP ----------
function susunPesan() {
    const baris = Object.keys(keranjang).map(function (id, i) {
        const m = cariMenu(Number(id));
        const jumlah = keranjang[id];
        return (i + 1) + ". " + m.nama + " x" + jumlah
            + " @" + rupiah(m.harga) + " = " + rupiah(m.harga * jumlah);
    });

    let teks = "Halo Dapoer Kost, saya mau pesan:\n\n" + baris.join("\n");
    teks += "\n\nTotal: " + rupiah(totalHarga());
    teks += "\n\nNama: " + inputNama.value.trim();
    teks += "\nNo. WA: " + inputNomor.value.trim();
    if (inputJam.value) teks += "\nJam ambil/antar: " + inputJam.value;
    if (inputCatatan.value.trim()) teks += "\nCatatan/alamat: " + inputCatatan.value.trim();
    return teks;
}

// encodeURIComponent menjaga spasi, enter, emoji, dan karakter khusus tetap utuh
function buatTautan(teks) {
    return "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks);
}

btnPesan.addEventListener("click", function () {
    if (btnPesan.disabled) return;

    const teks = susunPesan();
    const tautan = buatTautan(teks);

    teksPesan.value = teks;
    tautanCadangan.href = tautan;
    pengingat.hidden = false;

    window.open(tautan, "_blank", "noopener");
});

btnSalin.addEventListener("click", function () {
    teksPesan.select();
    const berhasil = navigator.clipboard
        ? navigator.clipboard.writeText(teksPesan.value)
        : Promise.resolve(document.execCommand("copy"));

    berhasil.then(function () {
        btnSalin.textContent = "Tersalin";
        setTimeout(function () { btnSalin.textContent = "Salin pesanan"; }, 2000);
    }).catch(function () {
        // teks sudah terpilih di kotak, pelanggan tinggal salin manual
        btnSalin.textContent = "Gagal, salin manual";
        setTimeout(function () { btnSalin.textContent = "Salin pesanan"; }, 3000);
    });
});


// ---------- LOKASI ----------
tanyaPosisi.href = buatTautan("Halo Dapoer Kost, hari ini mangkal di mana ya");


// ---------- ANIMASI ----------
// Kalau pengguna meminta gerak dikurangi (atau browser lama), semua elemen langsung tampil tanpa animasi.
const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pengamat = ("IntersectionObserver" in window && !kurangiGerak)
    ? new IntersectionObserver(function (daftarElemen) {
        daftarElemen.forEach(function (d) {
            if (!d.isIntersecting) return;
            d.target.classList.add("tampil");
            pengamat.unobserve(d.target); // sekali saja, tidak diulang saat scroll naik turun
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" })
    : null;

if (pengamat) document.documentElement.classList.add("js-anim");

// tunda: urutan elemen, dipakai untuk jeda 0.08 detik antar elemen bersaudara
function pantau(el, urutan) {
    if (!pengamat) return;
    el.classList.add("reveal");
    el.style.setProperty("--tunda", (urutan || 0) * 0.08 + "s");
    pengamat.observe(el);
}

document.querySelectorAll(
    ".banner-kartu, .kepala-bagian, .bagian > .wadah > .judul-bagian, .fakta li, .about-grid > *, .langkah, .lokasi-grid > *, details, .footer-grid, .cta .wadah"
).forEach(function (el) {
    const urutan = Array.prototype.indexOf.call(el.parentNode.children, el);
    pantau(el, Math.min(urutan, 4));
});

// bayangan navbar menebal saat halaman digulir
window.addEventListener("scroll", function () {
    navbar.classList.toggle("bergulir", window.scrollY > 10);
}, { passive: true });


// ---------- MULAI ----------
renderMenu();
renderKeranjang();
