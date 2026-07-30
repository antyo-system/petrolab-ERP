import React from 'react';
import { Search, FileText, FlaskConical, Phone, Mail, Clock, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { ActiveTab } from '../../types/erp';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  isSidebarCollapsed,
  onToggleSidebar
}) => {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'ERP Operations Command Dashboard';
      case 'purchase_requests': return 'Purchase Request (PR) Management';
      case 'purchase_orders': return 'Purchase Order (PO) Engine';
      case 'goods_receiving': return 'Goods Receiving Dock & DO Matching';
      case 'direct_purchases': return 'Field Direct Purchase & Petty Cash Log';
      case 'vendor_directory': return 'Vendor Directory & Registration';
      case 'document_vault': return 'Central Archival & Compliance Vault';
      case 'proper_b3': return 'Proper B3 Waste & Chemical Log';
      case 'product_catalog': return 'Sampling Supplies & Equipment Inventory';
      case 'lab_services': return 'Laboratory Testing & Service Catalog';
      case 'ticket_claims': return 'Travel Ticket & Accommodation Claims';
      default: return 'Petrolab Services ERP';
    }
  };

  return (
    <header className="header-wrapper">
      <style>{`
        .header-wrapper {
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .top-info-bar {
          background: #003673;
          color: #ffffff;
          font-size: 11px;
          padding: 6px 36px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .top-info-left, .top-info-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .top-info-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #e0f2fe;
        }

        .main-navbar {
          height: 64px;
          background: #ffffff;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 36px;
        }

        .brand-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sidebar-toggle-nav-btn {
          background: #e0f2fe;
          color: #004797;
          border: 1px solid #bae6fd;
          border-radius: var(--radius-sm);
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          margin-right: 4px;
        }

        .sidebar-toggle-nav-btn:hover {
          background: #004797;
          color: #ffffff;
        }

        .logo-symbol {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #004797 0%, #002654 60%, #fdb813 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 2px 6px rgba(0, 71, 151, 0.3);
        }

        .brand-title {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 16px;
          color: #004797;
          letter-spacing: 0.04em;
          line-height: 1.1;
        }

        .brand-sub {
          font-size: 9px;
          color: #64748b;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .page-header-title {
          font-family: var(--font-heading);
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          padding-left: 18px;
          border-left: 2px solid #e2e8f0;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .nav-search {
          position: relative;
          width: 260px;
        }

        .nav-search input {
          width: 100%;
          padding: 8px 12px 8px 36px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: var(--radius-full);
          color: var(--text-main);
          font-size: 12px;
          outline: none;
        }

        .nav-search input:focus {
          border-color: var(--primary-blue);
          background: #ffffff;
        }

        .nav-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          width: 14px;
          height: 14px;
        }

        .vault-btn {
          background: #e0f2fe;
          color: #004797;
          border: 1px solid #bae6fd;
          border-radius: var(--radius-sm);
          padding: 6px 14px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }

        .vault-btn:hover {
          background: #004797;
          color: #ffffff;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-left: 14px;
          border-left: 1px solid #e2e8f0;
        }

        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #004797;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 12px;
        }

        .user-name {
          font-size: 12px;
          font-weight: 700;
          color: #0f172a;
        }

        .user-role {
          font-size: 10px;
          color: #64748b;
        }
      `}</style>

      {/* Top Royal Blue Bar */}
      <div className="top-info-bar">
        <div className="top-info-left">
          <div className="top-info-item">
            <Mail width={12} height={12} style={{ color: '#fdb813' }} />
            <span>contact@petrolab.co.id</span>
          </div>
          <div className="top-info-item">
            <Phone width={12} height={12} style={{ color: '#fdb813' }} />
            <span>62–21 2968 8694</span>
          </div>
        </div>
        <div className="top-info-right">
          <div className="top-info-item">
            <Clock width={12} height={12} style={{ color: '#fdb813' }} />
            <span>Mon – Fri : 8:00 – 17:00</span>
          </div>
          <span style={{ background: '#002654', padding: '2px 8px', borderRadius: '4px', fontWeight: 700, color: '#fdb813' }}>
            ISO 17025 ACCREDITED
          </span>
        </div>
      </div>

      {/* Main Clean White Navbar */}
      <div className="main-navbar">
        <div className="brand-container">
          <button
            className="sidebar-toggle-nav-btn"
            onClick={onToggleSidebar}
            title={isSidebarCollapsed ? "Unhide Navigation Sidebar" : "Hide Navigation Sidebar"}
          >
            {isSidebarCollapsed ? <PanelLeftOpen width={18} height={18} /> : <PanelLeftClose width={18} height={18} />}
          </button>

          <div className="logo-symbol">
            <FlaskConical width={20} height={20} />
          </div>
          <div>
            <div className="brand-title">PETROLAB SERVICES</div>
            <div className="brand-sub">Enterprise ERP System</div>
          </div>
          <div className="page-header-title">{getTabTitle()}</div>
        </div>

        <div className="nav-right">
          <div className="nav-search">
            <Search className="nav-search-icon" />
            <input
              type="text"
              placeholder="Search PR, PO, DO, Vendor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button 
            className="vault-btn"
            onClick={() => setActiveTab('document_vault')}
            title="Open Document Vault"
          >
            <FileText width={14} height={14} />
            Doc Vault
          </button>

          <div className="user-profile">
            <div className="avatar">PS</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="user-name">Procurement Admin</span>
              <span className="user-role">PT Petrolab Services</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
