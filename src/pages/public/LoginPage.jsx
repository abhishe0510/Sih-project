import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLE_PROFILES } from '../../context/AuthContext';

export default function LoginPage() {
  const { login, currentRole } = useAuth();
  const navigate = useNavigate();

  const handleSelectRole = (roleKey) => {
    login(roleKey);
    if (roleKey === 'business') navigate('/business');
    else if (roleKey === 'admin') navigate('/admin');
    else if (roleKey === 'lmo') navigate('/lmo');
    else if (roleKey === 'gatc') navigate('/gatc');
    else navigate('/');
  };

  const roleList = [
    {
      key: 'public',
      title: 'Citizen / Consumer',
      subtitle: 'Public Verification Access',
      desc: 'Verify scale certificates by ID or QR scan, check compliance, report unverified instruments.',
      icon: 'bi-person-circle',
      color: 'info',
      badge: 'Public Access',
      path: '/'
    },
    {
      key: 'business',
      title: 'Business Owner / Trader',
      subtitle: 'Apex Weighing & Logistics Ltd (TRD-2026-991)',
      desc: 'Register commercial instruments, apply for periodic stamping & verification, view active certificates.',
      icon: 'bi-shop',
      color: 'warning',
      badge: 'Trader Portal',
      path: '/business'
    },
    {
      key: 'lmo',
      title: 'Verification Officer',
      subtitle: 'Insp. Rajesh Sharma (INSP-1092)',
      desc: 'Field verification workbench, digital checklists, multi-point weight tests, lead seal stamping.',
      icon: 'bi-patch-check-fill',
      color: 'primary',
      badge: 'Field Operations',
      path: '/lmo'
    },
    {
      key: 'gatc',
      title: 'Laboratory Metrologist',
      subtitle: 'Dr. V. K. Ramanathan (LAB-DL-001)',
      desc: 'High-precision Class I & II lab calibration, environmental chamber logs, test certificates.',
      icon: 'bi-cpu-fill',
      color: 'success',
      badge: 'Test Lab',
      path: '/gatc'
    },
    {
      key: 'admin',
      title: 'Verification Administrator',
      subtitle: 'Dr. Anand Swaroop (Operations HQ)',
      desc: 'Central allocation console, officer dispatch, certificate revocation, analytics & audit trail.',
      icon: 'bi-shield-check',
      color: 'danger',
      badge: 'Platform Admin',
      path: '/admin'
    }
  ];

  return (
    <div className="login-page-wrapper py-5 px-3 bg-light min-vh-100">
      <div className="container" style={{ maxWidth: '950px' }}>
        <div className="text-center mb-4">
          <div className="d-inline-flex align-items-center justify-content-center bg-warning-subtle text-warning-emphasis border border-warning rounded-circle p-3 mb-2" style={{ width: '60px', height: '60px', fontSize: '2rem' }}>
            ⚖️
          </div>
          <h2 className="fw-bold text-navy-dark mb-1">Trust Scale Single Sign-On (SSO) Portal</h2>
          <p className="text-muted small mx-auto" style={{ maxWidth: '650px' }}>
            Select a verified stakeholder role below to access the corresponding portal dashboard and services.
          </p>
        </div>

        <div className="row g-3">
          {roleList.map((item) => {
            const isCurrent = currentRole === item.key;
            return (
              <div key={item.key} className="col-lg-6 col-12">
                <div
                  className={`card border-0 shadow-sm h-100 p-3 hover-shadow cursor-pointer transition-all ${
                    isCurrent ? 'ring-primary border border-primary' : 'bg-white'
                  }`}
                  onClick={() => handleSelectRole(item.key)}
                >
                  <div className="card-body d-flex gap-3 align-items-start p-2">
                    <div
                      className={`bg-${item.color}-subtle text-${item.color} rounded-circle p-3 d-flex align-items-center justify-content-center border border-${item.color}-subtle flex-shrink-0`}
                      style={{ width: '56px', height: '56px', fontSize: '1.6rem' }}
                    >
                      <i className={`bi ${item.icon}`}></i>
                    </div>

                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className={`badge bg-${item.color}-subtle text-${item.color} border border-${item.color}-subtle`}>
                          {item.badge}
                        </span>
                        {isCurrent && (
                          <span className="badge bg-primary text-white">Active Session</span>
                        )}
                      </div>
                      <h5 className="fw-bold text-navy-dark mb-1">{item.title}</h5>
                      <div className="small text-muted fw-semibold mb-2">{item.subtitle}</div>
                      <p className="small text-muted mb-3">{item.desc}</p>

                      <button
                        type="button"
                        className={`btn btn-sm btn-${item.color === 'warning' ? 'warning text-dark' : item.color} fw-bold w-100`}
                      >
                        Enter as {item.title.split('/')[0]} &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4 small text-muted">
          <i className="bi bi-info-circle me-1"></i> Single Sign-On (SSO) pre-authorized access enabled for registered stakeholders and platform officers.
        </div>
      </div>
    </div>
  );
}
