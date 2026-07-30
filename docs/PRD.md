# Product Requirement Document (PRD): PT Petrolab Services ERP

## 1. Executive Summary
**PT Petrolab Services** adalah laboratorium analitik swasta independen terdepan di Indonesia yang berfokus pada pengujian minyak bumi (*lube & fuel*), minyak trafo (*transformer oil DGA*), lingkungan & industrial hygiene (IH), sertifikasi produk (LSPro SNI), kalibrasi instrumen, audit CEMS, serta perhitungan Gas Rumah Kaca (GHG).

Sistem Enterprise Resource Planning (ERP) ini dirancang untuk mendigitalisasi, menyederhanakan, dan mengotomatisasi alur kerja **pengadaan (procurement), penerimaan gudang (goods receiving), pembelian langsung (direct purchase/petty cash), inventaris stok botol sampel & peralatan, pelaporan limbah B3 (Proper B3), rekapitulasi tiket perjalanan dinas, serta pengarsipan dokumen digital**.

---

## 2. Business Objectives & Key Metrics
- **Mengurangi Cycle Time Pengadaan**: Mempercepat proses permohonan pengadaan (PR) hingga penertiban Purchase Order (PO) dari rata-rata 5 hari menjadi < 24 jam.
- **Akurasi Penerimaan Barang (DO Matching)**: Mencapai 100% pencocokan fisik barang terhadap Delivery Order (DO/Surat Jalan) dan PO dengan penanganan diskrepansi real-time.
- **Kepatuhan Lingkungan (Proper B3 & ISO 17025)**: Pencatatan otomatis limbah Bahan Berbahaya dan Beracun (B3) sesuai regulasi KLHK dan standar ISO/IEC 17025:2017.
- **Transparansi Biaya Perjalanan & Petty Cash**: Rekapitulasi klaim tiket pesawat, akomodasi auditor, dan pembelian langsung toko/vendor secara transparan.

---

## 3. User Personas & Roles

| Role Persona | Target Key Objectives | Primary Features Used |
| :--- | :--- | :--- |
| **Procurement Officer** | Meninjau PR, memilih vendor terverifikasi, menerbitkan PO, & mengelola katalog harga vendor. | Purchase Requests, PO Engine, Vendor Directory |
| **Receiving Inspector** | Menginspeksi barang masuk di dock gudang, mencocokkan Surat Jalan (DO), & melaporkan ketidaksesuaian. | Goods Receiving Dock, Discrepancy Reporting |
| **Lab Analyst / Requester** | Mengajukan PR alat/bahan kimia (Syringe, Vacuum Pump, Schott Glass), & verifikasi pembelian langsung. | Purchase Request Modal, Direct Purchase Log |
| **HSE & Compliance Specialist** | Mencatat volume limbah B3 dari sisa uji lab & mengelola manifes KLHK. | Proper B3 Waste Log, Document Vault |
| **Finance Manager** | Menyetujui anggaran PR, rekapitulasi klaim tiket & akomodasi, & audit invoice vendor. | PR Approval Flow, Ticket Claims, Document Vault |

---

## 4. Product Scope & Functional Requirements

