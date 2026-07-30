import { 
  PurchaseRequest, 
  PurchaseOrder, 
  GoodsReceivingRecord, 
  DirectPurchaseRecord, 
  Vendor, 
  ArchivedDocument, 
  ProperB3Log, 
  PetrolabProduct, 
  LabServiceCategory,
  TicketAccommodationClaim,
  DiscrepancyReport
} from '../types/erp';

export const INITIAL_PRODUCTS: PetrolabProduct[] = [
  {
    id: 'prod-01',
    sku: 'PTL-SYR-50',
    name: 'SYRINGE (Oil Sampling Glass 50ml)',
    category: 'Sampling Supplies',
    description: 'Precision borosilicate glass syringe with 3-way stopcock for Transformer Oil DGA (Dissolved Gas Analysis) gas sampling.',
    stockQty: 450,
    minThreshold: 100,
    unit: 'Pcs',
    unitPrice: 385000,
    badge: 'Lab Essential',
    image: 'https://images.unsplash.com/photo-1583912267670-6575924760a3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-02',
    sku: 'PTL-VCP-01',
    name: 'VACUUM PUMP (Manual Hand Fluid Extraction)',
    category: 'Testing Equipment',
    description: 'Heavy-duty brass vacuum pump for sucking lube oil samples from engines, turbines, and gearboxes directly into sample bottles.',
    stockQty: 85,
    minThreshold: 20,
    unit: 'Units',
    unitPrice: 1250000,
    badge: 'Field Ready',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-03',
    sku: 'PTL-FST-10',
    name: 'FUELSTAT Rapid Microbial Test Kit',
    category: 'Testing Equipment',
    description: 'Immunoassay rapid test kit for detecting fuel degradation bacteria and fungus in aviation & marine diesel fuel within 10 mins.',
    stockQty: 120,
    minThreshold: 30,
    unit: 'Kits',
    unitPrice: 2450000,
    badge: 'High Demand',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-04',
    sku: 'PTL-SCH-500',
    name: 'SCHOTT GLASS Bottle 500ml Duran',
    category: 'Containers',
    description: 'Original Schott Duran GL45 blue polypropylene cap laboratory glass bottle for high-purity chemical reagent storage.',
    stockQty: 620,
    minThreshold: 150,
    unit: 'Bottles',
    unitPrice: 165000,
    badge: 'High Purity',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-05',
    sku: 'PTL-HDP-VIM',
    name: 'HDPE BOTTLE VIM (Varnish & Metal Spec 1000ml)',
    category: 'Containers',
    description: 'High-Density Polyethylene leak-proof bottle specifically tested for VIM lubricant wear-metal and particle counting.',
    stockQty: 1800,
    minThreshold: 500,
    unit: 'Bottles',
    unitPrice: 18500,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-06',
    sku: 'PTL-HDP-500',
    name: 'HDPE BOTTLE Standard 500ml',
    category: 'Containers',
    description: 'Semi-transparent wide-neck HDPE bottle with inner sealing plug for routine lube oil sampling.',
    stockQty: 3200,
    minThreshold: 800,
    unit: 'Bottles',
    unitPrice: 12000,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-07',
    sku: 'PTL-PLC-05',
    name: 'PLASTIC CAN Heavy Duty 5 Liters',
    category: 'Containers',
    description: 'Stackable 5-liter HDPE Jerrycan with tamper-evident cap for bulk environmental water and fuel sampling.',
    stockQty: 340,
    minThreshold: 80,
    unit: 'Cans',
    unitPrice: 45000,
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-08',
    sku: 'PTL-SMP-250',
    name: 'SAMPLE BOTTLE Amber Glass 250ml',
    category: 'Containers',
    description: 'Amber UV-blocking glass sample bottle for light-sensitive fuel and environmental bio-monitoring samples.',
    stockQty: 950,
    minThreshold: 250,
    unit: 'Bottles',
    unitPrice: 28000,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-09',
    sku: 'PTL-HOS-06',
    name: 'HOSE (Flexible Vinyl Tubing 1/4" - 50m)',
    category: 'Consumables',
    description: 'Clear non-reactive food/chemical grade vinyl tubing for connecting vacuum pumps to sampling ports.',
    stockQty: 45,
    minThreshold: 10,
    unit: 'Rolls',
    unitPrice: 320000,
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_SERVICES: LabServiceCategory[] = [
  {
    id: 'srv-lube-fuel',
    name: 'Lube And Fuel Analysis',
    subtitle: 'Condition Monitoring & Wear Metal Analysis',
    description: 'Comprehensive oil analysis testing for viscosity (ASTM D445), TAN/TBN (ASTM D664/D2896), ICP wear metals, moisture Karl Fischer, and particle counts (ISO 4406).',
    icon: 'Droplets',
    testingParametersCount: 48,
    accreditation: 'ISO/IEC 17025:2017 Accredited',
    featuredParameters: ['Viscosity @ 40°C & 100°C', 'ICP 24 Wear Metals', 'Karl Fischer Water Content', 'Flash Point PMCC', 'Particle Count ISO 4406']
  },
  {
    id: 'srv-transformer',
    name: 'Transformer Oil Testing',
    subtitle: 'Dissolved Gas Analysis (DGA) & Dielectric Strength',
    description: 'Dielectric breakdown voltage (IEC 60156), DGA by Gas Chromatography (IEC 60567), furanic compounds, interfacial tension, and PCB contamination analysis.',
    icon: 'Zap',
    testingParametersCount: 32,
    accreditation: 'KAN Accredited LP-085-IDN',
    featuredParameters: ['DGA (H2, CH4, C2H2, C2H4, CO, CO2)', 'Dielectric Breakdown Voltage', 'Furan Content (DP Value)', 'Acidity TAN', 'Interfacial Tension (IFT)']
  },
  {
    id: 'srv-environmental',
    name: 'Environmental, IH & Biomonitoring',
    subtitle: 'Industrial Hygiene, Air Quality & Effluent Testing',
    description: 'Stack emissions, ambient air quality, workplace noise & vibration, heavy metals in wastewater, and biological monitoring for industrial workers.',
    icon: 'Leaf',
    testingParametersCount: 75,
    accreditation: 'KLHK Registered & ISO 17025',
    featuredParameters: ['Ambient Air Quality (SO2, NO2, CO, PM2.5)', 'Wastewater BOD/COD/TSS', 'Workplace Heavy Metals in Blood/Urine', 'Illuminance & Noise Level']
  },
  {
    id: 'srv-lspro',
    name: 'LSPro Product Certification',
    subtitle: 'Lembaga Sertifikasi Produk (SNI Compliance)',
    description: 'Official product certification body evaluating industrial lubricants, grease, and fuels for Indonesian National Standard (SNI) compliance.',
    icon: 'ShieldCheck',
    testingParametersCount: 20,
    accreditation: 'BSN / KAN Accredited LSPC-033',
    featuredParameters: ['SNI Lubricant Product Audit', 'Factory Quality Management Review', 'Type 5 Certification Scheme', 'Certificate of Conformity']
  },
  {
    id: 'srv-calibration',
    name: 'Calibration Laboratory',
    subtitle: 'Traceable Instrument & Volumetric Calibration',
    description: 'High-precision calibration of laboratory thermometers, viscometers, pressure gauges, analytical balances, and volumetric glassware.',
    icon: 'Scale',
    testingParametersCount: 40,
    accreditation: 'KAN Calibration Lab LK-112',
    featuredParameters: ['Glassware Volumetric Calibration', 'Temperature & Viscosity Probes', 'Pressure Transmitters & Gauges', 'Analytical Balance Weights']
  },
  {
    id: 'srv-institute',
    name: 'Petrolab Institute',
    subtitle: 'Technical Training & Machinery Lubrication Specialist',
    description: 'Professional certification courses, CLS (Certified Lubrication Specialist), Machine Lubricant Analyst (MLA I/II), and laboratory techniques.',
    icon: 'GraduationCap',
    testingParametersCount: 12,
    accreditation: 'ICML Partner & Training Center',
    featuredParameters: ['Machine Lubricant Analyst (MLA I/II)', 'Oil Analysis Interpretation Masterclass', 'Transformer Asset Management Course']
  },
  {
    id: 'srv-cems-ghg',
    name: 'CEMS Audit & GHG Accounting',
    subtitle: 'Continuous Emission Monitoring & Carbon Accounting',
    description: 'Relative Accuracy Test Audit (RATA) for CEMS systems, stack gas velocity, and ISO 14064 Greenhouse Gas emissions inventory reporting.',
    icon: 'Activity',
    testingParametersCount: 18,
    accreditation: 'KLHK Approved Audit Agency',
    featuredParameters: ['CEMS RATA Audit & Cylinder Gas Test', 'Greenhouse Gas (GHG) Scope 1 & 2 Audit', 'Fugitive Methane Leak Detection']
  }
];

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'vnd-01',
    name: 'PT Schott Glass Indonesia',
    category: 'Laboratory Glassware & Consumables',
    contactPerson: 'Budi Santoso',
    email: 'budi.santoso@schott.co.id',
    phone: '+62 21 8910 5543',
    address: 'Kawasan Industri Jababeka Phase III, Cikarang, Bekasi',
    rating: 4.9,
    status: 'verified',
    taxId: '01.234.567.8-012.000',
    registrationDocs: {
      npwpUrl: 'doc-npwp-schott.pdf',
      nibUrl: 'doc-nib-schott.pdf',
      bankAccountUrl: 'doc-bank-schott.pdf',
      isoCertUrl: 'doc-iso9001-schott.pdf'
    },
    catalogsCount: 14
  },
  {
    id: 'vnd-02',
    name: 'PT Agilent Technologies Indonesia',
    category: 'Gas Chromatography & Spectrometry Instruments',
    contactPerson: 'Siti Rahmawati',
    email: 'sales.indonesia@agilent.com',
    phone: '+62 21 5290 7788',
    address: 'Pacific Century Place Fl 18, SCBD, Jakarta Selatan',
    rating: 4.8,
    status: 'verified',
    taxId: '02.987.654.3-015.000',
    registrationDocs: {
      npwpUrl: 'doc-npwp-agilent.pdf',
      nibUrl: 'doc-nib-agilent.pdf',
      bankAccountUrl: 'doc-bank-agilent.pdf',
      isoCertUrl: 'doc-iso17025-agilent.pdf'
    },
    catalogsCount: 35
  },
  {
    id: 'vnd-03',
    name: 'CV Plastik Utama Jaya',
    category: 'HDPE Sampling Bottles & Jerrycans',
    contactPerson: 'Hendra Gunawan',
    email: 'info@plastikutamajaya.co.id',
    phone: '+62 21 5567 1122',
    address: 'Jl. Raya Tangerang Km 12, Tangerang',
    rating: 4.6,
    status: 'verified',
    taxId: '03.456.789.0-401.000',
    registrationDocs: {
      npwpUrl: 'doc-npwp-plastik.pdf',
      nibUrl: 'doc-nib-plastik.pdf',
      bankAccountUrl: 'doc-bank-plastik.pdf'
    },
    catalogsCount: 8
  },
  {
    id: 'vnd-04',
    name: 'PT Conidia Bioscience Asia',
    category: 'Microbial & Fuelstat Testing Kits',
    contactPerson: 'Michael Tan',
    email: 'orders@conidiabioscience.com',
    phone: '+62 21 3000 8899',
    address: 'Mega Kuningan Lot 5.1, Jakarta Selatan',
    rating: 4.9,
    status: 'verified',
    taxId: '04.112.334.5-062.000',
    registrationDocs: {
      npwpUrl: 'doc-npwp-conidia.pdf',
      nibUrl: 'doc-nib-conidia.pdf',
      isoCertUrl: 'doc-iso-conidia.pdf'
    },
    catalogsCount: 6
  }
];

