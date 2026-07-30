import React, { useState } from 'react';
import { X, Truck, CheckCircle2, AlertTriangle } from 'lucide-react';
import { GoodsReceivingRecord, PurchaseOrder, Department, DOStatus } from '../../types/erp';

interface MatchDOModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (record: GoodsReceivingRecord, hasDiscrepancy: boolean, discrepancyData?: any) => void;
  purchaseOrders: PurchaseOrder[];
  preselectedPO?: PurchaseOrder | null;
}

export const MatchDOModal: React.FC<MatchDOModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  purchaseOrders,
  preselectedPO
}) => {
  const [poNumber, setPoNumber] = useState(preselectedPO?.id || purchaseOrders[0]?.id || '');
  const [deliveryOrderNumber, setDeliveryOrderNumber] = useState('');
  const [receivedBy, setReceivedBy] = useState('Rian Hidayat (Receiving Inspector)');
  const [destinationDepartment, setDestinationDepartment] = useState<Department>('Lube & Fuel Lab');
  const [warehouseLocation, setWarehouseLocation] = useState('Warehouse Bay 2 - Sampling Stock');
  const [isDiscrepancyFound, setIsDiscrepancyFound] = useState(false);
  const [defectType, setDefectType] = useState<'shortage' | 'damaged' | 'wrong_item' | 'expired'>('shortage');
  const [defectDescription, setDefectDescription] = useState('');

  const selectedPO = purchaseOrders.find(po => po.id === poNumber) || preselectedPO;

  const [receivedItems, setReceivedItems] = useState<{
    itemName: string;
    orderedQty: number;
    deliveredQty: number;
    unit: string;
    condition: 'good' | 'damaged' | 'partial';
  }[]>(
    selectedPO ? selectedPO.items.map(i => ({
      itemName: i.itemName,
      orderedQty: i.quantityOrdered,
      deliveredQty: i.quantityOrdered,
      unit: 'Pcs/Units',
      condition: 'good'
    })) : [
      {
        itemName: 'SYRINGE (Oil Sampling Glass 50ml)',
        orderedQty: 100,
        deliveredQty: 100,
        unit: 'Pcs',
        condition: 'good'
      }
    ]
  );

  if (!isOpen) return null;

  const handleQtyChange = (index: number, qty: number) => {
    const updated = [...receivedItems];
    updated[index].deliveredQty = qty;
    if (qty < updated[index].orderedQty) {
      updated[index].condition = 'partial';
      setIsDiscrepancyFound(true);
    } else {
      updated[index].condition = 'good';
    }
    setReceivedItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryOrderNumber || !poNumber) return;

    const receivingId = `GR-2026-${Math.floor(100 + Math.random() * 900)}`;
    const status: DOStatus = isDiscrepancyFound ? 'discrepancy_reported' : 'matched';

    const newRecord: GoodsReceivingRecord = {
      id: receivingId,
      poNumber,
      vendorName: selectedPO?.vendorName || 'Vendor Supplier',
      deliveryOrderNumber,
      receivedDate: new Date().toISOString().split('T')[0],
      receivedBy,
      status,
      itemsReceived: receivedItems,
      destinationDepartment,
      warehouseLocation,
      doDocumentUrl: `do_${deliveryOrderNumber.toLowerCase().replace(/[^a-z0-9]/g, '')}.pdf`
    };

    const discrepancyData = isDiscrepancyFound ? {
      id: `DISC-2026-${Math.floor(100 + Math.random() * 900)}`,
      doNumber: deliveryOrderNumber,
      poNumber,
      item: receivedItems[0]?.itemName || 'Order Line Item',
      expectedQty: receivedItems[0]?.orderedQty || 0,
      receivedQty: receivedItems[0]?.deliveredQty || 0,
      defectType,
      description: defectDescription || 'Quantity discrepancy or damage detected during physical dock inspection.',
      reportedBy: receivedBy,
      reportedDate: new Date().toISOString().split('T')[0],
      status: 'open'
    } : undefined;

    onSubmit(newRecord, isDiscrepancyFound, discrepancyData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <h3>
            <Truck width={20} height={20} style={{ color: '#004797' }} />
            Match Goods Delivery Order (DO / Surat Jalan)
          </h3>
          <button className="close-btn" type="button" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Select Internal PO *</label>
                <select
                  className="form-control"
                  value={poNumber}
                  onChange={(e) => setPoNumber(e.target.value)}
                  required
                >
                  {purchaseOrders.map(po => (
                    <option key={po.id} value={po.id}>
                      {po.id} — {po.vendorName} ({po.items[0]?.itemName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Vendor DO / Surat Jalan No. *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. DO-SCH-99821"
                  value={deliveryOrderNumber}
                  onChange={(e) => setDeliveryOrderNumber(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Receiving Inspector Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={receivedBy}
                  onChange={(e) => setReceivedBy(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Destination Unit / Requester Dept</label>
                <select
                  className="form-control"
                  value={destinationDepartment}
                  onChange={(e) => setDestinationDepartment(e.target.value as Department)}
                >
                  <option value="Lube & Fuel Lab">Lube & Fuel Lab</option>
                  <option value="Transformer Oil Testing">Transformer Oil Testing</option>
                  <option value="Environmental & IH">Environmental & IH</option>
                  <option value="Calibration Laboratory">Calibration Laboratory</option>
                  <option value="LSPro Product Certification">LSPro Product Certification</option>
                </select>
              </div>
            </div>

            <h4 style={{ fontSize: '13px', margin: '16px 0 10px', color: '#64748b' }}>
              Physical Inspection & Surat Jalan Matching Checklist
            </h4>
            
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>PO Ordered Qty</th>
                  <th>Surat Jalan / Physical Delivered Qty</th>
                  <th>Match Result</th>
                </tr>
              </thead>
              <tbody>
                {receivedItems.map((item, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600 }}>{item.itemName}</td>
                    <td>{item.orderedQty} {item.unit}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        style={{ width: '110px' }}
                        value={item.deliveredQty}
                        onChange={(e) => handleQtyChange(index, Number(e.target.value))}
                      />
                    </td>
                    <td>
                      {item.deliveredQty === item.orderedQty ? (
                        <span className="badge badge-emerald"><CheckCircle2 width={12} height={12} /> 100% Matched</span>
                      ) : (
                        <span className="badge badge-amber"><AlertTriangle width={12} height={12} /> Discrepancy</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Discrepancy Reporting Form Block */}
            <div style={{ marginTop: '16px', background: '#fffbe6', padding: '16px', borderRadius: '8px', border: '1px solid #ffe58f' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 700, color: '#d97706' }}>
                <input
                  type="checkbox"
                  checked={isDiscrepancyFound}
                  onChange={(e) => setIsDiscrepancyFound(e.target.checked)}
                />
                Flag Discrepancy / Damage / Incorrect Spec (Lapor Ketidaksesuaian ke Purchasing)
              </label>

              {isDiscrepancyFound && (
                <div style={{ marginTop: '12px' }} className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Defect / Discrepancy Type</label>
                    <select
                      className="form-control"
                      value={defectType}
                      onChange={(e) => setDefectType(e.target.value as any)}
                    >
                      <option value="shortage">Quantity Shortage (Barang Kurang)</option>
                      <option value="damaged">Damaged in Transit (Barang Rusak)</option>
                      <option value="wrong_item">Incorrect Item / Spec (Salah Barang)</option>
                      <option value="expired">Expired Reagent / Chemicals</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Discrepancy Notes for Purchasing</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Detail discrepancy notes..."
                      value={defectDescription}
                      onChange={(e) => setDefectDescription(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-success">Save Goods Receiving Log</button>
          </div>
        </form>
      </div>
    </div>
  );
};
