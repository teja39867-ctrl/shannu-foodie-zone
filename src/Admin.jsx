function Admin({ orders, feedbacks, updateStatus, onBack }) {
  const avg = feedbacks?.length ? (feedbacks.reduce((s, f) => s + f.stars, 0) / feedbacks.length).toFixed(1) : '0'
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif', background: '#f8f9fa', minHeight: '100vh' }}>
      <h1>👨‍🍳 Admin Panel</h1>
      <button onClick={onBack} style={{ padding: '8px 16px', borderRadius: 20, border: '1px solid #ddd', background: 'white' }}>⬅ Back to Shop</button>
      <h3>Total Orders: {orders.length} | ⭐ Avg Rating: {avg} ({feedbacks?.length || 0} reviews)</h3>

      <h2>⭐ Customer Feedbacks</h2>
      {(feedbacks || []).map((fb, i) => (
        <div key={i} style={{ border: '1px solid #fde68a', background: '#fffbeb', padding: 12, borderRadius: 12, marginBottom: 8 }}>
          <b>{fb.name}</b> - {'⭐'.repeat(fb.stars)} - {fb.item}
          <p style={{ margin: '4px 0' }}>{fb.text}</p>
          <small>{fb.time}</small>
        </div>
      ))}
      {(!feedbacks || feedbacks.length === 0) && <p>No feedbacks yet.</p>}

      <h2>📦 Live Orders</h2>
      {orders.map(o => (
        <div key={o.fbKey || o.id} style={{ border: '1px solid #ddd', padding: 15, borderRadius: 14, marginBottom: 12, background: 'white' }}>
          <h3>{o.customerName} - {o.id} - ₹{o.total}</h3>
          <p>📞 {o.phone} | 📍 {o.address} | 💳 {o.payment} | 🕒 {o.time}</p>
          <p>🧾 {o.items?.map(i => `${i.name} x ${i.qty || 1}`).join(', ')}</p>
          <p>Status: <b>{o.status}</b></p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => updateStatus(o.fbKey, 'Preparing')}>Preparing</button>
            <button onClick={() => updateStatus(o.fbKey, 'On the Way')}>On the Way 🛵</button>
            <button onClick={() => updateStatus(o.fbKey, 'Delivered')}>Delivered ✅</button>
          </div>
        </div>
      ))}
    </div>
  )
}
export default Admin