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
  Ticket,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ActiveTab } from '../../types/erp';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  pendingPRCount: number;
  pendingDOCount: number;
  openDiscrepanciesCount: number;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingPRCount,
  pendingDOCount,
  openDiscrepanciesCount,
  isCollapsed,
  onToggleCollapse
}) => {
  return (
    <aside className={`sidebar-container ${isCollapsed ? 'collapsed' : ''}`}>
      <style>{`
        .sidebar-container {
          width: 250px;
          background: #ffffff;
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 16px 12px;
          user-select: none;
          flex-shrink: 0;
          box-shadow: 2px 0 6px rgba(0, 0, 0, 0.02);
          transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1), padding 0.25s ease;
          overflow: hidden;
          position: relative;
        }

        .sidebar-container.collapsed {
          width: 68px;
          padding: 16px 8px;
        }

        .sidebar-header-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 4px 8px 12px;
          border-bottom: 1px solid #f1f5f9;
          margin-bottom: 8px;
        }

        .sidebar-container.collapsed .sidebar-header-toggle {
          justify-content: center;
          padding: 4px 0 12px;
        }

        .toggle-collapse-btn {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #004797;
          border-radius: var(--radius-sm);
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .toggle-collapse-btn:hover {
          background: #004797;
          color: #ffffff;
        }

        .nav-section-label {
          font-family: var(--font-heading);
          font-size: 10px;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 12px 10px 4px;
          white-space: nowrap;
          transition: opacity 0.2s ease;
        }

        .sidebar-container.collapsed .nav-section-label {
          display: none;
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
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          color: #334155;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .sidebar-container.collapsed .nav-item {
          justify-content: center;
          padding: 10px 0;
        }

        .nav-item-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sidebar-container.collapsed .nav-item-left span {
          display: none;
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

        .sidebar-container.collapsed .nav-badge {
          position: absolute;
          top: 4px;
          right: 4px;
          font-size: 9px;
          padding: 1px 4px;
        }

        .nav-badge-red {
          background: #dc2626;
          color: #ffffff;
        }

        .sidebar-footer {
          margin-top: auto;
          padding: 12px;
          background: #f8fafc;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          font-size: 11px;
          color: #64748b;
          white-space: nowrap;
        }

        .sidebar-container.collapsed .sidebar-footer {
          display: none;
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

      {/* Header Collapse Toggle Bar */}
      <div className="sidebar-header-toggle">
        {!isCollapsed && (
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#004797', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Navigation Menu
          </span>
        )}
        <button
          className="toggle-collapse-btn"
          onClick={onToggleCollapse}
          title={isCollapsed ? "Expand Navigation Sidebar" : "Hide Navigation Sidebar"}
        >
          {isCollapsed ? <ChevronRight width={16} height={16} /> : <ChevronLeft width={16} height={16} />}
        </button>
      </div>

      <div className="nav-section-label">Core Operations</div>
      <div className="nav-group">
        <div 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
          title="Dashboard Overview"
        >
          <div className="nav-item-left">
            <LayoutDashboard width={18} height={18} />
            <span>Dashboard</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'purchase_requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('purchase_requests')}
          title="Purchase Requests (PR)"
          style={{ position: 'relative' }}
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
          title="Purchase Orders (PO)"
        >
          <div className="nav-item-left">
            <ShoppingBag width={18} height={18} />
            <span>Purchase Orders</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'goods_receiving' ? 'active' : ''}`}
          onClick={() => setActiveTab('goods_receiving')}
          title="Goods Receiving & DO Matching"
          style={{ position: 'relative' }}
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
          title="Field Direct Purchases & Petty Cash"
        >
          <div className="nav-item-left">
            <CreditCard width={18} height={18} />
            <span>Direct Purchases</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'vendor_directory' ? 'active' : ''}`}
          onClick={() => setActiveTab('vendor_directory')}
          title="Approved Vendor Directory"
        >
          <div className="nav-item-left">
            <Building2 width={18} height={18} />
            <span>Vendor Directory</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'ticket_claims' ? 'active' : ''}`}
          onClick={() => setActiveTab('ticket_claims')}
          title="Travel Tickets & Accommodation Claims"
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
          title="Central Archival Document Vault"
        >
          <div className="nav-item-left">
            <FolderArchive width={18} height={18} />
            <span>Document Vault</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'proper_b3' ? 'active' : ''}`}
          onClick={() => setActiveTab('proper_b3')}
          title="Proper B3 Hazardous Waste Log"
        >
          <div className="nav-item-left">
            <Biohazard width={18} height={18} />
            <span>Proper B3 Log</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'product_catalog' ? 'active' : ''}`}
          onClick={() => setActiveTab('product_catalog')}
          title="Sampling Supplies & Inventory Catalog"
        >
          <div className="nav-item-left">
            <Package width={18} height={18} />
            <span>Product Catalog</span>
          </div>
        </div>

        <div 
          className={`nav-item ${activeTab === 'lab_services' ? 'active' : ''}`}
          onClick={() => setActiveTab('lab_services')}
          title="Laboratory Testing Services Scope"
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
