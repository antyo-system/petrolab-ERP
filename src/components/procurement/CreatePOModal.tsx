import React, { useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { PurchaseOrder, Vendor, PurchaseRequest } from '../../types/erp';

interface CreatePOModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (po: PurchaseOrder) => void;
  vendors: Vendor[];
  fromPR?: PurchaseRequest | null;
}

export const CreatePOModal: React.FC<CreatePOModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  vendors,
  fromPR
}) => {
  const [vendorId, setVendorId] = useState(vendors[0]?.id || '');
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('NET 30 Days after DO acceptance');
  const [internalNotes, setInternalNotes] = useState('');

  if (!isOpen) return null;

  const selectedVendor = vendors.find(v => v.id === vendorId);

  const poItems = fromPR ? fromPR.items.map(item => ({
    id: `poi-${Math.random()}`,
    prItemId: item.id,
    itemName: item.itemName,
    quantityOrdered: item.quantity,
    quantityReceived: 0,
    unitPrice: item.estimatedUnitPrice,
    totalPrice: item.quantity * item.estimatedUnitPrice
  })) : [
    {
      id: `poi-01`,
      itemName: 'SYRINGE (Oil Sampling Glass 50ml)',
      quantityOrdered: 100,
      quantityReceived: 0,
      unitPrice: 385000,
      totalPrice: 38500000
    }
  ];

  const subtotal = poItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const taxAmount = Math.round(subtotal * 0.11); // PPN 11%
  const grandTotal = subtotal + taxAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVendor || !expectedDeliveryDate) return;

    const poNumber = `PO-2026-${Math.floor(100 + Math.random() * 900)}`;

    const newPO: PurchaseOrder = {
      id: poNumber,
      prId: fromPR?.id,
      vendorId: selectedVendor.id,
      vendorName: selectedVendor.name,
      issueDate: new Date().toISOString().split('T')[0],
      expectedDeliveryDate,
      status: 'issued',
      items: poItems,
      subtotal,
      taxAmount,
      grandTotal,
      paymentTerms,
      internalNotes,
      createdByName: 'Maya Putri (Procurement Officer)'
    };

    onSubmit(newPO);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '750px' }}>
        <div className="modal-header">
          <h3>
            <ShoppingBag width={20} height={20} style={{ color: '#004797' }} />
            Generate Internal Purchase Order (PO)
          </h3>
          <button className="close-btn" type="button" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {fromPR && (
              <div style={{
                background: '#e0f2fe',
                border: '1px solid #bae6fd',
                borderRadius: '6px',
                padding: '10px 14px',
                marginBottom: '16px',
                fontSize: '12px',
                color: '#004797'
              }}>
                Converting approved <strong>{fromPR.id}</strong> ({fromPR.title}) from <strong>{fromPR.department}</strong>.
              </div>
            )}

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Assign Vendor *</label>
                <select
                  className="form-control"
                  value={vendorId}
                  onChange={(e) => setVendorId(e.target.value)}
                  required
                >
                  {vendors.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.category})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Expected Delivery Date *</label>
                <input
                  type="date"
                  className="form-control"
                  value={expectedDeliveryDate}
                  onChange={(e) => setExpectedDeliveryDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Terms</label>
                <select
                  className="form-control"
                  value={paymentTerms}
                  onChange={(e) => setPaymentTerms(e.target.value)}
                >
                  <option value="NET 30 Days after DO acceptance">NET 30 Days after DO acceptance</option>
                  <option value="NET 14 Days">NET 14 Days</option>
                  <option value="50% Down Payment, 50% on Delivery">50% DP, 50% Delivery</option>
                  <option value="Cash On Delivery (COD)">Cash On Delivery (COD)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Internal Logistics Note</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Deliver directly to Dock 3 Petrolab Warehouse"
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                />
              </div>
            </div>

            <h4 style={{ fontSize: '13px', margin: '16px 0 10px', color: '#64748b' }}>PO Line Items Summary</h4>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Order Qty</th>
                  <th>Unit Price</th>
                  <th>Line Total</th>
                </tr>
              </thead>
              <tbody>
                {poItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.itemName}</td>
                    <td>{item.quantityOrdered}</td>
                    <td>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.unitPrice)}</td>
                    <td style={{ fontWeight: 700 }}>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.totalPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{
              background: '#f8fafc',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '16px',
              marginTop: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: '#64748b' }}>Subtotal:</span>
                <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: '#64748b' }}>VAT / PPN (11%):</span>
                <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(taxAmount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 800, color: '#004797', borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '4px' }}>
                <span>Grand Total PO Amount:</span>
                <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(grandTotal)}</span>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Issue Official PO</button>
          </div>
        </form>
      </div>
    </div>
  );
};
