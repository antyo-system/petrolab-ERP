import React, { useState } from 'react';
import { X, Building2, Upload } from 'lucide-react';
import { Vendor } from '../../types/erp';

interface RegisterVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (vendor: Vendor) => void;
}

export const RegisterVendorModal: React.FC<RegisterVendorModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Laboratory Glassware & Consumables');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [taxId, setTaxId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contactPerson || !email) return;

    const vendorId = `vnd-${Math.floor(10 + Math.random() * 90)}`;

    const newVendor: Vendor = {
      id: vendorId,
      name,
      category,
      contactPerson,
      email,
      phone,
      address,
      rating: 5.0,
      status: 'verified',
      taxId: taxId || '01.234.567.8-000.000',
      registrationDocs: {
        npwpUrl: 'doc-npwp-vendor.pdf',
        nibUrl: 'doc-nib-vendor.pdf',
        bankAccountUrl: 'doc-bank-vendor.pdf'
      },
      catalogsCount: 1
    };

    onSubmit(newVendor);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '700px' }}>
        <div className="modal-header">
          <h3>
            <Building2 width={20} height={20} className="text-accent-teal" style={{ color: '#0ea5e9' }} />
            Register New Vendor / Supplier (Sistem ERP Vendor Portal)
          </h3>
          <button className="close-btn" type="button" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Vendor Company Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. PT Merck Chemicals Indonesia"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Supply Category</label>
                <select
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Laboratory Glassware & Consumables">Laboratory Glassware & Consumables</option>
                  <option value="Gas Chromatography & Spectrometry">Gas Chromatography & Spectrometry</option>
                  <option value="HDPE Sampling Bottles & Jerrycans">HDPE Sampling Bottles & Jerrycans</option>
                  <option value="Microbial & Fuelstat Testing Kits">Microbial & Fuelstat Testing Kits</option>
                  <option value="Chemical Reagents & Solvents">Chemical Reagents & Solvents</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Person Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Budi Santoso"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Vendor Email *</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="sales@vendor.co.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telephone Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="+62 21 5567 1122"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tax ID (NPWP) *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="01.234.567.8-012.000"
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Office & Warehouse Address</label>
              <input
                type="text"
                className="form-control"
                placeholder="Full address..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <h4 style={{ fontSize: '13px', margin: '14px 0 8px', color: 'var(--text-muted)' }}>
              Mandatory Legal Documents Upload (NPWP, NIB, ISO, Bank Account)
            </h4>
            <div style={{
              background: '#e0f2fe',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #bae6fd',
              color: '#004797',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '12px'
            }}>
              <span>Attach Legal Documentation (PDF Batch)</span>
              <button type="button" className="btn btn-outline-primary btn-sm">
                <Upload width={12} height={12} /> Upload Legal Zip/PDF
              </button>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Register & Verify Vendor</button>
          </div>
        </form>
      </div>
    </div>
  );
};
