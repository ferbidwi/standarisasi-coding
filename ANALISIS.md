# Analisis Kasus: Tim dengan 15 Developer

## 1. Identifikasi Masalah

Berdasarkan skenario kondisi tim pengembangan saat ini:

- 15 developer melakukan commit langsung ke branch `main`
- Belum tersedia pipeline CI/CD otomatis
- Test coverage masih sangat rendah (25%)
- Terjadi bug production setiap minggu

### Masalah Utama

| #   | Masalah                                       | Dampak                                                                                              |
| --- | --------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 1   | Tidak ada branch strategy & proteksi `main`   | Konflik merge sering terjadi dan branch `main` kerap rusak (_broken build_)                         |
| 2   | Tidak ada proses _code review_ (Pull Request) | Kode berkualitas rendah atau tidak standar langsung masuk ke produksi                               |
| 3   | Tidak ada pipeline CI/CD otomatis             | Bug sintaks, regresi, dan kegagalan build baru terdeteksi setelah rilis ke production               |
| 4   | Test coverage rendah (25%)                    | Perubahan pada satu modul berisiko merusak modul lain tanpa terdeteksi (_silent regression_)        |
| 5   | Tidak ada _quality gate_                      | Tidak terdapat standar minimum kualitas (linting, formatting, coverage threshold) sebelum integrasi |

### Akar Masalah

**Kurangnya standarisasi proses integrasi kode** — seluruh 15 developer bekerja tanpa kontrak kerja sama yang terstruktur mengenai bagaimana perubahan kode diverifikasi, direview, dan digabungkan ke branch utama.

---

## 2. Standar yang Harus Diterapkan Pertama

Penerapan standar dilakukan secara bertahap agar tim dapat beradaptasi tanpa menghentikan produktivitas pengiriman fitur:

### Prioritas 1 (Minggu 1–2): Branch Protection + Code Review

- **Alasan:** Menghentikan pendarahan (_stop the bleeding_). Tanpa pengamanan branch `main`, seluruh inisiatif kualitas lain tidak efektif karena kode bermasalah tetap dapat masuk langsung ke branch utama.
- **Aksi:** Aktifkan _branch protection rule_ pada `main` (larang direct push), terapkan alur Pull Request dari branch fitur, wajibkan minimal 1 _reviewer approval_, dan gunakan konvensi _Conventional Commits_.

### Prioritas 2 (Minggu 3–4): CI Sederhana

- **Alasan:** Memberikan _feedback loop_ dini secara otomatis terhadap kesalahan sintaks, format kode, maupun kegagalan unit test pada setiap Pull Request sebelum di-review manusia.
- **Aksi:** Pasang workflow GitHub Actions minimal yang menjalankan `npm ci`, `npm run lint`, `npm run format:check`, dan `npm test` pada setiap PR ke `main`.

### Prioritas 3 (Minggu 5–8): Naikkan Coverage Bertahap

- **Alasan:** Meningkatkan coverage dari 25% langsung ke 80% berisiko memicu resistensi tim dan menghambat rilis; kenaikan bertahap menjaga keseimbangan antara stabilitas dan kecepatan pengiriman fitur.
- **Aksi:** Tetapkan kewajiban unit test berstruktur AAA untuk setiap fitur/perbaikan bug baru serta target kenaikan coverage sebesar +10% setiap 2 minggu pada modul prioritas tinggi.

### Prioritas 4 (Minggu 9–12): Quality Gate + Continuous Delivery (CD)

- **Alasan:** Setelah budaya pengujian dan _code review_ terbentuk di tim, gerbang kualitas otomatis dapat dikunci penuh untuk mendukung rilis berulang ke _staging_.
- **Aksi:** Aktifkan _coverage threshold_ wajib di CI (minimal 70–80%), unggah artefak laporan coverage, dan otomatisasi _deployment_ ke lingkungan _staging_ setiap kali PR lolos ke `main`.

---

## 3. Roadmap 3 Bulan

### Bulan 1 — Fondasi

- [ ] Aktifkan _branch protection_ pada branch `main`
- [ ] Terapkan standar _Conventional Commits_ dan konvensi nama branch
- [ ] Wajibkan Pull Request dengan minimal 1 _reviewer_
- [ ] Siapkan pipeline CI dasar (`lint` + `format:check` + `test`)
- [ ] Sosialisasi dokumen panduan (`CONTRIBUTING.md`) kepada seluruh 15 developer

### Bulan 2 — Peningkatan

- [ ] Naikkan _test coverage_ global bertahap hingga mencapai 50%
- [ ] Wajibkan penulisan unit test (AAA) untuk setiap fitur baru dan _bugfix_
- [ ] Integrasikan pelaporan coverage otomatis (lcov artifact / Codecov) pada PR
- [ ] Terapkan _code review checklist_ standar untuk konsistensi review
- [ ] Refactor 5 modul bisnis paling kritis dengan perlindungan unit test

### Bulan 3 — Otomasi Penuh

- [ ] Tingkatkan _test coverage_ hingga mencapai target ≥70% (ideal ≥80%)
- [ ] Aktifkan _quality gate_ ketat (CI gagal otomatis jika lint error atau coverage di bawah ambang batas)
- [ ] Aktifkan _Continuous Delivery_ (CD) otomatis ke _staging_ setelah merge ke `main`
- [ ] Lengkapi dokumentasi standar pengujian dan integrasi tim
- [ ] Lakukan retrospektif dan evaluasi penurunan insiden bug production

---

## 4. Metrik Keberhasilan

| Metrik                          | Baseline Awal           | Target 3 Bulan |
| ------------------------------- | ----------------------- | -------------- |
| Test coverage                   | 25%                     | ≥70%           |
| Bug production / minggu         | ~5 insiden              | ≤1 insiden     |
| Waktu merge PR (_lead time_)    | Tidak terukur           | <1 hari        |
| Insiden _broken_ `main` / bulan | Sering (tidak tercatat) | 0 insiden      |
| Waktu respons _code review_     | Tidak ada proses PR     | <4 jam         |