export const INITIAL_PURCHASE_REQUESTS: PurchaseRequest[] = [
  {
    id: 'PR-2026-089',
    title: 'Routine Procurement of Glass Syringes & DGA Accessories',
    department: 'Transformer Oil Testing',
    requesterName: 'Ahmad Fauzi (Senior DGA Analyst)',
    requestDate: '2026-07-28',
    targetDeliveryDate: '2026-08-05',
    priority: 'urgent',
    status: 'approved',
    items: [
      {
        id: 'pri-01',
        itemName: 'SYRINGE (Oil Sampling Glass 50ml)',
        category: 'Sampling Supplies',
        quantity: 100,
        unit: 'Pcs',
        estimatedUnitPrice: 385000,
        specification: 'Borosilicate Glass 50ml with gas-tight 3-way PTFE stopcock',
        purpose: 'For high-volume PLN Transformer Oil DGA sampling campaign in Java-Bali grid.'
      },
      {
        id: 'pri-02',
        itemName: 'HOSE (Flexible Vinyl Tubing 1/4")',
        category: 'Consumables',
        quantity: 5,
        unit: 'Rolls',
        estimatedUnitPrice: 320000,
        specification: '1/4 inch ID clear chemical resistant tubing, 50 meters per roll',
        purpose: 'Connection between sampling port and glass syringe.'
      }
    ],
    totalEstimatedAmount: 40100000,
    approvalFlow: {
      supervisor: 'approved',
      procurementLead: 'approved',
      financeManager: 'approved'
    },
    notes: 'Urgent request to support upcoming PLN PJB Cirebon Substation shutdown audit.'
  },
  {
    id: 'PR-2026-090',
    title: 'Stock Replenishment HDPE VIM Bottles 1000ml',
    department: 'Lube & Fuel Lab',
    requesterName: 'Dewi Lestari (Inventory Staff)',
    requestDate: '2026-07-29',
    targetDeliveryDate: '2026-08-10',
    priority: 'normal',
    status: 'pending_approval',
    items: [
      {
        id: 'pri-03',
        itemName: 'HDPE BOTTLE VIM (Varnish & Metal Spec 1000ml)',
        category: 'Containers',
        quantity: 2000,
        unit: 'Bottles',
        estimatedUnitPrice: 18500,
        specification: 'Cleaned ISO 4406 certified ultra-clean HDPE bottles with tamper seals',
        purpose: 'Mining client (PT Freeport & PT Adaro) lube oil sampling kits.'
      }
    ],
    totalEstimatedAmount: 37000000,
    approvalFlow: {
      supervisor: 'approved',
      procurementLead: 'pending',
      financeManager: 'pending'
    }
  },
  {
    id: 'PR-2026-091',
    title: 'FUELSTAT Bacterial Test Kits for Marine Diesel Project',
    department: 'Environmental & IH',
    requesterName: 'Bambang Supriyanto (Marine Lab Supervisor)',
    requestDate: '2026-07-30',
    targetDeliveryDate: '2026-08-04',
    priority: 'critical',
    status: 'po_created',
    items: [
      {
        id: 'pri-04',
        itemName: 'FUELSTAT Rapid Microbial Test Kit',
        category: 'Testing Equipment',
        quantity: 20,
        unit: 'Kits',
        estimatedUnitPrice: 2450000,
        specification: 'Fuelstat Diesel rapid immunoassay test kits, exp > 12 months',
        purpose: 'Pertamina International Shipping bunker fuel microbial contamination audit.'
      }
    ],
    totalEstimatedAmount: 49000000,
    approvalFlow: {
      supervisor: 'approved',
      procurementLead: 'approved',
      financeManager: 'approved'
    }
  }
];

