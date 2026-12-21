# Changelog

Semua perubahan penting pada aplikasi ini dicatat di file ini.
Format versi mengikuti [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

## Version 1.11.1
- Konstruksi Camp: panel **Insight** dihapus; di bawah Progres per Kategori & Kurva S langsung tampil Detail Item Pekerjaan.

## Version 1.11.0
- Fitur baru: tab **🏗️ Konstruksi Camp** untuk memantau progres konstruksi camp (Camp, Workshop, Rumah Genset, Rumah Fuel, Elektrikal, Toilet & Tempat Mandi, Kantin, serta kategori tambahan).
  - KPI progres keseluruhan (rata-rata tertimbang Σ bobot × % ÷ Σ bobot), laju progres & perkiraan selesai, progres minggu ini, jumlah item per status.
  - Progres per kategori, Kurva S harian / mingguan / bulanan (dihitung dari input harian), dan insight otomatis (ringkasan, kendala, saran) yang selalu dihitung ulang setiap ada perubahan.
  - Input Harian: isi % aktual dan kendala hanya untuk item yang berubah; hari tanpa laporan dianggap tidak ada aktivitas.
  - Kelola Item & Kategori: tambah/ubah/hapus item dan kategori tambahan, sinkronisasi bobot otomatis (rata per item / rata per kategori / bulatkan ke total 100).
  - Riwayat laporan per item (klik baris), bisa menghapus laporan yang salah input.
  - Export Excel dengan rumus (sheet Ringkasan, Status, Kontribusi, TOTAL ikut berubah saat "Aktual Terkini" diubah) dan Import Excel; perubahan Aktual Terkini di file otomatis menjadi laporan baru.
  - Export JPG tampilan Konstruksi Camp.
  - Data awal: Camp BLW2 dari laporan WA BPMS 17 Nov – 19 Des 2026.

## Version 1.10.2
- Perbaikan: sub-pit hole di sheet Hole_Cancel / LIST HOLE FINISHED / Redrill yang berbeda atau kosong dibanding Hole_Plan (mis. tertulis KRENE_3 padahal di plan KRENE-4) kini mengikuti sub-pit di Hole_Plan, sehingga Hole Cancel, Sisa Hole, dan % Completion per sub-pit benar (contoh KRENE_4: cancel 109 → 114, sisa hole 7 → 2). Hole yang disesuaikan ditampilkan sebagai peringatan di tab Hole Track dan ditandai "(di file: …)" di detail.
- Perbaikan: spasi di depan/belakang Hole ID (mis. "KRG1009 ") dibuang otomatis supaya tetap cocok antar sheet dan file.

## Version 1.10.1
- Perubahan: keterangan di kartu % Completion hanya menampilkan rumus "FINISH ÷ (PLAN − CANCEL)" tanpa angka pembaginya.

## Version 1.10.0
- Tambahan: filter TYPE otomatis di bar atas Overview (Semua Type / GCD / Staggered). Type ditentukan dari Hole ID: hole yang ada di list Hole Plan Staggered (diupload di tab Hole Track) = Staggered, sisanya mengikuti kolom Type di file OEE (GCD). Baris tanpa Hole ID (Travel, TMS, Standby, dll.) ikut Type hole yang sedang dikerjakan rig tsb. Semua isi Overview (KPI, Production per Rig, Trend, Problem, Downtime) ikut terfilter; Total Rig hanya menghitung rig yang mengerjakan Type itu pada tanggal laporan.
- Tambahan: panel "Rig per Type" di Overview — jumlah rig, daftar rig, meter, dan hole yang dikerjakan untuk GCD dan Staggered pada tanggal laporan; klik kartu untuk memfilter.

## Version 1.9.2
- Tambahan: hole yang sedang dibor (status In_progress terakhir di data OEE, belum Finish/Cancel, tidak stale > 3 hari) dipetakan ke sub-pit/project lewat Hole ID di Hole Plan — hole di list Staggered masuk ke project Staggered. Tampil sebagai keterangan "⛏️ X hole sedang dibor" di kartu Sisa Hole, kolom "Sedang Dibor" di tabel per sub-pit, status di detail Sisa Hole (rig, meter, mulai dibor; tampil paling atas), dan di Export Excel.

## Version 1.9.1
- Tambahan: filter "Sub-Pit / Project" di panel Hole Tracking Summary (Overview), termasuk project terpisah seperti "KRENE_4 Staggered". Filter ini tersinkron dengan filter Sub-Pit di tab Hole Track.

## Version 1.9.0
- Perubahan: rumus % Completion (Hole Track & Overview) = Hole Finish ÷ (Hole Plan − Hole Cancel) — hole yang dicancel tidak lagi dihitung sebagai pekerjaan yang harus diselesaikan. Rumus ditampilkan di kartu, judul kolom tabel per sub-pit, dan Export Excel.
- Tambahan: koordinat lengkap X, Y, Z untuk setiap Hole ID — kolom Z di tabel detail Plan/Finish/Sisa/Cancel, di semua Export Excel Hole Track, dan di popup titik peta.

## Version 1.8.0
- Tambahan: Daily Production Trend (Overview & Production) kini punya dua garis target dengan warna berbeda — "Target 24 m/Rig Running" (24 m × jumlah rig running, oranye-kuning) dan "Target Keseluruhan" (default 24 m × jumlah rig di lokasi, mis. 10 rig = 240 m, biru muda). Masing-masing bisa ditampilkan/disembunyikan lewat klik legend atau Settings, dan pilihannya tersimpan.
- Tambahan: Settings → Pengaturan Target → "Garis Target — Daily Production Trend": atur nilai Target Keseluruhan (atau kembali ke otomatis) dan centang tampil/sembunyi tiap garis.
- Perubahan: kartu Hole Finish dan Hole Cancel (Hole Track & Overview) menampilkan persentase di samping angka, mis. 103 (26.8%), dengan warna berbeda dan keterangan "% dari Total Drill Plan" di bawahnya.
- Tambahan: Export Excel di setiap fitur Hole Track — tabel per Sub-Pit, Hole Finish Harian, detail kartu Plan/Finish/Sisa/Cancel (semua baris), Hole Cancel & Finish Bentrok, data titik Peta — plus tombol "Export Semua (Excel)" yang menggabungkan semuanya dalam satu file.

## Version 1.7.0
- Tambahan: tabel "Lama Sample per Tahap (hari)" di bawah Sample Summary (Overview) dan di tab Sample — jumlah DPO, rata-rata, terlama, dan jumlah DPO yang lewat batas 9 hari per tahap. Lama dihitung dari kolom tanggal tiap tahap di Google Sheet (hari ini − tanggal masuk tahap); Sent to WBN menampilkan lead time Ready on field → Sent to WBN.
- Tambahan: klik kartu/baris status di Overview menampilkan daftar DPO beserta Hole ID dan lama hari langsung di panel (urut dari yang paling lama), dengan tombol ke tab Sample.
- Tambahan: batas lama sample 9 hari — lebih dari 9 hari berwarna merah (tabel umur, kartu Sample, baris & Hole ID di Detail DPO). Detail DPO di tab Sample mendapat kolom "Lama di Tahap (hari)" (ikut di Export Excel).
- Perubahan: garis target Daily Production Trend (Overview & Production) = 24 m × jumlah rig running hari itu; titik hijau bila tercapai, merah bila di bawah target, abu-abu bila tidak ada rig running. Tooltip menampilkan rincian target.
- Catatan: setelah update, klik sekali 🔄 Refresh Google Sheet di tab Sample agar tanggal per tahap tersimpan.

## Version 1.6.0
- Perubahan: urutan Overview disusun ulang — bagian HARIAN (Production per Rig, Problem Distribution, Top Problem, AI Daily Insight) di atas, lalu Progres Hole/Sample/Trend, dan bagian 7 HARI TERAKHIR (Activity Composition, Downtime, Drilling Status) di bawah.
- Tambahan: persentase Hole Cancel terhadap Drill Plan di kartu Hole Cancel (tab Hole Track & Overview) dan kolom "% Cancel" di tabel per sub-pit.
- Tambahan: jumlah rig running per hari (rig dengan meter > 0) tampil sebagai batang di grafik Daily Production Trend (Overview & Production).
- Tambahan: upload file Hole Plan project terpisah (mis. Holeplan_Staggered_KRENE4) di tab Hole Track — plan-nya menjadi sub-pit sendiri ("KRENE_4 Staggered"), dan hole Finish/Tracking/Cancel yang Hole ID-nya ada di plan tersebut otomatis masuk ke project itu. Plan disimpan dan dipakai lagi untuk upload berikutnya.

## Version 1.5.0
- Tambahan: file Tracking Hole Finish harian sekarang menambal file Hole Finish lengkap (LIST HOLE FINISHED + Hole_Plan + Hole_Cancel) yang hanya dikirim BPMS tiap Rabu & Jumat — hole yang belum tercatat di file lengkap ditambahkan sebagai Finish, lengkap dengan sub-pit & koordinat dari Hole_Plan. Upload file lengkap berikutnya otomatis menjadi data dasar baru.
- Tambahan: file Hole Finish yang diupload disimpan di aplikasi dan dimuat lagi saat aplikasi dibuka, jadi file lengkap hari Rabu/Jumat tetap ada di hari lain. Tombol "Hapus Data Tersimpan" untuk menghapusnya.
- Tambahan: panel "Hole Finish Harian" di tab Hole Track — jumlah hole, meter & rig per hari untuk 7 hari terakhir, termasuk berapa yang berasal dari file Tracking. Hole dari Tracking juga ditandai "(tracking)" di detail Hole Finish.

## Version 1.4.2
- Perbaikan: sub-pit yang ditulis dengan beberapa cara di file Hole Finish (mis. "KRENE-4" dan "KRENE_4") sekarang tampil dengan satu label bergaris bawah ("KRENE_4"), seragam dengan sub-pit lain dan penamaan di data OEE/Sample.

## Version 1.4.1
- Perbaikan: file Hole Finish BPMS lengkap (LIST HOLE FINISHED / Hole_Plan / Hole_Cancel) — penulisan sub-pit yang berbeda antar sheet (mis. "KRENE-4" vs "KRENE_4") sekarang disatukan, sehingga Hole Cancel masuk ke sub-pit yang benar dan Sisa Hole tidak terhitung kebesaran.
- Perbaikan: Rig ID seperti "BPMS-1" / "BPMS - 05" disamakan ke format OEE ("BPMS-01" / "BPMS-05"), sehingga cross-check Hole Finish per Rig hanya menandai rig yang memang berbeda.
- Perbaikan: upload file Excel yang sheet-nya terdaftar sampai ~1 juta baris (padahal datanya hanya ribuan) tidak lagi membuat aplikasi tersendat beberapa detik.

## Version 1.4.0
- Tambahan: tab Hole Track bisa menyimpan file detail hole GGM dan BPMS sekaligus. Kontraktor tiap file dikenali otomatis dari isinya (kolom kontraktor / awalan Rig ID), dengan nama file sebagai cadangan; upload ulang file kontraktor yang sama menggantikan yang lama.
- Tambahan: data Hole Track yang tampil otomatis mengikuti Contractor di file OEE (OEE GGM → hole GGM, OEE BPMS → hole BPMS), termasuk cross-check Hole Finish per Rig dan ringkasan di Overview. Memilih kontraktor manual di Filter Kontraktor tetap dihormati sampai file OEE baru diupload.

## Version 1.3.1
- Tambahan: tab Hole Track bisa membaca file Hole Finish format BPMS (sheet "Tracking Hole Finish") — sebelumnya file ini salah terbaca sebagai format ringkasan "TRACKING" lama.
- Rig ID di file Hole Finish BPMS yang ditulis angka saja ("1", "15") otomatis disamakan ke format OEE ("BPMS-01", "BPMS-15"), supaya cross-check Hole Finish per Rig tidak menandai semua hole sebagai "Rig tidak cocok". Kolom Deposit dipakai sebagai pengelompokan karena file BPMS tidak punya kolom sub-pit.
- Untuk file yang hanya berisi daftar Hole Finish (tanpa Plan/Cancel), kartu Drill Plan, Sisa Hole, Hole Cancel & % Completion menampilkan "-" alih-alih 0 / 0%. Detail Hole Finish juga menampilkan Total Sample & Recovery (%) bila tersedia.

## Version 1.3.0
- Tambahan: sumber data sample BPMS (Google Sheet "WBN Sample Tracking") di tab Sample — tombol 🔄 Refresh Google Sheet sekarang menarik data GGM dan BPMS sekaligus lalu menggabungkannya. Panel ⚙️ Sumber berisi satu baris per kontraktor (plus link ke Looker Studio BPMS).
- Tambahan: filter Kontraktor di tab Sample, dan kolom Kontraktor di tabel Detail Sample Tracking, drilldown DPO, serta export Excel-nya.
- Tambahan: data sample otomatis mengikuti Contractor di file OEE yang diupload (OEE GGM → sample GGM, OEE BPMS → sample BPMS); memilih filter manual tetap dihormati sampai file OEE baru diupload.
- Perbaikan: DPO dihitung unik per kontraktor, jadi nomor DPO yang sama di GGM & BPMS tidak tergabung. Kalau salah satu sheet gagal ditarik, data terakhirnya dari cache tetap tampil.

## Version 1.2.1
- Perbaikan: Rig Position sekarang menggabungkan sheet snapshot ("POSITION") dengan sheet log bertanggal per-kontraktor (mis. "GGM") — data bertanggal yang usianya maksimal 7 hari dari tanggal terbaru akan menggantikan posisi di snapshot untuk Rig yang sama; Rig dengan data lebih dari 7 hari otomatis disembunyikan dari peta dan dilaporkan di pesan status.

## Version 1.2.0
- Tambahan: upload file Rig Position (.xlsx) di tab Hole Track — posisi tiap Rig sekarang tampil sebagai titik di Peta Persebaran Hole, lengkap dengan sub-pit/status/tanggal update kalau tersedia di file sumbernya.

## Version 1.1.4
- Perbaikan: banner "Update tersedia" tertutup sebagian oleh title bar custom aplikasi (cuma kelihatan sedikit di bagian bawahnya) — sekarang tampil penuh di bawah title bar.

## Version 1.1.3
- Perbaikan: teks "Memeriksa pembaruan..." di panel Settings tidak pernah berubah lagi setelah pengecekan selesai — sekarang ikut update sesuai hasil sebenarnya (sudah versi terbaru / update tersedia / gagal, dsb), plus notifikasi kalau GitHub lambat merespons.

## Version 1.1.2
- Perbaikan: kalau ada sheet Excel yang gagal diparsing (misalnya karena rumus yang terlalu banyak/korup), sekarang muncul pesan error yang jelas & actionable, bukan macet tanpa penjelasan.
- Tambahan: peringatan di awal kalau file yang diupload berukuran besar (>15 MB), supaya proses yang lama tidak disangka macet.

## Version 1.1.1
- Perbaikan: upload file Excel besar (multi-tahun/multi-kontraktor) bisa membuat aplikasi "tidak merespons" — proses parsing sekarang dipindah ke background thread supaya jendela aplikasi tetap responsif.

## Version 1.1.0
- Tambahan: panel "Hole Finish per Rig" di tab Hole Track — cross-check Hole ID berstatus Finish antara data OEE harian dan file Hole Finish (LIST HOLE FINISHED), dengan tanda kalau ada Rig/status yang tidak cocok antara kedua sumber.

## Version 1.0.0
- Rilis awal aplikasi desktop Drilling Dashboard (migrasi dari `DASHBOARD.html`).
- Dashboard OEE Drilling berjalan sebagai aplikasi Windows mandiri (tidak perlu browser).
- Sistem versioning, update checker (GitHub Releases), dan notifikasi update.
- Export/Import backup data pengguna, auto-backup sebelum update.
- Installer Windows (.exe) dan versi portable.
