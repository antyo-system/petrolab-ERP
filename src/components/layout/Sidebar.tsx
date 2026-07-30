import React from 'react';
import { 
  LayoutDashboard, 
  FileCheck, 
  ShoppingBag, 
  Truck, 
  CreditCard, 
  Building2, 
  FolderArchive, 
  Biohazard, 
  Package, 
  FlaskConical, 
  Ticket
} from 'lucide-react';
import { ActiveTab } from '../../types/erp';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  pendingPRCount: number;
  pendingDOCount: number;
  openDiscrepanciesCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingPRCount,
  pendingDOCount,
  openDiscrepanciesCount
}) => {
  return (
    <aside className="sidebar-container">
      <style>{`
        .sidebar-container {
          width: 250px;
          background: #ffffff;
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 20px 12px;
          user-select: none;
          flex-shrink: 0;
          box-shadow: 2px 0 6px rgba(0, 0, 0, 0.02);
        }

        .nav-section-label {
          font-family: var(--font-heading);
          font-size: 10px;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 14px 14px 6px;
        }

        .nav-group {
          display: flex;
          flex-direction: column;
          gap: 3px;
          margin-bottom: 12px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          color: #334155;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .nav-item-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-item:hover {
          background: #f1f5f9;
          color: #004797;
        }

        .nav-item.active {
          background: #004797;
          color: #ffffff;
          font-weight: 700;
          box-shadow: 0 2px 6px rgba(0, 71, 151, 0.25);
        }

        .nav-badge {
          background: #fdb813;
          color: #0f172a;
          font-size: 10px;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: var(--radius-full);
        }

        .nav-badge-red {
          background: #dc2626;
          color: #ffffff;
        }

        .sidebar-footer {
          margin-top: auto;
          padding: 14px;
          background: #f8fafc;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          font-size: 11px;
          color: #64748b;
        }

        .system-status-indicator {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #059669;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #059669;
        }
      `}</style>

      <div className="nav-section-label">Core Operations</div>
      <div className="nav-group">
        <div 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <div className="nav-item-left">
            <LayoutDashboard width={18} height={18} />
            <span>Dashboard</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'purchase_requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('purchase_requests')}
        >
          <div className="nav-item-left">
            <FileCheck width={18} height={18} />
            <span>Purchase Requests</span>
          </div>
          {pendingPRCount > 0 && (
            <span className="nav-badge">{pendingPRCount}</span>
          )}
        </div>

        <div 
          className={`nav-item ${activeTab === 'purchase_orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('purchase_orders')}
        >
          <div className="nav-item-left">
            <ShoppingBag width={18} height={18} />
            <span>Purchase Orders</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'goods_receiving' ? 'active' : ''}`}
          onClick={() => setActiveTab('goods_receiving')}
        >
          <div className="nav-item-left">
            <Truck width={18} height={18} />
            <span>Goods Receiving</span>
          </div>
          {openDiscrepanciesCount > 0 ? (
            <span className="nav-badge nav-badge-red">{openDiscrepanciesCount}</span>
          ) : pendingDOCount > 0 ? (
            <span className="nav-badge">{pendingDOCount}</span>
          ) : null}
        </div>
      </div>

      <div className="nav-section-label">Field & Vendors</div>
      <div className="nav-group">
        <div 
          className={`nav-item ${activeTab === 'direct_purchases' ? 'active' : ''}`}
          onClick={() => setActiveTab('direct_purchases')}
        >
          <div className="nav-item-left">
            <CreditCard width={18} height={18} />
            <span>Direct Purchases</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'vendor_directory' ? 'active' : ''}`}
          onClick={() => setActiveTab('vendor_directory')}
        >
          <div className="nav-item-left">
            <Building2 width={18} height={18} />
            <span>Vendor Directory</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'ticket_claims' ? 'active' : ''}`}
          onClick={() => setActiveTab('ticket_claims')}
        >
          <div className="nav-item-left">
            <Ticket width={18} height={18} />
            <span>Travel & Tickets</span>
          </div>
        </div>
      </div>

      <div className="nav-section-label">Compliance & Catalog</div>
      <div className="nav-group">
        <div 
          className={`nav-item ${activeTab === 'document_vault' ? 'active' : ''}`}
          onClick={() => setActiveTab('document_vault')}
        >
          <div className="nav-item-left">
            <FolderArchive width={18} height={18} />
            <span>Document Vault</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'proper_b3' ? 'active' : ''}`}
          onClick={() => setActiveTab('proper_b3')}
        >
          <div className="nav-item-left">
            <Biohazard width={18} height={18} />
            <span>Proper B3 Log</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'product_catalog' ? 'active' : ''}`}
          onClick={() => setActiveTab('product_catalog')}
        >
          <div className="nav-item-left">
            <Package width={18} height={18} />
            <span>Product Catalog</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'lab_services' ? 'active' : ''}`}
          onClick={() => setActiveTab('lab_services')}
        >
          <div className="nav-item-left">
            <FlaskConical width={18} height={18} />
            <span>Lab Services</span>
          </div>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="system-status-indicator">
          <div className="status-dot"></div>
          <span>ERP System Online</span>
        </div>
        <div>KAN Accredited LP-085-IDN</div>
        <div>PT Petrolab Services © 2026</div>
      </div>
    </aside>
  );
};
