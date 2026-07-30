# PT Petrolab Services — Enterprise Resource Planning (ERP) System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.3-004797.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-0284c7.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2-646cff.svg)](https://vitejs.dev/)
[![ISO 17025](https://img.shields.io/badge/ISO%2FIEC-17025%3A2017-059669.svg)](https://petrolab.co.id)

Sistem Enterprise Resource Planning (ERP) modern berbasis web yang dirancang khusus untuk **PT Petrolab Services** (Laboratorium Analitik Swasta Terdepan di Indonesia untuk Pengujian Minyak Bumi, Pelumas, Bahan Bakar, Minyak Trafo, Lingkungan & IH, LSPro SNI, Kalibrasi, CEMS Audit, & Gas Rumah Kaca).

![Petrolab ERP Overview](https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80)

---

## 🎨 Visual Design Aesthetic
Antarmuka ERP dirancang dengan tema **Clean Minimalist White & Petrolab Royal Blue** yang menyamai tampilan visual situs resmi [petrolab.co.id](https://petrolab.co.id):
- **Warna Utama**: Royal Blue (`#004797`) & Deep Navy (`#003673`)
- **Aksen Kunci**: Petrolab Gold (`#fdb813`) & Emerald Green (`#059669`)
- **Latar Belakang**: Clean White (`#ffffff`) & Light Gray (`#f8fafc`)
- **Kontras & Kejelasan**: Tinggi, profesional, dan bebas dari warna neon atau tema gelap yang membingungkan.

---

## 🚀 Fitur & Modul Utama

### 1. **Command Center Dashboard & Stock Watch**
- KPI real-time untuk PR pending, PO aktif, inspeksi DO pending, dan volume limbah B3.
- **Watchlist Stok Peralatan & Botol Sampel**: Monitoring otomatis *SYRINGE Glass 50ml, VACUUM PUMP, FUELSTAT Test Kits, SCHOTT GLASS 500ml, HDPE BOTTLE VIM 1000ml, HDPE BOTTLE 500ml, PLASTIC CAN 5L, SAMPLE BOTTLE Amber 250ml, & HOSE Tubing*.

### 2. **Procurement & PO Engine**
- **Purchase Request (PR)**: Form permohonan pengadaan barang divisi (*Lube Lab, Transformer Oil, Environment IH, LSPro, Calibration, GHG*), indikator prioritas (Low, Normal, Urgent, Critical), & approval matrix 3 tingkat.
- **Purchase Order (PO)**: Penjanaan PO internal otomatis dari PR ter-approve dengan perhitungan otomatis **PPN 11%**, terms pembayaran, dan pratinjau cetak resmi PO.
- **Rekap Tagihan Tiket & Akomodasi**: Input & rekapitulasi klaim biaya perjalanan dinas teknisi lapangan & auditor CEMS.

### 3. **Goods Receiving Dock & DO Matching**
- Pencocokan fisik barang yang diterima di gudang dengan dokumen **Delivery Order (DO) / Surat Jalan** vendor dan PO.
- **Discrepancy Reporting System**: Pelaporan barang kurang (*shortage*), barang rusak (*damaged*), atau salah spesifikasi (*wrong item*) dengan notifikasi langsung ke tim purchasing.

### 4. **Field Direct Purchase & Petty Cash Log**
- Pencatatan pembelian langsung toko/vendor lokal atas instruksi supervisor beserta unggah bukti nota & konfirmasi spesifikasi user.

### 5. **Vendor Directory & Legal Registration Portal**
- Master data vendor terverifikasi (PT Schott Glass, PT Agilent Technologies, PT Conidia Bioscience, CV Plastik Utama Jaya) beserta rating kinerja.
- Form registrasi vendor baru lengkap dengan unggah dokumen legalitas (NPWP, NIB, ISO, Rekening Bank).

### 6. **Central Document Vault & Proper B3 Log**
- **Central Document Vault**: Pengarsipan digital terpusat untuk PR, PO, DO, Invoice, & Klaim Perjalanan dengan ISO 17025 verification stamp.
- **Proper B3 Log**: Pencatatan limbah Bahan Berbahaya & Beracun (Spent Solvents, Spent Transformer Oil) sesuai regulasi KLHK Indonesia.

### 7. **Scope of Analytical Services Catalog**
- Katalogue resmi pengujian: *Lube And Fuel, Transformer Oil (DGA), Environmental IH, LSPro (SNI), Calibration, Petrolab Institute, CEMS Audit, Transformer Maintenance, & GHG Audit*.

---

## 🛠 Tech Stack

- **Core Framework**: React 18 + TypeScript + Vite
- **Styling & Tokens**: Custom Modular CSS (`src/index.css`)
- **Iconography**: Lucide React Icons
- **Language**: English UI for Enterprise System Operations

---

## 💻 Panduan Instalasi & Memulai

### Prasyarat
- Node.js (v18.0 atau lebih baru)
- npm / yarn / pnpm

### Langkah Menjalankan Aplikasi

1. **Clone & Masuk ke Direktori Proyek**:
   ```bash
   cd d:/01_Projects/petrolab
   ```

2. **Instal Dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan Server Pengembang (Dev Server)**:
   ```bash
   npm run dev
   ```
   Buka browser di: `http://localhost:3000`

4. **Build untuk Produksi**:
   ```bash
   npm run build
   ```

---

## 📚 Dokumen & Referensi Lengkap

Dokumentasi terperinci mengenai sistem dapat diakses pada folder [`docs/`](./docs/):

- 📄 [Product Requirement Document (PRD)](./docs/PRD.md)
- 🏗 [System Architecture & Design Tokens](./docs/ARCHITECTURE.md)
- 📖 [Standard Operating Procedures & User Manual](./docs/USER_MANUAL.md)

---

## 🏢 Tentang PT Petrolab Services

PT Petrolab Services adalah laboratorium analitik swasta independen asal Indonesia yang berkomitmen memberikan hasil pengujian yang akurat, presisi, dan tepat waktu untuk mendukung pengambilan keputusan operasional pelanggan di sektor industri energi, pertambangan, minyak & gas, manufaktur, dan transportasi.

**Hubungi Kami**:
- 🌐 Website: [petrolab.co.id](https://petrolab.co.id)
- ✉️ Email: `contact@petrolab.co.id`
- 📞 Telepon: `+62-21 2968 8694`
