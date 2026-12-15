/*
  PENGATURAN SITUS
  Ganti semua nilai bertanda [GANTI] sebelum situs dipublikasikan.
*/
window.SITE = {
  // Nama brand yang tampil di header, judul tab, dan sertifikat. [GANTI]
  brand: "Ruang Angka",

  // Nomor WhatsApp untuk bantuan dan pembelian, format 62 tanpa + atau 0 di depan.
  // Contoh: "6281234567890". Selama belum diganti, tombol WhatsApp tidak aktif. [GANTI]
  whatsapp: "62XXXXXXXXXX",

  // Tautan halaman pembelian akses premium (Lynk, Trakteer, Tokopedia, dsb.).
  // Jika dikosongkan, tombol beli diarahkan ke WhatsApp. [GANTI]
  premiumUrl: "",

  // Kode akses premium yang boleh dipakai pembeli. Tulis dengan huruf besar. [GANTI]
  // Catatan: kode ini tersimpan di file JavaScript, jadi bisa dibaca siapa pun yang
  // membuka kode sumber. Lihat README.md untuk cara pengamanan yang sebenarnya.
  accessCodes: ["DEMO-PREMIUM"],

  // Urutan kelas di halaman utama.
  order: ["finance", "pajak", "excel"]
};
