# Tugas Mandiri - Standarisasi Koding

## Identitas

- Nama: Ahmad Fikri Habibi
- NIM: E41250541
- Mata Kuliah: Standarisasi Koding

## Deskripsi

Shopping Cart adalah aplikasi sederhana berbasis JavaScript untuk mengelola keranjang belanja.

## Fitur

1. Menambahkan produk ke keranjang.
2. Menambahkan jumlah produk.
3. Menggabungkan produk dengan ID yang sama.
4. Menghapus produk.
5. Menghitung subtotal belanja.
6. Menghitung total belanja dengan diskon dan pajak.
7. Menghitung jumlah seluruh produk.
8. Mengambil daftar produk.
9. Mengosongkan keranjang.
10. Memvalidasi data produk.

## Teknologi

- JavaScript
- Node.js
- Jest
- ESLint
- Prettier
- GitHub Actions

## Automasi CI/CD

### Pre-commit Hook

Proyek menggunakan Husky dan lint-staged untuk menjalankan pemeriksaan otomatis sebelum commit.

- Prettier: merapikan format kode.
- ESLint: memeriksa kualitas kode.
- Jest: menjalankan unit test.

### GitHub Actions

GitHub Actions menjalankan pemeriksaan otomatis ketika terjadi push ke branch `main` atau Pull Request menuju `main`.

Pemeriksaan meliputi:

- Unit test dan code coverage.
- ESLint.
- Prettier.

### Coverage Threshold

Batas minimum code coverage ditetapkan sebesar 80% untuk:

- Statements
- Branches
- Functions
- Lines

### Branch Protection

Branch `main` dilindungi menggunakan Branch Protection Rule dengan ketentuan:

- Perubahan harus melalui Pull Request.
- Status check `test` harus berhasil sebelum merge.

## Pengujian

Terdapat 20 unit test dengan pendekatan AAA:

- Arrange: menyiapkan data pengujian.
- Act: menjalankan fungsi yang diuji.
- Assert: memeriksa hasil pengujian.

### Hasil Pengujian

- Jumlah test: 20
- Test berhasil: 20
- Statement Coverage: 100%
- Branch Coverage: 93,93%
- Function Coverage: 100%
- Line Coverage: 100%
- ESLint: Lulus
- Prettier: Lulus
- GitHub Actions: Passing

## Cara Menjalankan

Instal dependensi:

```bash
npm install
```

Menjalankan unit test:

```bash
npm test
```

Menjalankan test coverage:

```bash
npm run test:coverage
```

Memeriksa kualitas kode:

```bash
npm run lint
```

Memeriksa format kode:

```bash
npm run format:check
```

## Struktur Folder

- `src/`: source code aplikasi.
- `tests/`: unit test.
- `.github/workflows/`: konfigurasi GitHub Actions.

## Repository

https://github.com/Pikri-Habibi/standarisasi-coding-w11
