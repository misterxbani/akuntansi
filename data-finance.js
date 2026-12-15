window.COURSES = window.COURSES || {};
window.COURSES.finance = {
  id: "finance",
  title: "Kelas Akuntansi dan Finance",
  summary: "Dari persamaan akuntansi, jurnal, buku besar, sampai laporan keuangan dan rekonsiliasi bank. Semua dengan contoh angka.",
  color: "#f4c542",
  lessons: [
    {
      id: "persamaan-akuntansi",
      title: "Persamaan akuntansi",
      minutes: 6,
      premium: false,
      html: `
<p>Semua pencatatan akuntansi berpijak pada satu persamaan:</p>
<pre><code>Aset = Liabilitas + Ekuitas</code></pre>
<ul>
  <li><strong>Aset</strong>: sumber daya yang dimiliki usaha, misalnya kas, piutang, perlengkapan, dan peralatan.</li>
  <li><strong>Liabilitas</strong>: kewajiban kepada pihak lain, misalnya utang usaha dan utang bank.</li>
  <li><strong>Ekuitas</strong>: hak pemilik atas aset, yaitu modal ditambah laba dikurangi prive.</li>
</ul>
<div class="example">
  <p><strong>Contoh.</strong> Pak Budi membuka usaha jasa desain dan menyetor modal tunai Rp10.000.000.</p>
  <p>Kas (aset) naik Rp10.000.000, dan Modal (ekuitas) naik Rp10.000.000. Kedua sisi persamaan naik sama besar.</p>
</div>
<p>Setiap transaksi mengubah persamaan ini, tetapi persamaannya <em>selalu seimbang</em>. Ada dua kemungkinan bentuk perubahan:</p>
<ol>
  <li>Satu sisi berubah di dalam akun-akunnya sendiri, misalnya membeli perlengkapan tunai: aset naik, aset lain turun, total aset tetap.</li>
  <li>Kedua sisi berubah bersamaan, misalnya membeli peralatan secara kredit: aset naik, liabilitas naik.</li>
</ol>`,
      quiz: [
        { q: "Aset sebuah usaha Rp80.000.000 dan liabilitasnya Rp30.000.000. Berapa ekuitasnya?", options: ["Rp30.000.000", "Rp50.000.000", "Rp80.000.000", "Rp110.000.000"], answer: 1, why: "Ekuitas = Aset − Liabilitas = 80 juta − 30 juta = 50 juta." },
        { q: "Usaha membeli perlengkapan Rp2.000.000 secara tunai. Apa dampaknya pada total aset?", options: ["Naik Rp2.000.000", "Turun Rp2.000.000", "Tidak berubah", "Menjadi nol"], answer: 2, why: "Perlengkapan bertambah dan kas berkurang dengan jumlah yang sama, sehingga total aset tetap." },
        { q: "Mana yang termasuk liabilitas?", options: ["Piutang usaha", "Peralatan kantor", "Utang usaha", "Modal pemilik"], answer: 2, why: "Utang usaha adalah kewajiban membayar kepada pemasok. Piutang dan peralatan adalah aset, modal adalah ekuitas." }
      ]
    },
    {
      id: "debit-kredit",
      title: "Debit dan kredit",
      minutes: 7,
      premium: false,
      html: `
<p>Debit berarti sisi kiri akun, kredit berarti sisi kanan akun. Keduanya bukan soal bertambah atau berkurang. Yang menentukan adalah <strong>jenis akunnya</strong>.</p>
<div class="table-wrap"><table class="tbl">
  <tr><th>Jenis akun</th><th>Bertambah di</th><th>Berkurang di</th><th>Saldo normal</th></tr>
  <tr><td>Aset</td><td>Debit</td><td>Kredit</td><td>Debit</td></tr>
  <tr><td>Beban</td><td>Debit</td><td>Kredit</td><td>Debit</td></tr>
  <tr><td>Liabilitas</td><td>Kredit</td><td>Debit</td><td>Kredit</td></tr>
  <tr><td>Ekuitas (modal)</td><td>Kredit</td><td>Debit</td><td>Kredit</td></tr>
  <tr><td>Pendapatan</td><td>Kredit</td><td>Debit</td><td>Kredit</td></tr>
</table></div>
<p>Cara mengingatnya: akun di sisi kiri persamaan akuntansi (aset) dan akun beban normalnya debit. Akun di sisi kanan (liabilitas, ekuitas) dan pendapatan normalnya kredit.</p>
<div class="example">
  <p><strong>Contoh.</strong> Usaha membayar utang usaha Rp1.500.000 secara tunai.</p>
  <ul>
    <li>Utang usaha berkurang. Liabilitas berkurang di debit, jadi <strong>debit Utang Usaha</strong>.</li>
    <li>Kas berkurang. Aset berkurang di kredit, jadi <strong>kredit Kas</strong>.</li>
  </ul>
</div>`,
      quiz: [
        { q: "Akun Pendapatan Jasa bertambah. Dicatat di sisi mana?", options: ["Debit", "Kredit", "Debit dan kredit sekaligus", "Tidak dicatat"], answer: 1, why: "Pendapatan bertambah di kredit dan saldo normalnya kredit." },
        { q: "Kas bertambah karena menerima pembayaran dari pelanggan. Kas dicatat di...", options: ["Debit", "Kredit", "Bergantung pada nama pelanggan", "Tidak perlu dicatat"], answer: 0, why: "Kas adalah aset, dan aset bertambah di debit." },
        { q: "Usaha membayar utang usaha Rp1.500.000 secara tunai. Jurnalnya...", options: ["Debit Kas, Kredit Utang Usaha", "Debit Utang Usaha, Kredit Kas", "Debit Beban, Kredit Kas", "Debit Utang Usaha, Kredit Pendapatan"], answer: 1, why: "Utang usaha (liabilitas) berkurang di debit, kas (aset) berkurang di kredit." }
      ]
    },
    {
      id: "jurnal-umum",
      title: "Menyusun jurnal umum",
      minutes: 8,
      premium: true,
      teaser: "Jurnal umum adalah catatan pertama setiap transaksi. Di materi ini kamu belajar format penulisannya dan berlatih menyusun jurnal dari transaksi sehari-hari.",
      html: `
<p>Jurnal umum mencatat transaksi secara kronologis, satu per satu. Setiap entri berisi tanggal, nama akun yang didebit, nama akun yang dikredit (ditulis menjorok), jumlah, dan keterangan singkat.</p>
<div class="table-wrap"><table class="tbl">
  <tr><th>Tanggal</th><th>Akun</th><th class="r">Debit</th><th class="r">Kredit</th></tr>
  <tr><td>5 Des</td><td>Beban Sewa</td><td class="r">2.000.000</td><td class="r"></td></tr>
  <tr><td></td><td>&nbsp;&nbsp;&nbsp;Kas</td><td class="r"></td><td class="r">2.000.000</td></tr>
  <tr><td colspan="4"><em>Membayar sewa kantor bulan Desember</em></td></tr>
</table></div>
<h3>Langkah menyusun jurnal</h3>
<ol>
  <li>Tentukan akun apa saja yang terlibat.</li>
  <li>Tentukan jenis tiap akun (aset, liabilitas, ekuitas, pendapatan, beban).</li>
  <li>Tentukan akun itu bertambah atau berkurang, lalu pilih debit atau kredit.</li>
  <li>Pastikan total debit sama dengan total kredit.</li>
</ol>
<div class="example">
  <p><strong>Contoh 1.</strong> Menerima pembayaran jasa Rp5.000.000 secara tunai.</p>
  <p>Debit Kas 5.000.000, Kredit Pendapatan Jasa 5.000.000.</p>
  <p><strong>Contoh 2.</strong> Membeli peralatan Rp10.000.000 secara kredit.</p>
  <p>Debit Peralatan 10.000.000, Kredit Utang Usaha 10.000.000.</p>
</div>
<p>Satu jurnal boleh punya lebih dari dua akun (jurnal majemuk), asalkan total debit tetap sama dengan total kredit.</p>`,
      quiz: [
        { q: "Menerima pendapatan jasa Rp5.000.000 secara tunai. Jurnal yang benar...", options: ["Debit Pendapatan Jasa, Kredit Kas", "Debit Kas, Kredit Pendapatan Jasa", "Debit Kas, Kredit Utang Usaha", "Debit Piutang, Kredit Kas"], answer: 1, why: "Kas (aset) bertambah di debit, Pendapatan Jasa bertambah di kredit." },
        { q: "Syarat utama sebuah jurnal dianggap seimbang adalah...", options: ["Jumlah akun debit sama dengan jumlah akun kredit", "Total nominal debit sama dengan total nominal kredit", "Akun kas selalu ada", "Ada keterangan di tiap baris"], answer: 1, why: "Yang disamakan adalah total nominalnya, bukan jumlah akunnya." },
        { q: "Membeli peralatan Rp10.000.000 secara kredit. Akun yang dikredit adalah...", options: ["Kas", "Peralatan", "Utang Usaha", "Modal"], answer: 2, why: "Karena belum dibayar, timbul kewajiban baru berupa utang usaha, yang bertambah di kredit." }
      ]
    },
    {
      id: "buku-besar",
      title: "Buku besar dan neraca saldo",
      minutes: 8,
      premium: true,
      teaser: "Setelah dijurnal, transaksi dipindahkan ke buku besar per akun, lalu diuji keseimbangannya lewat neraca saldo.",
      html: `
<p><strong>Posting</strong> adalah memindahkan angka dari jurnal ke buku besar. Buku besar punya satu halaman (satu akun) untuk setiap nama akun, sehingga saldo tiap akun mudah dilihat.</p>
<div class="example">
  <p><strong>Contoh akun Kas.</strong> Total debit selama bulan berjalan Rp12.000.000 dan total kredit Rp4.000.000.</p>
  <p>Saldo akhir Kas = 12.000.000 − 4.000.000 = <strong>Rp8.000.000 (debit)</strong>, sesuai saldo normal aset.</p>
</div>
<h3>Neraca saldo</h3>
<p>Neraca saldo adalah daftar semua akun beserta saldonya pada satu tanggal. Totalnya diuji: jumlah saldo debit harus sama dengan jumlah saldo kredit.</p>
<h3>Batas kemampuan neraca saldo</h3>
<p>Neraca saldo yang seimbang <em>tidak menjamin</em> pencatatan benar. Kesalahan berikut tidak terdeteksi:</p>
<ul>
  <li>Transaksi lupa dicatat sama sekali.</li>
  <li>Memakai akun yang salah, misalnya beban listrik tercatat sebagai beban air, nominalnya benar.</li>
  <li>Kesalahan yang saling menutupi, atau nominal salah di sisi debit dan kredit sekaligus.</li>
</ul>`,
      quiz: [
        { q: "Memindahkan angka dari jurnal ke akun-akun buku besar disebut...", options: ["Penutupan", "Posting", "Penyesuaian", "Rekonsiliasi"], answer: 1, why: "Posting adalah proses pemindahan dari jurnal ke buku besar." },
        { q: "Neraca saldo seimbang. Apa artinya?", options: ["Seluruh pencatatan pasti benar", "Total saldo debit sama dengan total saldo kredit, tetapi kesalahan tertentu masih mungkin ada", "Laba usaha pasti positif", "Kas pasti cukup"], answer: 1, why: "Neraca saldo hanya menguji keseimbangan nominal. Salah akun atau transaksi yang terlewat tidak terdeteksi." },
        { q: "Akun Kas: total debit Rp12.000.000 dan total kredit Rp4.000.000. Saldo akhirnya...", options: ["Rp16.000.000 debit", "Rp8.000.000 debit", "Rp8.000.000 kredit", "Rp4.000.000 debit"], answer: 1, why: "12.000.000 − 4.000.000 = 8.000.000, dan lebih besar di debit sehingga saldonya debit." }
      ]
    },
    {
      id: "laporan-keuangan",
      title: "Menyusun laporan keuangan",
      minutes: 9,
      premium: true,
      teaser: "Dari neraca saldo, kamu menyusun laporan laba rugi, laporan perubahan ekuitas, dan laporan posisi keuangan dengan urutan yang tepat.",
      html: `
<p>Urutan penyusunan laporan keuangan penting karena hasil satu laporan dipakai laporan berikutnya.</p>
<ol>
  <li><strong>Laporan laba rugi</strong>: pendapatan dikurangi beban menghasilkan laba atau rugi bersih.</li>
  <li><strong>Laporan perubahan ekuitas</strong>: modal awal ditambah laba bersih (atau dikurangi rugi), dikurangi prive, menghasilkan modal akhir.</li>
  <li><strong>Laporan posisi keuangan (neraca)</strong>: aset sama dengan liabilitas ditambah modal akhir.</li>
  <li><strong>Laporan arus kas</strong>: penerimaan dan pengeluaran kas dari aktivitas operasi, investasi, dan pendanaan.</li>
</ol>
<div class="example">
  <p><strong>Contoh.</strong> Pendapatan Rp15.000.000, beban Rp9.000.000, modal awal Rp20.000.000, prive Rp2.000.000.</p>
  <ul>
    <li>Laba bersih = 15.000.000 − 9.000.000 = 6.000.000</li>
    <li>Modal akhir = 20.000.000 + 6.000.000 − 2.000.000 = <strong>24.000.000</strong></li>
  </ul>
</div>
<p>Modal akhir inilah yang masuk ke sisi ekuitas di laporan posisi keuangan. Itu sebabnya laba rugi harus disusun lebih dulu.</p>`,
      quiz: [
        { q: "Laba bersih dihitung dari...", options: ["Aset dikurangi liabilitas", "Pendapatan dikurangi beban", "Kas masuk dikurangi kas keluar", "Modal ditambah prive"], answer: 1, why: "Laba bersih = pendapatan − beban." },
        { q: "Mengapa laporan laba rugi disusun lebih dulu dari neraca?", options: ["Aturan format saja", "Laba bersih dibutuhkan untuk menghitung modal akhir yang masuk neraca", "Neraca tidak butuh angka lain", "Supaya kas tidak negatif"], answer: 1, why: "Modal akhir berasal dari modal awal + laba − prive, dan angka itu dipakai di neraca." },
        { q: "Modal awal Rp20.000.000, laba bersih Rp6.000.000, prive Rp2.000.000. Modal akhir...", options: ["Rp28.000.000", "Rp24.000.000", "Rp26.000.000", "Rp18.000.000"], answer: 1, why: "20.000.000 + 6.000.000 − 2.000.000 = 24.000.000." }
      ]
    },
    {
      id: "rekonsiliasi-bank",
      title: "Rekonsiliasi bank",
      minutes: 8,
      premium: true,
      teaser: "Saldo di buku kas hampir tidak pernah sama dengan saldo di rekening koran. Rekonsiliasi bank menjelaskan selisihnya.",
      html: `
<p>Rekonsiliasi bank mencocokkan saldo menurut rekening koran dengan saldo menurut buku kas perusahaan. Keduanya bisa berbeda karena ada transaksi yang baru tercatat di salah satu pihak.</p>
<h3>Penyesuaian pada saldo bank</h3>
<ul>
  <li><strong>Setoran dalam perjalanan</strong>: sudah dicatat perusahaan, belum masuk bank. <em>Ditambah.</em></li>
  <li><strong>Cek beredar</strong>: sudah dicatat perusahaan, belum dicairkan penerima. <em>Dikurangi.</em></li>
</ul>
<h3>Penyesuaian pada saldo buku</h3>
<ul>
  <li><strong>Biaya administrasi bank</strong>: sudah dipotong bank, belum dicatat perusahaan. <em>Dikurangi.</em></li>
  <li><strong>Bunga atau jasa giro</strong>: sudah dikreditkan bank, belum dicatat perusahaan. <em>Ditambah.</em></li>
</ul>
<div class="example">
  <p><strong>Contoh.</strong> Saldo rekening koran Rp25.000.000. Ada setoran dalam perjalanan Rp3.000.000 dan cek beredar Rp1.500.000.</p>
  <p>Saldo bank disesuaikan = 25.000.000 + 3.000.000 − 1.500.000 = <strong>Rp26.500.000</strong>. Setelah saldo buku disesuaikan, angkanya harus sama dengan ini.</p>
</div>
<p>Hanya penyesuaian pada sisi buku yang perlu dibuatkan jurnal, karena hanya itu yang belum tercatat di pembukuan perusahaan.</p>`,
      quiz: [
        { q: "Setoran dalam perjalanan memengaruhi rekonsiliasi dengan cara...", options: ["Menambah saldo bank", "Mengurangi saldo bank", "Mengurangi saldo buku", "Menambah saldo buku"], answer: 0, why: "Setoran sudah dicatat perusahaan tetapi belum masuk bank, jadi saldo bank ditambah." },
        { q: "Biaya administrasi bank yang belum dicatat perusahaan akan...", options: ["Menambah saldo bank", "Mengurangi saldo bank", "Mengurangi saldo buku", "Tidak perlu diperhatikan"], answer: 2, why: "Bank sudah memotongnya. Perusahaan perlu mengurangi saldo bukunya dan mencatat jurnal." },
        { q: "Saldo bank Rp25.000.000, setoran dalam perjalanan Rp3.000.000, cek beredar Rp1.500.000. Saldo bank yang disesuaikan...", options: ["Rp26.500.000", "Rp27.500.000", "Rp22.500.000", "Rp29.500.000"], answer: 0, why: "25.000.000 + 3.000.000 − 1.500.000 = 26.500.000." }
      ]
    }
  ]
};
