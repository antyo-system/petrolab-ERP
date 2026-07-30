import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { PurchaseRequestList } from './components/procurement/PurchaseRequestList';
import { CreatePRModal } from './components/procurement/CreatePRModal';
import { PurchaseOrderList } from './components/procurement/PurchaseOrderList';
import { CreatePOModal } from './components/procurement/CreatePOModal';
import { GoodsReceivingList } from './components/receiving/GoodsReceivingList';
import { MatchDOModal } from './components/receiving/MatchDOModal';
import { DiscrepancyModal } from './components/receiving/DiscrepancyModal';
import { DirectPurchaseLog } from './components/directPurchase/DirectPurchaseLog';
import { CreateDirectPurchaseModal } from './components/directPurchase/CreateDirectPurchaseModal';
import { VendorDirectory } from './components/vendors/VendorDirectory';
import { RegisterVendorModal } from './components/vendors/RegisterVendorModal';
import { DocumentVault } from './components/archive/DocumentVault';
import { ProperB3Log } from './components/archive/ProperB3Log';
import { TicketAccommodationList } from './components/procurement/TicketAccommodationList';
import { ProductCatalog } from './components/inventory/ProductCatalog';
import { LabServicesView } from './components/services/LabServicesView';

import { ActiveTab, PurchaseRequest, PurchaseOrder, GoodsReceivingRecord, DiscrepancyReport, DirectPurchaseRecord, Vendor, ProperB3Log as ProperB3LogType, TicketAccommodationClaim } from './types/erp';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_SERVICES, 
  INITIAL_VENDORS, 
  INITIAL_PURCHASE_REQUESTS, 
  INITIAL_PURCHASE_ORDERS, 
  INITIAL_RECEIVING_RECORDS, 
  INITIAL_DISCREPANCIES, 
  INITIAL_DIRECT_PURCHASES, 
  INITIAL_ARCHIVED_DOCUMENTS, 
  INITIAL_PROPER_B3_LOGS, 
  INITIAL_TICKET_CLAIMS 
} from './services/mockData';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Main state stores
  const [products] = useState(INITIAL_PRODUCTS);
  const [services] = useState(INITIAL_SERVICES);
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [purchaseRequests, setPurchaseRequests] = useState<PurchaseRequest[]>(INITIAL_PURCHASE_REQUESTS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_PURCHASE_ORDERS);
  const [receivingRecords, setReceivingRecords] = useState<GoodsReceivingRecord[]>(INITIAL_RECEIVING_RECORDS);
  const [discrepancies, setDiscrepancies] = useState<DiscrepancyReport[]>(INITIAL_DISCREPANCIES);
  const [directPurchases, setDirectPurchases] = useState<DirectPurchaseRecord[]>(INITIAL_DIRECT_PURCHASES);
  const [archivedDocuments, setArchivedDocuments] = useState(INITIAL_ARCHIVED_DOCUMENTS);
  const [b3Logs, setB3Logs] = useState<ProperB3LogType[]>(INITIAL_PROPER_B3_LOGS);
  const [ticketClaims, setTicketClaims] = useState<TicketAccommodationClaim[]>(INITIAL_TICKET_CLAIMS);

  // Modal Control States
  const [isCreatePROpen, setIsCreatePROpen] = useState(false);
  const [isCreatePOOpen, setIsCreatePOOpen] = useState(false);
  const [poFromPR, setPoFromPR] = useState<PurchaseRequest | null>(null);
  const [isMatchDOOpen, setIsMatchDOOpen] = useState(false);
  const [preselectedPOForDO, setPreselectedPOForDO] = useState<PurchaseOrder | null>(null);
  const [isDiscrepanciesOpen, setIsDiscrepanciesOpen] = useState(false);
  const [isCreateDPOpen, setIsCreateDPOpen] = useState(false);
  const [isRegisterVendorOpen, setIsRegisterVendorOpen] = useState(false);

  // Handlers
  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleAddPR = (newPR: PurchaseRequest) => {
    setPurchaseRequests([newPR, ...purchaseRequests]);
    setArchivedDocuments([
      {
        id: `doc-${Date.now()}`,
        docNumber: newPR.id,
        docType: 'PR',
        title: newPR.title,
        relatedEntity: newPR.department,
        uploadedDate: newPR.requestDate,
        fileFormat: 'pdf',
        fileSize: '350 KB',
        tags: ['PR', newPR.priority, newPR.department]
      },
      ...archivedDocuments
    ]);
  };

  const handleApprovePR = (prId: string) => {
    setPurchaseRequests(purchaseRequests.map(pr => {
      if (pr.id === prId) {
        return {
          ...pr,
          status: 'approved',
          approvalFlow: { supervisor: 'approved', procurementLead: 'approved', financeManager: 'approved' }
        };
      }
      return pr;
    }));
  };

  const handleGeneratePOFromPR = (pr: PurchaseRequest) => {
    setPoFromPR(pr);
    setIsCreatePOOpen(true);
  };

  const handleAddPO = (newPO: PurchaseOrder) => {
    setPurchaseOrders([newPO, ...purchaseOrders]);
    if (newPO.prId) {
      setPurchaseRequests(purchaseRequests.map(pr => pr.id === newPO.prId ? { ...pr, status: 'po_created' } : pr));
    }
    setArchivedDocuments([
      {
        id: `doc-${Date.now()}`,
        docNumber: newPO.id,
        docType: 'PO',
        title: `PO ${newPO.id} - ${newPO.vendorName}`,
        relatedEntity: newPO.vendorName,
        uploadedDate: newPO.issueDate,
        fileFormat: 'pdf',
        fileSize: '580 KB',
        tags: ['PO', newPO.vendorName]
      },
      ...archivedDocuments
    ]);
  };

  const handleOpenReceiveDOForPO = (po: PurchaseOrder) => {
    setPreselectedPOForDO(po);
    setIsMatchDOOpen(true);
  };

  const handleAddReceivingRecord = (
    newRecord: GoodsReceivingRecord, 
    hasDiscrepancy: boolean, 
    discrepancyData?: DiscrepancyReport
  ) => {
    setReceivingRecords([newRecord, ...receivingRecords]);
    if (hasDiscrepancy && discrepancyData) {
      setDiscrepancies([discrepancyData, ...discrepancies]);
    }
    setPurchaseOrders(purchaseOrders.map(po => {
      if (po.id === newRecord.poNumber) {
        return {
          ...po,
          status: hasDiscrepancy ? 'partially_received' : 'fully_received'
        };
      }
      return po;
    }));
    setArchivedDocuments([
      {
        id: `doc-${Date.now()}`,
        docNumber: newRecord.deliveryOrderNumber,
        docType: 'DO',
        title: `Surat Jalan DO ${newRecord.deliveryOrderNumber}`,
        relatedEntity: newRecord.vendorName,
        uploadedDate: newRecord.receivedDate,
        fileFormat: 'pdf',
        fileSize: '920 KB',
        tags: ['DO', 'Surat Jalan', newRecord.destinationDepartment]
      },
      ...archivedDocuments
    ]);
  };

  const handleResolveDiscrepancy = (id: string) => {
    setDiscrepancies(discrepancies.map(d => d.id === id ? { ...d, status: 'resolved' } : d));
  };

  const handleAddDirectPurchase = (record: DirectPurchaseRecord) => {
    setDirectPurchases([record, ...directPurchases]);
  };

  const handleRegisterVendor = (vendor: Vendor) => {
    setVendors([vendor, ...vendors]);
  };

  const handleAddB3Log = (log: ProperB3LogType) => {
    setB3Logs([log, ...b3Logs]);
    setArchivedDocuments([
      {
        id: `doc-${Date.now()}`,
        docNumber: log.wasteManifestNumber,
        docType: 'B3_Log',
        title: `Proper B3 Log - ${log.materialName}`,
        relatedEntity: 'KLHK Environmental Compliance',
        uploadedDate: log.entryDate,
        fileFormat: 'pdf',
        fileSize: '1.4 MB',
        tags: ['B3', 'Limbah', 'KLHK']
      },
      ...archivedDocuments
    ]);
  };

  const handleAddTicketClaim = (claim: TicketAccommodationClaim) => {
    setTicketClaims([claim, ...ticketClaims]);
  };

  const pendingPRCount = purchaseRequests.filter(pr => pr.status === 'pending_approval').length;
  const pendingDOCount = receivingRecords.filter(r => r.status === 'pending_inspection').length;
  const openDiscrepanciesCount = discrepancies.filter(d => d.status !== 'resolved').length;

  return (
    <div className="app-container">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingPRCount={pendingPRCount}
        pendingDOCount={pendingDOCount}
        openDiscrepanciesCount={openDiscrepanciesCount}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />

      <main className="main-content">
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={handleToggleSidebar}
        />

        <div className="content-body">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              purchaseRequests={purchaseRequests}
              purchaseOrders={purchaseOrders}
              receivingRecords={receivingRecords}
              b3Logs={b3Logs}
              products={products}
              setActiveTab={setActiveTab}
              openCreatePRModal={() => setIsCreatePROpen(true)}
              openMatchDOModal={() => setIsMatchDOOpen(true)}
              openCreateDPModal={() => setIsCreateDPOpen(true)}
            />
          )}

          {activeTab === 'purchase_requests' && (
            <PurchaseRequestList
              purchaseRequests={purchaseRequests}
              onOpenCreatePR={() => setIsCreatePROpen(true)}
              onApprovePR={handleApprovePR}
              onGeneratePO={handleGeneratePOFromPR}
            />
          )}

          {activeTab === 'purchase_orders' && (
            <PurchaseOrderList
              purchaseOrders={purchaseOrders}
              onOpenCreatePO={() => { setPoFromPR(null); setIsCreatePOOpen(true); }}
              onReceiveDOForPO={handleOpenReceiveDOForPO}
            />
          )}

          {activeTab === 'goods_receiving' && (
            <GoodsReceivingList
              receivingRecords={receivingRecords}
              discrepancies={discrepancies}
              onOpenMatchDO={() => setIsMatchDOOpen(true)}
              onOpenDiscrepanciesModal={() => setIsDiscrepanciesOpen(true)}
            />
          )}

          {activeTab === 'direct_purchases' && (
            <DirectPurchaseLog
              directPurchases={directPurchases}
              onOpenCreateDP={() => setIsCreateDPOpen(true)}
            />
          )}

          {activeTab === 'vendor_directory' && (
            <VendorDirectory
              vendors={vendors}
              onOpenRegisterVendor={() => setIsRegisterVendorOpen(true)}
            />
          )}

          {activeTab === 'document_vault' && (
            <DocumentVault documents={archivedDocuments} />
          )}

          {activeTab === 'proper_b3' && (
            <ProperB3Log b3Logs={b3Logs} onAddB3Log={handleAddB3Log} />
          )}

          {activeTab === 'ticket_claims' && (
            <TicketAccommodationList claims={ticketClaims} onAddClaim={handleAddTicketClaim} />
          )}

          {activeTab === 'product_catalog' && (
            <ProductCatalog products={products} onOpenCreatePR={() => setIsCreatePROpen(true)} />
          )}

          {activeTab === 'lab_services' && (
            <LabServicesView services={services} />
          )}
        </div>
      </main>

      {/* Global Modals */}
      <CreatePRModal
        isOpen={isCreatePROpen}
        onClose={() => setIsCreatePROpen(false)}
        onSubmit={handleAddPR}
      />

      <CreatePOModal
        isOpen={isCreatePOOpen}
        onClose={() => { setIsCreatePOOpen(false); setPoFromPR(null); }}
        onSubmit={handleAddPO}
        vendors={vendors}
        fromPR={poFromPR}
      />

      <MatchDOModal
        isOpen={isMatchDOOpen}
        onClose={() => { setIsMatchDOOpen(false); setPreselectedPOForDO(null); }}
        onSubmit={handleAddReceivingRecord}
        purchaseOrders={purchaseOrders}
        preselectedPO={preselectedPOForDO}
      />

      <DiscrepancyModal
        isOpen={isDiscrepanciesOpen}
        onClose={() => setIsDiscrepanciesOpen(false)}
        discrepancies={discrepancies}
        onResolveDiscrepancy={handleResolveDiscrepancy}
      />

      <CreateDirectPurchaseModal
        isOpen={isCreateDPOpen}
        onClose={() => setIsCreateDPOpen(false)}
        onSubmit={handleAddDirectPurchase}
      />

      <RegisterVendorModal
        isOpen={isRegisterVendorOpen}
        onClose={() => setIsRegisterVendorOpen(false)}
        onSubmit={handleRegisterVendor}
      />
    </div>
  );
};
