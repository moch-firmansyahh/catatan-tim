# Catatan Tim (Team Notes)

Aplikasi SaaS sederhana untuk mencatat informasi tim, dibuat sebagai implementasi **Soal 4 Tugas-13** mata kuliah **CAK3EAB3 Komputasi Awan dan Terdistribusi** (Fakultas Informatika, Universitas Telkom). Fokus utama project ini adalah membuktikan penerapan tiga prinsip dari **Twelve-Factor App Methodology**: **Codebase**, **Dependencies**, dan **Config (Development Configuration)**.

## Fitur Aplikasi

- Menampilkan daftar catatan tim.
- Menambah catatan baru (judul dan isi) dengan validasi input.
- Menghapus catatan berdasarkan ID.
- Menampilkan nama aplikasi (`APP_NAME`) dan environment aktif (`development` atau `production`) yang dibaca langsung dari konfigurasi environment.

## Tech Stack

- **Back-end**: Node.js (>= 20 LTS), TypeScript, Express, `dotenv`, `cors`, `tsx`, penyimpanan in-memory dengan lapisan repository.
- **Front-end**: Next.js (App Router), TypeScript, Tailwind CSS.
- **Package Manager**: npm dengan `package-lock.json`.

## Prasyarat

- Node.js versi 20.0.0 atau lebih baru.
- npm (terpasang otomatis bersama Node.js).
- Git.

## Cara Menjalankan (Mode Development)

1. Clone repository dan masuk ke foldernya:

```bash
git clone <URL_GITHUB_REPO>
cd catatan-tim
```

2. Jalankan back-end (salin `.env.example` menjadi `.env`, install dependency, lalu jalankan):

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

*(Pada Windows PowerShell, gunakan `Copy-Item .env.example .env` sebagai pengganti `cp`.)*

3. Buka terminal baru lalu jalankan front-end (salin `.env.example` menjadi `.env.local`, install dependency, lalu jalankan):

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

*(Pada Windows PowerShell, gunakan `Copy-Item .env.example .env.local`.)*

4. Buka browser dan akses `http://localhost:3000`.

## Cara Menjalankan (Mode Production)

Codebase yang sama dapat dijalankan pada environment production tanpa mengubah kode sumber, cukup dengan mengubah konfigurasi environment.

### Back-end

Ubah nilai pada `backend/.env` (misalnya `NODE_ENV=production`, `PORT=4000`, `APP_NAME=Catatan Tim Production`), lalu jalankan:

```bash
cd backend
npm run build
npm run start
```

### Front-end

Ubah nilai pada `frontend/.env.local` (misalnya `NEXT_PUBLIC_APP_ENV=production` dan `NEXT_PUBLIC_API_URL` sesuai alamat back-end), lalu jalankan:

```bash
cd frontend
npm run build
npm run start
```

## Variabel Environment

### Back-end (`backend/.env`)

Salin dari `backend/.env.example`.

| Variabel | Wajib | Default | Fungsi | Contoh Nilai |
| --- | --- | --- | --- | --- |
| `NODE_ENV` | Tidak | `development` | Environment aktif (`development`, `production`, atau `test`) | `development` |
| `PORT` | Tidak | `4000` | Port tempat server Express berjalan (1 sampai 65535) | `4000` |
| `APP_NAME` | Ya | - | Nama aplikasi yang ditampilkan di respons API dan UI | `Catatan Tim` |
| `CORS_ORIGIN` | Ya | - | Origin front-end yang diizinkan mengakses API | `http://localhost:3000` |
| `MAX_NOTES` | Tidak | `50` | Batas maksimum jumlah catatan yang dapat disimpan | `50` |

### Front-end (`frontend/.env.local`)

Salin dari `frontend/.env.example`.

| Variabel | Wajib | Default | Fungsi | Contoh Nilai |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Ya | - | Alamat base URL API back-end | `http://localhost:4000` |
| `NEXT_PUBLIC_APP_ENV` | Tidak | `development` | Label environment aktif pada tampilan front-end | `development` |

## Daftar Endpoint API

| Method | Path | Deskripsi | Status Sukses |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Cek status server, nama aplikasi, dan environment aktif | `200 OK` |
| `GET` | `/api/notes` | Mengambil semua catatan | `200 OK` |
| `POST` | `/api/notes` | Menambah catatan baru (`title`, `content`) | `201 Created` |
| `DELETE` | `/api/notes/:id` | Menghapus catatan berdasarkan ID | `204 No Content` |

## Dokumentasi Tambahan

Penjelasan lengkap pemetaan prinsip Twelve-Factor App dan skenario verifikasi tersedia di [docs/PENERAPAN_12FACTOR.md](docs/PENERAPAN_12FACTOR.md).
