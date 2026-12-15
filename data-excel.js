window.COURSES = window.COURSES || {};
window.COURSES.excel = {
  id: "excel",
  title: "Kelas Excel untuk Kerja",
  summary: "Rumus dasar, referensi sel, lookup, rekap bersyarat, sampai PivotTable, dilatih lewat kasus kantor.",
  color: "#d8433a",
  lessons: [
    {
      id: "rumus-referensi",
      title: "Rumus dan referensi sel",
      minutes: 7,
      premium: false,
      html: `
<p>Setiap rumus di Excel diawali tanda <code>=</code>. Rumus bisa berisi angka, alamat sel, dan operator.</p>
<pre><code>=B2*C2        kalikan isi B2 dengan isi C2
=(B2+C2)/2    rata-rata dua sel</code></pre>
<h3>Tiga jenis referensi</h3>
<ul>
  <li><strong>Relatif</strong> (<code>A1</code>): berubah mengikuti posisi saat rumus disalin.</li>
  <li><strong>Absolut</strong> (<code>$A$1</code>): selalu menunjuk sel yang sama. Tekan <code>F4</code> saat mengedit rumus untuk menambah tanda $.</li>
  <li><strong>Campuran</strong> (<code>$A1</code> atau <code>A$1</code>): mengunci kolom saja atau baris saja.</li>
</ul>
<div class="example">
  <p><strong>Contoh kasus.</strong> Harga barang ada di kolom A, mulai A5. Tarif pajak 11% disimpan di sel B1.</p>
  <p>Rumus pajak di baris pertama: <code>=A5*$B$1</code>. Saat disalin ke bawah, <code>A5</code> berubah menjadi A6, A7, dan seterusnya, sementara <code>$B$1</code> tetap.</p>
</div>
<p>Kalau tarif tidak dikunci, rumus yang disalin akan mencari B2, B3, dan seterusnya, lalu hasilnya salah atau nol.</p>`,
      quiz: [
        { q: "Setiap rumus di Excel diawali dengan...", options: ["Tanda #", "Tanda =", "Tanda $", "Tanda @"], answer: 1, why: "Tanda sama dengan memberi tahu Excel bahwa isi sel adalah rumus." },
        { q: "Referensi $B$1 artinya...", options: ["Berubah saat disalin ke bawah", "Berubah saat disalin ke samping", "Selalu menunjuk sel B1", "Menjumlahkan kolom B"], answer: 2, why: "Tanda $ mengunci baris dan kolom, sehingga referensi tidak bergeser saat disalin." },
        { q: "Tarif di B1, harga di A5 ke bawah. Rumus yang benar di baris pertama sebelum disalin ke bawah...", options: ["=A5*B1", "=A5*$B$1", "=$A$5*B1", "=A5+B1"], answer: 1, why: "A5 harus bergeser tiap baris, sedangkan tarif B1 harus terkunci." }
      ]
    },
    {
      id: "fungsi-dasar",
      title: "Fungsi dasar: SUM, AVERAGE, COUNT, IF",
      minutes: 8,
      premium: false,
      html: `
<p>Fungsi adalah rumus siap pakai. Empat fungsi berikut paling sering dipakai di laporan kantor.</p>
<div class="table-wrap"><table class="tbl">
  <tr><th>Fungsi</th><th>Kegunaan</th><th>Contoh</th></tr>
  <tr><td>SUM</td><td>Menjumlahkan</td><td><code>=SUM(B2:B10)</code></td></tr>
  <tr><td>AVERAGE</td><td>Rata-rata</td><td><code>=AVERAGE(B2:B10)</code></td></tr>
  <tr><td>COUNT</td><td>Menghitung sel berisi angka</td><td><code>=COUNT(B2:B10)</code></td></tr>
  <tr><td>IF</td><td>Mengambil keputusan</td><td><code>=IF(C2&gt;=75,"Lulus","Remidi")</code></td></tr>
</table></div>
<h3>Membaca IF</h3>
<pre><code>=IF(syarat, hasil_jika_benar, hasil_jika_salah)</code></pre>
<div class="example">
  <p><strong>Contoh kasus.</strong> Nilai siswa ada di kolom C. Siswa lulus jika nilai minimal 75.</p>
  <p><code>=IF(C2&gt;=75,"Lulus","Remidi")</code> menghasilkan "Lulus" untuk nilai 75 ke atas, selain itu "Remidi". Salin ke bawah untuk semua baris.</p>
</div>
<p>Teks di dalam rumus harus diapit tanda kutip ganda. Angka tidak perlu.</p>`,
      quiz: [
        { q: "Fungsi untuk menjumlahkan isi sel B2 sampai B10 adalah...", options: ["=COUNT(B2:B10)", "=SUM(B2:B10)", "=AVERAGE(B2:B10)", "=IF(B2:B10)"], answer: 1, why: "SUM menjumlahkan semua angka dalam rentang." },
        { q: "COUNT menghitung...", options: ["Semua sel yang berisi teks", "Sel yang berisi angka", "Jumlah total isi sel", "Rata-rata sel"], answer: 1, why: "COUNT hanya menghitung banyaknya sel berisi angka. Untuk sel berisi teks dipakai COUNTA." },
        { q: "=IF(C2>=75,\"Lulus\",\"Remidi\") dengan C2 berisi 80 menghasilkan...", options: ["Remidi", "Lulus", "80", "Error"], answer: 1, why: "80 memenuhi syarat >= 75, jadi hasil bagian 'jika benar' yang tampil: Lulus." }
      ]
    },
    {
      id: "lookup",
      title: "Lookup: XLOOKUP dan VLOOKUP",
      minutes: 9,
      premium: true,
      teaser: "Mengambil data dari tabel lain berdasarkan kode, misalnya mencari nama barang dan harga dari kode produk.",
      html: `
<p>Lookup dipakai untuk mengambil data dari tabel referensi berdasarkan satu kunci, misalnya kode barang.</p>
<h3>VLOOKUP</h3>
<pre><code>=VLOOKUP(kunci, tabel, nomor_kolom, FALSE)</code></pre>
<ul>
  <li><code>kunci</code>: nilai yang dicari, harus ada di kolom pertama tabel.</li>
  <li><code>nomor_kolom</code>: urutan kolom hasil, dihitung dari kolom pertama tabel.</li>
  <li><code>FALSE</code>: mencari yang persis sama. Hampir selalu ini yang kamu butuhkan.</li>
</ul>
<div class="example">
  <p><strong>Contoh.</strong> Tabel produk di sheet <code>Produk</code> kolom A sampai C (kode, nama, harga). Untuk mengambil harga dari kode di A2:</p>
  <p><code>=VLOOKUP(A2,Produk!$A:$C,3,FALSE)</code></p>
</div>
<h3>XLOOKUP</h3>
<pre><code>=XLOOKUP(kunci, kolom_cari, kolom_hasil, "Tidak ada")</code></pre>
<p>XLOOKUP (Excel 2021 dan Microsoft 365) tidak bergantung pada nomor kolom, bisa mengambil hasil dari kolom di kiri kunci, dan punya argumen bawaan jika data tidak ditemukan.</p>
<pre><code>=XLOOKUP(A2,Produk!A:A,Produk!C:C,"Tidak ada")</code></pre>`,
      quiz: [
        { q: "Argumen FALSE di akhir VLOOKUP berarti...", options: ["Mencari nilai yang mendekati", "Mencari nilai yang persis sama", "Mengabaikan kolom", "Menghapus data"], answer: 1, why: "FALSE (atau 0) membuat VLOOKUP hanya menerima kecocokan persis." },
        { q: "Pada =VLOOKUP(A2,Produk!$A:$C,3,FALSE), angka 3 menunjuk...", options: ["Baris ketiga", "Kolom ketiga dari tabel", "Tiga hasil sekaligus", "Kolom C di sheet aktif"], answer: 1, why: "Angka tersebut adalah nomor kolom hasil yang dihitung dari kolom pertama tabel." },
        { q: "Kelebihan XLOOKUP dibanding VLOOKUP adalah...", options: ["Bisa mengambil hasil dari kolom di kiri kunci", "Hanya berjalan di Excel lama", "Tidak butuh kunci", "Otomatis membuat grafik"], answer: 0, why: "XLOOKUP memisahkan kolom pencarian dan kolom hasil, sehingga arah kolom tidak terbatas." }
      ]
    },
    {
      id: "rekap-bersyarat",
      title: "Rekap bersyarat: SUMIFS dan COUNTIFS",
      minutes: 9,
      premium: true,
      teaser: "Menjumlahkan dan menghitung data berdasarkan satu atau lebih syarat, misalnya penjualan per kota per kategori.",
      html: `
<p>Laporan kantor hampir selalu menanyakan hal seperti "berapa total penjualan di Jakarta untuk kategori Elektronik?". Jawabannya ada di SUMIFS.</p>
<pre><code>=SUMIFS(rentang_jumlah, rentang_syarat1, syarat1, rentang_syarat2, syarat2)</code></pre>
<p>Perhatikan urutannya: <strong>rentang yang dijumlahkan ditulis lebih dulu</strong>, baru pasangan rentang syarat dan syaratnya.</p>
<div class="example">
  <p><strong>Contoh.</strong> Kolom B = kota, C = kategori, D = nilai penjualan.</p>
  <p><code>=SUMIFS(D:D,B:B,"Jakarta",C:C,"Elektronik")</code></p>
  <p>Hasilnya total kolom D untuk baris yang kotanya Jakarta <em>dan</em> kategorinya Elektronik.</p>
</div>
<h3>COUNTIFS</h3>
<p>COUNTIFS menghitung banyak baris yang memenuhi syarat, tanpa rentang jumlah:</p>
<pre><code>=COUNTIFS(B:B,"Jakarta",C:C,"Elektronik")</code></pre>
<p>Syarat bisa berupa sel, misalnya <code>F1</code>, sehingga rumus ikut berubah ketika isi F1 diganti. Untuk syarat angka dipakai tanda kutip, misalnya <code>"&gt;1000000"</code>.</p>`,
      quiz: [
        { q: "Pada SUMIFS, argumen pertama adalah...", options: ["Rentang syarat pertama", "Rentang angka yang akan dijumlahkan", "Syarat pertama", "Nama sheet"], answer: 1, why: "SUMIFS menulis rentang jumlah lebih dulu, baru pasangan rentang syarat dan syarat." },
        { q: "COUNTIFS dipakai untuk...", options: ["Menjumlahkan nilai bersyarat", "Menghitung banyak baris yang memenuhi syarat", "Mengurutkan data", "Mengambil data dari tabel lain"], answer: 1, why: "COUNTIFS menghitung jumlah baris yang cocok dengan satu atau beberapa syarat." },
        { q: "=SUMIFS(D:D,B:B,\"Jakarta\",C:C,\"Elektronik\") menghasilkan...", options: ["Jumlah D untuk baris Jakarta atau Elektronik", "Jumlah D untuk baris yang kotanya Jakarta dan kategorinya Elektronik", "Banyak baris Jakarta", "Rata-rata D"], answer: 1, why: "Semua syarat dalam SUMIFS harus terpenuhi sekaligus." }
      ]
    },
    {
      id: "pivottable",
      title: "PivotTable untuk laporan cepat",
      minutes: 10,
      premium: true,
      teaser: "PivotTable merangkum ribuan baris data menjadi laporan ringkas hanya dengan menyeret kolom.",
      html: `
<p>PivotTable merangkum data besar tanpa menulis rumus. Pivot cocok untuk pertanyaan seperti total penjualan per bulan, per cabang, atau per produk.</p>
<h3>Siapkan data dulu</h3>
<ul>
  <li>Satu baris judul di atas, tiap kolom punya nama yang jelas.</li>
  <li>Tidak ada baris atau kolom kosong di tengah data.</li>
  <li>Satu baris mewakili satu transaksi, dan satu kolom berisi satu jenis informasi.</li>
</ul>
<h3>Membuat PivotTable</h3>
<ol>
  <li>Klik satu sel di dalam data.</li>
  <li>Pilih <strong>Insert &gt; PivotTable</strong>, lalu OK.</li>
  <li>Seret kolom ke empat area: <strong>Rows</strong> (baris), <strong>Columns</strong> (kolom), <strong>Values</strong> (angka yang dihitung), <strong>Filters</strong> (penyaring).</li>
</ol>
<div class="example">
  <p><strong>Contoh.</strong> Seret <em>Cabang</em> ke Rows dan <em>Nilai Penjualan</em> ke Values. Hasilnya total penjualan per cabang. Seret <em>Bulan</em> ke Columns untuk melihat perbandingan antarbulan.</p>
</div>
<p>PivotTable tidak otomatis ikut berubah ketika data sumber berubah. Klik kanan pada pivot lalu pilih <strong>Refresh</strong>, atau tekan <code>Alt+F5</code>.</p>`,
      quiz: [
        { q: "Area PivotTable tempat kolom angka yang dijumlahkan diletakkan adalah...", options: ["Rows", "Columns", "Values", "Filters"], answer: 2, why: "Area Values berisi angka yang dihitung, misalnya jumlah atau rata-rata." },
        { q: "Data sumber berubah. Agar PivotTable ikut berubah, kamu harus...", options: ["Menghapus pivot", "Melakukan Refresh", "Mengganti judul kolom", "Menyimpan sebagai PDF"], answer: 1, why: "PivotTable perlu di-refresh agar membaca data terbaru." },
        { q: "Data yang cocok untuk PivotTable adalah...", options: ["Ada baris kosong di tengah", "Satu baris judul, tanpa baris kosong, satu baris per transaksi", "Judul kolom di dua baris", "Beberapa tabel digabung dalam satu sel"], answer: 1, why: "Pivot butuh data tabel yang rapi: satu baris judul, tanpa baris kosong, dan satu baris per transaksi." }
      ]
    }
  ]
};
