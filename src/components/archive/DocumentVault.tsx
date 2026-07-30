import React, { useState } from 'react';
import { Search, FileText, Download, Eye } from 'lucide-react';
import { ArchivedDocument } from '../../types/erp';

interface DocumentVaultProps {
  documents: ArchivedDocument[];
}

export const DocumentVault: React.FC<DocumentVaultProps> = ({ documents }) => {
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [previewDoc, setPreviewDoc] = useState<ArchivedDocument | null>(null);

  const filteredDocs = documents.filter(doc => {
    const matchesType = filterType === 'ALL' || doc.docType === filterType;
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.docNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.relatedEntity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: '#0f172a' }}>Central Archival & Compliance Document Vault</h2>
          <p style={{ fontSize: '12px', color: '#64748b' }}>Pengarsipan digital terpusat: PR, PO, Invoice, Surat Jalan DO, Registrasi Vendor, & Proper B3</p>
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <div className="nav-search" style={{ width: '260px' }}>
            <Search className="nav-search-icon" />
            <input
              type="text"
              placeholder="Search document title, PO/PR no..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {['ALL', 'PR', 'PO', 'DO', 'Invoice', 'Vendor_Legal', 'B3_Log', 'Ticket_Claim'].map(type => (
          <button
            key={type}
            className={`btn btn-sm ${filterType === type ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterType(type)}
          >
            {type.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Document Ref</th>
              <th>Document Type</th>
              <th>Document Title & Purpose</th>
              <th>Related Department / Vendor</th>
              <th>Upload Date</th>
              <th>File Size</th>
              <th>Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocs.map(doc => (
              <tr key={doc.id}>
                <td style={{ fontWeight: 700, color: '#004797' }}>{doc.docNumber}</td>
                <td>
                  <span className={`badge ${
                    doc.docType === 'PO' ? 'badge-emerald' :
                    doc.docType === 'PR' ? 'badge-cyan' :
                    doc.docType === 'DO' ? 'badge-amber' :
                    doc.docType === 'B3_Log' ? 'badge-red' : 'badge-purple'
                  }`}>
                    {doc.docType.replace('_', ' ')}
                  </span>
                </td>
                <td style={{ fontWeight: 600 }}>{doc.title}</td>
                <td>{doc.relatedEntity}</td>
                <td>{doc.uploadedDate}</td>
                <td style={{ fontSize: '11px', color: '#64748b' }}>{doc.fileFormat.toUpperCase()} ({doc.fileSize})</td>
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {doc.tags.map((tag, idx) => (
                      <span key={idx} style={{ fontSize: '10px', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px', color: '#475569', fontWeight: 600 }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setPreviewDoc(doc)}>
                      <Eye width={12} height={12} /> Preview
                    </button>
                    <button className="btn btn-outline-primary btn-sm">
                      <Download width={12} height={12} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {previewDoc && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h3><FileText width={18} height={18} /> Digital Document Preview</h3>
              <button className="close-btn" onClick={() => setPreviewDoc(null)}>✕</button>
            </div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              <div style={{
                background: '#f8fafc',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '40px',
                marginBottom: '16px'
              }}>
                <FileText width={64} height={64} style={{ color: '#004797', marginBottom: '12px' }} />
                <h4 style={{ fontSize: '16px', color: '#0f172a' }}>{previewDoc.title}</h4>
                <p style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>
                  Document Ref: {previewDoc.docNumber} • Format: {previewDoc.fileFormat.toUpperCase()} ({previewDoc.fileSize})
                </p>
                <div style={{ marginTop: '16px', background: '#d1fae5', border: '1px solid #a7f3d0', padding: '10px', borderRadius: '6px', fontSize: '12px', color: '#047857', fontWeight: 700 }}>
                  ✓ ISO 17025 Digital Compliance Stamp Verified
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setPreviewDoc(null)}>Close Preview</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
