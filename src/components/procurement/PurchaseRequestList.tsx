import React, { useState } from 'react';
import { FileCheck, Plus, CheckCircle2, Clock, ShieldAlert, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { PurchaseRequest, PRStatus } from '../../types/erp';

interface PurchaseRequestListProps {
  purchaseRequests: PurchaseRequest[];
  onOpenCreatePR: () => void;
  onApprovePR: (prId: string) => void;
  onGeneratePO: (pr: PurchaseRequest) => void;
}

export const PurchaseRequestList: React.FC<PurchaseRequestListProps> = ({
  purchaseRequests,
  onOpenCreatePR,
  onApprovePR,
  onGeneratePO
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedPR, setSelectedPR] = useState<PurchaseRequest | null>(null);

  const filteredPRs = purchaseRequests.filter(pr => {
    if (filterStatus === 'all') return true;
    return pr.status === filterStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div>
      <style>{`
        .list-header-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .filter-tabs {
          display: flex;
          gap: 8px;
          background: var(--bg-card);
          padding: 4px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
        }

        .filter-tab {
          padding: 6px 14px;
          border-radius: var(--radius-sm);
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-tab.active {
          background: var(--primary-cyan-light);
          color: var(--accent-teal);
        }

        .pr-detail-drawer {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 20px;
          margin-top: 20px;
        }

        .approval-step {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          background: #e0f2fe;
          border: 1px solid #bae6fd;
          color: #004797;
          font-weight: 600;
          border-radius: var(--radius-sm);
          font-size: 12px;
        }
      `}</style>

      <div className="list-header-actions">
        <div className="filter-tabs">
          <div 
            className={`filter-tab ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All Requests ({purchaseRequests.length})
          </div>
          <div 
            className={`filter-tab ${filterStatus === 'pending_approval' ? 'active' : ''}`}
            onClick={() => setFilterStatus('pending_approval')}
          >
            Pending Approval
          </div>
          <div 
            className={`filter-tab ${filterStatus === 'approved' ? 'active' : ''}`}
            onClick={() => setFilterStatus('approved')}
          >
            Approved
          </div>
          <div 
            className={`filter-tab ${filterStatus === 'po_created' ? 'active' : ''}`}
            onClick={() => setFilterStatus('po_created')}
          >
            PO Created
          </div>
        </div>

        <button className="btn btn-primary" onClick={onOpenCreatePR}>
          <Plus width={16} height={16} /> + New Purchase Request
        </button>
      </div>

      {/* Main PR Data Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>PR Reference</th>
              <th>Subject & Purpose</th>
              <th>Department</th>
              <th>Requester</th>
              <th>Target Date</th>
              <th>Priority</th>
              <th>Estimated Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPRs.map(pr => (
              <tr key={pr.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedPR(pr)}>
                <td style={{ fontWeight: 700, color: 'var(--accent-teal)' }}>{pr.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{pr.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>{pr.items.length} line items</div>
                </td>
                <td>{pr.department}</td>
                <td>{pr.requesterName}</td>
                <td>{pr.targetDeliveryDate}</td>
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
                <td onClick={(e) => e.stopPropagation()}>
                  {pr.status === 'pending_approval' ? (
                    <button className="btn btn-success btn-sm" onClick={() => onApprovePR(pr.id)}>
                      Approve
                    </button>
                  ) : pr.status === 'approved' ? (
                    <button className="btn btn-primary btn-sm" onClick={() => onGeneratePO(pr)}>
                      <ShoppingBag width={12} height={12} /> Generate PO
                    </button>
                  ) : (
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelectedPR(pr)}>
                      View Details
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected PR Drawer Details */}
      {selectedPR && (
        <div className="pr-detail-drawer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileCheck width={18} height={18} className="text-accent-teal" style={{ color: '#0ea5e9' }} />
              Detailed Purchase Request Breakdown: {selectedPR.id}
            </h3>
            <button className="btn btn-secondary btn-sm" onClick={() => setSelectedPR(null)}>Close Detail</button>
          </div>

          <div className="grid-2" style={{ marginBottom: '20px' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>PR Title: <strong style={{ color: 'var(--text-main)' }}>{selectedPR.title}</strong></p>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Department: <strong style={{ color: 'var(--text-main)' }}>{selectedPR.department}</strong></p>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Request Date: <strong style={{ color: 'var(--text-main)' }}>{selectedPR.requestDate}</strong></p>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Approval Status:</p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                <div className="approval-step">
                  <span>Supervisor:</span>
                  <span className="badge badge-emerald">{selectedPR.approvalFlow.supervisor}</span>
                </div>
                <div className="approval-step">
                  <span>Procurement Lead:</span>
                  <span className={`badge ${selectedPR.approvalFlow.procurementLead === 'approved' ? 'badge-emerald' : 'badge-amber'}`}>
                    {selectedPR.approvalFlow.procurementLead}
                  </span>
                </div>
                <div className="approval-step">
                  <span>Finance Manager:</span>
                  <span className={`badge ${selectedPR.approvalFlow.financeManager === 'approved' ? 'badge-emerald' : 'badge-amber'}`}>
                    {selectedPR.approvalFlow.financeManager}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <h4 style={{ fontSize: '13px', marginBottom: '10px', color: 'var(--text-muted)' }}>Line Items Specification:</h4>
          <table className="data-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Qty & Unit</th>
                <th>Est Unit Price</th>
                <th>Total Est Amount</th>
                <th>Technical Specification</th>
              </tr>
            </thead>
            <tbody>
              {selectedPR.items.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.itemName}</td>
                  <td>{item.category}</td>
                  <td>{item.quantity} {item.unit}</td>
                  <td>{formatCurrency(item.estimatedUnitPrice)}</td>
                  <td style={{ fontWeight: 700 }}>{formatCurrency(item.quantity * item.estimatedUnitPrice)}</td>
                  <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.specification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
