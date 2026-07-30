export type ActiveTab = 
  | 'dashboard'
  | 'purchase_requests'
  | 'purchase_orders'
  | 'goods_receiving'
  | 'direct_purchases'
  | 'vendor_directory'
  | 'document_vault'
  | 'proper_b3'
  | 'product_catalog'
  | 'lab_services'
  | 'ticket_claims';

export type PriorityLevel = 'low' | 'normal' | 'urgent' | 'critical';

export type Department = 
  | 'Lube & Fuel Lab'
  | 'Transformer Oil Testing'
  | 'Environmental & IH'
  | 'LSPro Product Certification'
  | 'Calibration Laboratory'
  | 'Petrolab Institute'
  | 'CEMS & GHG Audit'
  | 'Procurement & Logistics'
  | 'Quality Assurance';

export type PRStatus = 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'po_created';
export type POStatus = 'draft' | 'issued' | 'partially_received' | 'fully_received' | 'completed' | 'cancelled';
export type DOStatus = 'pending_inspection' | 'matched' | 'discrepancy_reported' | 'accepted_with_notes';
export type PaymentMethod = 'bank_transfer' | 'petty_cash' | 'credit_card' | 'reimbursement';

export interface PRItem {
  id: string;
  itemName: string;
  category: string;
  quantity: number;
  unit: string;
  estimatedUnitPrice: number;
  specification: string;
  purpose: string;
}

export interface PurchaseRequest {
  id: string; // e.g. PR-2026-089
  title: string;
  department: Department;
  requesterName: string;
  requestDate: string;
  targetDeliveryDate: string;
  priority: PriorityLevel;
  status: PRStatus;
  items: PRItem[];
  totalEstimatedAmount: number;
  approvalFlow: {
    supervisor: 'pending' | 'approved' | 'rejected';
    procurementLead: 'pending' | 'approved' | 'rejected';
    financeManager: 'pending' | 'approved' | 'rejected';
  };
  notes?: string;
}

export interface POItem {
  id: string;
  prItemId?: string;
  itemName: string;
  quantityOrdered: number;
  quantityReceived: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PurchaseOrder {
  id: string; // e.g. PO-2026-042
  prId?: string;
  vendorId: string;
  vendorName: string;
  issueDate: string;
  expectedDeliveryDate: string;
  status: POStatus;
  items: POItem[];
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
  paymentTerms: string;
  internalNotes?: string;
  createdByName: string;
}

export interface DiscrepancyReport {
  id: string;
  doNumber: string;
  poNumber: string;
  item: string;
  expectedQty: number;
  receivedQty: number;
  defectType: 'shortage' | 'damaged' | 'wrong_item' | 'expired' | 'quality_fail';
  description: string;
  reportedBy: string;
  reportedDate: string;
  status: 'open' | 'under_review' | 'resolved' | 'credit_note_issued';
  evidencePhotos?: string[];
}

export interface GoodsReceivingRecord {
  id: string; // e.g. GR-2026-112
  poNumber: string;
  vendorName: string;
  deliveryOrderNumber: string; // Surat Jalan
  receivedDate: string;
  receivedBy: string;
  status: DOStatus;
  itemsReceived: {
    itemName: string;
    orderedQty: number;
    deliveredQty: number;
    unit: string;
    condition: 'good' | 'damaged' | 'partial';
  }[];
  destinationDepartment: Department;
  warehouseLocation: string;
  discrepancyId?: string;
  doDocumentUrl?: string;
}

export interface DirectPurchaseRecord {
  id: string; // e.g. DP-2026-031
  title: string;
  purchaserName: string;
  department: Department;
  purchaseDate: string;
  vendorStoreName: string;
  amount: number;
  paymentStatus: 'paid_out_of_pocket' | 'reimbursed' | 'petty_cash_advanced';
  receiptNumber: string;
  receiptPhotoUrl: string;
  userConfirmationStatus: 'confirmed' | 'pending_confirmation' | 'item_changed';
  itemsDescription: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  rating: number; // 1-5
  status: 'verified' | 'pending_registration' | 'suspended';
  taxId: string; // NPWP
  registrationDocs: {
    npwpUrl?: string;
    nibUrl?: string;
    bankAccountUrl?: string;
    isoCertUrl?: string;
  };
  catalogsCount: number;
}

export interface ArchivedDocument {
  id: string;
  docNumber: string;
  docType: 'PR' | 'PO' | 'DO' | 'Invoice' | 'Vendor_Legal' | 'B3_Log' | 'Ticket_Claim';
  title: string;
  relatedEntity: string;
  uploadedDate: string;
  fileFormat: 'pdf' | 'png' | 'docx';
  fileSize: string;
  tags: string[];
}

export interface ProperB3Log {
  id: string;
  materialName: string;
  hazardClass: string;
  sourceProcess: string;
  entryDate: string;
  quantityIn: number;
  unit: 'L' | 'Kg' | 'Vials' | 'Drums';
  storageLocation: string;
  wasteManifestNumber: string;
  complianceOfficer: string;
  status: 'stored_safely' | 'processed' | 'disposed_licensed_vendor';
}

export interface PetrolabProduct {
  id: string;
  sku: string;
  name: string;
  category: 'Sampling Supplies' | 'Testing Equipment' | 'Consumables' | 'Containers';
  description: string;
  stockQty: number;
  minThreshold: number;
  unit: string;
  unitPrice: number;
  badge?: string;
  image: string;
}

export interface LabServiceCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  testingParametersCount: number;
  accreditation: string;
  featuredParameters: string[];
}

export interface TicketAccommodationClaim {
  id: string;
  employeeName: string;
  department: Department;
  purpose: string;
  tripDates: string;
  transportExpense: number;
  lodgingExpense: number;
  totalClaim: number;
  status: 'pending' | 'approved' | 'paid';
  receiptsCount: number;
}
