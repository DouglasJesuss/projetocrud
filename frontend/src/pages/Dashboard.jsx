import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const emptyForm = { name: '', description: '', price: '', quantity: '' };

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try { const { data } = await api.get('/products'); setProducts(data); }
    catch { setError('Erro ao carregar produtos'); }
  };

  const openNew = () => { setForm(emptyForm); setEditing(null); setModal(true); };
  const openEdit = (p) => {
    setForm({ name: p.name, description: p.description || '', price: p.price, quantity: p.quantity });
    setEditing(p.id); setModal(true);
  };

  const handleSave = async () => {
    setLoading(true); setError('');
    try {
      if (editing) await api.put(`/products/${editing}`, form);
      else await api.post('/products', form);
      setModal(false); fetchProducts();
    } catch (err) { setError(err.response?.data?.error || 'Erro ao salvar'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Deletar este produto?')) return;
    try { await api.delete(`/products/${id}`); fetchProducts(); }
    catch { setError('Erro ao deletar'); }
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div style={s.page}>
      <header style={s.header}>
        <div style={s.brand}>
          <span style={s.logo}>⬡</span>
          <span style={s.brandName}>Sistema CRUD</span>
        </div>
        <div style={s.headerRight}>
          <span style={s.welcome}>Olá, {user?.name}</span>
          <button style={s.logoutBtn} onClick={handleLogout}>Sair</button>
        </div>
      </header>

      <main style={s.main}>
        <div style={s.topBar}>
          <div>
            <h2 style={s.pageTitle}>Produtos</h2>
            <p style={s.pageDesc}>{products.length} itens cadastrados</p>
          </div>
          <button style={s.addBtn} onClick={openNew}>+ Novo Produto</button>
        </div>

        {error && <div style={s.error}>{error}</div>}

        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>{['Nome', 'Descrição', 'Preço', 'Qtd', 'Ações'].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={5} style={{ ...s.td, textAlign: 'center', color: '#555' }}>Nenhum produto cadastrado</td></tr>
              ) : products.map(p => (
                <tr key={p.id} style={s.tr}>
                  <td style={s.td}><strong style={{ color: '#fff' }}>{p.name}</strong></td>
                  <td style={s.td}>{p.description || '—'}</td>
                  <td style={s.td}>R$ {Number(p.price).toFixed(2)}</td>
                  <td style={s.td}>{p.quantity}</td>
                  <td style={s.td}>
                    <button style={s.editBtn} onClick={() => openEdit(p)}>Editar</button>
                    <button style={s.delBtn} onClick={() => handleDelete(p.id)}>Deletar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {modal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={s.modalTitle}>{editing ? 'Editar Produto' : 'Novo Produto'}</h3>
            {error && <div style={s.error}>{error}</div>}
            <div style={s.formGrid}>
              {[
                { key: 'name', label: 'Nome', type: 'text' },
                { key: 'price', label: 'Preço (R$)', type: 'number' },
                { key: 'quantity', label: 'Quantidade', type: 'number' },
              ].map(({ key, label, type }) => (
                <div key={key} style={s.field}>
                  <label style={s.label}>{label}</label>
                  <input style={s.input} type={type} value={form[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })} />
                </div>
              ))}
              <div style={{ ...s.field, gridColumn: '1 / -1' }}>
                <label style={s.label}>Descrição</label>
                <textarea style={{ ...s.input, height: 80, resize: 'vertical' }}
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div style={s.modalActions}>
              <button style={s.cancelBtn} onClick={() => setModal(false)}>Cancelar</button>
              <button style={{ ...s.saveBtn, opacity: loading ? 0.7 : 1 }} onClick={handleSave} disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', fontFamily: 'DM Sans, sans-serif' },
  header: { background: '#13131a', borderBottom: '1px solid #2a2a3a', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  logo: { fontSize: 24 },
  brandName: { color: '#fff', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18 },
  headerRight: { display: 'flex', alignItems: 'center', gap: 16 },
  welcome: { color: '#888', fontSize: 14 },
  logoutBtn: { background: 'transparent', border: '1px solid #2a2a3a', color: '#aaa', borderRadius: 8, padding: '6px 14px', cursor: 'pointer', fontSize: 13 },
  main: { padding: '40px 32px', maxWidth: 1100, margin: '0 auto' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 },
  pageTitle: { color: '#fff', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 26, margin: 0 },
  pageDesc: { color: '#555', fontSize: 13, margin: '4px 0 0' },
  addBtn: { background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 22px', fontWeight: 600, fontFamily: 'Syne, sans-serif', cursor: 'pointer', fontSize: 14 },
  error: { background: '#2a1015', border: '1px solid #ff4757', color: '#ff4757', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: 14 },
  tableWrap: { background: '#13131a', border: '1px solid #2a2a3a', borderRadius: 12, overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: '#0f0f18', color: '#555', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, padding: '14px 20px', textAlign: 'left', borderBottom: '1px solid #2a2a3a' },
  tr: { borderBottom: '1px solid #1a1a25' },
  td: { padding: '16px 20px', color: '#aaa', fontSize: 14 },
  editBtn: { background: '#1e1e3a', color: '#6c63ff', border: '1px solid #3a3a6a', borderRadius: 6, padding: '6px 12px', cursor: 'pointer', fontSize: 13, marginRight: 8 },
  delBtn: { background: '#2a1015', color: '#ff4757', border: '1px solid #5a2030', borderRadius: 6, padding: '6px 12px', cursor: 'pointer', fontSize: 13 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  modal: { background: '#13131a', border: '1px solid #2a2a3a', borderRadius: 16, padding: 36, width: '100%', maxWidth: 520 },
  modalTitle: { color: '#fff', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22, margin: '0 0 24px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#aaa', fontSize: 13, fontWeight: 500 },
  input: { background: '#0a0a0f', border: '1px solid #2a2a3a', borderRadius: 8, padding: '10px 12px', color: '#fff', fontSize: 14, fontFamily: 'DM Sans, sans-serif', outline: 'none' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 },
  cancelBtn: { background: 'transparent', border: '1px solid #2a2a3a', color: '#aaa', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontSize: 14 },
  saveBtn: { background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontFamily: 'Syne, sans-serif', cursor: 'pointer', fontSize: 14 },
};