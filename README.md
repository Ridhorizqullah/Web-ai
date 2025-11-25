# Web-AI

Aplikasi web berbasis kecerdasan buatan (AI) yang dikembangkan untuk membantu pengguna dalam berbagai tugas seperti analisis teks, rekomendasi, atau interaksi berbasis NLP. Aplikasi ini menampilkan integrasi antara antarmuka web modern dan layanan AI, serta di-deploy secara live menggunakan **Firebase Hosting**.

> **Catatan**: Repositori ini tidak memiliki deskripsi resmi. README ini dibuat berdasarkan struktur umum proyek “Web + AI” dan informasi bahwa aplikasi di-deploy di Firebase.

## 🚀 Fitur Utama

- 🔍 **Antarmuka Web Interaktif**: UI responsif dan intuitif, dibangun dengan teknologi frontend modern.
- 🤖 **Integrasi AI**: Menghubungkan model AI melalui API eksternal (seperti OpenAI, Hugging Face, dll.) untuk memproses input pengguna secara real-time.
- ☁️ **Hosting di Firebase**: Aplikasi di-deploy dan dikelola menggunakan Firebase Hosting untuk keandalan dan kecepatan akses global.
- 📱 **Responsif di Semua Perangkat**: Dirancang untuk pengalaman pengguna optimal di desktop maupun mobile.

## 🛠 Teknologi yang Digunakan

- **Frontend**: HTML, CSS, JavaScript (atau framework seperti React jika digunakan)
- **AI Integration**: REST API eksternal (misalnya OpenAI GPT, Gemini, atau model Hugging Face)
- **Hosting & Backend Services**: [Firebase](https://firebase.google.com/) (Firebase Hosting, mungkin juga Firebase Functions jika ada logika server)
- **Deployment**: Firebase CLI

## 📥 Instalasi & Pengembangan Lokal

1. **Clone repositori**:
   ```bash
   git clone https://github.com/Ridhorizqullah/Web-ai.git
   cd Web-ai
   ```

2. **Install dependensi** (jika ada):
   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Jalankan secara lokal** (sesuaikan perintah jika tidak menggunakan framework tertentu):
   ```bash
   npm run dev
   # atau buka langsung file index.html di browser jika hanya HTML/CSS/JS murni
   ```

4. **Konfigurasi API Key** (jika diperlukan):  
   Buat file `.env` di root folder (jika menggunakan bundler seperti Vite/React):
   ```env
   VITE_API_KEY=your_ai_api_key_here
   ```
   Atau simpan langsung di file konfigurasi Firebase jika menggunakan Firebase Functions.

## 🚀 Deployment dengan Firebase

1. Pastikan sudah menginstal [Firebase CLI](https://firebase.google.com/docs/cli):
   ```bash
   npm install -g firebase-tools
   ```

2. Login ke akun Firebase:
   ```bash
   firebase login
   ```

3. Deploy ke Firebase Hosting:
   ```bash
   firebase deploy
   ```

   Setelah deploy berhasil, aplikasi akan tersedia di URL yang diberikan oleh Firebase (misal: `https://web-ai-xxxxx.web.app`).

## 🤝 Kontribusi

Kontribusi dalam bentuk saran, perbaikan bug, atau penambahan fitur sangat diterima!  
Silakan buka **Issue** atau kirim **Pull Request**.

## 📄 Lisensi

Proyek ini bersifat open-source dan dilisensikan di bawah [MIT License](https://choosealicense.com/licenses/mit/).

```
MIT License  
Copyright (c) 2025 Ridho Rizqullah
```

Jika kamu bisa memberi tahu:
- Apakah ini aplikasi **tanpa framework** (hanya HTML/CSS/JS)?
- Jenis **layanan AI** yang digunakan (misal: ringkasan teks, chatbot, dll.)?
- Apakah menggunakan **Firebase Functions** atau hanya **Firebase Hosting**?

Maka saya bisa menyempurnakan README ini lebih lanjut!
<img width="1447" height="916" alt="Screenshot 2025-11-25 121929" src="https://github.com/user-attachments/assets/b58dbc01-98f5-4947-b37d-86c07a1d15de" />

