function Admin({ orders, updateStatus, onBack }) {
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>👨‍🍳 Shannu Admin Panel</h1>
      <button onClick={onBack} style={{ padding: '8px 16px', borderRadius: 20 }}>⬅ Back to Shop</button>
      <h3>Total Orders: {orders.length}</h3>
      {orders.length === 0 && <p>Inka orders levu. Order chesi chudu, ikkada vasthundi!</p>}
      {orders.map(o => (
        <div key={o.id} style={{ border: '1px solid #ddd', padding: 15, borderRadius: 12, marginBottom: 12 }}>
          <h3>{o.customerName} - ₹{o.total} - {o.time}</h3>
          <p>{o.items.map(i => i.name).join(', ')}</p>
          <p>Status: <b style={{ color: 'green' }}>{o.status}</b></p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => updateStatus(o.id, 'Preparing')}>Preparing</button>
            <button onClick={() => updateStatus(o.id, 'On the Way')}>On the Way 🛵</button>
            <button onClick={() => updateStatus(o.id, 'Delivered ✅')}>Delivered</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Admin