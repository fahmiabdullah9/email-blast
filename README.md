# Email Blast Service (Node.js & BullMQ)

Aplikasi backend untuk pengiriman email massal (blast) yang efisien menggunakan sistem antrean (**Queue**) berbasis Redis. Arsitektur ini memastikan performa server tetap stabil meskipun mengirim ribuan email sekaligus.

## 🚀 Fitur Utama

- **Asynchronous Processing**: API langsung merespons "Oke", sementara proses pengiriman berjalan di background.
- **Retry Mechanism**: Otomatis mencoba mengirim ulang jika terjadi kegagalan koneksi SMTP.
- **Dynamic Templates**: Menggunakan EJS untuk membuat desain email yang personal bagi tiap penerima.
- **Concurrency Control**: Mengatur jumlah email yang dikirim secara bersamaan agar tidak terkena limit provider.

---

## 🛠️ Panduan Instalasi & Konfigurasi

### 1. Prasyarat

Pastikan kamu sudah menginstal:

- [Node.js](https://nodejs.org/) (v16 ke atas)
- [Docker](https://www.docker.com/) (untuk menjalankan Redis)

### 2. Jalankan Redis

Aplikasi ini membutuhkan Redis sebagai broker antrean. Jalankan perintah berikut di terminal:

```bash
docker run -d --name redis-server -p 6379:6379 redis
```

## Setup Project

# Masuk ke folder project

cd email-blast

# Instal dependensi

npm install

# Konfigurasi Environment

PORT=3000
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

# Konfigurasi SMTP (Contoh: Resend)

SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_USER=resend
SMTP_PASS=your_api_key_here
EMAIL_FROM="Brand Name <noreply@domain.com>"

# Cara Menjalankan

- Mode Pengembangan (Development) : npm run dev
- Mode Produksi (Production) : npm start

# API Dokumentasi

Endpoint: POST /api/email/send

Content-Type: application/json

Body Request:
{
"subject": "Info Penting Starweb!",
"pesan": "Cek dashboard baru kamu sekarang, ada fitur baru menantimu.",
"recipients": [
{"email": "user1@example.com", "nama": "Fahmi"},
{"email": "user2@example.com", "nama": "Andi"},
{"email": "user3@example.com", "nama": "Budi"}
]
}

Respon Sukses (200 OK):

JSON
{
"message": "3 email sedang diproses di background."
}

# Catatan:

API akan langsung memberikan jawaban tanpa menunggu email benar-benar sampai ke tujuan. Proses pengiriman dilakukan secara antre oleh Worker di latar belakang.
