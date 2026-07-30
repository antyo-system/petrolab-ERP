import React, { useState } from 'react';
import { Biohazard, Plus, ShieldCheck, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { ProperB3Log as ProperB3LogType } from '../../types/erp';

interface ProperB3LogProps {
  b3Logs: ProperB3LogType[];
  onAddB3Log: (log: ProperB3LogType) => void;
}

export const ProperB3Log: React.FC<ProperB3LogProps> = ({ b3Logs, onAddB3Log }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [materialName, setMaterialName] = useState('');
  const [hazardClass, setHazardClass] = useState('Class 3 Flammable Liquid (B3 Waste)');
  const [sourceProcess, setSourceProcess] = useState('');
  const [quantityIn, setQuantityIn] = useState<number>(100);
  const [unit, setUnit] = useState<'L' | 'Kg' | 'Vials' | 'Drums'>('L');
  const [storageLocation, setStorageLocation] = useState('TPS Limbah B3 Shed - Drum 04');
  const [wasteManifestNumber, setWasteManifestNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialName || !sourceProcess) return;

    const newLog: ProperB3LogType = {
      id: `b3-log-${Math.floor(10 + Math.random() * 90)}`,
      materialName,
      hazardClass,
      sourceProcess,
      entryDate: new Date().toISOString().split('T')[0],
      quantityIn,
      unit,
      storageLocation,
      wasteManifestNumber: wasteManifestNumber || `MNF-B3-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      complianceOfficer: 'Ir. Hendra Wijaya (HSE Specialist)',
      status: 'stored_safely'
    };

    onAddB3Log(newLog);
    setIsModalOpen(false);
    setMaterialName('');
    setSourceProcess('');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Proper B3 Hazardous Chemical & Waste Log</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pencatatan & pelaporan limbah Bahan Berbahaya dan Beracun (B3) sesuai regulasi KLHK Indonesia</p>
        </div>
        
        <button className="btn btn-danger" onClick={() => setIsModalOpen(true)}>
          <Biohazard width={16} height={16} /> + Input Proper B3 Entry
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>B3 Log ID</th>
              <th>Material / Waste Name</th>
              <th>Hazard Classification</th>
              <th>Source Lab Process</th>
              <th>Entry Date</th>
              <th>Quantity Storage</th>
              <th>TPS Storage Location</th>
              <th>KLHK Manifest No.</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {b3Logs.map(log => (
              <tr key={log.id}>
                <td style={{ fontWeight: 700, color: 'var(--danger-red)' }}>{log.id}</td>
                <td style={{ fontWeight: 600 }}>{log.materialName}</td>
                <td><span className="badge badge-red">{log.hazardClass}</span></td>
                <td>{log.sourceProcess}</td>
                <td>{log.entryDate}</td>
                <td style={{ fontWeight: 700 }}>{log.quantityIn} {log.unit}</td>
                <td>{log.storageLocation}</td>
                <td style={{ fontWeight: 600, color: 'var(--accent-teal)' }}>{log.wasteManifestNumber}</td>
                <td>
                  <span className={`badge ${log.status === 'disposed_licensed_vendor' ? 'badge-emerald' : 'badge-amber'}`}>
                    {log.status.replace(/_/g, ' ')}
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
              <h3>
                <Biohazard width={20} height={20} className="text-danger-red" style={{ color: '#ef4444' }} />
                Input Proper B3 Chemical Waste Entry
              </h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Material / Chemical Waste Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Spent Solvent (Hexane & Toluene)"
                      value={materialName}
                      onChange={(e) => setMaterialName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">B3 Hazard Class</label>
                    <select
                      className="form-control"
                      value={hazardClass}
                      onChange={(e) => setHazardClass(e.target.value)}
                    >
                      <option value="Class 3 Flammable Liquid (B3 Waste)">Class 3 Flammable Liquid</option>
                      <option value="Class 8 Corrosive Reagent">Class 8 Corrosive Reagent</option>
                      <option value="Class 9 Toxic Heavy Metal Residue">Class 9 Toxic Heavy Metal Residue</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Quantity & Unit *</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        value={quantityIn}
                        onChange={(e) => setQuantityIn(Number(e.target.value))}
                        required
                      />
                      <select
                        className="form-control"
                        style={{ width: '100px' }}
                        value={unit}
                        onChange={(e) => setUnit(e.target.value as any)}
                      >
                        <option value="L">Liters</option>
                        <option value="Kg">Kg</option>
                        <option value="Drums">Drums</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">TPS Storage Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={storageLocation}
                      onChange={(e) => setStorageLocation(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Source Process / Lab Testing *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Lube Oil TAN/TBN Extraction & Viscosity Cleaning"
                    value={sourceProcess}
                    onChange={(e) => setSourceProcess(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-danger">Save B3 Log Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
