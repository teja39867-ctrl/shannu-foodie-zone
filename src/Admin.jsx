function Admin({ orders, updateStatus, onBack }) {
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>👨‍🍳 Admin Panel</h1>
      <button onClick={onBack}>⬅ Back to Shop</button>
      <h3>Total Orders: {orders.length}</h3>
      {orders.map(o => (
        <div key={o.id} style={{ border: '1px solid #ddd', padding: 15, borderRadius: 14, marginBottom: 12 }}>
          <h3>{o.customerName} - {o.id} - ₹{o.total}</h3>
          <p>📞 {o.phone} | 📍 {o.address} | 💳 {o.payment}</p>
          <p>{o.items.map(i => i.name).join(', ')}</p>
          <p>Status: <b>{o.status}</b></p>
          <button onClick={() => updateStatus(o.id, 'Preparing')}>Preparing</button>{' '}
          <button onClick={() => updateStatus(o.id, 'On the Way')}>On the Way 🛵</button>{' '}
          <button onClick={() => updateStatus(o.id, 'Delivered')}>Delivered ✅</button>
        </div>
      ))}
    </div>
  )
}
export default Admin