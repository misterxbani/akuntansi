# Ruang Angka: situs kelas online statis

Situs belajar akuntansi, pajak, dan Excel. Murni HTML, CSS, dan JavaScript, tanpa server dan tanpa proses build. Cocok dipublikasikan di GitHub Pages.

## Isi

| File | Fungsi |
|---|---|
| `index.html` | Halaman utama, daftar kelas, contoh jurnal interaktif |
| `course.html` | Halaman kelas (daftar materi, materi, kuis, sertifikat) |
| `config.js` | Nama brand, WhatsApp, tautan beli, kode akses |
| `data-finance.js`, `data-pajak.js`, `data-excel.js` | Materi dan kuis tiap kelas |
| `app.js`, `style.css` | Logika dan tampilan |

## Yang wajib diganti sebelum publikasi

Buka `config.js` dan ganti semua nilai bertanda `[GANTI]`:

1. `brand`: nama brand kamu.
2. `whatsapp`: nomor WhatsApp, format `62...` tanpa tanda `+` atau `0`.
3. `premiumUrl`: tautan halaman pembelian (Lynk, Trakteer, dsb.).
4. `accessCodes`: kode akses yang kamu berikan ke pembeli. Kode bawaan `DEMO-PREMIUM` hanya untuk uji coba, hapus sebelum publikasi.

Judul tab di `index.html` dan `course.html` juga masih memakai "Ruang Angka"; sesuaikan.

## Cara publikasi di GitHub Pages

1. Buat repositori baru di GitHub, misalnya `namabrand.github.io`.
2. Unggah semua file di folder ini ke cabang `main`.
3. Buka Settings > Pages, pilih deploy dari cabang `main`, folder root.
4. Situs aktif di `https://namabrand.github.io` setelah beberapa menit.

## Cara menambah atau mengubah materi

Setiap materi adalah satu objek di dalam `lessons` pada file `data-*.js`:

```js
{
  id: "slug-unik",
  title: "Judul materi",
  minutes: 8,
  premium: false,          // true = terkunci untuk pengguna gratis
  teaser: "Cuplikan untuk materi premium yang terkunci.",
  html: `<p>Isi materi dalam HTML.</p>`,
  quiz: [
    { q: "Pertanyaan", options: ["A", "B", "C"], answer: 1, why: "Penjelasan jawaban." }
  ]
}
```

`answer` adalah nomor opsi benar, dimulai dari 0. Untuk kelas baru, buat file `data-xxx.js` dengan pola yang sama, daftarkan di `config.js` pada `order`, dan tambahkan tag `<script>` di `index.html` dan `course.html`.

## Hal yang perlu kamu ketahui

- **Kunci premium tidak aman dari sisi teknis.** Karena situs statis, seluruh isi materi premium ikut terunduh di browser, dan siapa pun yang membuka kode sumber bisa membacanya, juga membaca kode akses di `config.js`. Ini cukup untuk pemakaian santai, tapi tidak untuk melindungi materi berbayar secara serius. Untuk perlindungan nyata, materi premium perlu disajikan dari server atau layanan yang memeriksa login dan pembelian.
- **Progres dan status premium tersimpan di browser** (localStorage). Berganti perangkat atau menghapus data browser akan mengosongkannya.
- **Sertifikat dibuat di browser pengguna** dan nomornya tidak dapat diverifikasi lewat server. Jangan menyebutnya sertifikasi resmi atau terakreditasi.
- **Cek isi materi pajak** sebelum dipublikasikan, terutama tarif, ambang, dan jangka waktu. Aturan perpajakan berubah, dan materi ini ditulis sebagai pengantar. Setiap materi pajak sudah memuat peringatan agar pembaca memeriksa aturan terbaru, jangan dihapus.
- Font dimuat dari Google Fonts. Tanpa internet, tampilan memakai font bawaan perangkat.
