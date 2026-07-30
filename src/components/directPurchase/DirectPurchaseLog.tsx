import React from 'react';
import { CreditCard, Plus, CheckCircle2, FileText, Upload } from 'lucide-react';
import { DirectPurchaseRecord } from '../../types/erp';

interface DirectPurchaseLogProps {
  directPurchases: DirectPurchaseRecord[];
  onOpenCreateDP: () => void;
}

export const DirectPurchaseLog: React.FC<DirectPurchaseLogProps> = ({
  directPurchases,
  onOpenCreateDP
}) => {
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
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Field Direct Purchases & Petty Cash Log</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pencatatan pembelian langsung toko/vendor atas instruksi supervisor & bukti nota</p>
        </div>
        
        <button className="btn btn-primary" onClick={onOpenCreateDP}>
          <Plus width={16} height={16} /> + Log Direct Purchase
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>DP Ref</th>
              <th>Purchase Purpose</th>
              <th>Purchaser & Dept</th>
              <th>Date</th>
              <th>Vendor Store Name</th>
              <th>Receipt / Nota</th>
              <th>Amount</th>
              <th>Payment Type</th>
              <th>User Confirmation</th>
            </tr>
          </thead>
          <tbody>
            {directPurchases.map(dp => (
              <tr key={dp.id}>
                <td style={{ fontWeight: 700, color: 'var(--accent-teal)' }}>{dp.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{dp.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>{dp.itemsDescription}</div>
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{dp.purchaserName}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>{dp.department}</div>
                </td>
                <td>{dp.purchaseDate}</td>
                <td>{dp.vendorStoreName}</td>
                <td>
                  <span className="badge badge-purple" style={{ cursor: 'pointer' }}>
                    <FileText width={11} height={11} /> {dp.receiptNumber}
                  </span>
                </td>
                <td style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>{formatCurrency(dp.amount)}</td>
                <td>
                  <span className={`badge ${dp.paymentStatus === 'reimbursed' ? 'badge-cyan' : 'badge-amber'}`}>
                    {dp.paymentStatus.replace(/_/g, ' ')}
                  </span>
                </td>
                <td>
                  <span className="badge badge-emerald">
                    <CheckCircle2 width={12} height={12} /> {dp.userConfirmationStatus}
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
