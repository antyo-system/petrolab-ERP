import React from 'react';
import { 
  FlaskConical, 
  Droplets, 
  Zap, 
  Leaf, 
  ShieldCheck, 
  Scale, 
  GraduationCap, 
  Activity, 
  CheckCircle2 
} from 'lucide-react';
import { LabServiceCategory } from '../../types/erp';

interface LabServicesViewProps {
  services: LabServiceCategory[];
}

export const LabServicesView: React.FC<LabServicesViewProps> = ({ services }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets width={24} height={24} style={{ color: '#004797' }} />;
      case 'Zap': return <Zap width={24} height={24} style={{ color: '#d97706' }} />;
      case 'Leaf': return <Leaf width={24} height={24} style={{ color: '#059669' }} />;
      case 'ShieldCheck': return <ShieldCheck width={24} height={24} style={{ color: '#6d28d9' }} />;
      case 'Scale': return <Scale width={24} height={24} style={{ color: '#0284c7' }} />;
      case 'GraduationCap': return <GraduationCap width={24} height={24} style={{ color: '#004797' }} />;
      default: return <Activity width={24} height={24} style={{ color: '#004797' }} />;
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', color: '#0f172a', marginBottom: '4px' }}>
          PT Petrolab Services — Comprehensive Analytical Laboratory & Testing Scope
        </h2>
        <p style={{ fontSize: '13px', color: '#64748b' }}>
          State-of-the-art equipment & experienced team of scientists delivering accurate & reliable results across Lube & Fuel, Transformer DGA, Environmental IH, LSPro SNI Certification, Calibration, & GHG Audit.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {services.map(service => (
          <div key={service.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                background: '#e0f2fe',
                border: '1px solid #bae6fd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {getIcon(service.icon)}
              </div>
              <div>
                <h3 style={{ fontSize: '16px', color: '#0f172a' }}>{service.name}</h3>
                <span style={{ fontSize: '11px', color: '#004797', fontWeight: 700 }}>{service.accreditation}</span>
              </div>
            </div>

            <p style={{ fontSize: '12px', color: '#475569', marginBottom: '16px' }}>
              {service.description}
            </p>

            <div style={{
              background: '#f8fafc',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '12px',
              marginTop: 'auto'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
                Featured Parameters ({service.testingParametersCount}+ Parameters)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {service.featuredParameters.map((param, idx) => (
                  <div key={idx} style={{ fontSize: '12px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 width={12} height={12} style={{ color: '#059669' }} />
                    <span>{param}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
