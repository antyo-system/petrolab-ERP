import React from 'react';
import { Building2, Plus, Star, ShieldCheck, Mail, Phone, FileText } from 'lucide-react';
import { Vendor } from '../../types/erp';

interface VendorDirectoryProps {
  vendors: Vendor[];
  onOpenRegisterVendor: () => void;
}

export const VendorDirectory: React.FC<VendorDirectoryProps> = ({
  vendors,
  onOpenRegisterVendor
}) => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Approved Vendor & Supplier Directory</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Master data vendor terverifikasi & kelengkapan dokumen legalitas (NPWP, NIB, ISO)</p>
        </div>
        
        <button className="btn btn-primary" onClick={onOpenRegisterVendor}>
          <Plus width={16} height={16} /> + Register New Vendor
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {vendors.map(vendor => (
          <div key={vendor.id} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div>
                <h3 style={{ fontSize: '16px', color: 'var(--accent-teal)' }}>{vendor.name}</h3>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{vendor.category}</span>
              </div>
              <span className="badge badge-emerald">
                <ShieldCheck width={12} height={12} /> {vendor.status}
              </span>
            </div>

            <div style={{ margin: '12px 0', fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)' }}>
                <Building2 width={14} height={14} style={{ color: 'var(--text-muted)' }} />
                <span>Contact: <strong>{vendor.contactPerson}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
                <Mail width={14} height={14} />
                <span>{vendor.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
                <Phone width={14} height={14} />
                <span>{vendor.phone}</span>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-subtle)', marginTop: '4px' }}>
                NPWP: {vendor.taxId}
              </div>
            </div>

            <div style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: '10px',
              marginTop: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '11px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: 700 }}>
                <Star width={14} height={14} fill="#f59e0b" /> {vendor.rating} / 5.0 Performance Score
              </div>
              <span style={{ color: 'var(--text-muted)' }}>{vendor.catalogsCount} Catalog Items</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
