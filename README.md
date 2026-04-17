# Dashboard Keuangan Personal

Fondasi awal untuk website dashboard keuangan mandiri atau personal berbasis Vue 3 + Vite.

## Struktur awal

```text
src/
├── components/       # Komponen UI reusable
├── constants/        # Konstanta aplikasi seperti menu navigasi
├── data/             # Mock data sementara untuk pengembangan awal
├── layouts/          # Kerangka halaman utama
├── utils/            # Helper format dan utilitas kecil
├── views/            # Halaman atau screen utama
├── App.vue           # Root app
├── main.js           # Entry point Vue
└── style.css         # Styling global dashboard
```

## Hal yang sudah disiapkan

- Layout dashboard dengan sidebar dan area konten utama.
- Halaman overview untuk ringkasan saldo, pemasukan, pengeluaran, target, dan transaksi.
- Data mock awal yang bisa langsung diganti ke API atau state management.
- Helper format mata uang rupiah.

## Langkah lanjut yang cocok

- Tambahkan Vue Router untuk memisahkan halaman Dashboard, Transaksi, Anggaran, dan Target.
- Tambahkan state management seperti Pinia saat data mulai dinamis.
- Sambungkan form input transaksi, filter tanggal, dan sumber data backend.

## Menjalankan project

```bash
npm run dev
```
