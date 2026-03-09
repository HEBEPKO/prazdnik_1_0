import React, { useState } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import EventDetailPage from './pages/EventDetailPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AdminLoginPage from './pages/Admin/AdminLoginPage.jsx';
import AdminEventsPage from './pages/Admin/AdminEventsPage.jsx';
import AdminEventFormPage from './pages/Admin/AdminEventFormPage.jsx';
import AdminRegistrationsPage from './pages/Admin/AdminRegistrationsPage.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { useAdminAuth } from './context/AdminAuthContext.jsx';
import AuthModal from './components/Modal/AuthModal.jsx';

export default function App() {
  const { user, logout } = useAuth();
  const { admin, logoutAdmin } = useAdminAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="logo">
          <Link to="/">Праздник-АРТ.by</Link>
        </div>
        <nav className="nav">
          <Link to="/">Квизы</Link>
          {user && <Link to="/profile">Мои записи</Link>}
          <Link to="/admin/events">Админка</Link>
        </nav>
        <div className="auth-actions">
          {user ? (
            <>
              <span className="user-label">{user.phoneNumber}</span>
              <button onClick={logout}>Выход</button>
            </>
          ) : (
            <button onClick={() => setAuthModalOpen(true)}>Войти</button>
          )}
          {admin && (
            <button onClick={logoutAdmin} title="Выход из админки">
              Admin: выход
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage onRequireAuth={() => setAuthModalOpen(true)} />} />
          <Route path="/event/:id" element={<EventDetailPage onRequireAuth={() => setAuthModalOpen(true)} />} />
          <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/" />} />

          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/events" element={admin ? <AdminEventsPage /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/events/new" element={admin ? <AdminEventFormPage /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/events/:id/edit" element={admin ? <AdminEventFormPage /> : <Navigate to="/admin/login" />} />
          <Route
            path="/admin/events/:id/registrations"
            element={admin ? <AdminRegistrationsPage /> : <Navigate to="/admin/login" />}
          />
        </Routes>
      </main>

      {authModalOpen && <AuthModal onClose={() => setAuthModalOpen(false)} />}
    </div>
  );
}

