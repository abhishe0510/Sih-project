import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="gov-footer-wrapper mt-auto no-print text-white">
      {/* Top Footer Banner */}
      <div className="gov-footer-top py-4 px-3">
        <div className="container-fluid">
          <div className="row g-4">
            {/* Col 1: About Portal */}
            <div className="col-lg-4 col-md-6">
              <div className="d-flex align-items-center gap-2 mb-2">
                <span className="fs-4">⚖️</span>
                <h5 className="fw-bold mb-0 text-warning">Trust Scale Platform</h5>
              </div>
              <p className="small text-light-50 mb-3">
                Smart Online Verification & Certification Platform for Precision Weighing and Measuring Instruments.
              </p>
              <div className="badge bg-primary text-white border p-2 text-start">
                <div className="small fw-bold">Trust Scale Standards Network</div>
                <div className="text-white-50" style={{ fontSize: '0.7rem' }}>
                  Unified Online Verification, Stamping & Quality Assurance Network
                </div>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold text-uppercase text-warning mb-3 small" style={{ letterSpacing: '0.5px' }}>
                Quick Services
              </h6>
              <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
                <li>
                  <Link to="/verify" className="text-light text-decoration-none hover-underline">
                    <i className="bi bi-chevron-right text-warning me-1"></i> Verify Certificate / QR
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-light text-decoration-none hover-underline">
                    <i className="bi bi-chevron-right text-warning me-1"></i> User Guide
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-light text-decoration-none hover-underline">
                    <i className="bi bi-chevron-right text-warning me-1"></i> Report Discrepancy
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="text-light text-decoration-none hover-underline">
                    <i className="bi bi-chevron-right text-warning me-1"></i> Portal Login / Role Switcher
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Standards & Framework */}
            <div className="col-lg-3 col-md-6">
              <h6 className="fw-bold text-uppercase text-warning mb-3 small" style={{ letterSpacing: '0.5px' }}>
                Standards & Rules
              </h6>
              <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
                <li>
                  <span className="text-light">
                    <i className="bi bi-file-earmark-ruled text-warning me-1"></i> Metrology Verification Standards
                  </span>
                </li>
                <li>
                  <span className="text-light">
                    <i className="bi bi-file-earmark-ruled text-warning me-1"></i> General Verification Guidelines
                  </span>
                </li>
                <li>
                  <span className="text-light">
                    <i className="bi bi-file-earmark-ruled text-warning me-1"></i> OIML Technical Recommendations
                  </span>
                </li>
                <li>
                  <span className="text-light">
                    <i className="bi bi-file-earmark-ruled text-warning me-1"></i> Quality & Transparency Standards
                  </span>
                </li>
              </ul>
            </div>

            {/* Col 4: Customer Support */}
            <div className="col-lg-3 col-md-6">
              <h6 className="fw-bold text-uppercase text-warning mb-3 small" style={{ letterSpacing: '0.5px' }}>
                Customer Support
              </h6>
              <div className="p-3 bg-dark-subtle rounded border border-secondary mb-2">
                <div className="small text-white-50">Platform Helpdesk:</div>
                <div className="fs-6 fw-bold text-warning">
                  <i className="bi bi-headset me-1"></i> support@trustscale.demo
                </div>
                <div className="small text-white-50 mt-1">24/7 Digital Verification Desk</div>
              </div>
              <div className="small text-light-50">
                <i className="bi bi-envelope-fill text-warning me-1"></i> helpdesk.demo@trustscale.demo
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="gov-footer-bottom py-2 px-3 bg-navy-dark border-top border-secondary text-center small text-light-50">
        <div className="container-fluid d-flex flex-wrap justify-content-between align-items-center">
          <div>
            Website Content Managed by <strong>Trust Scale Platform</strong>
          </div>
          <div>
            Designed & Maintained for <strong>Trust Scale Verification Network</strong> | Standard Digital Verification Architecture
          </div>
        </div>
      </div>
    </footer>
  );
}
