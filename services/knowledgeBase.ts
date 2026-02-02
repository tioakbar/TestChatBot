
export const materiPython = `
# Materi Dasar Python

## 1. Variabel dan Tipe Data
- **Variabel**: Tempat untuk menyimpan data. Contoh: \`nama = "Budi"\`, \`umur = 17\`
- **Tipe Data**:
  - **String**: Teks (contoh: "Halo Dunia").
  - **Integer**: Bilangan bulat (contoh: 10, -5).
  - **Float**: Bilangan desimal (contoh: 3.14).
  - **Boolean**: Benar atau Salah (\`True\` atau \`False\`).

## 2. Struktur Kontrol: Percabangan
- **if-elif-else**: Digunakan untuk membuat keputusan dalam kode.
\`\`\`python
nilai = 85
if nilai >= 80:
    print("Nilai A")
elif nilai >= 70:
    print("Nilai B")
else:
    print("Nilai C")
\`\`\`

## 3. Struktur Kontrol: Perulangan
- **for loop**: Mengulang blok kode untuk setiap item dalam urutan.
\`\`\`python
# Mencetak angka 0 sampai 4
for i in range(5):
    print(i)
\`\`\`
- **while loop**: Mengulang blok kode selama kondisi tertentu benar.
\`\`\`python
angka = 0
while angka < 5:
    print(angka)
    angka += 1
\`\`\`
`;

export const materiMachineLearning = `
# Pengenalan Machine Learning (ML)

## 1. Apa itu Machine Learning?
Machine Learning adalah cabang dari kecerdasan buatan (AI) yang memungkinkan sistem untuk belajar dan meningkatkan diri dari pengalaman (data) tanpa diprogram secara eksplisit.

## 2. Tipe Pembelajaran
- **Supervised Learning (Pembelajaran Terarah)**: Model belajar dari data yang sudah diberi label. Contoh: Memprediksi harga rumah berdasarkan data rumah sebelumnya yang sudah ada harganya.
- **Unsupervised Learning (Pembelajaran Tak Terarah)**: Model belajar dari data yang tidak memiliki label. Contoh: Mengelompokkan pelanggan berdasarkan perilaku pembelian mereka.

## 3. Contoh Algoritma: Regresi Linier
Regresi Linier adalah algoritma supervised learning yang digunakan untuk memprediksi nilai kontinu (misalnya, harga, suhu). Algoritma ini mencoba menemukan hubungan garis lurus antara variabel input dan output.
`;

export const rubrikPenilaian = `
# Rubrik Penilaian Proyek Coding

## 1. Kebenaran Kode (Bobot: 40%)
- **Sangat Baik**: Program berjalan tanpa error dan menghasilkan output yang benar untuk semua kasus uji.
- **Baik**: Program berjalan tetapi menghasilkan output yang salah untuk beberapa kasus uji minor.
- **Cukup**: Program berjalan tetapi menghasilkan output yang salah untuk kasus uji mayor.
- **Kurang**: Program tidak dapat berjalan atau mengalami error fatal.

## 2. Struktur & Keterbacaan Kode (Bobot: 30%)
- **Sangat Baik**: Kode terstruktur dengan baik, menggunakan fungsi/kelas secara efektif, nama variabel jelas, dan mudah dibaca.
- **Baik**: Kode cukup terstruktur, tetapi ada beberapa bagian yang bisa ditingkatkan keterbacaannya.
- **Cukup**: Kode sulit diikuti dan tidak terstruktur.
- **Kurang**: Kode sangat berantakan dan tidak dapat dipahami.

## 3. Dokumentasi (Bobot: 20%)
- **Sangat Baik**: Terdapat komentar yang jelas di bagian-bagian penting kode dan ada file README yang menjelaskan cara menjalankan program.
- **Baik**: Ada beberapa komentar, tetapi kurang lengkap.
- **Cukup**: Komentar sangat minim.
- **Kurang**: Tidak ada komentar sama sekali.

## 4. Efisiensi (Bobot: 10%)
- **Baik**: Menggunakan algoritma dan struktur data yang efisien.
- **Kurang**: Solusi tidak efisien dan memakan waktu/memori yang tidak perlu.
`;

export const jadwalPakTio = `
# Jadwal Mengajar dan Konsultasi Pak Tio

## Jadwal Mengajar
- **Senin**: 10:00 - 11:30 (Kelas XI - Python Lanjutan)
- **Selasa**: 08:00 - 09:30 (Kelas X - Dasar Python)
- **Rabu**: 13:00 - 14:30 (Kelas XII - Machine Learning)
- **Kamis**: 10:00 - 11:30 (Kelas X - Dasar Python)

## Jam Konsultasi Proyek (di Ruang Guru)
- **Selasa**: 13:00 - 15:00
- **Jumat**: 09:00 - 11:00

Harap membuat janji terlebih dahulu melalui email jika ingin berkonsultasi di luar jadwal tersebut.
`;
