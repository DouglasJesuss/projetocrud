import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao fazer login');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.header}>
          <div style={s.logo}>⬡</div>
          <h1 style={s.title}>Entrar</h1>
          <p style={s.sub}>Sistema de Gestão</p>
        </div>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Email</label>
            <input style={s.input} type="email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div style={s.field}>
            <label style={s.label}>Senha</label>
            <input style={s.input} type="password" value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <p style={s.link}>Não tem conta? <Link to="/register" style={s.a}>Cadastre-se</Link></p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif' },
  card: { background: '#13131a', border: '1px solid #2a2a3a', borderRadius: 16, padding: '48px 40px', width: '100%', maxWidth: 400 },
  header: { textAlign: 'center', marginBottom: 32 },
  logo: { fontSize: 40, marginBottom: 12 },
  title: { color: '#fff', fontSize: 28, fontFamily: 'Syne, sans-serif', fontWeight: 800, margin: 0 },
  sub: { color: '#666', margin: '8px 0 0' },
  error: { background: '#2a1015', border: '1px solid #ff4757', color: '#ff4757', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: 14 },
  form: { display: 'flex', flexDirection: 'column', gap: 20 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#aaa', fontSize: 13, fontWeight: 500 },
  input: { background: '#0a0a0f', border: '1px solid #2a2a3a', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 15, outline: 'none', fontFamily: 'DM Sans, sans-serif' },
  btn: { background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 8, padding: 14, fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'Syne, sans-serif' },
  link: { textAlign: 'center', color: '#666', fontSize: 14, marginTop: 24 },
  a: { color: '#6c63ff', textDecoration: 'none', fontWeight: 600 },
};