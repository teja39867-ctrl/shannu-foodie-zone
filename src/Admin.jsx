function Admin({ orders, updateStatus, onBack }) {
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif', background: '#f8f9fa', minHeight: '100vh' }}>
      <h1>👨‍🍳 Admin Panel</h1>
      <button onClick={onBack} style={{ padding: '8px 16px', borderRadius: 20, border: '1px solid #ddd', background: 'white', cursor: 'pointer' }}>⬅ Back to Shop</button>
      <h3>Total Orders: {orders.length}</h3>
      {orders.length === 0 && <p>No orders yet. Place an order to see it here!</p>}
      {orders.map(o => (
        <div key={o.id} style={{ border: '1px solid #ddd', padding: 15, borderRadius: 14, marginBottom: 12, background: 'white' }}>
          <h3>{o.customerName} - ₹{o.total} - {o.time}</h3>
          <p style={{ color: '#666' }}>{o.items.map(i => i.name).join(', ')}</p>
          <p>Status: <b style={{ color: '#22c55e' }}>{o.status}</b></p>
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