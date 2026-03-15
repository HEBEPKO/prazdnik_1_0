import { describe, it, expect, vi, beforeEach } from 'vitest';
import { initRouter, navigate } from './router.js';

vi.mock('./viewHome.js', () => ({ renderHome: vi.fn() }));
vi.mock('./viewEventDetail.js', () => ({ renderEventDetail: vi.fn() }));
vi.mock('./viewMyRegistrations.js', () => ({ renderMyRegistrations: vi.fn() }));
vi.mock('./viewTicket.js', () => ({ renderTicket: vi.fn() }));
vi.mock('./viewAdminLogin.js', () => ({ renderAdminLogin: vi.fn() }));
vi.mock('./viewAdminEvents.js', () => ({ renderAdminEvents: vi.fn() }));
vi.mock('./viewAdminEventForm.js', () => ({ renderAdminEventForm: vi.fn() }));
vi.mock('./viewAdminRegistrations.js', () => ({ renderAdminRegistrations: vi.fn() }));

describe('router', () => {
  let main;

  beforeEach(() => {
    main = document.createElement('main');
    document.body.innerHTML = '';
    document.body.appendChild(main);
    initRouter({ main });
  });

  it('navigate sets hash with leading slash', () => {
    navigate('/admin/login');
    expect(window.location.hash).toBe('#/admin/login');
  });

  it('navigate adds slash when path missing', () => {
    navigate('admin/login');
    expect(window.location.hash).toMatch(/\/admin\/login/);
  });
});
