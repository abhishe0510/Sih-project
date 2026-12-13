import { INITIAL_MOCK_DATA } from '../data/mockData.js';

const STORAGE_KEY = 'emaap_metrology_db_v2';
const EVENT_NAME = 'emaap_db_updated';

function broadcastChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  }
}

// Initialize DB
export function initDatabase() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_DATA));
    broadcastChange();
    return INITIAL_MOCK_DATA;
  }
  try {
    return JSON.parse(existing);
  } catch (e) {
    console.error('Resetting corrupt DB', e);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_DATA));
    broadcastChange();
    return INITIAL_MOCK_DATA;
  }
}

export function resetDatabase() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_DATA));
  broadcastChange();
  return INITIAL_MOCK_DATA;
}

export function getDb() {
  return initDatabase();
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  broadcastChange();
}

export function subscribeToDbChanges(callback) {
  const handler = () => {
    callback(getDb());
  };
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener('storage', handler);
  };
}

// ----------------- INSTRUMENTS -----------------
export function getInstruments() {
  const db = getDb();
  return db.instruments || [];
}

export function getInstrumentById(id) {
  const instruments = getInstruments();
  return instruments.find((i) => i.id === id || i.serialNumber === id) || null;
}

export function addInstrument(instrumentData) {
  const db = getDb();
  const count = (db.instruments || []).length + 1;
  const id = `INST-2026-${String(count).padStart(3, '0')}`;
  const now = new Date().toISOString().split('T')[0];

  const newInstrument = {
    id,
    type: instrumentData.type || 'Electronic Retail Scale',
    category: instrumentData.category || 'Commercial Weighing',
    manufacturer: instrumentData.manufacturer || 'Standard Scale Mfg',
    model: instrumentData.model || 'Model-X',
    serialNumber: instrumentData.serialNumber || `SN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    maxCapacity: instrumentData.maxCapacity || '30 kg',
    minCapacity: instrumentData.minCapacity || '100 g',
    verificationInterval: instrumentData.verificationInterval || '5 g',
    accuracyClass: instrumentData.accuracyClass || 'Class III (Medium Accuracy)',
    ownerName: instrumentData.ownerName || 'Apex Weighing & Logistics Ltd',
    ownerTraderId: instrumentData.ownerTraderId || 'USR-BIZ-01',
    ownerEmail: instrumentData.ownerEmail || 'compliance@apexlogistics.mock',
    businessRegNo: instrumentData.businessRegNo || 'GSTIN07AAACA1234F1Z5',
    location: instrumentData.location || 'New Delhi, India',
    state: instrumentData.state || 'Delhi',
    district: instrumentData.district || 'South Delhi',
    latitude: instrumentData.latitude || '28.5355',
    longitude: instrumentData.longitude || '77.2710',
    registrationDate: now,
    status: 'REGISTERED',
    activeCertificateId: null,
    lastVerifiedDate: null,
    expiryDate: null,
    stampingNumber: null,
    verificationFeePaid: false,
    patternApprovalNo: instrumentData.patternApprovalNo || `TS-PA-2026-${Math.floor(100 + Math.random() * 900)}`,
    applicationId: null
  };

  db.instruments.unshift(newInstrument);

  // Add audit log
  addAuditLogEntry(db, {
    actor: instrumentData.ownerName || 'Trader',
    action: 'REGISTER_INSTRUMENT',
    details: `Registered new instrument ${newInstrument.type} (SN: ${newInstrument.serialNumber}, ID: ${id})`
  });

  saveDb(db);
  return newInstrument;
}

export function updateInstrument(id, updateFields) {
  const db = getDb();
  const idx = db.instruments.findIndex((i) => i.id === id);
  if (idx !== -1) {
    db.instruments[idx] = { ...db.instruments[idx], ...updateFields };
    saveDb(db);
    return db.instruments[idx];
  }
  return null;
}

// ----------------- APPLICATIONS -----------------
export function getApplications() {
  const db = getDb();
  return db.applications || [];
}

export function getApplicationById(id) {
  const applications = getApplications();
  return applications.find((a) => a.id === id) || null;
}

export function submitApplication(appData) {
  const db = getDb();
  const count = (db.applications || []).length + 101;
  const appId = `APP-2026-${count}`;
  const now = new Date().toISOString().split('T')[0];
  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const instrument = db.instruments.find((i) => i.id === appData.instrumentId);

  const newApp = {
    id: appId,
    instrumentId: appData.instrumentId,
    instrumentName: instrument ? `${instrument.type} (${instrument.model})` : 'Weighing Instrument',
    instrumentType: instrument ? instrument.type : 'Commercial Scale',
    applicantName: appData.applicantName || (instrument ? instrument.ownerName : 'Apex Logistics'),
    applicantTraderId: appData.applicantTraderId || (instrument ? instrument.ownerTraderId : 'USR-BIZ-01'),
    applicantEmail: appData.applicantEmail || (instrument ? instrument.ownerEmail : 'compliance@apexlogistics.mock'),
    contactPhone: appData.contactPhone || '+91 98112 34567',
    applicationType: appData.applicationType || 'Periodic Annual Re-verification',
    accuracyClass: instrument ? instrument.accuracyClass : 'Class III (Medium Accuracy)',
    premiseAddress: appData.premiseAddress || (instrument ? instrument.location : 'Trader Premise, Delhi'),
    state: instrument ? instrument.state : 'Delhi',
    district: instrument ? instrument.district : 'South Delhi',
    submittedDate: now,
    status: 'PENDING_REVIEW',
    feeAmount: appData.feeAmount || '₹ 1,200',
    feeBreakdown: appData.feeBreakdown || {
      verificationFee: '₹ 1,000',
      stampingSealFee: '₹ 100',
      portalProcessingFee: '₹ 100'
    },
    feeTransactionId: `TXN-PAY-${Math.floor(1000000 + Math.random() * 9000000)}`,
    paymentStatus: 'PAID',
    assignedOfficerId: null,
    assignedOfficerName: null,
    scheduledDate: null,
    scheduledTimeSlot: null,
    remarks: appData.remarks || 'Standard online application submitted with online payment receipt.',
    history: [
      { date: `${now} ${nowTime}`, event: 'Application submitted online with fee payment receipt' }
    ]
  };

  db.applications.unshift(newApp);

  // Update instrument status to APPLICATION_SUBMITTED
  if (instrument) {
    instrument.status = 'APPLICATION_SUBMITTED';
    instrument.applicationId = appId;
    instrument.verificationFeePaid = true;
  }

  // Add notification to Admin
  db.notifications.unshift({
    id: `NOTIF-${Date.now()}`,
    userId: 'USR-ADM-01',
    title: 'New Verification Application',
    message: `Application ${appId} submitted for ${newApp.instrumentName}. Needs admin review & scheduling.`,
    type: 'info',
    timestamp: `${now} ${nowTime}`,
    read: false,
    link: `/admin/applications`
  });

  // Add audit log
  addAuditLogEntry(db, {
    actor: newApp.applicantName,
    action: 'SUBMIT_VERIFICATION_APPLICATION',
    details: `Submitted application ${appId} for instrument ${appData.instrumentId}. Fee: ${newApp.feeAmount}`
  });

  saveDb(db);
  return newApp;
}

export function assignAndScheduleApplication(appId, { officerId, officerName, scheduledDate, timeSlot, remarks }) {
  const db = getDb();
  const app = db.applications.find((a) => a.id === appId);
  if (!app) return null;

  const now = new Date().toISOString().split('T')[0];
  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  app.status = 'SCHEDULED';
  app.assignedOfficerId = officerId;
  app.assignedOfficerName = officerName;
  app.scheduledDate = scheduledDate;
  app.scheduledTimeSlot = timeSlot || '10:30 AM - 01:00 PM';
  if (remarks) app.remarks = remarks;

  app.history.push({
    date: `${now} ${nowTime}`,
    event: `Reviewed & scheduled for ${scheduledDate} (${app.scheduledTimeSlot}) with ${officerName}`
  });

  // Update instrument status to SCHEDULED
  const instrument = db.instruments.find((i) => i.id === app.instrumentId);
  if (instrument) {
    instrument.status = 'SCHEDULED';
  }

  // Notify Officer
  db.notifications.unshift({
    id: `NOTIF-${Date.now()}-1`,
    userId: officerId,
    title: 'New Field Verification Assigned',
    message: `You are scheduled to verify ${app.instrumentName} on ${scheduledDate} (${app.scheduledTimeSlot}).`,
    type: 'primary',
    timestamp: `${now} ${nowTime}`,
    read: false,
    link: `/lmo/inspect/${appId}`
  });

  // Notify Trader
  db.notifications.unshift({
    id: `NOTIF-${Date.now()}-2`,
    userId: app.applicantTraderId || 'USR-BIZ-01',
    title: 'Verification Visit Scheduled',
    message: `Your application ${appId} has been scheduled for inspection on ${scheduledDate} with ${officerName}.`,
    type: 'success',
    timestamp: `${now} ${nowTime}`,
    read: false,
    link: `/business/applications`
  });

  // Audit log
  addAuditLogEntry(db, {
    actor: 'Verification Administrator (Admin)',
    action: 'ASSIGN_AND_SCHEDULE_LMO',
    details: `Application ${appId} assigned to ${officerName} (${officerId}) for date ${scheduledDate}`
  });

  saveDb(db);
  return app;
}

// ----------------- FIELD VERIFICATION & CERTIFICATE ISSUANCE -----------------
export function completeInspection(appId, inspectionResult) {
  const db = getDb();
  const app = db.applications.find((a) => a.id === appId);
  if (!app) throw new Error('Application not found');

  const instrument = db.instruments.find((i) => i.id === app.instrumentId);
  const now = new Date().toISOString().split('T')[0];
  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Calculate 1-year expiry date
  const expDateObj = new Date();
  expDateObj.setFullYear(expDateObj.getFullYear() + 1);
  const expiryDate = expDateObj.toISOString().split('T')[0];

  const stateCode = instrument?.state === 'Delhi' ? 'DL' : instrument?.state === 'Tamil Nadu' ? 'TN' : 'MH';
  const certCount = (db.certificates || []).length + 1;
  const certId = `CERT-2026-${String(certCount).padStart(3, '0')}`;
  const certNumber = `TS-CERT-2026-${stateCode}-${Math.floor(10000 + Math.random() * 90000)}`;
  const stampNumber = `STAMP-${stateCode}-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  if (inspectionResult.outcome === 'PASS') {
    app.status = 'COMPLETED';
    app.history.push({
      date: `${now} ${nowTime}`,
      event: `Field verification PASSED. Seal Tag ${stampNumber} applied. Certificate ${certNumber} issued.`
    });

    const newCert = {
      id: certId,
      certificateNumber: certNumber,
      instrumentId: app.instrumentId,
      instrumentType: instrument ? instrument.type : app.instrumentType,
      manufacturer: instrument ? instrument.manufacturer : 'Verified Manufacturer',
      model: instrument ? instrument.model : 'Verified Model',
      serialNumber: instrument ? instrument.serialNumber : 'SN-VERIFIED',
      accuracyClass: instrument ? instrument.accuracyClass : 'Class III (Medium Accuracy)',
      capacity: instrument ? `Max: ${instrument.maxCapacity} | Min: ${instrument.minCapacity} | e: ${instrument.verificationInterval}` : 'Standard Capacity',
      ownerName: app.applicantName,
      businessRegNo: instrument ? instrument.businessRegNo : 'GSTIN07AAACA1234F1Z5',
      establishmentAddress: app.premiseAddress,
      issueDate: now,
      expiryDate: expiryDate,
      status: 'VALID',
      stampingSealNumber: stampNumber,
      verificationStandard: 'Metrology Verification Standards - Schedule VII & Calibration Specifications',
      issuingOfficer: inspectionResult.officerName || app.assignedOfficerName || 'Insp. Rajesh Sharma',
      issuingOfficerId: app.assignedOfficerId || 'LMO-01',
      issuingOffice: `Regional Verification Office, ${instrument?.district || 'Central'} Division, ${instrument?.state || 'Verified Zone'}`,
      testResultsSummary: inspectionResult.summaryNotes || `All test points (Zero Load, 1/3 Max, 2/3 Max, Full Max, Eccentricity) within Maximum Permissible Error (MPE). Stamp verification seal applied.`,
      testDetails: inspectionResult.testDetails || [
        { testPoint: 'Zero Load Check', appliedLoad: '0.000 kg', observedError: '0.00 g', mpeAllowed: '±2.5 g', status: 'PASS' },
        { testPoint: '1/3 Max Capacity', appliedLoad: '10.000 kg', observedError: '+0.10 g', mpeAllowed: '±5.0 g', status: 'PASS' },
        { testPoint: '2/3 Max Capacity', appliedLoad: '20.000 kg', observedError: '+0.20 g', mpeAllowed: '±5.0 g', status: 'PASS' },
        { testPoint: 'Full Max Capacity', appliedLoad: '30.000 kg', observedError: '+0.20 g', mpeAllowed: '±7.5 g', status: 'PASS' },
        { testPoint: 'Eccentric Corner Test', appliedLoad: '10.000 kg', observedError: '+0.15 g', mpeAllowed: '±5.0 g', status: 'PASS' }
      ],
      evidencePhotos: inspectionResult.evidencePhotos || [],
      digitalHash: `SHA256:${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      qrVerificationUrl: `http://localhost:5173/certificate/${certId}`,
      revocationReason: null,
      revokedAt: null
    };

    db.certificates.unshift(newCert);

    // Update instrument
    if (instrument) {
      instrument.status = 'VERIFIED';
      instrument.activeCertificateId = certId;
      instrument.lastVerifiedDate = now;
      instrument.expiryDate = expiryDate;
      instrument.stampingNumber = stampNumber;
    }

    // Trader Notification
    db.notifications.unshift({
      id: `NOTIF-${Date.now()}-pass`,
      userId: app.applicantTraderId || 'USR-BIZ-01',
      title: 'Verification Certificate Issued! 📜',
      message: `Your instrument ${instrument?.type || 'scale'} passed verification. Certificate: ${certNumber}. Valid till ${expiryDate}.`,
      type: 'success',
      timestamp: `${now} ${nowTime}`,
      read: false,
      link: `/certificate/${certId}`
    });

    // Audit log
    addAuditLogEntry(db, {
      actor: inspectionResult.officerName || 'Verification Officer',
      action: 'FIELD_VERIFY_PASSED_CERTIFICATE_ISSUED',
      details: `Field audit PASSED for ${app.instrumentId}. Stamping Seal: ${stampNumber}, Certificate: ${certNumber}`
    });

    saveDb(db);
    return { success: true, outcome: 'PASS', certificate: newCert, application: app };
  } else {
    // FAIL case
    app.status = 'REJECTED';
    app.history.push({
      date: `${now} ${nowTime}`,
      event: `Field verification FAILED. Reason: ${inspectionResult.rejectionReason || 'Exceeded Maximum Permissible Error (MPE) limit'}. Notice of non-compliance issued.`
    });

    if (instrument) {
      instrument.status = 'REJECTED';
    }

    // Trader Notification
    db.notifications.unshift({
      id: `NOTIF-${Date.now()}-fail`,
      userId: app.applicantTraderId || 'USR-BIZ-01',
      title: 'Verification Failed - Rejection Notice',
      message: `Instrument ${instrument?.type} failed inspection: ${inspectionResult.rejectionReason || 'Tolerances outside permissible limits'}. Please rectify and re-apply.`,
      type: 'danger',
      timestamp: `${now} ${nowTime}`,
      read: false,
      link: `/business/applications`
    });

    // Audit log
    addAuditLogEntry(db, {
      actor: inspectionResult.officerName || 'Verification Officer',
      action: 'FIELD_VERIFY_FAILED_REJECTED',
      details: `Field audit FAILED for ${app.instrumentId}. Grounds: ${inspectionResult.rejectionReason}`
    });

    saveDb(db);
    return { success: true, outcome: 'FAIL', application: app };
  }
}

// ----------------- CERTIFICATES -----------------
export function getCertificates() {
  const db = getDb();
  return db.certificates || [];
}

export function getCertificateById(idOrNumber) {
  const certs = getCertificates();
  if (!idOrNumber) return null;
  const query = idOrNumber.trim().toUpperCase();
  return certs.find((c) =>
    c.id.toUpperCase() === query ||
    c.certificateNumber.toUpperCase() === query ||
    c.stampingSealNumber.toUpperCase() === query ||
    c.instrumentId.toUpperCase() === query ||
    c.serialNumber.toUpperCase() === query
  ) || null;
}

export function revokeCertificate(certId, reason) {
  const db = getDb();
  const cert = db.certificates.find((c) => c.id === certId || c.certificateNumber === certId);
  if (!cert) return null;

  const now = new Date().toISOString().split('T')[0];
  cert.status = 'REVOKED';
  cert.revocationReason = reason || 'Revoked by Verification Administrator due to inspection finding / seal tampering.';
  cert.revokedAt = now;

  const instrument = db.instruments.find((i) => i.id === cert.instrumentId);
  if (instrument) {
    instrument.status = 'EXPIRED';
  }

  addAuditLogEntry(db, {
    actor: 'Verification Administrator (Admin)',
    action: 'REVOKE_CERTIFICATE',
    details: `Certificate ${cert.certificateNumber} REVOKED. Grounds: ${cert.revocationReason}`
  });

  saveDb(db);
  return cert;
}

// ----------------- GATC LAB TEST REPORTS -----------------
export function getGatcReports() {
  const db = getDb();
  return db.gatcReports || [];
}

export function submitGatcReport(reportData) {
  const db = getDb();
  const count = (db.gatcReports || []).length + 1;
  const repId = `GATC-REP-2026-${String(count).padStart(2, '0')}`;
  const now = new Date().toISOString().split('T')[0];

  const newReport = {
    id: repId,
    labCode: reportData.labCode || 'LAB-DL-001',
    labName: reportData.labName || 'Precision Metrology Standards Lab - North',
    instrumentModel: reportData.instrumentModel || 'Precision Instrument',
    manufacturer: reportData.manufacturer || 'Manufacturer',
    serialNumber: reportData.serialNumber || 'SR-000',
    accuracyClass: reportData.accuracyClass || 'Class I (Special Precision)',
    testDate: now,
    standardWeightsUsed: reportData.standardWeightsUsed || 'E1/E2 Reference Mass Standards',
    temperature: reportData.temperature || '20.0 °C',
    humidity: reportData.humidity || '50 % RH',
    linearityError: reportData.linearityError || '0.03 mg (Within tolerance)',
    repeatabilityStdDev: reportData.repeatabilityStdDev || '0.01 mg',
    result: reportData.result || 'PASSED_CALIBRATION',
    officerRemarks: reportData.officerRemarks || 'Laboratory calibration conforms to Metrology Verification Standards.',
    certificateUrl: '#',
    technician: reportData.technician || 'Dr. V. K. Ramanathan, Principal Metrologist'
  };

  db.gatcReports.unshift(newReport);

  addAuditLogEntry(db, {
    actor: newReport.labName,
    action: 'GATC_LAB_CALIBRATION_ISSUED',
    details: `GATC Calibration Report ${repId} generated for ${newReport.instrumentModel} (${newReport.serialNumber})`
  });

  saveDb(db);
  return newReport;
}

// ----------------- STAKEHOLDERS -----------------
export function getStakeholders() {
  const db = getDb();
  return db.stakeholders || [];
}

// ----------------- NOTIFICATIONS -----------------
export function getNotifications(userId) {
  const db = getDb();
  const notifs = db.notifications || [];
  if (!userId) return notifs;
  return notifs.filter((n) => n.userId === userId || n.userId === 'ALL');
}

export function markNotificationRead(id) {
  const db = getDb();
  const n = (db.notifications || []).find((item) => item.id === id);
  if (n) {
    n.read = true;
    saveDb(db);
  }
}

// ----------------- AUDIT LOGS -----------------
export function getAuditLogs() {
  const db = getDb();
  return db.auditLogs || [];
}

function addAuditLogEntry(db, { actor, action, details }) {
  if (!db.auditLogs) db.auditLogs = [];
  const logId = `LOG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toLocaleString() + ' IST';
  const dummyHash = `SHA256:${Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}...`;

  db.auditLogs.unshift({
    id: logId,
    timestamp: now,
    actor: actor || 'System Service',
    action: action || 'AUDIT_EVENT',
    details: details || '',
    hash: dummyHash
  });
}
