import React from 'react';
import { 
  FileCheck, 
  ShoppingBag, 
  Truck, 
  Biohazard, 
  PlusCircle, 
  AlertTriangle, 
  Package, 
  Clock, 
  ArrowRight 
} from 'lucide-react';
import { 
  PurchaseRequest, 
  PurchaseOrder, 
  GoodsReceivingRecord, 
  ProperB3Log, 
  PetrolabProduct, 
  ActiveTab 
} from '../../types/erp';

interface DashboardOverviewProps {
  purchaseRequests: PurchaseRequest[];
  purchaseOrders: PurchaseOrder[];
  receivingRecords: GoodsReceivingRecord[];
  b3Logs: ProperB3Log[];
  products: PetrolabProduct[];
  setActiveTab: (tab: ActiveTab) => void;
  openCreatePRModal: () => void;
  openMatchDOModal: () => void;
  openCreateDPModal: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  purchaseRequests,
  purchaseOrders,
  receivingRecords,
  b3Logs,
  products,
  setActiveTab,
  openCreatePRModal,
  openMatchDOModal,
  openCreateDPModal
}) => {
  const pendingPRs = purchaseRequests.filter(pr => pr.status === 'pending_approval');
  const totalPRSpend = purchaseRequests.reduce((sum, pr) => sum + pr.totalEstimatedAmount, 0);
  
  const activePOs = purchaseOrders.filter(po => po.status === 'issued' || po.status === 'partially_received');
  const totalPOSpend = purchaseOrders.reduce((sum, po) => sum + po.grandTotal, 0);

  const pendingDOs = receivingRecords.filter(r => r.status === 'pending_inspection' || r.status === 'discrepancy_reported');
  
  const totalB3Volume = b3Logs.reduce((sum, log) => sum + log.quantityIn, 0);

  const lowStockProducts = products.filter(p => p.stockQty <= p.minThreshold * 1.5);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="dashboard-container">
      <style>{`
        .dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .dashboard-title-group h1 {
          font-size: 22px;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .dashboard-title-group p {
          color: #64748b;
          font-size: 13px;
        }

        .quick-actions-bar {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .dashboard-grid-main {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          margin-bottom: 28px;
        }

        @media (max-width: 1200px) {
          .dashboard-grid-main {
            grid-template-columns: 1fr;
          }
        }

        .recent-section {
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 20px;
          box-shadow: var(--shadow-sm);
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .section-title {
          font-size: 15px;
          color: #0f172a;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .view-all-link {
          color: #004797;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          text-decoration: none;
        }

        .view-all-link:hover {
          text-decoration: underline;
        }

        .stock-alert-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          background: #f8fafc;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          margin-bottom: 10px;
        }

        .stock-info {
          display: flex;
          flex-direction: column;
        }

        .stock-name {
          font-weight: 700;
          font-size: 13px;
          color: #0f172a;
        }

        .stock-sku {
          font-size: 11px;
          color: #64748b;
        }

        .stock-qty-badge {
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 12px;
        }

        .action-card {
          background: #e0f2fe;
          border: 1px solid #bae6fd;
          border-radius: var(--radius-md);
          padding: 20px;
          margin-top: 20px;
        }

        .action-card h4 {
          color: #004797;
          font-size: 14px;
          margin-bottom: 6px;
        }

        .action-card p {
          color: #334155;
          font-size: 12px;
          margin-bottom: 14px;
        }
      `}</style>

      {/* Header & Quick Action Buttons */}
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>PT Petrolab Services Command Center</h1>
          <p>Analytical Testing, Procurement Pipeline, DO Receiving & Proper B3 Management</p>
        </div>
        <div className="quick-actions-bar">
          <button className="btn btn-primary" onClick={openCreatePRModal}>
            <PlusCircle width={16} height={16} />
            + New Purchase Request
          </button>
          <button className="btn btn-warning" onClick={openMatchDOModal}>
            <Truck width={16} height={16} />
            Receive DO / Surat Jalan
          </button>
          <button className="btn btn-secondary" onClick={openCreateDPModal}>
            Direct Purchase Log
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        <div className="kpi-card cyan" onClick={() => setActiveTab('purchase_requests')} style={{ cursor: 'pointer' }}>
          <div className="kpi-header">
            <span>Purchase Requests</span>
            <div className="kpi-icon"><FileCheck width={20} height={20} /></div>
          </div>
          <div className="kpi-value">{pendingPRs.length} Pending</div>
          <div className="kpi-subtext">Total Est: {formatCurrency(totalPRSpend)}</div>
        </div>

        <div className="kpi-card emerald" onClick={() => setActiveTab('purchase_orders')} style={{ cursor: 'pointer' }}>
          <div className="kpi-header">
            <span>Active Purchase Orders</span>
            <div className="kpi-icon"><ShoppingBag width={20} height={20} /></div>
          </div>
          <div className="kpi-value">{activePOs.length} POs Issued</div>
          <div className="kpi-subtext">Active Value: {formatCurrency(totalPOSpend)}</div>
        </div>

        <div className="kpi-card amber" onClick={() => setActiveTab('goods_receiving')} style={{ cursor: 'pointer' }}>
          <div className="kpi-header">
            <span>DO Receiving & QC</span>
            <div className="kpi-icon"><Truck width={20} height={20} /></div>
          </div>
          <div className="kpi-value">{pendingDOs.length} Inspection Pending</div>
          <div className="kpi-subtext">Physical vs DO Surat Jalan matching</div>
        </div>

        <div className="kpi-card red" onClick={() => setActiveTab('proper_b3')} style={{ cursor: 'pointer' }}>
          <div className="kpi-header">
            <span>Proper B3 Waste Storage</span>
            <div className="kpi-icon"><Biohazard width={20} height={20} /></div>
          </div>
          <div className="kpi-value">{totalB3Volume} Liters</div>
          <div className="kpi-subtext">2 Active TPS Storage Facilities</div>
        </div>
      </div>

      {/* Main Grid: Recent PRs/Receiving + Inventory Stock Warning */}
      <div className="dashboard-grid-main">
        {/* Left Column: Recent Purchase Requests Table */}
        <div className="recent-section">
          <div className="section-header">
            <h3 className="section-title">
              <Clock width={18} height={18} style={{ color: '#004797' }} />
              Active Purchase Requests (PR) Pipeline
            </h3>
            <span className="view-all-link" onClick={() => setActiveTab('purchase_requests')}>
              View All PRs <ArrowRight width={14} height={14} />
            </span>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>PR Number</th>
                  <th>Title & Purpose</th>
                  <th>Department</th>
                  <th>Priority</th>
                  <th>Est. Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {purchaseRequests.map(pr => (
                  <tr key={pr.id}>
                    <td style={{ fontWeight: 700, color: '#004797' }}>{pr.id}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{pr.title}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Requested by {pr.requesterName}</div>
                    </td>
                    <td>{pr.department}</td>
                    <td>
                      <span className={`badge ${
                        pr.priority === 'critical' ? 'badge-red' :
                        pr.priority === 'urgent' ? 'badge-amber' : 'badge-cyan'
                      }`}>
                        {pr.priority}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700 }}>{formatCurrency(pr.totalEstimatedAmount)}</td>
                    <td>
                      <span className={`badge ${
                        pr.status === 'approved' ? 'badge-emerald' :
                        pr.status === 'po_created' ? 'badge-purple' :
                        pr.status === 'pending_approval' ? 'badge-amber' : 'badge-cyan'
                      }`}>
                        {pr.status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Sampling Supplies Inventory Warnings & Quick Actions */}
        <div>
          <div className="recent-section">
            <div className="section-header">
              <h3 className="section-title">
                <Package width={18} height={18} style={{ color: '#d97706' }} />
                Sampling Supplies Inventory Watch
              </h3>
              <span className="view-all-link" onClick={() => setActiveTab('product_catalog')}>
                Catalog <ArrowRight width={14} height={14} />
              </span>
            </div>

            {lowStockProducts.length === 0 ? (
              <div style={{ padding: '16px', color: '#64748b', textAlign: 'center' }}>
                All sampling supplies & equipment are well stocked.
              </div>
            ) : (
              lowStockProducts.map(prod => (
                <div className="stock-alert-item" key={prod.id}>
                  <div className="stock-info">
                    <span className="stock-name">{prod.name}</span>
                    <span className="stock-sku">{prod.sku} • Min: {prod.minThreshold} {prod.unit}</span>
                  </div>
                  <span className={`stock-qty-badge ${prod.stockQty <= prod.minThreshold ? 'badge-red' : 'badge-amber'}`}>
                    {prod.stockQty} {prod.unit} Left
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="action-card">
            <h4><AlertTriangle width={16} height={16} style={{ marginRight: 6, verticalAlign: 'middle', color: '#004797', display: 'inline' }} /> DO Surat Jalan Verification Procedure</h4>
            <p>Always verify physical items against vendor Delivery Order (Surat Jalan) before marking DO as Matched. Report discrepancies immediately.</p>
            <button className="btn btn-primary btn-sm" onClick={openMatchDOModal}>
              Process Physical Receiving Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
