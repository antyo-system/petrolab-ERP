import React from 'react';
import { Truck, Plus, AlertTriangle, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { GoodsReceivingRecord, DiscrepancyReport } from '../../types/erp';

interface GoodsReceivingListProps {
  receivingRecords: GoodsReceivingRecord[];
  discrepancies: DiscrepancyReport[];
  onOpenMatchDO: () => void;
  onOpenDiscrepanciesModal: () => void;
}

export const GoodsReceivingList: React.FC<GoodsReceivingListProps> = ({
  receivingRecords,
  discrepancies,
  onOpenMatchDO,
  onOpenDiscrepanciesModal
}) => {
  const openDiscrepanciesCount = discrepancies.filter(d => d.status !== 'resolved').length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Goods Receiving Dock & Delivery Order (DO) Matching</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pencocokan fisik barang & Surat Jalan vendor dengan sistem pengadaan ERP</p>
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary" onClick={onOpenDiscrepanciesModal}>
            <AlertTriangle width={16} height={16} className="text-warning-amber" style={{ color: '#f59e0b' }} />
            Discrepancies ({openDiscrepanciesCount})
          </button>
          <button className="btn btn-success" onClick={onOpenMatchDO}>
            <Truck width={16} height={16} /> + Process DO / Surat Jalan
          </button>
        </div>
      </div>

      {/* Received Items Summary Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Receiving Ref</th>
              <th>Surat Jalan / DO No.</th>
              <th>Linked PO</th>
              <th>Vendor Supplier</th>
              <th>Received Date</th>
              <th>Received By</th>
              <th>Destination Dept & Rack Location</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {receivingRecords.map(rec => (
              <tr key={rec.id}>
                <td style={{ fontWeight: 700, color: 'var(--accent-teal)' }}>{rec.id}</td>
                <td style={{ fontWeight: 600 }}>{rec.deliveryOrderNumber}</td>
                <td>{rec.poNumber}</td>
                <td>{rec.vendorName}</td>
                <td>{rec.receivedDate}</td>
                <td>{rec.receivedBy}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{rec.destinationDepartment}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>{rec.warehouseLocation}</div>
                </td>
                <td>
                  <span className={`badge ${
                    rec.status === 'matched' ? 'badge-emerald' :
                    rec.status === 'discrepancy_reported' ? 'badge-red' : 'badge-amber'
                  }`}>
                    {rec.status === 'matched' ? (
                      <><CheckCircle2 width={12} height={12} /> 100% Matched</>
                    ) : (
                      <><AlertTriangle width={12} height={12} /> Discrepancy</>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
