import React from 'react';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { DiscrepancyReport } from '../../types/erp';

interface DiscrepancyModalProps {
  isOpen: boolean;
  onClose: () => void;
  discrepancies: DiscrepancyReport[];
  onResolveDiscrepancy: (id: string) => void;
}

export const DiscrepancyModal: React.FC<DiscrepancyModalProps> = ({
  isOpen,
  onClose,
  discrepancies,
  onResolveDiscrepancy
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '750px' }}>
        <div className="modal-header">
          <h3>
            <AlertTriangle width={20} height={20} style={{ color: '#d97706' }} />
            Receiving Discrepancy & Non-Conformance Log
          </h3>
          <button className="close-btn" type="button" onClick={onClose}><X /></button>
        </div>

        <div className="modal-body">
          {discrepancies.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px', color: '#64748b' }}>
              No active open receiving discrepancies. All vendor DOs match physical inspection.
            </div>
          ) : (
            discrepancies.map(disc => (
              <div 
                key={disc.id}
                style={{
                  background: '#f8fafc',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '14px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ fontWeight: 700, color: '#dc2626' }}>{disc.id} • {disc.item}</div>
                  <span className={`badge ${disc.status === 'resolved' ? 'badge-emerald' : 'badge-amber'}`}>
                    {disc.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid-2" style={{ fontSize: '12px', color: '#475569', marginBottom: '10px' }}>
                  <div>
                    <p>DO Surat Jalan: <strong>{disc.doNumber}</strong></p>
                    <p>Linked PO: <strong>{disc.poNumber}</strong></p>
                    <p>Reported By: <strong>{disc.reportedBy}</strong> ({disc.reportedDate})</p>
                  </div>
                  <div>
                    <p>Expected Qty: <strong style={{ color: '#0f172a' }}>{disc.expectedQty}</strong></p>
                    <p>Received Physical: <strong style={{ color: '#dc2626' }}>{disc.receivedQty}</strong></p>
                    <p>Defect Type: <span className="badge badge-red">{disc.defectType}</span></p>
                  </div>
                </div>

                <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '10px', borderRadius: '6px', fontSize: '12px', marginBottom: '12px' }}>
                  <strong>Inspector Description:</strong> {disc.description}
                </div>

                {disc.status !== 'resolved' && (
                  <div style={{ textAlign: 'right' }}>
                    <button className="btn btn-success btn-sm" onClick={() => onResolveDiscrepancy(disc.id)}>
                      <CheckCircle2 width={12} height={12} /> Mark Discrepancy Resolved
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Close Window</button>
        </div>
      </div>
    </div>
  );
};
