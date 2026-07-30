import React, { useState } from 'react';
import { X, CreditCard, Upload } from 'lucide-react';
import { DirectPurchaseRecord, Department } from '../../types/erp';

interface CreateDirectPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (record: DirectPurchaseRecord) => void;
}

export const CreateDirectPurchaseModal: React.FC<CreateDirectPurchaseModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [title, setTitle] = useState('');
  const [purchaserName, setPurchaserName] = useState('Eko Prasetyo (Calibration Officer)');
  const [department, setDepartment] = useState<Department>('Calibration Laboratory');
  const [vendorStoreName, setVendorStoreName] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [paymentStatus, setPaymentStatus] = useState<'paid_out_of_pocket' | 'reimbursed' | 'petty_cash_advanced'>('reimbursed');
  const [receiptNumber, setReceiptNumber] = useState('');
  const [itemsDescription, setItemsDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !vendorStoreName || !amount) return;

    const dpId = `DP-2026-${Math.floor(100 + Math.random() * 900)}`;

    const newRecord: DirectPurchaseRecord = {
      id: dpId,
      title,
      purchaserName,
      department,
      purchaseDate: new Date().toISOString().split('T')[0],
      vendorStoreName,
      amount,
      paymentStatus,
      receiptNumber: receiptNumber || `NOTA-${Math.floor(1000 + Math.random() * 9000)}`,
      receiptPhotoUrl: 'receipt_upload_preview.jpg',
      userConfirmationStatus: 'confirmed',
      itemsDescription
    };

    onSubmit(newRecord);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '680px' }}>
        <div className="modal-header">
          <h3>
            <CreditCard width={20} height={20} style={{ color: '#004797' }} />
            Log Field Direct Purchase (Pembelian Langsung & Petty Cash)
          </h3>
          <button className="close-btn" type="button" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Purchase Purpose / Title *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Emergency Solvent Hexane 4L"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Purchaser Staff Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={purchaserName}
                  onChange={(e) => setPurchaserName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Requesting Department</label>
                <select
                  className="form-control"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                >
                  <option value="Lube & Fuel Lab">Lube & Fuel Lab</option>
                  <option value="Transformer Oil Testing">Transformer Oil Testing</option>
                  <option value="Environmental & IH">Environmental & IH</option>
                  <option value="Calibration Laboratory">Calibration Laboratory</option>
                  <option value="CEMS & GHG Audit">CEMS & GHG Audit</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Vendor Store Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Toko Teknik Jaya Glodok / PT Brataco"
                  value={vendorStoreName}
                  onChange={(e) => setVendorStoreName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Total Amount Paid (Rp) *</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Category</label>
                <select
                  className="form-control"
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as any)}
                >
                  <option value="reimbursed">Employee Out of Pocket (Klaim Reimburse)</option>
                  <option value="petty_cash_advanced">Petty Cash Advance (Kas Kecil Ops)</option>
                  <option value="paid_out_of_pocket">Corporate Card Direct</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Receipt / Nota Number</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. INV-TJ-8821"
                value={receiptNumber}
                onChange={(e) => setReceiptNumber(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Item Specifications & Description</label>
              <textarea
                className="form-control"
                rows={2}
                placeholder="Detailed item description, spec check, & user confirmation..."
                value={itemsDescription}
                onChange={(e) => setItemsDescription(e.target.value)}
              />
            </div>

            {/* Receipt Upload Dropzone simulation */}
            <div style={{
              border: '2px dashed #cbd5e1',
              borderRadius: '8px',
              padding: '18px',
              textAlign: 'center',
              background: '#f8fafc',
              marginTop: '10px',
              cursor: 'pointer'
            }}>
              <Upload width={24} height={24} style={{ color: '#004797', marginBottom: '4px' }} />
              <p style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>Drag & drop receipt photo / nota upload (PNG, JPG, PDF)</p>
              <p style={{ fontSize: '11px', color: '#64748b' }}>Max file size 5MB • Instant OCR scan enabled</p>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Direct Purchase Entry</button>
          </div>
        </form>
      </div>
    </div>
  );
};
