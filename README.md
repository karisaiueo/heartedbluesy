# Website Card

Website card romantis 7 halaman (pembuka → favorite person → gift → love letters → snap shoot → last but not least → ending) dengan dashboard admin untuk mengubah seluruh isinya tanpa menyentuh kode.

- **Halaman demo** tetap tersedia di `/`, `/tomyfavoriteperson`, `/letterhead`, `/love-letters`, `/snap-shoot`, `/last-but-not-least`, `/heart`.
- **Card buatan admin** tampil di `/c/[slug]/...` dengan komponen yang sama, jadi tampilannya identik dengan desain asli.
- **Admin** dibuat lewat Supabase Auth (email + password). Akun pertama otomatis menjadi admin.

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Environment

Salin `.env.example` menjadi `.env.local` lalu isi dari **Supabase → Project Settings → API**:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable-key>
```

`NEXT_PUBLIC_SITE_URL` opsional (dipakai untuk konfigurasi tautan auth).

> Jangan pernah memakai `service_role`/secret key di aplikasi ini. Semua akses data memakai publishable key + RLS.

## Setup Supabase

1. Buat project Supabase baru.
2. Jalankan isi [`supabase/migrations/20261213000000_init.sql`](supabase/migrations/20261213000000_init.sql) lewat **SQL Editor** di dashboard Supabase. Migrasi ini membuat:
   - tabel `public.admins` dan `public.cards` (+ RLS & grant),
   - fungsi `is_admin()`, `has_admin()`, `claim_admin()`,
   - trigger yang menjadikan user pertama sebagai admin,
   - bucket storage `card-media` (public read, admin write).
3. Supabase Auth:
   - **Authentication → Providers → Email**: aktifkan.
   - Untuk development, matikan "Confirm email" agar akun bisa langsung dipakai.
   - **Authentication → URL Configuration → Site URL**: isi `http://localhost:3000` (atau domain produksi).
4. Buka `/admin/login`. Kalau belum ada admin, halaman otomatis menampilkan form **Buat admin pertama**. Akun pertama yang dibuat langsung menjadi admin.

Jika project sudah pernah punya admin, halaman login berubah menjadi form login biasa. User berikutnya tidak otomatis menjadi admin.

## Memakai dashboard

| Halaman | Fungsi |
| --- | --- |
| `/admin` | Daftar card, status terbit/draft, tombol preview & kelola |
| `/admin/new` | Membuat card baru (semua halaman langsung terisi contoh isi) |
| `/admin/[id]` | Editor per bagian dengan preview langsung |

- Tab **Umum** mengatur judul, slug/tautan, deskripsi, dan status publikasi.
- Tab lain mengatur tiap bagian card: teks, tanggal, foto, label tombol, warna, susunan polaroid, dll.
- Foto bisa diunggah ke Supabase Storage (maks 10 MB, JPG/PNG/WEBP/GIF/AVIF/SVG) atau memakai URL.
- Perubahan **tersimpan otomatis** ±1,2 detik setelah berhenti mengetik, dan iframe preview ikut diperbarui.
- Card **draft** hanya bisa dibuka admin yang sedang login. Setelah **Terbitkan**, siapa pun dengan tautan `/c/<slug>` bisa membuka.

## Struktur singkat

```text
src/app/                 # route App Router (demo, /c/[slug], /admin)
src/components/card/     # komponen 7 halaman yang dipakai demo & card
src/components/admin/    # form, editor per bagian, upload foto
src/lib/                 # Supabase client, konten default, query card, auth
supabase/migrations/     # skema database + storage policy
```

Next.js versi ini memakai `src/proxy.js` (bukan `middleware.js`) untuk refresh session dan proteksi `/admin/:path*`.

## Keamanan

- RLS aktif di `public.cards` dan `public.admins`. Hanya admin yang bisa insert/update/delete card.
- Semua mutasi dari dashboard lewat server action yang dipanggil `requireAdmin()`.
- Storage `card-media` hanya bisa ditulis admin; file bisa dibaca publik.
- Segera **revoke Personal Access Token (PAT)** yang pernah dipakai untuk menyiapkan project ini: Supabase Dashboard → **Account → Access Tokens** → hapus token tersebut. PAT hanya dibutuhkan sekali saat setup, bukan oleh aplikasi.

## Scripts

```bash
npm run dev     # development
npm run build   # production build
npm run start   # jalankan hasil build
npm run lint    # ESLint
```
