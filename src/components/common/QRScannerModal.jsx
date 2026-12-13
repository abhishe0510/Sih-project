import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function QRScannerModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(true);
  const [simulatedMatch, setSimulatedMatch] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setScanning(true);
      setSimulatedMatch(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const sampleQRs = [
    {
      id: 'CERT-2026-001',
      title: 'Avery Scale (Valid)',
      stampingNo: 'STAMP-DL-2026-8812',
      status: 'VALID'
    },
    {
      id: 'CERT-2025-912',
      title: 'Fuel Dispenser (Expiring)',
      stampingNo: 'STAMP-DL-2025-5120',
      status: 'EXPIRING_SOON'
    },
    {
      id: 'CERT-2024-042',
      title: 'Gravimetric Packer (Expired)',
      stampingNo: 'STAMP-DL-2024-1102',
      status: 'EXPIRED'
    }
  ];

  const handleSelectSample = (sample) => {
    setScanning(false);
    setSimulatedMatch(sample);
    setTimeout(() => {
      onClose();
      navigate(`/certificate/${sample.id}`);
    }, 1200);
  };

  const handleSimulateScan = () => {
    // Pick the first valid sample
    handleSelectSample(sampleQRs[0]);
  };

  return (
    <div
      className="modal show d-block"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', zIndex: 1070 }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg bg-dark text-white">
          <div className="modal-header border-secondary py-2 px-3">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-qr-code-scan text-warning fs-5"></i>
              <h6 className="modal-title fw-bold mb-0">Instrument Verification QR Scanner</h6>
            </div>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body p-4 text-center">
            {/* Viewfinder UI */}
            <div className="qr-scanner-viewfinder mx-auto position-relative mb-3">
              <div className="qr-scanner-laser"></div>
              <div className="d-flex flex-column align-items-center justify-content-center h-100 p-3 text-white-50">
                <i className="bi bi-camera-video fs-1 mb-2 text-warning opacity-75"></i>
                <small>Point camera at the Verification Stamping QR Code on the instrument</small>
              </div>
              <div className="viewfinder-corner top-left"></div>
              <div className="viewfinder-corner top-right"></div>
              <div className="viewfinder-corner bottom-left"></div>
              <div className="viewfinder-corner bottom-right"></div>
            </div>

            {simulatedMatch ? (
              <div className="alert alert-success d-flex align-items-center justify-content-center gap-2 py-2 mb-3">
                <i className="bi bi-check-circle-fill text-success fs-5"></i>
                <div>
                  <strong>QR Code Verified!</strong>
                  <div className="small">Redirecting to official certificate {simulatedMatch.id}...</div>
                </div>
              </div>
            ) : (
              <div className="mb-3">
                <button
                  onClick={handleSimulateScan}
                  className="btn btn-warning fw-bold px-4 py-2 shadow"
                >
                  <i className="bi bi-play-circle-fill me-2"></i> Simulate Successful Scan
                </button>
              </div>
            )}

            <div className="border-top border-secondary pt-3 mt-2 text-start">
              <div className="small text-secondary fw-semibold mb-2 text-uppercase">
                Or select a test QR code token:
              </div>
              <div className="d-grid gap-2">
                {sampleQRs.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectSample(s)}
                    className="btn btn-sm btn-outline-secondary text-light text-start d-flex justify-content-between align-items-center p-2"
                  >
                    <div>
                      <strong className="d-block text-warning">{s.title}</strong>
                      <span className="small text-secondary">
                        Seal: {s.stampingNo} | Cert: {s.id}
                      </span>
                    </div>
                    <span className="badge bg-secondary">{s.status}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer border-secondary py-2 px-3">
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
