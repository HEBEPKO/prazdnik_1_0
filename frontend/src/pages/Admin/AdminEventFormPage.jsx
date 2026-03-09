import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminCreateOrUpdateEvent, adminGetEvent } from '../../services/admin';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';

export default function AdminEventFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { token, logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    dateTime: '',
    location: '',
    price: '',
    totalSeats: 10
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    adminGetEvent(id, token)
      .then((ev) => {
        setForm({
          title: ev.title,
          description: ev.description || '',
          dateTime: ev.dateTime?.substring(0, 16) || '',
          location: ev.location,
          price: ev.price,
          totalSeats: ev.totalSeats
        });
        setImagePreview(ev.imageUrl || '');
      })
      .catch((e) => {
        if (e.status === 401) {
          logoutAdmin();
          navigate('/admin/login');
          return;
        }
        setError(e.message);
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const localDateTime = form.dateTime?.length === 16 ? `${form.dateTime}:00` : form.dateTime;
      const data = {
        ...form,
        price: Number(form.price),
        totalSeats: Number(form.totalSeats),
        dateTime: localDateTime
      };
      await adminCreateOrUpdateEvent({ id, data, image: imageFile, token });
      navigate('/admin/events');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit && !form.title) return <p>Загрузка...</p>;

  return (
    <div style={{ maxWidth: 680 }}>
      <h1>{isEdit ? 'Редактировать событие' : 'Создать событие'}</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Название:
          <input name="title" value={form.title} onChange={handleChange} style={{ width: '100%' }} />
        </label>

        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Описание:
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            style={{ width: '100%', minHeight: 120 }}
          />
        </label>

        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Дата/время:
          <input type="datetime-local" name="dateTime" value={form.dateTime} onChange={handleChange} />
        </label>

        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Место:
          <input name="location" value={form.location} onChange={handleChange} style={{ width: '100%' }} />
        </label>

        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Цена (BYN):
          <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
        </label>

        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Всего мест:
          <input name="totalSeats" type="number" min="1" value={form.totalSeats} onChange={handleChange} />
        </label>

        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Изображение:
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </label>

        {imagePreview && (
          <img src={imagePreview} alt="preview" style={{ maxWidth: '100%', borderRadius: '0.75rem' }} />
        )}

        <button type="submit" disabled={loading} style={{ marginTop: '0.75rem' }}>
          Сохранить
        </button>
      </form>
    </div>
  );
}

