# Coffin: Velvet Silence

<p align="center">
  <strong>2D Gothic Psychological Horror RPG</strong><br/>
  <em>Suster Mira baru tiba di Biara St. Clara — tapi setiap lonceng pukul enam pagi membawa retakan baru pada ingatannya.</em>
</p>

<p align="center">
  <a href="https://yourkhun.github.io/coffin-velvet-silence-play/">
    <img src="https://img.shields.io/badge/%E2%96%B6%20MAIN%20SEKARANG%20DI%20BROWSER-Klik%20Langsung%20Main-8F2E32?style=for-the-badge" alt="Main Sekarang di Browser" />
  </a>
  <a href="https://github.com/YourKhun/coffin-velvet-silence-play/releases/latest">
    <img src="https://img.shields.io/badge/DOWNLOAD%20WINDOWS%20(.ZIP)-Release%20Terbaru-C9A46B?style=for-the-badge" alt="Download Windows" />
  </a>
</p>

---

## Cara Main Langsung (1 Klik!)

- **Browser (PC / Android / iOS — Tanpa Install):**  
  Klik tombol **MAIN SEKARANG DI BROWSER** di atas atau buka:  
  **https://yourkhun.github.io/coffin-velvet-silence-play/**
- **Windows Desktop (Offline):**  
  Buka [**Releases Terbaru**](https://github.com/YourKhun/coffin-velvet-silence-play/releases/latest) → unduh **`Coffin-Velvet-Silence-Windows.zip`** → ekstrak → jalankan **`CoffinVelvetSilence.exe`**.
- **Bahasa:** Default **Bahasa Indonesia**, bisa diganti langsung ke **English** kapan saja di menu **Pengaturan (`Esc`) → Bahasa**.
- **Audio:** Nyalakan suara / gunakan headphone untuk merasakan ambience per ruangan serta efek api dan air berbasis jarak.

---

## Tangkapan Layar (v3.0)

| HUD Gothic & Action Pill | Pengaturan (5 Tab & Slider Audio) |
| :---: | :---: |
| ![HUD Gothic](screenshots/hud.png) | ![Pengaturan](screenshots/settings.png) |

| Tas (Grid 3×3 Pixel-Art) | Jurnal Buku Kulit Antik |
| :---: | :---: |
| ![Tas 3x3](screenshots/bag.png) | ![Jurnal Buku](screenshots/journal.png) |

| Ruangan Baru: Kamar Mandi | Mode Mobile (Analog + TAP) |
| :---: | :---: |
| ![Kamar Mandi](screenshots/bathroom.png) | ![Mode Mobile](screenshots/mobile_hud.png) |

| Jurnal Mobile (Tombol ✕ & Tap Luar) | Tas Mobile (Tombol ✕ & Tutup) |
| :---: | :---: |
| ![Jurnal Mobile](screenshots/mobile_journal.png) | ![Tas Mobile](screenshots/mobile_bag.png) |

---

## Kontrol

| Aksi | Keyboard / Mouse | PlayStation | Xbox | Mobile (Android / iOS) |
| :--- | :--- | :---: | :---: | :--- |
| Bergerak | `WASD` / Panah | Analog Kiri / D-Pad | Analog Kiri / D-Pad | Analog Virtual Kiri |
| Interaksi / Lanjut | `E` / `Enter` / `Space` / Klik | `✕` | `A` | Tombol `TAP` / Tap Dialog |
| Jurnal Buku | `Tab` / `J` | `△` | `Y` | Tombol `Jurnal` |
| Tas (Grid 3×3) | `I` | `□` | `X` | Tombol `[I] Tas` |
| Pengaturan / Kembali | `Esc` | `○` | `B` | Tombol `Esc` |

> *Catatan: Layout tombol (`Auto`, `PlayStation`, `Xbox`, `Mobile`, `Keyboard`) bisa diubah manual lewat **`Esc` → Controller**.*

---

## Daftar Update & Changelog

### v3.3.1 — Perbaikan Pergerakan Mulut Portrait & Kalibrasi Kedipan Mata
- **Fix bug mulut di dagu:** Posisi animasi mulut pada shader portrait (`portrait_live.gdshader`) kini dikalibrasi tepat per karakter (`mira`, `emma`, `claire`, `rose`, `sofia`, `charlotte`) tanpa noda/bayangan abu-abu di dagu.
- **Animasi mulut & kedipan lebih rapi:** Bukaan mulut anime pixel-art bersih selaras suku kata (dan modulasi lembut untuk sprite bermulut terbuka Claire), wajah tetap kokoh saat bernapas, kelopak mata lebih rapat saat berkedip, serta poni kanan Rose tidak lagi ikut berkedip.
- **Perataan tepi portrait:** Posisi bust karakter pada `DialogueBox` menempel rapi di tepi bawah layar.

### v3.3 — Dialog Gothic Retak Kaca, Animasi Portrait Halus & Ikon PlayStation Vektor
- **Dialog Gothic Coffin baru:** Bingkai obsidian miring berborder ganda emas antik, nameplate merah anggur retak (`BICARA` / `NARASI`), sapuan darah & sulur duri hitam, retakan kaca *spiderweb* di kanan, serta pill aksi `[E] Lanjutkan` + emblem peti mati bersalib (bergeser dingin abu-slate pada Hari 5–7).
- **Animasi Ekspresi Portrait Halus:** Shader `portrait_live.gdshader` bergaya Live2D dengan pernapasan dada organik, ayunan kerudung, kedipan mata mulus, gerak mulut bicara selaras teks, tetesan keringat dingin (`tense`), pucat membeku (`blank`), glitch kromatik (`distorted`), dan masking tepi bust tanpa kotak persegi.
- **Ikon PlayStation Vektor:** Seluruh badge `X`, `△`, `□`, `○` digambar vektor berwarna asli di HUD, `PromptBadge`, `Pengaturan`, `Tas`, `Jurnal`, dan dialog (tanpa kode hex `25CB`/`2715`).
- **Audio Luar & Kamar Mandi Dihaluskan + Fix Tab Keyboard:** `wind_exterior.wav`, `ambience_bathroom.wav`, dan `well_water.wav` bebas noise hujan/desis; tab `Keyboard` di `Pengaturan` rapi tanpa keluar panel.

### v3.2.2 — Fix Respawn 3 Buku / Quest Live-Update & Audio Api/Air Realistis
- **Cegah respawn item & desync quest saat reload/update:** Semua item yang sudah diambil (termasuk 3 buku kosong & bahan sup Day 1) ditandai permanen dengan flag `picked_*` sehingga tidak muncul lagi setelah reload; progres quest tidak selesai prematur sebelum diserahkan ke panci/rak; dan save lama yang tidak konsisten otomatis diperbaiki (*self-heal*) saat dimuat.
- **Simpan otomatis sebelum reload update:** Tombol **Muat Ulang** pada banner update Web otomatis memanggil flush save (`window.__coffinFlushSave`) dan menunggu `IDBFS` selesai menulis sebelum memuat ulang halaman.
- **Audio api & air lebih realistis & jelas terdengar:** Regenerasi 3 loop seamless 8 detik (`fire_crackle.wav` bara kayu hangat, `sink_bluk.wav` tetesan Minnaert *"bluk/plop/plip"* + pantulan batu, `well_water.wav` gema sumur dalam) tanpa noise hujan/mesin bising.

### v3.2 — Cutscene CG Penuh, Cerita Hari 2–7, Audio Halus & Notifikasi Update
- **Notifikasi Update (Web & In-Game):** Browser otomatis mendeteksi rilis baru lewat `version.json` dan menampilkan banner gothic dengan tombol **Muat Ulang** (manual) dan **Nanti** tanpa pernah memaksa reload atau menghapus progres. Di dalam game juga muncul label versi dan konfirmasi `Progres tersimpan aman` setelah pembaruan.
- **6 Ilustrasi CG Penuh Nano Banana:** Cutscene prolog, gerbang kedatangan, perpisahan Charlotte (Hari 3), penghapusan Charlotte (Hari 4), retaknya buku save (Hari 5), dan Perjamuan Terakhir (Hari 7) dengan animasi sinematik.
- **Perluasan Cerita Hari 2–7 & Penyempurnaan Audio/Visual:** Dialog suster dan makan malam lebih kaya, suara api/wastafel/sumur dibuat lembut, jendela Hari 5–7 & progres HUD diperbaiki, kalender liturgi gereja antik, jurnal buku scrollable, ikon UI vektor, serta autosave checkpoint (`Saving…` → `Game saved`).

### v3.1 — Perbaikan Mobile & UI/UX Ramah Layar Sentuh
- **Fix bug Jurnal mobile tidak bisa ditutup:** Semua modal (**Jurnal Buku**, **Tas**, **Pengaturan**, **Buku Doa/Save**) kini bisa ditutup lewat tombol **`✕`** di pojok kanan atas, tombol tutup bawah yang ramah jempol, maupun **tap area gelap di luar panel**.
- **HUD & Kontrol Sentuh lebih bersih:** Tombol kanan atas di HP otomatis menjadi `Jurnal` / `Tas` / `Menu` yang lebih besar tanpa tanda `[Tab]`/`[I]`/`Esc`. *Action pill* bawah juga bisa langsung di-tap!
- **Analog Virtual & `TAP` lebih pintar:** Otomatis sembunyi saat Tas/Jurnal/Pengaturan terbuka, ukuran tombol `TAP` diperbesar (`62×62`) dan otomatis redup saat tidak ada objek di dekatmu.

### v3.0 — Gothic UI/UX Overhaul, Kamar Mandi, Audio Spasial & Dwibahasa (ID/EN)
- **Ornate Gothic HUD baru:** Ikon lilin berkedip, kartu judul `Hari X · Ruangan`, progress bar kirmizi pada tracker tugas, 3 berlian progres (`◇ ◇ ◇` → `◆ ◆ ◆`), tombol cepat `[Tab] Jurnal` / `[I] Tas` / `[Esc]`, dan *action pill* filigree bawah dengan ikon item dinamis.
- **Menu Pengaturan (`Esc`):** 5 tab (`Audio`, `Keyboard`, `Mouse`, `Controller`, `Bahasa`) dengan 4 slider volume real-time (`Master`, `Ambience Biara`, `Efek Suara`, `Dialog / Ketik`).
- **Tas Grid 3×3 (`I`):** 9 slot item bergaya pixel-art dengan preview besar, deskripsi dinamis, tombol `Periksa` & `Gunakan`, serta dukungan halaman.
- **Jurnal Buku Kulit Antik (`Tab`):** Buku terbuka lengkap dengan sudut kuningan, halaman perkamen, pita sutra merah darah, checklist harian, `Tujuan Sekarang`, sketsa tinta rosario, dan segel lilin merah.
- **Ruangan Baru — Kamar Mandi:** Terhubung dari Asrama Suster dengan cermin berembun, wastafel batu yang menetes, bak mandi beriak, lemari obat, dan *lore* berbeda di Hari 4+.
- **Audio Spasial & Ambience Per-Ruangan:** Suara api tungku/lilin dan aliran/tetesan air mengeras saat didekati dan mengecil saat menjauh. Ambience otomatis menyesuaikan ruangan (angin malam di luar & makam, gema kapel, derit kayu asrama, tetesan gema kamar mandi) + efek ketik dialog.
- **Dukungan Bahasa Indonesia / English:** Switch bahasa instan di menu Pengaturan.

### v2.0 — Slow-Burn Horror, Asrama Suster, Cutscene Emosional, Mobile & Gamepad
- Dukungan penuh **Mobile Touch** (analog virtual + tombol `TAP`) dan controller **PlayStation** / **Xbox**.
- **Asrama & 5 Kamar Suster** (`Emma`, `Claire`, `Rose`, `Sofia`, dan `Charlotte` yang berubah kosong di Hari 4+).
- **Jadwal NPC dinamis** antar ruangan mengikuti hari & progres quest.
- Progres **slow-burn Hari 2–6** (wajib selesaikan tugas, bicara ke semua suster, dan temukan petunjuk harian sebelum makan malam) + **5 cutscene emosional**.

### v1.1 — Kedatangan Taksi, Halaman Eksterior & Perbaikan Playtest
- Intro kedatangan naik taksi di depan gerbang besi biara (`ConventFront`), halaman belakang dengan sumur & `kunci_kuburan` (`ConventBackyard`), dan halaman makam terkunci dari luar (`Graveyard`).
- Kalender dinding di Lorong Utama, kilau bintang pada item yang dapat diperiksa, dan animasi masuk/keluar pintu yang halus.

### v1.0 — Cerita Inti Hari 1–7 & Epilog
- Prolog sampai Hari 7, cutscene makan malam terakhir 4-beat, epilog rumah sakit, efek shader dithering retro, 3 tampilan dinamis `TitleScreen`, dan mekanik `SaveLock`.

---

*Repositori ini hanya menyimpan build Web & Windows rilis publik. Source code pengembangan bersifat privat.*
