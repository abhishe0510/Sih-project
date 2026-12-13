import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getCertificates } from '../../services/storageService';
import StatusBadge from '../../components/common/StatusBadge';
import CertificateModal from '../../components/common/CertificateModal';
import QRScannerModal from '../../components/common/QRScannerModal';

export default function PublicVerifyPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [filterState, setFilterState] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedCert, setSelectedCert] = useState(null);
  const [showQRModal, setShowQRModal] = useState(false);

  const allCerts = getCertificates();

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const filteredCerts = allCerts.filter((cert) => {
    const matchesQuery =
      !query.trim() ||
      cert.id.toLowerCase().includes(query.toLowerCase()) ||
      cert.certificateNumber.toLowerCase().includes(query.toLowerCase()) ||
      cert.stampingSealNumber.toLowerCase().includes(query.toLowerCase()) ||
      cert.serialNumber.toLowerCase().includes(query.toLowerCase()) ||
      cert.ownerName.toLowerCase().includes(query.toLowerCase()) ||
      cert.businessRegNo.toLowerCase().includes(query.toLowerCase());

    const matchesStatus = filterStatus === 'ALL' || cert.status === filterStatus;
    const matchesState =
      filterState === 'ALL' ||
      (cert.establishmentAddress && cert.establishmentAddress.toLowerCase().includes(filterState.toLowerCase()));

    return matchesQuery && matchesStatus && matchesState;
  });

  return (
    <div className="public-verify-container py-4 px-3">
      <div className="container">
        {/* Breadcrumb & Header */}
        <div className="mb-4">
          <div className="small text-muted mb-1">
            <span className="text-primary">Trust Scale</span> / Public Services / Certificate Verification
          </div>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="fw-bold text-navy-dark mb-1">
                <i className="bi bi-shield-check text-success me-2"></i> Certificate & Stamping Verification
              </h3>
              <p className="text-muted small mb-0">
                Official real-time verification database in accordance with Metrology Verification Standards.
              </p>
            </div>
            <button
              onClick={() => setShowQRModal(true)}
              className="btn btn-warning fw-bold d-flex align-items-center gap-2 shadow-sm"
            >
              <i className="bi bi-qr-code-scan"></i> Scan Physical QR Tag
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="card border-0 shadow-sm p-3 mb-4 bg-white">
          <div className="row g-3 align-items-center">
            <div className="col-lg-5 col-md-6">
              <label className="form-label small fw-bold text-muted mb-1">Search Identifier</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Certificate No, Stamping Tag (e.g. STAMP-DL-2026-8812), Serial No"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setQuery('')}
                  >
                    <i className="bi bi-x"></i>
                  </button>
                )}
              </div>
            </div>

            <div className="col-lg-3 col-md-3">
              <label className="form-label small fw-bold text-muted mb-1">Filter by Status</label>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="ALL">All Statuses</option>
                <option value="VALID">VALID</option>
                <option value="EXPIRING_SOON">EXPIRING SOON</option>
                <option value="EXPIRED">EXPIRED</option>
                <option value="REVOKED">REVOKED</option>
              </select>
            </div>

            <div className="col-lg-2 col-md-3">
              <label className="form-label small fw-bold text-muted mb-1">State / Territory</label>
              <select
                className="form-select"
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
              >
                <option value="ALL">All States</option>
                <option value="Delhi">Delhi NCR</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Gujarat">Gujarat</option>
              </select>
            </div>

            <div className="col-lg-2 col-12 d-flex align-items-end">
              <button
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                  setQuery('');
                  setFilterStatus('ALL');
                  setFilterState('ALL');
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="row g-3">
          {filteredCerts.length === 0 ? (
            <div className="col-12">
              <div className="card border-0 shadow-sm p-5 text-center bg-white">
                <div className="fs-1 text-muted mb-2">🔍</div>
                <h5 className="fw-bold text-navy-dark">No Verification Records Found</h5>
                <p className="text-muted small mx-auto" style={{ maxWidth: '500px' }}>
                  No certificate or stamping record matched your query "{query}". Please double-check the Certificate ID or Stamping Seal Tag number.
                </p>
                <div className="mt-2">
                  <button
                    onClick={() => {
                      setQuery('');
                      setFilterStatus('ALL');
                    }}
                    className="btn btn-sm btn-primary"
                  >
                    View All Valid Certificates
                  </button>
                </div>
              </div>
            </div>
          ) : (
            filteredCerts.map((cert) => (
              <div key={cert.id} className="col-lg-6 col-12">
                <div className="card border-0 shadow-sm h-100 hover-shadow transition-all bg-white">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <span className="badge bg-primary-subtle text-primary font-monospace px-2 py-1 mb-1">
                          {cert.certificateNumber}
                        </span>
                        <h5 className="fw-bold text-navy-dark mb-1">{cert.instrumentType}</h5>
                        <div className="small text-muted">{cert.manufacturer} — {cert.model}</div>
                      </div>
                      <StatusBadge status={cert.status} />
                    </div>

                    <div className="p-3 bg-light rounded my-3 border small">
                      <div className="row g-2">
                        <div className="col-6">
                          <span className="text-muted d-block">Stamping Tag Seal:</span>
                          <strong className="text-dark font-monospace">
                            <i className="bi bi-tag-fill text-warning me-1"></i>
                            {cert.stampingSealNumber}
                          </strong>
                        </div>
                        <div className="col-6">
                          <span className="text-muted d-block">Instrument Serial:</span>
                          <strong className="text-dark font-monospace">{cert.serialNumber}</strong>
                        </div>
                        <div className="col-12 border-top pt-2 mt-2">
                          <span className="text-muted d-block">Trader / Establishment:</span>
                          <strong className="text-dark">{cert.ownerName}</strong>
                          <div className="text-muted text-truncate">{cert.establishmentAddress}</div>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                      <div className="small">
                        <span className="text-muted">Valid Period:</span>{' '}
                        <strong className={cert.status === 'VALID' ? 'text-success' : 'text-danger'}>
                          {cert.issueDate} to {cert.expiryDate}
                        </strong>
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          onClick={() => setSelectedCert(cert)}
                          className="btn btn-sm btn-outline-primary fw-semibold"
                        >
                          <i className="bi bi-eye me-1"></i> View Certificate
                        </button>
                        <button
                          onClick={() => navigate(`/certificate/${cert.id}`)}
                          className="btn btn-sm btn-primary fw-semibold"
                          title="Direct permalink"
                        >
                          <i className="bi bi-link-45deg me-1"></i> Direct Link
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* QR Scanner Modal */}
      <QRScannerModal isOpen={showQRModal} onClose={() => setShowQRModal(false)} />

      {/* Certificate Modal */}
      {selectedCert && (
        <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </div>
  );
}
