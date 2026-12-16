# Standarisasi Coding — Tugas Pengujian & Integrasi

## 📋 Deskripsi

Project latihan penerapan standar pengujian (AAA, FIRST) dan integrasi kode (GitHub Actions CI) pada modul `ShoppingCart` dan `User`.

## 🛠️ Teknologi

- Node.js (v20 CI / v22 lokal)
- Jest (testing & coverage)
- ESLint (linting)
- Prettier (formatting)
- GitHub Actions (CI)

## 🚀 Cara Menjalankan

```bash
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
```

## 📊 Coverage

![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)

## 📁 Struktur

```text
src/       -> source code (User.js, ShoppingCart.js)
tests/     -> unit test (User.test.js, ShoppingCart.test.js)
.github/   -> CI workflow (.github/workflows/ci.yml)
```

## 👤 Author

- Nama: Febri Dwi Hardiyono
- NIM: E41251208
- Kelas: Golongan D

## 📝 Catatan

- Semua test mengikuti struktur AAA (`Arrange`, `Act`, `Assert`)
- Penamaan test: `should [behavior] when [condition]`
- Coverage target: 80%+ (tercapai: 100%)
