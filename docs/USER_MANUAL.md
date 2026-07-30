# Standard Operating Procedures (SOP) & User Manual: PT Petrolab Services ERP

Panduan penggunaan dan prosedur operasional standar untuk staf pengadaan, penerimaan gudang, analis laboratorium, dan tim manajemen **PT Petrolab Services**.

---

## 📋 Table of Contents
1. [Prosedur Pengajuan Purchase Request (PR)](#1-prosedur-pengajuan-purchase-request-pr)
2. [Prosedur Penerbitan Purchase Order (PO)](#2-prosedur-penerbitan-purchase-order-po)
3. [Prosedur Penerimaan Barang & DO Matching Gudang](#3-prosedur-penerimaan-barang--do-matching-gudang)
4. [Prosedur Pembelian Langsung (Petty Cash)](#4-prosedur-pembelian-langsung-petty-cash)
5. [Prosedur Input Data Proper B3 (Limbah Kimia)](#5-prosedur-input-data-proper-b3-limbah-kimia)
6. [Pencarian Dokumen di Document Vault](#6-pencarian-dokumen-di-document-vault)

---

## 1. Prosedur Pengajuan Purchase Request (PR)

1. **Akses Menu**: Klik tab **Purchase Requests** pada sidebar atau klik tombol **"+ New Purchase Request"** di Dashboard Overview.
2. **Pengisian Form**:
   - Isikan **PR Title** (misal: *Procurement of Vacuum Pump & Glass Syringes*).
   - Pilih **Requesting Department** (contoh: *Lube & Fuel Lab*, *Transformer Oil Testing*, dll.).
   - Masukkan **Requester Name** dan **Target Delivery Date**.
   - Tentukan **Priority Level**:
     - `Normal`: Pengadaan stok rutin.
     - `Urgent`: Mendukung proyek audit yang akan datang.
     - `Critical`: Kebutuhan darurat / *shutdown audit*.
3. **Line Items**:
   - Masukkan nama barang (misal: *SYRINGE Glass 50ml*), kategori, jumlah, unit, dan estimasi harga per unit.
   - Tambahkan spesifikasi teknis dan tujuan pemakaian.
4. **Submit**: Klik **Submit Purchase Request**. PR akan masuk ke status `Pending Approval` dan tercatat di **Document Vault**.

---

## 2. Prosedur Penerbitan Purchase Order (PO)

1. **Approval PR**: Staf Procurement / Supervisor meninjau PR pada tab **Purchase Requests** dan mengklik **Approve**.
2. **Generate PO**:
   - Klik tombol **"Generate PO"** pada baris PR yang telah disetujui.
   - Sistem akan mengonversi detail barang secara otomatis.
3. **Pengisian Detail Vendor**:
   - Pilih **Vendor Supplier** terverifikasi dari direktori (misal: *PT Schott Glass Indonesia*).
   - Tentukan **Expected Delivery Date** dan **Payment Terms** (misal: *NET 30 Days after DO acceptance*).
   - Sistem akan menghitung **VAT / PPN 11%** dan **Grand Total** secara otomatis.
4. **Issue PO**: Klik **Issue Official PO**. PO resmi dapat dicetak (*Print PO Document*) untuk dikirim ke vendor.

---

## 3. Prosedur Penerimaan Barang & DO Matching Gudang

1. **Penerimaan di Dock Gudang**: Staf gudang menerima fisik barang beserta dokumen **Delivery Order (DO) / Surat Jalan** dari kurir vendor.
2. **Akses Menu DO Matching**: Klik tab **Goods Receiving** dan pilih **"+ Process DO / Surat Jalan"** (atau dari Dashboard tombol *"Receive DO / Surat Jalan"*).
3. **Pencocokan**:
   - Pilih nomor PO internal yang sesuai.
   - Masukkan nomor **DO / Surat Jalan Vendor** (misal: *DO-SCH-99821*).
   - Masukkan jumlah fisik barang yang diterima pada kolom *Surat Jalan / Physical Delivered Qty*.
4. **Penanganan Ketidaksesuaian (Discrepancy)**:
   - Jika jumlah fisik kurang dari PO, centang kotak **"Flag Discrepancy / Damage"**.
   - Pilih jenis ketidaksesuaian (*Quantity Shortage, Damaged, Wrong Item, Expired*).
   - Tuliskan deskripsi rinci untuk ditindaklanjuti oleh purchasing.
5. **Simpan Log**: Klik **Save Goods Receiving Log**. Barang akan didistribusikan ke unit pemohon / rak gudang.

---

## 4. Prosedur Pembelian Langsung (Petty Cash)

1. **Akses Menu**: Klik tab **Direct Purchases** dan pilih **"+ Log Direct Purchase"**.
2. **Pengisian Transaksi**:
   - Masukkan judul pengeluaran (misal: *Emergency Solvent Hexane 4L*).
   - Masukkan nama pembeli, unit pemohon, nama toko/vendor lokal (misal: *PT Brataco Chem*), dan total nominal pembayaran.
   - Pilih kategori pembayaran (*Reimbursed*, *Petty Cash Advance*, atau *Corporate Card*).
3. **Unggah Bukti Nota**: Drag & drop foto nota/kuitansi pembelian.
4. **Simpan**: Klik **Save Direct Purchase Entry**.

---

## 5. Prosedur Input Data Proper B3 (Limbah Kimia)

1. **Akses Menu**: Klik tab **Proper B3 Log** pada sidebar.
2. **Input Log**: Klik tombol **"+ Input Proper B3 Entry"**.
3. **Isi Formulir B3**:
   - Masukkan nama bahan/limbah (misal: *Spent Solvent Mixture Hexane & Toluene*).
   - Pilih kelas bahaya (*Class 3 Flammable Liquid*, *Class 8 Corrosive*, dll.).
   - Masukkan volume (Liters/Kg), lokasi penyimpanan TPS (misal: *TPS Limbah B3 Shed - Drum 04*), serta nomor manifes limbah KLHK.
4. **Simpan**: Klik **Save B3 Log Entry**. Data akan tercatat di log kepatuhan lingkungan KLHK.

---

## 6. Pencari Dokumen di Document Vault

1. Klik menu **Document Vault** pada sidebar atau tombol **Doc Vault** di header navbar.
2. Gunakan filter kategori (`PR`, `PO`, `DO`, `Invoice`, `Vendor_Legal`, `B3_Log`, `Ticket_Claim`).
3. Gunakan kotak pencarian untuk mencari berdasarkan nomor dokumen, nama vendor, atau kata kunci tag.
4. Klik tombol **Preview** untuk melihat pratinjau dokumen beserta ISO 17025 verification stamp.

---
