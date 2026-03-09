import React, { createContext, useContext, useEffect, useState } from 'react';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));
  const [admin, setAdmin] = useState(() => {
    const raw = localStorage.getItem('adminData');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) localStorage.setItem('adminToken', token);
    else localStorage.removeItem('adminToken');
  }, [token]);

  useEffect(() => {
    if (admin) localStorage.setItem('adminData', JSON.stringify(admin));
    else localStorage.removeItem('adminData');
  }, [admin]);

  const loginAdmin = (jwt, adminData) => {
    setToken(jwt);
    setAdmin(adminData);
  };

  const logoutAdmin = () => {
    setToken(null);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ token, admin, loginAdmin, logoutAdmin }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}