### 4.1 Dashboard Overview & Analytics Center
- **KPI Metrics Cards**: Menampilkan jumlah PR pending, PO aktif, inspeksi DO pending, dan volume limbah B3 terdaftar.
- **Inventory Watchlist**: Monitoring otomatis stok botol & alat penguji:
  - *SYRINGE* (Glass 50ml for DGA)
  - *VACUUM PUMP* (Manual Hand Fluid Extraction)
  - *FUELSTAT* (Microbial Test Kits)
  - *SCHOTT GLASS* (500ml Duran)
  - *HDPE BOTTLE VIM* (1000ml)
  - *HDPE BOTTLE* (500ml)
  - *PLASTIC CAN* (5 Liters)
  - *SAMPLE BOTTLE* (Amber 250ml)
  - *HOSE* (Vinyl Tubing 1/4")
- **Quick Action Bar**: Akses 1-klik untuk *+ New PR*, *Receive DO*, dan *Direct Purchase Log*.

### 4.2 Procurement & Purchase Order Engine
- **Purchase Request (PR)**:
  - Input judul, unit pemohon (*Lube Lab, Transformer Oil, Environment, LSPro, Calibration, GHG*), requester, priority (Low, Normal, Urgent, Critical), dan line items.
  - Approval flow 3 tingkat: Supervisor -> Procurement Lead -> Finance Manager.
  - Fitur "Generate PO" langsung dari PR ter-approve.
- **Purchase Order (PO)**:
  - Penetapan vendor terverifikasi, tanggal estimasi pengiriman, terms pembayaran (NET 30/NET 14/COD), & instruksi logistik.
  - Perhitungan otomatis PPN 11% dan Grand Total.
  - Tampilan pratinjau cetak resmi dokumen PO.
- **Ticket & Accommodation Claims**:
  - Rekapitulasi biaya tiket pesawat/kereta, hotel, dan biaya dinas teknisi lapangan / auditor CEMS.

### 4.3 Goods Receiving Dock & DO Matching
- Pencocokan jumlah & kondisi fisik barang yang diterima di gudang dengan dokumen **Surat Jalan / Delivery Order (DO)** vendor dan **PO**.
- **Discrepancy Reporting System**: Pelaporan otomatis jika terjadi *shortage* (barang kurang), *damaged* (rusak), atau *wrong item* (salah spesifikasi) lengkap dengan notifikasi ke tim purchasing.
- Penentuan lokasi rak penyimpanan gudang (*Warehouse Shelf/Bay*).

### 4.4 Field Direct Purchase & Petty Cash Log
- Pencatatan transaksi pembelian langsung ke toko/vendor lokal (misal: Toko Glodok, Brataco) atas instruksi staf/supervisor.
- Unggah bukti pembayaran/nota (receipt upload simulation) & status konfirmasi spesifikasi user.

### 4.5 Vendor Directory & Legal Registration Portal
- Master data vendor terverifikasi beserta rating kinerja (1-5 star score).
- Form registrasi vendor baru beserta unggah dokumen legalitas wajib (NPWP, NIB, ISO, Rekening Bank).

### 4.6 Document Vault & Proper B3 Compliance Log
- **Central Document Vault**: Pengarsipan digital terpusat untuk PR, PO, DO, Invoice, Registrasi Vendor, dan Log B3 dilengkapi ISO 17025 verification stamp.
- **Proper B3 Log**: Input data limbah bahan berbahaya & beracun (Spent Solvents Hexane/Toluene, Spent Transformer Oil) sesuai regulasi KLHK Indonesia.

### 4.7 Scope of Services Catalog
- Katalogue resmi pengujian: *Lube And Fuel, Transformer Oil (DGA), Environmental IH, LSPro (SNI), Calibration, Petrolab Institute, CEMS Audit, Transformer Maintenance, & GHG Audit*.

---

## 5. UI/UX Design System Guidelines

- **Theme Palette**:
  - Primary Brand Blue: `#004797` (Petrolab Royal Blue)
  - Top Bar Blue: `#003673` (Deep Navy)
  - Accent Yellow: `#fdb813` (Petrolab Gold)
  - Background: `#f8fafc` (Clean Light Gray) & `#ffffff` (Crisp White Card)
  - Text Primary: `#0f172a` (Slate Dark)
- **Design Philosophy**: Minimalis, clean, corporate, kontras tinggi, dan bebas dari warna neon/gelap yang tidak perlu. Menyamai desain visual situs web resmi `petrolab.co.id`.
- **UI Language Policy**: 100% Bahasa Inggris untuk interface sistem (tombol, tooltip, status badge, header tabel).

---

## 6. Technical Stack & Architecture
- **Frontend Framework**: React 18 + TypeScript + Vite
- **Iconography**: Lucide React
- **Design System**: Modular CSS Custom Properties (Tokens)
- **Data Persistence**: In-memory state store with initial realistic Petrolab mock dataset.

---
