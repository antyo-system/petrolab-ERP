import React, { useState } from 'react';
import { Ticket, Plus, CheckCircle2, FileText } from 'lucide-react';
import { TicketAccommodationClaim } from '../../types/erp';

interface TicketAccommodationListProps {
  claims: TicketAccommodationClaim[];
  onAddClaim: (claim: TicketAccommodationClaim) => void;
}

export const TicketAccommodationList: React.FC<TicketAccommodationListProps> = ({ claims, onAddClaim }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employeeName, setEmployeeName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [transportExpense, setTransportExpense] = useState<number>(0);
  const [lodgingExpense, setLodgingExpense] = useState<number>(0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeName || !purpose) return;

    const newClaim: TicketAccommodationClaim = {
      id: `TC-2026-${Math.floor(10 + Math.random() * 90)}`,
      employeeName,
      department: 'CEMS & GHG Audit',
      purpose,
      tripDates: '2026-07-28 to 2026-07-31',
      transportExpense,
      lodgingExpense,
      totalClaim: transportExpense + lodgingExpense,
      status: 'approved',
      receiptsCount: 3
    };

    onAddClaim(newClaim);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Rekap Tagihan Tiket Perjalanan & Akomodasi Field Officer</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pencatatan & pengarsipan bukti klaim perjalanan dinas teknisi lapangan & auditor Petrolab</p>
        </div>
        
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Ticket width={16} height={16} /> + Input Rekap Tiket & Akomodasi
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Claim Ref</th>
              <th>Officer Name & Dept</th>
              <th>Audit Purpose & Destination</th>
              <th>Trip Dates</th>
              <th>Ticket & Flight Expense</th>
              <th>Hotel & Lodging</th>
              <th>Total Claim</th>
              <th>Receipt Attachments</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {claims.map(c => (
              <tr key={c.id}>
                <td style={{ fontWeight: 700, color: 'var(--accent-teal)' }}>{c.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{c.employeeName}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>{c.department}</div>
                </td>
                <td>{c.purpose}</td>
                <td>{c.tripDates}</td>
                <td>{formatCurrency(c.transportExpense)}</td>
                <td>{formatCurrency(c.lodgingExpense)}</td>
                <td style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>{formatCurrency(c.totalClaim)}</td>
                <td>
                  <span className="badge badge-purple">
                    <FileText width={11} height={11} /> {c.receiptsCount} Verified Receipts
                  </span>
                </td>
                <td>
                  <span className="badge badge-emerald">
                    <CheckCircle2 width={12} height={12} /> {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '650px' }}>
            <div className="modal-header">
              <h3><Ticket width={20} height={20} /> Input Rekap Tagihan Tiket & Akomodasi</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Employee / Officer Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Rudi Hermawan (Field Inspector)"
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Trip Purpose & Plant Destination *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. CEMS Audit & Stack Sampling at PT Semen Indonesia"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    required
                  />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Flight/Train Ticket Amount (Rp)</label>
                    <input
                      type="number"
                      min="0"
                      className="form-control"
                      value={transportExpense}
                      onChange={(e) => setTransportExpense(Number(e.target.value))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Hotel / Lodging Amount (Rp)</label>
                    <input
                      type="number"
                      min="0"
                      className="form-control"
                      value={lodgingExpense}
                      onChange={(e) => setLodgingExpense(Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Travel Claim</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
