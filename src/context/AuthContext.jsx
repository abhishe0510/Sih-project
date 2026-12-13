import React, { createContext, useContext, useState, useEffect } from 'react';
import { getDb, subscribeToDbChanges, resetDatabase } from '../services/storageService';

const AuthContext = createContext(null);

export const ROLE_PROFILES = {
  public: {
    id: 'USR-PUBLIC',
    name: 'Citizen / Consumer',
    role: 'public',
    roleLabel: 'Citizen / Public User',
    department: 'General Public & Consumer Access',
    badge: 'Citizen Access',
    avatar: 'bi-person-circle',
    color: 'info'
  },
  business: {
    id: 'USR-BIZ-01',
    name: 'Rajesh Agrawal',
    company: 'Apex Weighing & Logistics Ltd',
    role: 'business',
    roleLabel: 'Business Owner / Trader',
    department: 'Commercial Trader (GSTIN: 07AAACA1234F1Z5)',
    badge: 'Trader ID: TRD-2026-991',
    avatar: 'bi-shop',
    color: 'warning'
  },
  lmo: {
    id: 'LMO-01',
    name: 'Insp. Rajesh Sharma',
    role: 'lmo',
    roleLabel: 'Verification Officer',
    department: 'Field Operations Wing, North Zone',
    badge: 'Inspector ID: INSP-1092',
    avatar: 'bi-patch-check-fill',
    color: 'primary'
  },
  gatc: {
    id: 'GATC-01',
    name: 'Dr. V. K. Ramanathan',
    company: 'Precision Metrology Standards Lab',
    role: 'gatc',
    roleLabel: 'Lab Metrologist',
    department: 'Accredited Testing Laboratory (LAB-CC-2891)',
    badge: 'Test Lab: LAB-DL-001',
    avatar: 'bi-cpu-fill',
    color: 'success'
  },
  admin: {
    id: 'USR-ADM-01',
    name: 'Dr. Anand Swaroop',
    role: 'admin',
    roleLabel: 'Verification Administrator',
    department: 'Trust Scale Central Operations',
    badge: 'Platform Administrator',
    avatar: 'bi-shield-check',
    color: 'danger'
  }
};

export function AuthProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('emaap_current_role') || 'public';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('emaap_current_role') || 'public';
    return ROLE_PROFILES[saved] || ROLE_PROFILES.public;
  });

  const [dbState, setDbState] = useState(() => getDb());
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToDbChanges((newDb) => {
      setDbState(newDb);
    });
    return unsubscribe;
  }, []);

  const switchRole = (role) => {
    if (ROLE_PROFILES[role]) {
      setCurrentRole(role);
      setCurrentUser(ROLE_PROFILES[role]);
      localStorage.setItem('emaap_current_role', role);
      showToast(`Switched active view to: ${ROLE_PROFILES[role].roleLabel}`, 'info');
    }
  };

  const login = (role, customData = {}) => {
    const profile = { ...(ROLE_PROFILES[role] || ROLE_PROFILES.public), ...customData };
    setCurrentRole(role);
    setCurrentUser(profile);
    localStorage.setItem('emaap_current_role', role);
    showToast(`Logged in successfully as ${profile.name} (${profile.roleLabel})`, 'success');
  };

  const logout = () => {
    switchRole('public');
    showToast('Logged out to Public portal view.', 'secondary');
  };

  const handleResetData = () => {
    resetDatabase();
    showToast('Portal database restored to standard initial state.', 'warning');
  };

  const showToast = (message, type = 'primary') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  return (
    <AuthContext.Provider
      value={{
        currentRole,
        currentUser,
        switchRole,
        login,
        logout,
        dbState,
        toast,
        showToast,
        handleResetData,
        ROLE_PROFILES
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
