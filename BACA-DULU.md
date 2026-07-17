# Catatan Tumbuh Kembang Anak · Tumbuh Jenius Kids

Aplikasi PWA untuk mencatat tumbuh kembang anak: kurva pertumbuhan WHO,
milestone per usia, jadwal imunisasi, dan catatan.

---

## ⚠️ WAJIB DIBACA SEBELUM DIJUAL

Aplikasi ini menampilkan **data kesehatan anak**. Ada dua blok data yang
saya susun dari pengetahuan umum, dan **keduanya harus Bapak verifikasi**
dengan sumber resmi sebelum aplikasi ini dipakai luas.

### 1. Tabel rujukan pertumbuhan WHO

Ada di `index.html`, dalam blok bertanda:

```js
/* ⚠️ TABEL RUJUKAN PERTUMBUHAN — WAJIB DIVERIFIKASI ... */
const WHO = { bb: {...}, tb: {...} };
```

Formatnya: `[usia_bulan, -2SD, median, +2SD]`

Angkanya mendekati Standar Pertumbuhan Anak WHO, tapi **saya tidak bisa
menjamin ketepatannya sampai digit terakhir**. Ini dipakai orang tua untuk
menilai apakah anaknya stunting. Salah sedikit bisa membuat orang tua panik
tanpa sebab, atau justru tenang padahal seharusnya waspada.

**Cocokkan setiap baris** dengan:
- WHO Child Growth Standards (who.int), atau
- Tabel di buku KIA Kementerian Kesehatan RI

Cukup ganti angka di blok itu. Bagian lain aplikasi tidak perlu diubah —
perhitungan skor Z, klasifikasi status, kurva, dan PDF semuanya membaca
dari tabel yang sama.

### 2. Jadwal imunisasi

Ada di blok `const DEF_IMUN = [...]`. Disusun mengikuti Imunisasi Rutin
Lengkap Kemenkes ditambah anjuran IDAI. **Jadwal ini berubah dari waktu
ke waktu.** Cocokkan dengan buku KIA edisi terbaru.

### 3. Milestone

Blok `const DEF_MS = [...]`, mengikuti pola KPSP. Ini paling tidak berisiko
karena sifatnya panduan, bukan ambang klinis. Tapi tetap layak ditinjau.

---

## Cara menerapkan di GitHub Pages

Unggah seluruh isi folder ini ke repositori, aktifkan GitHub Pages.
Semua jalur relatif (`./`), jadi jalan di akar domain maupun subfolder.

Service worker **hanya jalan di HTTPS**. GitHub Pages sudah HTTPS.

## Kalau `index.html` diubah

Naikkan `VERSI` di baris atas `sw.js`:

```js
const VERSI = 'v1.0.0';   // → 'v1.0.1'
```

Tanpa itu, pengguna lama tetap melihat versi lama dari cache.

---

## Data yang dipakai bersama antar-aplikasi TJK

| Kunci | Isi | Dipakai oleh |
|---|---|---|
| `tjk_profil_anak` | nama, tanggal lahir, **jenis kelamin**, warna | Keuangan Keluarga, Catatan Tumbuh Kembang Anak |
| `tjk_profil_keluarga` | nama keluarga | Keuangan Keluarga, Catatan Tumbuh Kembang Anak |
| `tjk_tumbuh_v1` | pengukuran, milestone, imunisasi, catatan | Catatan Tumbuh Kembang Anak |
| `tjk_tumbuh_ui` | posisi terakhir | Catatan Tumbuh Kembang Anak |

**Catatan penting:** aplikasi ini menambahkan field `jk` (jenis kelamin) ke
profil anak, yang tidak ada di aplikasi Keuangan Keluarga. Ini aman —
Keuangan Keluarga akan mengabaikannya dan tidak menghapusnya. Anak yang
dibuat lewat Keuangan Keluarga akan diminta melengkapi jenis kelaminnya
saat pertama dibuka di sini.

Kedua aplikasi harus berada di **origin yang sama** (misalnya keduanya di
`tumbuhjeniuskids.github.io`) agar berbagi data ini.

## Cadangan

Data tersimpan di `localStorage`. Kalau data situs dibersihkan, hilang.

Beda dengan catatan keuangan: **catatan tumbuh kembang tidak bisa diulang.**
Tinggi anak setahun lalu tidak bisa diukur ulang. Tekankan ini ke pengguna,
dan aplikasi sudah menekankannya di beberapa tempat.

---

## Nama & tampilan

- Nama lengkap aplikasi: **Catatan Tumbuh Kembang Anak**
- Di header dipakai versi ringkas **"Tumbuh Kembang Anak"** karena ruangnya terbatas
- Nama lengkap tetap dipakai di judul tab browser, manifest PWA, kop PDF, dan nama berkas
- Di bawah judul tampil **nama keluarga** (misalnya "KELUARGA UDI"), diatur di tab Atur

## Kontak

Instagram [@tumbuhjenius.kids](https://www.instagram.com/tumbuhjenius.kids)
dan email tumbuhjenius.kids@gmail.com ada di bagian bawah tab Atur, bisa langsung diketuk.

## Dua versi

| Versi | Kapan dipakai |
|---|---|
| **PWA** (folder ini) | diunggah ke web. Bisa dipasang di layar utama, jalan tanpa internet |
| **HTML satu file** | dibuka langsung dari berkas. Praktis dibagikan, tapi **tidak bisa dipasang** |
