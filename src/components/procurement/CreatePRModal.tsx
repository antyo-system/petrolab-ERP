import React, { useState } from 'react';
import { X, Plus, Trash2, FilePlus } from 'lucide-react';
import { PurchaseRequest, Department, PriorityLevel, PRItem } from '../../types/erp';

interface CreatePRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (pr: PurchaseRequest) => void;
}

export const CreatePRModal: React.FC<CreatePRModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState<Department>('Lube & Fuel Lab');
  const [requesterName, setRequesterName] = useState('');
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('normal');
  const [notes, setNotes] = useState('');

  const [items, setItems] = useState<Omit<PRItem, 'id'>[]>([
    {
      itemName: 'SYRINGE (Oil Sampling Glass 50ml)',
      category: 'Sampling Supplies',
      quantity: 50,
      unit: 'Pcs',
      estimatedUnitPrice: 385000,
      specification: 'Borosilicate 50ml glass syringe with 3-way PTFE stopcock',
      purpose: 'Transformer DGA sampling'
    }
  ]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        itemName: '',
        category: 'Sampling Supplies',
        quantity: 1,
        unit: 'Pcs',
        estimatedUnitPrice: 0,
        specification: '',
        purpose: ''
      }
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: keyof Omit<PRItem, 'id'>, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.estimatedUnitPrice), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !requesterName || !targetDeliveryDate) return;

    const prNumber = `PR-2026-${Math.floor(100 + Math.random() * 900)}`;

    const newPR: PurchaseRequest = {
      id: prNumber,
      title,
      department,
      requesterName,
      requestDate: new Date().toISOString().split('T')[0],
      targetDeliveryDate,
      priority,
      status: 'pending_approval',
      items: items.map((item, idx) => ({ ...item, id: `item-${idx + 1}` })),
      totalEstimatedAmount: totalAmount,
      approvalFlow: {
        supervisor: 'approved',
        procurementLead: 'pending',
        financeManager: 'pending'
      },
      notes
    };

    onSubmit(newPR);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '850px' }}>
        <div className="modal-header">
          <h3>
            <FilePlus width={20} height={20} style={{ color: '#004797' }} />
            Input New Purchase Request (PR)
          </h3>
          <button className="close-btn" type="button" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">PR Title / Subject *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Procurement of Vacuum Pump & Schott Glass Bottles"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Requesting Department *</label>
                <select
                  className="form-control"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                >
                  <option value="Lube & Fuel Lab">Lube & Fuel Lab</option>
                  <option value="Transformer Oil Testing">Transformer Oil Testing</option>
                  <option value="Environmental & IH">Environmental & IH</option>
                  <option value="LSPro Product Certification">LSPro Product Certification</option>
                  <option value="Calibration Laboratory">Calibration Laboratory</option>
                  <option value="Petrolab Institute">Petrolab Institute</option>
                  <option value="CEMS & GHG Audit">CEMS & GHG Audit</option>
                  <option value="Procurement & Logistics">Procurement & Logistics</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Requester Name & Title *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Ahmad Fauzi (Lab Analyst)"
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Target Delivery Date *</label>
                <input
                  type="date"
                  className="form-control"
                  value={targetDeliveryDate}
                  onChange={(e) => setTargetDeliveryDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Priority Level</label>
                <select
                  className="form-control"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                >
                  <option value="low">Low Priority</option>
                  <option value="normal">Normal Priority</option>
                  <option value="urgent">Urgent</option>
                  <option value="critical">Critical / Shutdown Audit</option>
                </select>
              </div>
            </div>

            {/* Line Items Section */}
            <div style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '14px', color: '#0f172a' }}>PR Line Items</h4>
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={handleAddItem}>
                  <Plus width={14} height={14} /> Add Item Line
                </button>
              </div>

              {items.map((item, index) => (
                <div 
                  key={index}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '14px',
                    marginBottom: '12px'
                  }}
                >
                  <div className="grid-2" style={{ marginBottom: '10px' }}>
                    <div className="form-group">
                      <label className="form-label">Item Name / Product *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. SCHOTT GLASS Bottle 500ml Duran"
                        value={item.itemName}
                        onChange={(e) => handleItemChange(index, 'itemName', e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.category}
                        onChange={(e) => handleItemChange(index, 'category', e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Quantity</label>
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Est. Unit Price (Rp)</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        value={item.estimatedUnitPrice}
                        onChange={(e) => handleItemChange(index, 'estimatedUnitPrice', Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Technical Specification & Purpose</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Borosilicate 3.3 glass, GL45 blue cap"
                      value={item.specification}
                      onChange={(e) => handleItemChange(index, 'specification', e.target.value)}
                    />
                  </div>

                  {items.length > 1 && (
                    <div style={{ textAlign: 'right', marginTop: '6px' }}>
                      <button 
                        type="button" 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleRemoveItem(index)}
                      >
                        <Trash2 width={12} height={12} /> Remove Line
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 18px',
              background: '#e0f2fe',
              border: '1px solid #bae6fd',
              borderRadius: '8px',
              marginTop: '16px'
            }}>
              <span style={{ fontWeight: 700, color: '#004797' }}>Total Estimated Investment:</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800, color: '#004797' }}>
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(totalAmount)}
              </span>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Submit Purchase Request</button>
          </div>
        </form>
      </div>
    </div>
  );
};