export const INITIAL_PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: 'PO-2026-042',
    prId: 'PR-2026-091',
    vendorId: 'vnd-04',
    vendorName: 'PT Conidia Bioscience Asia',
    issueDate: '2026-07-30',
    expectedDeliveryDate: '2026-08-03',
    status: 'issued',
    items: [
      {
        id: 'poi-01',
        prItemId: 'pri-04',
        itemName: 'FUELSTAT Rapid Microbial Test Kit',
        quantityOrdered: 20,
        quantityReceived: 0,
        unitPrice: 2450000,
        totalPrice: 49000000
      }
    ],
    subtotal: 49000000,
    taxAmount: 5390000,
    grandTotal: 54390000,
    paymentTerms: 'NET 30 Days after DO acceptance',
    internalNotes: 'Deliver directly to Dock 3 Petrolab Receiving Warehouse.',
    createdByName: 'Maya Putri (Procurement Officer)'
  },
  {
    id: 'PO-2026-039',
    prId: 'PR-2026-081',
    vendorId: 'vnd-01',
    vendorName: 'PT Schott Glass Indonesia',
    issueDate: '2026-07-20',
    expectedDeliveryDate: '2026-07-27',
    status: 'partially_received',
    items: [
      {
        id: 'poi-02',
        itemName: 'SCHOTT GLASS Bottle 500ml Duran',
        quantityOrdered: 500,
        quantityReceived: 450,
        unitPrice: 165000,
        totalPrice: 82500000
      }
    ],
    subtotal: 82500000,
    taxAmount: 9075000,
    grandTotal: 91575000,
    paymentTerms: 'NET 14 Days',
    createdByName: 'Maya Putri (Procurement Officer)'
  }
];

