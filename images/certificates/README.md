# Folder Sertifikat PDF (Certificate Folder)

Folder ini digunakan untuk menyimpan file sertifikat Anda dalam format **PDF**.

## Cara Upload & Menggunakan Sertifikat PDF:
1. Simpan/Upload file PDF sertifikat Anda ke dalam folder `images/certificates/` ini.
2. Contoh penamaan file:
   - `cert-1.pdf` (Sertifikat Full-Stack Web Developer)
   - `cert-2.pdf` (Sertifikat Machine Learning)
   - `cert-3.pdf` (Sertifikat Mobile App Development)
3. Path pada file `js/data.js` sudah disesuaikan secara otomatis:
   ```javascript
   certifications: [
     {
       id: "cert-1",
       title: "Certified Full-Stack Web Developer",
       issuer: "Dicoding Indonesia",
       year: "2025",
       description: "...",
       pdf: "./images/certificates/cert-1.pdf", // <--- Path file PDF
       credentialUrl: "https://dicoding.com"
     },
     ...
   ]
   ```
