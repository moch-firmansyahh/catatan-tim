# Penerapan Twelve-Factor App pada Aplikasi Catatan Tim

## 1. Ringkasan Project

**Catatan Tim** adalah aplikasi SaaS sederhana untuk membuat, melihat, dan menghapus catatan tim yang dibangun menggunakan Express + TypeScript pada sisi back-end dan Next.js (App Router) + TypeScript + Tailwind CSS pada sisi front-end. Project ini dirancang khusus untuk memenuhi Soal 4 Tugas-13 mata kuliah CAK3EAB3 Komputasi Awan dan Terdistribusi. Lingkup fitur dibuat ringkas dengan penyimpanan in-memory agar perhatian utama tertuju pada penerapan tiga prinsip Twelve-Factor App Methodology, yaitu **Codebase**, **Dependencies**, dan **Config (Development Configuration)**. Seluruh komponen tersusun dalam satu monorepo yang siap dijalankan pada environment development maupun production hanya dengan mengubah konfigurasi.

## 2. Pemetaan Prinsip ke Implementasi

| Prinsip | Apa yang diterapkan | File atau lokasi bukti | Cara memverifikasi |
| --- | --- | --- | --- |
| **Codebase** | Satu repository Git (monorepo) di root `catatan-tim/` dengan branch utama `main`, riwayat commit bertahap memakai format Conventional Commits, serta aturan `.gitignore` agar file build, `node_modules`, dan `.env` tidak ikut ter-commit. Satu codebase yang sama dipakai untuk environment development dan production. | `.gitignore`, `backend/.gitignore`, `frontend/.gitignore`, `README.md`, dan riwayat `git log` pada branch `main` | Jalankan `git status`, `git branch`, dan `git log --oneline`. Jalankan juga aplikasi dalam mode development (`npm run dev`) dan mode production (`npm run build && npm run start`) dari codebase yang sama tanpa mengubah kode. |
| **Dependencies** | Semua dependency dideklarasikan secara eksplisit pada `package.json`, dipisahkan antara `dependencies` dan `devDependencies`, versi dikunci melalui `package-lock.json`, serta dilengkapi field `engines` (`node >= 20.0.0`). Tidak ada paket global yang diwajibkan dan folder `node_modules` tidak masuk ke Git. | `backend/package.json`, `backend/package-lock.json`, `frontend/package.json`, `frontend/package-lock.json` | Clone repo di folder atau mesin baru, jalankan `npm install` lalu `npm run dev` di folder `backend` dan `frontend`. Pastikan tidak ada error kekurangan paket global. |
| **Config (Development Configuration)** | Seluruh konfigurasi yang berubah antar environment disimpan di environment variable (`.env` untuk back-end dan `.env.local` untuk front-end). Pembacaan `process.env` dipusatkan hanya di satu file per aplikasi dan dilengkapi validasi saat startup. Tidak ada URL, port, atau nilai konfigurasi yang di-hardcode di kode aplikasi. | `backend/.env.example`, `backend/src/config/env.ts`, `frontend/.env.example`, `frontend/src/lib/config.ts` | Ubah nilai `PORT` atau `APP_NAME` di `backend/.env`, lalu restart server; amati perubahan pada output terminal, respons `GET /api/health`, dan header halaman front-end. Uji juga dengan mengisi `PORT=abc` atau mengosongkan `APP_NAME` untuk melihat validasi startup menolak menjalankan server. |

## 3. Penjelasan Singkat per Prinsip

### a. Factor I: Codebase

**Mengapa penting untuk SaaS:**
Aplikasi SaaS biasanya memiliki banyak instance deployment (development lokal, staging, hingga production) yang dikelola oleh beberapa anggota tim. Jika kode terpecah menjadi banyak versi salinan yang tidak terlacak, perbaikan bug dan penambahan fitur menjadi tidak konsisten dan rawan konflik.

**Bagaimana project ini menerapkannya:**
Seluruh kode back-end, front-end, dan dokumentasi berada dalam satu repository Git di root `catatan-tim/` pada branch `main`. Perubahan dicatat secara bertahap dengan Conventional Commits, sementara file lokal seperti `node_modules`, hasil build (`dist`, `.next`), dan `.env` diabaikan melalui `.gitignore`. Codebase yang identik dapat dijalankan sebagai deployment development maupun production hanya dengan mengganti variabel konfigurasi.

### b. Factor II: Dependencies

**Mengapa penting untuk SaaS:**
Aplikasi SaaS harus dapat dibangun dan dijalankan secara konsisten di laptop developer, server CI/CD, maupun lingkungan cloud. Ketergantungan pada paket yang terpasang secara global atau versi library yang tidak terkunci sering menimbulkan masalah "berjalan di mesin saya, tetapi gagal di server".

**Bagaimana project ini menerapkannya:**
Baik `backend` maupun `frontend` mendeklarasikan seluruh pustaka secara eksplisit di `package.json`, memisahkan `dependencies` runtime dari `devDependencies`, menetapkan batas versi Node minimal melalui field `engines`, dan mengunci versi turunan melalui `package-lock.json`. Semua script dijalankan melalui `npm run` sehingga tidak bergantung pada instalasi global.

### c. Factor III: Config (Development Configuration)

**Mengapa penting untuk SaaS:**
Setiap lingkungan deployment membutuhkan konfigurasi berbeda, seperti port server, alamat API, aturan CORS, atau batas kapasitas. Menyimpan konfigurasi di dalam kode membuat aplikasi harus diubah ulang setiap pindah environment dan berisiko membocorkan kredensial ke repository Git.