export const INITIAL_RECEIVING_RECORDS: GoodsReceivingRecord[] = [
  {
    id: 'GR-2026-112',
    poNumber: 'PO-2026-039',
    vendorName: 'PT Schott Glass Indonesia',
    deliveryOrderNumber: 'DO-SCH-99821',
    receivedDate: '2026-07-27',
    receivedBy: 'Rian Hidayat (Receiving Staff)',
    status: 'discrepancy_reported',
    itemsReceived: [
      {
        itemName: 'SCHOTT GLASS Bottle 500ml Duran',
        orderedQty: 500,
        deliveredQty: 450,
        unit: 'Bottles',
        condition: 'partial'
      }
    ],
    destinationDepartment: 'Lube & Fuel Lab',
    warehouseLocation: 'Shelf B4 - Glassware Section',
    discrepancyId: 'DISC-2026-009',
    doDocumentUrl: 'do_schott_99821.pdf'
  },
  {
    id: 'GR-2026-108',
    poNumber: 'PO-2026-035',
    vendorName: 'CV Plastik Utama Jaya',
    deliveryOrderNumber: 'DO-PUJ-44310',
    receivedDate: '2026-07-25',
    receivedBy: 'Rian Hidayat (Receiving Staff)',
    status: 'matched',
    itemsReceived: [
      {
        itemName: 'HDPE BOTTLE Standard 500ml',
        orderedQty: 1000,
        deliveredQty: 1000,
        unit: 'Bottles',
        condition: 'good'
      }
    ],
    destinationDepartment: 'Lube & Fuel Lab',
    warehouseLocation: 'Warehouse Bay 2 - Plastic Stock',
    doDocumentUrl: 'do_plastik_44310.pdf'
  }
];

