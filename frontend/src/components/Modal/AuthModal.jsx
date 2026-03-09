import React, { useState } from 'react';
import { sendCode, verifyCode } from '../../services/auth';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AuthModal({ onClose }) {
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendCode = async () => {
    setError('');
    setLoading(true);
    try {
      await sendCode(phone);
      setStep(2);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await verifyCode(phone, code, name);
      login(res.token, { userId: res.userId, phoneNumber: res.phoneNumber, name: res.name });
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Вход по телефону</h2>
        {error && <div style={{ color: 'red', marginBottom: '0.5rem' }}>{error}</div>}

        {step === 1 && (
          <>
            <label>
              Телефон:
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+375..."
                style={{ width: '100%', marginTop: '0.25rem' }}
              />
            </label>
            <button style={{ marginTop: '0.75rem', width: '100%' }} disabled={loading} onClick={handleSendCode}>
              Отправить код
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label>
              Имя (по желанию):
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', marginTop: '0.25rem' }}
              />
            </label>
            <label style={{ marginTop: '0.5rem', display: 'block' }}>
              Код из SMS:
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                style={{ width: '100%', marginTop: '0.25rem' }}
              />
            </label>
            <button style={{ marginTop: '0.75rem', width: '100%' }} disabled={loading} onClick={handleVerify}>
              Подтвердить
            </button>
          </>
        )}

        <button style={{ marginTop: '0.75rem', width: '100%' }} onClick={onClose}>
          Отмена
        </button>
      </div>
    </div>
  );
}