**Bagaimana project ini menerapkannya:**
Konfigurasi dipisahkan sepenuhnya ke environment variable. Di back-end, `backend/src/config/env.ts` adalah satu-satunya file yang memanggil `dotenv.config()` dan membaca `process.env`, sekaligus memvalidasi tipe serta nilai setiap variabel saat server mulai berjalan. Di front-end, `frontend/src/lib/config.ts` adalah satu-satunya tempat membaca `NEXT_PUBLIC_API_URL` dan `NEXT_PUBLIC_APP_ENV`. Hanya file template `.env.example` yang masuk ke Git, sedangkan `.env` dan `.env.local` diabaikan.

## 4. Skenario Verifikasi untuk Penilai

### Skenario 1: Verifikasi Codebase dan Kebersihan Git

1. Buka terminal di root folder `catatan-tim/`.
2. Jalankan `git branch` dan pastikan branch aktif adalah `main`.
3. Jalankan `git log --oneline` dan pastikan terdapat minimal 8 commit yang terstruktur.
4. Jalankan `git ls-files` dan pastikan tidak ada folder `node_modules`, `dist`, `.next`, maupun file `.env` atau `.env.local` yang terlacak Git.

### Skenario 2: Verifikasi Dependencies dari Kondisi Bersih

1. Buka folder `backend`, salin `.env.example` menjadi `.env`, jalankan `npm install`, lalu jalankan `npm run dev`.
2. Buka terminal baru di folder `frontend`, salin `.env.example` menjadi `.env.local`, jalankan `npm install`, lalu jalankan `npm run dev`.
3. Pastikan kedua aplikasi berjalan tanpa perlu menginstall tool global apa pun.

### Skenario 3: Verifikasi Config dan Validasi Startup

1. Pada `backend/.env`, ubah `PORT=abc` lalu jalankan `npm run dev`. Server harus langsung berhenti dengan pesan `[CONFIG ERROR] PORT tidak valid...`.
2. Kembalikan `PORT=4000`, lalu ubah `APP_NAME=Catatan Tim Uji` dan `NODE_ENV=production`. Restart server back-end.
3. Akses `http://localhost:4000/api/health` dan pastikan respons menampilkan `"appName": "Catatan Tim Uji"` serta `"environment": "production"`.
4. Muat ulang `http://localhost:3000` di browser dan pastikan header menampilkan judul `Catatan Tim Uji` dan badge `ENV: PRODUCTION` tanpa perubahan kode apa pun.

### Skenario 4: Verifikasi Fungsional API dan Front-end

1. Buka `http://localhost:3000`, tambahkan catatan baru melalui formulir, lalu pastikan catatan muncul di daftar.
2. Klik tombol **Hapus** pada catatan tersebut dan pastikan catatan hilang dari daftar.
3. Uji batas `MAX_NOTES` dengan mengubah `MAX_NOTES=1` di `backend/.env`, restart back-end, tambahkan 1 catatan (berhasil, status `201`), lalu coba tambahkan catatan kedua (ditolak dengan status `409` dan pesan error yang jelas).
4. Jalankan `npm run build` di `backend` dan `frontend` untuk memastikan build production berhasil tanpa error.

## 5. Daftar Variabel Environment Lengkap

| Aplikasi | Variabel | Wajib | Default | Keterangan |
| --- | --- | --- | --- | --- |
| Back-end | `NODE_ENV` | Tidak | `development` | Menentukan mode runtime (`development`, `production`, `test`) |
| Back-end | `PORT` | Tidak | `4000` | Port HTTP server Express |
| Back-end | `APP_NAME` | Ya | - | Nama aplikasi yang ditampilkan di API dan UI |
| Back-end | `CORS_ORIGIN` | Ya | - | Alamat origin front-end yang diizinkan oleh CORS |
| Back-end | `MAX_NOTES` | Tidak | `50` | Batas maksimum catatan yang disimpan di memori |
| Front-end | `NEXT_PUBLIC_API_URL` | Ya | - | Base URL server API back-end |
| Front-end | `NEXT_PUBLIC_APP_ENV` | Tidak | `development` | Label environment yang ditampilkan di halaman |

## 6. Catatan Keterbatasan

- **Penyimpanan in-memory**: Data catatan disimpan di array dalam memori server (`InMemoryNoteRepository`), sehingga seluruh catatan akan hilang saat server back-end di-restart. Hal ini disengaja sesuai batasan tugas agar tidak bergantung pada database eksternal.
- **Kemudahan migrasi ke database**: Akses data sudah dipisahkan melalui interface `NoteRepository` di `backend/src/repositories/note.repository.ts`. Untuk beralih ke database seperti PostgreSQL atau MongoDB di masa depan, cukup membuat implementasi baru dari `NoteRepository` (misalnya `PostgresNoteRepository`), menambahkan variabel `DATABASE_URL` di `backend/src/config/env.ts`, lalu mengganti instance repository pada `backend/src/routes/note.routes.ts` tanpa mengubah logika controller atau route.
- **Tanpa autentikasi dan multi-tenancy penuh**: Aplikasi ini tidak menyertakan login maupun pemisahan tenant karena fokus utamanya adalah demonstrasi prinsip Codebase, Dependencies, dan Config.