export const INITIAL_DISCREPANCIES: DiscrepancyReport[] = [
  {
    id: 'DISC-2026-009',
    doNumber: 'DO-SCH-99821',
    poNumber: 'PO-2026-039',
    item: 'SCHOTT GLASS Bottle 500ml Duran',
    expectedQty: 500,
    receivedQty: 450,
    defectType: 'shortage',
    description: 'Delivery Order lists 500 pcs, physical check found only 450 pcs delivered in 9 boxes. 1 box missing during transit.',
    reportedBy: 'Rian Hidayat (Receiving Staff)',
    reportedDate: '2026-07-27',
    status: 'under_review'
  }
];

export const INITIAL_DIRECT_PURCHASES: DirectPurchaseRecord[] = [
  {
    id: 'DP-2026-031',
    title: 'Emergency Calibration Gas Regulator Fitting',
    purchaserName: 'Eko Prasetyo (Calibration Officer)',
    department: 'Calibration Laboratory',
    purchaseDate: '2026-07-29',
    vendorStoreName: 'Toko Teknik Jaya Glodok',
    amount: 850000,
    paymentStatus: 'reimbursed',
    receiptNumber: 'INV-TJ-8821',
    receiptPhotoUrl: 'receipt_glodok_fitting.jpg',
    userConfirmationStatus: 'confirmed',
    itemsDescription: '1/4" High pressure brass regulator nipple & Teflon sealing tape for N2 calibration gas cylinder.'
  },
  {
    id: 'DP-2026-032',
    title: 'Direct Purchase Solvent Hexane 4 Liters',
    purchaserName: 'Siti Rahmawati (Lab Analyst)',
    department: 'Lube & Fuel Lab',
    purchaseDate: '2026-07-30',
    vendorStoreName: 'PT Brataco Chem',
    amount: 1450000,
    paymentStatus: 'petty_cash_advanced',
    receiptNumber: 'BTC-99120',
    receiptPhotoUrl: 'receipt_brataco_hexane.jpg',
    userConfirmationStatus: 'confirmed',
    itemsDescription: '4L Analytical Grade Hexane for Oil Content Solvent Extraction.'
  }
];

