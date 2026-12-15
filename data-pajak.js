window.COURSES = window.COURSES || {};
window.COURSES.pajak = {
  id: "pajak",
  title: "Kelas Pajak Praktis",
  summary: "PPh 21 karyawan, PPN, pajak UMKM, sampai pelaporan SPT dan pengenalan Coretax, dengan contoh hitungan.",
  color: "#1f7a5c",
  lessons: [
    {
      id: "dasar-pajak",
      title: "Dasar pajak dan kewajiban wajib pajak",
      minutes: 7,
      premium: false,
      html: `
<p>Indonesia memakai sistem <strong>self assessment</strong>: wajib pajak sendiri yang menghitung, membayar, dan melaporkan pajaknya. Kantor pajak berperan membina dan mengawasi.</p>
<h3>Identitas wajib pajak</h3>
<p>Untuk wajib pajak orang pribadi, Nomor Induk Kependudukan (NIK) berfungsi sebagai Nomor Pokok Wajib Pajak (NPWP). Badan usaha tetap memiliki NPWP sendiri.</p>
<h3>Tiga kewajiban pokok</h3>
<ul>
  <li><strong>Mendaftar</strong> dan memiliki identitas pajak.</li>
  <li><strong>Menghitung dan membayar</strong> pajak terutang, baik lewat pemotongan pihak lain maupun setor sendiri.</li>
  <li><strong>Melaporkan</strong> lewat Surat Pemberitahuan (SPT): SPT Masa untuk kewajiban bulanan, SPT Tahunan untuk ringkasan setahun.</li>
</ul>
<h3>Batas waktu SPT Tahunan</h3>
<div class="table-wrap"><table class="tbl">
  <tr><th>Jenis wajib pajak</th><th>Batas lapor</th></tr>
  <tr><td>Orang pribadi</td><td>31 Maret tahun berikutnya</td></tr>
  <tr><td>Badan</td><td>30 April tahun berikutnya</td></tr>
</table></div>
<div class="caution">Ketentuan pajak sering diperbarui. Selalu cocokkan dengan aturan terbaru di situs resmi DJP sebelum dipakai untuk keputusan nyata.</div>`,
      quiz: [
        { q: "Dalam sistem self assessment, siapa yang menghitung dan melaporkan pajak?", options: ["Kantor pajak", "Wajib pajak sendiri", "Bank", "Pemerintah daerah"], answer: 1, why: "Self assessment memberi kepercayaan kepada wajib pajak untuk menghitung, membayar, dan melapor sendiri." },
        { q: "Batas pelaporan SPT Tahunan orang pribadi adalah...", options: ["31 Januari", "31 Maret", "30 April", "31 Desember"], answer: 1, why: "SPT Tahunan orang pribadi paling lambat 31 Maret tahun berikutnya. Badan 30 April." },
        { q: "Pajak yang dipotong dari gaji karyawan disebut...", options: ["PPN", "PBB", "PPh Pasal 21", "Bea meterai"], answer: 2, why: "Pajak atas penghasilan karyawan berupa gaji, upah, dan tunjangan adalah PPh Pasal 21." }
      ]
    },
    {
      id: "pph-21",
      title: "PPh 21 karyawan dengan tarif TER",
      minutes: 10,
      premium: false,
      html: `
<p>PPh Pasal 21 adalah pajak atas penghasilan karyawan. Sejak 2024, pemotongan bulanan memakai <strong>Tarif Efektif Rata-rata (TER)</strong> supaya hitungan lebih sederhana.</p>
<h3>PTKP dan kategori TER</h3>
<p>Penghasilan Tidak Kena Pajak (PTKP) untuk wajib pajak sendiri (TK/0) adalah Rp54.000.000 per tahun. Status perkawinan dan tanggungan menentukan kategori TER:</p>
<div class="table-wrap"><table class="tbl">
  <tr><th>Kategori TER</th><th>Status PTKP</th></tr>
  <tr><td>A</td><td>TK/0 dan TK/1</td></tr>
  <tr><td>B</td><td>TK/2, TK/3, K/0, K/1</td></tr>
  <tr><td>C</td><td>K/2 dan K/3</td></tr>
</table></div>
<h3>Cara menghitung per bulan</h3>
<ol>
  <li>Januari sampai November: <code>PPh 21 = tarif TER × penghasilan bruto bulan itu</code>.</li>
  <li>Desember (atau bulan terakhir bekerja): dihitung ulang setahun penuh memakai tarif Pasal 17, lalu dikurangi pajak yang sudah dipotong Januari–November.</li>
</ol>
<div class="example">
  <p><strong>Contoh.</strong> Penghasilan bruto sebulan Rp10.000.000. Misalkan tarif TER untuk kategori dan rentang penghasilan itu adalah 2%.</p>
  <p>PPh 21 bulan tersebut = 2% × 10.000.000 = <strong>Rp200.000</strong>.</p>
  <p>Angka 2% di sini hanya misal. Tarif sebenarnya dibaca dari lampiran PMK tentang TER sesuai kategori dan rentang penghasilanmu.</p>
</div>
<h3>Tarif Pasal 17 untuk perhitungan akhir tahun</h3>
<div class="table-wrap"><table class="tbl">
  <tr><th>Penghasilan kena pajak setahun</th><th class="r">Tarif</th></tr>
  <tr><td>Sampai Rp60 juta</td><td class="r">5%</td></tr>
  <tr><td>Di atas Rp60 juta sampai Rp250 juta</td><td class="r">15%</td></tr>
  <tr><td>Di atas Rp250 juta sampai Rp500 juta</td><td class="r">25%</td></tr>
  <tr><td>Di atas Rp500 juta sampai Rp5 miliar</td><td class="r">30%</td></tr>
  <tr><td>Di atas Rp5 miliar</td><td class="r">35%</td></tr>
</table></div>`,
      quiz: [
        { q: "PTKP untuk wajib pajak orang pribadi tidak kawin tanpa tanggungan (TK/0) per tahun adalah...", options: ["Rp36.000.000", "Rp54.000.000", "Rp63.000.000", "Rp72.000.000"], answer: 1, why: "PTKP TK/0 saat ini Rp54.000.000 per tahun." },
        { q: "Pada pemotongan PPh 21 dengan skema TER, bulan Desember dihitung dengan...", options: ["Tarif TER bulan Desember saja", "Tarif Pasal 17 atas penghasilan setahun, dikurangi pajak yang sudah dipotong", "Tidak dipotong", "Tarif flat 5%"], answer: 1, why: "Desember adalah bulan penghitungan ulang setahun penuh memakai tarif Pasal 17." },
        { q: "Penghasilan bruto bulan ini Rp10.000.000 dan tarif TER yang berlaku 2%. PPh 21 bulan ini...", options: ["Rp20.000", "Rp100.000", "Rp200.000", "Rp2.000.000"], answer: 2, why: "2% × 10.000.000 = 200.000." }
      ]
    },
    {
      id: "ppn",
      title: "PPN: pajak keluaran dan pajak masukan",
      minutes: 9,
      premium: true,
      teaser: "PPN dipungut dari setiap penjualan oleh pengusaha kena pajak. Kamu belajar cara menghitung PPN yang harus disetor.",
      html: `
<p>Pajak Pertambahan Nilai (PPN) dipungut oleh <strong>Pengusaha Kena Pajak (PKP)</strong> saat menyerahkan barang atau jasa kena pajak. Beban akhirnya ada pada konsumen.</p>
<ul>
  <li><strong>Pajak Keluaran</strong>: PPN yang dipungut dari pembeli saat kamu menjual.</li>
  <li><strong>Pajak Masukan</strong>: PPN yang kamu bayar saat membeli, yang didukung faktur pajak yang sah.</li>
</ul>
<pre><code>PPN disetor = Pajak Keluaran − Pajak Masukan</code></pre>
<p>Jika hasilnya negatif, terjadi lebih bayar yang dapat dikompensasikan ke masa berikutnya atau diminta kembali sesuai ketentuan.</p>
<h3>Tarif dan dasar pengenaan</h3>
<p>Tarif PPN yang berlaku adalah 12%. Untuk barang dan jasa non-mewah, dasar pengenaan pajak (DPP) memakai nilai lain sebesar 11/12 dari harga jual, sehingga beban efektifnya sama dengan 11% dari harga jual.</p>
<div class="example">
  <p><strong>Contoh.</strong> Penjualan Rp100.000.000 (di luar PPN). Pembelian dengan faktur pajak menghasilkan Pajak Masukan Rp4.000.000.</p>
  <ul>
    <li>DPP nilai lain = 11/12 × 100.000.000 ≈ 91.666.667</li>
    <li>Pajak Keluaran = 12% × 91.666.667 = 11.000.000</li>
    <li>PPN kurang bayar = 11.000.000 − 4.000.000 = <strong>Rp7.000.000</strong></li>
  </ul>
</div>
<div class="caution">Tarif dan ketentuan DPP nilai lain pernah berubah dan dapat berubah lagi. Periksa peraturan terbaru sebelum menghitung untuk transaksi nyata.</div>`,
      quiz: [
        { q: "PPN yang harus disetor ke kas negara dihitung dengan...", options: ["Pajak Masukan − Pajak Keluaran", "Pajak Keluaran − Pajak Masukan", "Pajak Keluaran + Pajak Masukan", "Omzet × 0,5%"], answer: 1, why: "PPN disetor = Pajak Keluaran − Pajak Masukan." },
        { q: "Pajak Keluaran Rp11.000.000 dan Pajak Masukan Rp15.000.000. Hasilnya...", options: ["Kurang bayar Rp4.000.000", "Lebih bayar Rp4.000.000", "Kurang bayar Rp26.000.000", "Nol"], answer: 1, why: "11 juta − 15 juta = −4 juta, artinya lebih bayar Rp4.000.000." },
        { q: "Siapa yang berkewajiban memungut PPN dari pembeli?", options: ["Setiap pembeli", "Pengusaha Kena Pajak (PKP)", "Hanya bank", "Kantor pajak langsung"], answer: 1, why: "PKP memungut PPN saat menyerahkan barang atau jasa kena pajak." }
      ]
    },
    {
      id: "pph-final-umkm",
      title: "PPh final UMKM 0,5%",
      minutes: 8,
      premium: true,
      teaser: "Pelaku UMKM dapat membayar PPh final berdasarkan omzet, dengan batas bebas pajak dan batas waktu pemakaian.",
      html: `
<p>Wajib pajak dengan omzet bruto tertentu dapat memakai tarif final <strong>0,5% dari omzet bruto</strong> (PP 55 Tahun 2022). Dasarnya adalah omzet, bukan laba. Rugi pun pajak tetap dihitung dari omzet.</p>
<h3>Batas omzet tidak kena pajak</h3>
<p>Wajib pajak orang pribadi mendapat bagian omzet Rp500.000.000 per tahun yang tidak dikenai PPh final. Pajak mulai dihitung pada omzet kumulatif yang melewati Rp500.000.000.</p>
<h3>Jangka waktu pemakaian tarif</h3>
<div class="table-wrap"><table class="tbl">
  <tr><th>Jenis wajib pajak</th><th>Jangka waktu</th></tr>
  <tr><td>Orang pribadi</td><td>7 tahun</td></tr>
  <tr><td>Perseroan terbatas (PT)</td><td>4 tahun</td></tr>
  <tr><td>CV, firma, koperasi, dan sejenisnya</td><td>3 tahun</td></tr>
</table></div>
<div class="example">
  <p><strong>Contoh.</strong> Omzet setahun sebuah usaha orang pribadi Rp620.000.000.</p>
  <ul>
    <li>Omzet yang dikenai pajak = 620.000.000 − 500.000.000 = 120.000.000</li>
    <li>PPh final = 0,5% × 120.000.000 = <strong>Rp600.000</strong></li>
  </ul>
</div>
<div class="caution">Syarat, kewajiban penyetoran, dan ketentuan peralihan dapat berubah. Cek aturan terbaru dan kondisi usahamu sebelum memilih skema.</div>`,
      quiz: [
        { q: "Tarif PPh final UMKM adalah...", options: ["0,5% dari omzet bruto", "0,5% dari laba", "5% dari omzet", "11% dari omzet"], answer: 0, why: "Tarif final 0,5% dikenakan pada omzet bruto." },
        { q: "Dasar pengenaan PPh final UMKM adalah...", options: ["Laba bersih", "Omzet bruto", "Total aset", "Gaji pemilik"], answer: 1, why: "Yang dihitung adalah omzet bruto, bukan laba." },
        { q: "Omzet setahun orang pribadi Rp620.000.000. Dengan bagian bebas Rp500.000.000, PPh final-nya...", options: ["Rp600.000", "Rp3.100.000", "Rp6.000.000", "Nol"], answer: 0, why: "(620 juta − 500 juta) × 0,5% = 120 juta × 0,5% = 600.000." }
      ]
    },
    {
      id: "spt-coretax",
      title: "SPT Tahunan dan pengenalan Coretax",
      minutes: 9,
      premium: true,
      teaser: "Menutup tahun pajak dengan SPT Tahunan, lewat sistem administrasi perpajakan terbaru, Coretax.",
      html: `
<p>Coretax adalah sistem inti administrasi perpajakan DJP yang mulai dipakai sejak 1 Januari 2025. Pendaftaran, pembayaran, dan pelaporan pajak dilakukan melalui satu sistem.</p>
<h3>Isi SPT Tahunan</h3>
<p>SPT Tahunan merangkum setahun: penghasilan, harta, utang, dan pajak yang sudah dibayar atau dipotong.</p>
<h3>Alur umum penyusunan</h3>
<ol>
  <li>Kumpulkan bukti potong PPh 21 dari pemberi kerja dan bukti penghasilan lain.</li>
  <li>Catat daftar harta dan utang pada akhir tahun.</li>
  <li>Hitung penghasilan neto, kurangi PTKP, lalu hitung penghasilan kena pajak.</li>
  <li>Hitung pajak terutang dengan tarif Pasal 17, kurangi kredit pajak (pajak yang sudah dipotong atau disetor).</li>
  <li>Hasilnya kurang bayar, nihil, atau lebih bayar.</li>
</ol>
<div class="example">
  <p><strong>Contoh.</strong> Pajak terutang setahun Rp8.000.000. Bukti potong PPh 21 dari kantor menunjukkan pajak yang sudah dipotong Rp10.000.000.</p>
  <p>8.000.000 − 10.000.000 = −2.000.000, artinya <strong>lebih bayar Rp2.000.000</strong>.</p>
</div>
<div class="caution">Tampilan menu dan alur teknis di Coretax dapat berubah. Ikuti panduan resmi DJP saat melapor.</div>`,
      quiz: [
        { q: "Apa yang dilaporkan di SPT Tahunan?", options: ["Hanya gaji bulan Desember", "Penghasilan, harta, utang, dan pajak setahun", "Hanya daftar pelanggan", "Hanya rekening koran"], answer: 1, why: "SPT Tahunan merangkum penghasilan, harta, utang, dan pajak yang sudah dibayar atau dipotong dalam setahun." },
        { q: "Bukti potong PPh 21 dari pemberi kerja dipakai di SPT sebagai...", options: ["Harta", "Kredit pajak", "Utang usaha", "Penghasilan tambahan"], answer: 1, why: "Pajak yang sudah dipotong pihak lain menjadi kredit pajak yang mengurangi pajak terutang." },
        { q: "Pajak terutang Rp8.000.000, kredit pajak Rp10.000.000. Hasil SPT...", options: ["Kurang bayar Rp2.000.000", "Nihil", "Lebih bayar Rp2.000.000", "Kurang bayar Rp18.000.000"], answer: 2, why: "8 juta − 10 juta = −2 juta, artinya lebih bayar Rp2.000.000." }
      ]
    }
  ]
};
