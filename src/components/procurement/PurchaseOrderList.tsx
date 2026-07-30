import React, { useState } from 'react';
import { ShoppingBag, Plus, Printer, Truck, FileText, CheckCircle2 } from 'lucide-react';
import { PurchaseOrder } from '../../types/erp';

interface PurchaseOrderListProps {
  purchaseOrders: PurchaseOrder[];
  onOpenCreatePO: () => void;
  onReceiveDOForPO: (po: PurchaseOrder) => void;
}

export const PurchaseOrderList: React.FC<PurchaseOrderListProps> = ({
  purchaseOrders,
  onOpenCreatePO,
  onReceiveDOForPO
}) => {
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Purchase Orders (PO) Registry</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Internal purchase orders issued to verified vendors & suppliers</p>
        </div>
        <button className="btn btn-primary" onClick={onOpenCreatePO}>
          <Plus width={16} height={16} /> + Issue New PO
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>PO Number</th>
              <th>Assigned Vendor</th>
              <th>Issue Date</th>
              <th>Expected Delivery</th>
              <th>Linked PR</th>
              <th>Grand Total (Inc. PPN)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {purchaseOrders.map(po => (
              <tr key={po.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedPO(po)}>
                <td style={{ fontWeight: 700, color: 'var(--accent-teal)' }}>{po.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{po.vendorName}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>Terms: {po.paymentTerms}</div>
                </td>
                <td>{po.issueDate}</td>
                <td>{po.expectedDeliveryDate}</td>
                <td>{po.prId || 'Direct PO'}</td>
                <td style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>{formatCurrency(po.grandTotal)}</td>
                <td>
                  <span className={`badge ${
                    po.status === 'fully_received' ? 'badge-emerald' :
                    po.status === 'partially_received' ? 'badge-amber' :
                    po.status === 'issued' ? 'badge-cyan' : 'badge-purple'
                  }`}>
                    {po.status.replace('_', ' ')}
                  </span>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-success btn-sm" onClick={() => onReceiveDOForPO(po)}>
                      <Truck width={12} height={12} /> Receive DO
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelectedPO(po)}>
                      <FileText width={12} height={12} /> View
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPO && (
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '24px',
          marginTop: '24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag width={20} height={20} className="text-accent-teal" style={{ color: '#0ea5e9' }} />
                Official Purchase Order Document: {selectedPO.id}
              </h3>
              <span className="badge badge-emerald" style={{ marginTop: '4px' }}>Status: {selectedPO.status}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
                <Printer width={14} height={14} /> Print PO Document
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedPO(null)}>Close</button>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: '20px' }}>
            <div style={{ background: '#141d2e', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Buyer Information</h4>
              <p style={{ fontWeight: 700, fontSize: '14px' }}>PT PETROLAB SERVICES</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Kawasan Industri & Laboratorium Analitik Indonesia</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Issued by: {selectedPO.createdByName}</p>
            </div>

            <div style={{ background: '#141d2e', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Vendor Supplier</h4>
              <p style={{ fontWeight: 700, fontSize: '14px', color: 'var(--accent-teal)' }}>{selectedPO.vendorName}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Issue Date: {selectedPO.issueDate}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Expected Delivery: {selectedPO.expectedDeliveryDate}</p>
            </div>
          </div>

          <h4 style={{ fontSize: '13px', marginBottom: '10px', color: 'var(--text-muted)' }}>Ordered Items Breakdown</h4>
          <table className="data-table">
            <thead>
              <tr>
                <th>Item Description</th>
                <th>Qty Ordered</th>
                <th>Qty Received</th>
                <th>Unit Price</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {selectedPO.items.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.itemName}</td>
                  <td>{item.quantityOrdered}</td>
                  <td>{item.quantityReceived}</td>
                  <td>{formatCurrency(item.unitPrice)}</td>
                  <td style={{ fontWeight: 700 }}>{formatCurrency(item.totalPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <div style={{ width: '320px', background: '#162032', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal:</span>
                <span>{formatCurrency(selectedPO.subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>PPN (11%):</span>
                <span>{formatCurrency(selectedPO.taxAmount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 800, color: 'var(--accent-emerald)', borderTop: '1px solid var(--border-color)', paddingTop: '8px' }}>
                <span>Grand Total:</span>
                <span>{formatCurrency(selectedPO.grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