export const INITIAL_ARCHIVED_DOCUMENTS: ArchivedDocument[] = [
  {
    id: 'doc-001',
    docNumber: 'PR-2026-089',
    docType: 'PR',
    title: 'PR Syringe 50ml & Hose',
    relatedEntity: 'Transformer Oil Testing',
    uploadedDate: '2026-07-28',
    fileFormat: 'pdf',
    fileSize: '420 KB',
    tags: ['PR', 'Urgent', 'DGA']
  },
  {
    id: 'doc-002',
    docNumber: 'PO-2026-042',
    docType: 'PO',
    title: 'PO Fuelstat Kits - Conidia',
    relatedEntity: 'PT Conidia Bioscience Asia',
    uploadedDate: '2026-07-30',
    fileFormat: 'pdf',
    fileSize: '680 KB',
    tags: ['PO', 'Fuelstat', 'Marine']
  },
  {
    id: 'doc-003',
    docNumber: 'DO-SCH-99821',
    docType: 'DO',
    title: 'Surat Jalan Schott Glass 500ml',
    relatedEntity: 'PT Schott Glass Indonesia',
    uploadedDate: '2026-07-27',
    fileFormat: 'png',
    fileSize: '1.2 MB',
    tags: ['Surat Jalan', 'Receiving', 'Discrepancy']
  },
  {
    id: 'doc-004',
    docNumber: 'INV-2026-881',
    docType: 'Invoice',
    title: 'Vendor Invoice Plastik Utama Jaya',
    relatedEntity: 'CV Plastik Utama Jaya',
    uploadedDate: '2026-07-26',
    fileFormat: 'pdf',
    fileSize: '510 KB',
    tags: ['Invoice', 'Tagihan', 'Verified']
  },
  {
    id: 'doc-005',
    docNumber: 'B3-MANIFEST-044',
    docType: 'B3_Log',
    title: 'Proper B3 Waste Manifest Solvents Q3',
    relatedEntity: 'KLHK Environmental Audit',
    uploadedDate: '2026-07-20',
    fileFormat: 'pdf',
    fileSize: '2.1 MB',
    tags: ['B3', 'Limbah', 'KLHK', 'Proper']
  }
];

export const INITIAL_PROPER_B3_LOGS: ProperB3Log[] = [
  {
    id: 'b3-log-01',
    materialName: 'Spent Solvent Mixture (Hexane & Toluene)',
    hazardClass: 'Class 3 Flammable Liquid (B3 Waste)',
    sourceProcess: 'Lube Oil TAN/TBN Extraction & Viscosity Cleaning',
    entryDate: '2026-07-29',
    quantityIn: 200,
    unit: 'L',
    storageLocation: 'TPS Limbah B3 Shed - Drum 04',
    wasteManifestNumber: 'MNF-B3-2026-0041',
    complianceOfficer: 'Ir. Hendra Wijaya (HSE Specialist)',
    status: 'stored_safely'
  },
  {
    id: 'b3-log-02',
    materialName: 'Used Transformer Insulating Oil Samples',
    hazardClass: 'Class 9 Miscellaneous Hazardous Liquid',
    sourceProcess: 'DGA & Breakdown Voltage Testing Residuals',
    entryDate: '2026-07-25',
    quantityIn: 350,
    unit: 'L',
    storageLocation: 'TPS Limbah B3 Shed - Tank A',
    wasteManifestNumber: 'MNF-B3-2026-0038',
    complianceOfficer: 'Ir. Hendra Wijaya (HSE Specialist)',
    status: 'disposed_licensed_vendor'
  }
];

export const INITIAL_TICKET_CLAIMS: TicketAccommodationClaim[] = [
  {
    id: 'TC-2026-014',
    employeeName: 'Rudi Hermawan (Senior Field Inspector)',
    department: 'CEMS & GHG Audit',
    purpose: 'CEMS RATA Audit & Stack Sampling at PT Semen Indonesia Tuban Plant',
    tripDates: '2026-07-20 to 2026-07-24',
    transportExpense: 3450000,
    lodgingExpense: 2800000,
    totalClaim: 6250000,
    status: 'approved',
    receiptsCount: 6
  },
  {
    id: 'TC-2026-015',
    employeeName: 'Agus Pratama (Transformer Maintenance Engineer)',
    department: 'Transformer Oil Testing',
    purpose: 'On-site Transformer Oil Degassing & Filtration at PLTU Suralaya Unit 5',
    tripDates: '2026-07-26 to 2026-07-28',
    transportExpense: 1850000,
    lodgingExpense: 1600000,
    totalClaim: 3450000,
    status: 'pending',
    receiptsCount: 4
  }
];
