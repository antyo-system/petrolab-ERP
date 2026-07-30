# Technical Architecture & UI/UX Design System: PT Petrolab Services ERP

Dokumen ini menjelaskan arsitektur teknis, struktur komponen, aliran data, dan sistem desain visual dari aplikasi **PT Petrolab Services ERP**.

---

## 1. System Architecture Diagram

```mermaid
graph TD
    A[App Container App.tsx] --> B[Navbar Component]
    A --> C[Sidebar Component Navigation]
    A --> D[Active View Content Area]

    D --> D1[DashboardOverview]
    D --> D2[PurchaseRequestList]
    D --> D3[PurchaseOrderList]
    D --> D4[GoodsReceivingList]
    D --> D5[DirectPurchaseLog]
    D --> D6[VendorDirectory]
    D --> D7[DocumentVault]
    D --> D8[ProperB3Log]
    D --> D9[ProductCatalog]
    D --> D10[LabServicesView]
    D --> D11[TicketAccommodationList]

    A --> M1[CreatePRModal]
    A --> M2[CreatePOModal]
    A --> M3[MatchDOModal]
    A --> M4[DiscrepancyModal]
    A --> M5[CreateDirectPurchaseModal]
    A --> M6[RegisterVendorModal]
```

---

## 2. Directory Structure

```
d:\01_Projects\petrolab\
├── docs/
│   ├── PRD.md                  # Product Requirement Document
│   ├── ARCHITECTURE.md         # System Architecture & Design Tokens
│   └── USER_MANUAL.md          # Standard Operating Procedures & User Guide
├── src/
│   ├── components/
│   │   ├── archive/
│   │   │   ├── DocumentVault.tsx
│   │   │   └── ProperB3Log.tsx
│   │   ├── dashboard/
│   │   │   └── DashboardOverview.tsx
│   │   ├── directPurchase/
│   │   │   ├── CreateDirectPurchaseModal.tsx
│   │   │   └── DirectPurchaseLog.tsx
│   │   ├── inventory/
│   │   │   └── ProductCatalog.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── procurement/
│   │   │   ├── CreatePOModal.tsx
│   │   │   ├── CreatePRModal.tsx
│   │   │   ├── PurchaseOrderList.tsx
│   │   │   ├── PurchaseRequestList.tsx
│   │   │   └── TicketAccommodationList.tsx
│   │   ├── receiving/
│   │   │   ├── DiscrepancyModal.tsx
│   │   │   ├── GoodsReceivingList.tsx
│   │   │   └── MatchDOModal.tsx
│   │   ├── vendors/
│   │   │   ├── RegisterVendorModal.tsx
│   │   │   └── VendorDirectory.tsx
│   │   └── services/
│   │       └── LabServicesView.tsx
│   ├── services/
│   │   └── mockData.ts          # Initial realistic Petrolab dataset
│   ├── types/
│   │   └── erp.ts               # TypeScript data models & interfaces
│   ├── App.tsx                  # Root Application Component & State Machine
│   ├── index.css                # Global Clean Blue & White Design System
│   └── main.tsx                 # Application Entry Point
├── index.html                   # HTML Shell with Google Fonts Outfit & Inter
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                    # Project README
```

---

## 3. Design System Tokens (`index.css`)

Sistem desain menggunakan warna resmi situs web PT Petrolab Services (`petrolab.co.id`):

| Design Token | CSS Variable Name | Color Code | Purpose / Usage |
| :--- | :--- | :--- | :--- |
| **Primary Royal Blue** | `--primary-blue` | `#004797` | Primary buttons, active sidebar items, main titles |
| **Deep Navy Blue** | `--top-bar-navy` | `#003673` | Top contact bar background |
| **Petrolab Gold** | `--accent-yellow` | `#fdb813` | Warning badges, primary quick action buttons |
| **Page Background** | `--bg-page` | `#f8fafc` | Main application background surface |
| **Card Surface** | `--bg-card` | `#ffffff` | Clean white cards & modal backgrounds |
| **Text Primary** | `--text-main` | `#0f172a` | Main body text & headings |
| **Text Muted** | `--text-muted` | `#475569` | Secondary subtitles & labels |
| **Border Color** | `--border-color` | `#e2e8f0` | Clean subtle borders |

---

## 4. State Management Flow

1. **State Centralization**: `App.tsx` mengelola state utama (`purchaseRequests`, `purchaseOrders`, `receivingRecords`, `discrepancies`, `directPurchases`, `vendors`, `archivedDocuments`, `b3Logs`, `ticketClaims`).
2. **Modal Handlers**:
   - `handleAddPR`: Menambahkan PR baru ke state dan secara otomatis mencatat salinan arsip digital di `DocumentVault`.
   - `handleGeneratePOFromPR`: Mengonversi PR ter-approve menjadi PO internal lengkap dengan PPN 11%.
   - `handleAddReceivingRecord`: Mencocokkan Surat Jalan (DO) vendor, mendeteksi ketidaksesuaian barang, dan memperbarui status PO menjadi *fully_received* atau *partially_received*.
   - `handleAddB3Log`: Menguraikan manifes limbah B3 dan menyimpannya di registry kepatuhan KLHK.

---
