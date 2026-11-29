function Admin({ orders, feedbacks, updateStatus, onBack }) {
  const avg = feedbacks?.length ? (feedbacks.reduce((s, f) => s + f.stars, 0) / feedbacks.length).toFixed(1) : '0'
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif', background: '#f8f9fa', minHeight: '100vh' }}>
      <h1>👨‍🍳 Admin Panel</h1>
      <button onClick={onBack} style={{ padding: '8px 16px', borderRadius: 20, border: '1px solid #ddd', background: 'white' }}>⬅ Back</button>
      <h3>Orders: {orders.length} | ⭐ Avg: {avg} ({feedbacks?.length || 0} reviews)</h3>
      <h2>⭐ Feedbacks</h2>
      {(feedbacks || []).map((fb, i) => <div key={i} style={{ background: '#fffbeb', padding: 12, borderRadius: 12, marginBottom: 8, border: '1px solid #fde68a' }}><b>{fb.name}</b> - {'⭐'.repeat(fb.stars)}<p style={{ margin: 4 }}>{fb.text}</p><small>{fb.time}</small></div>)}
      {(!feedbacks || feedbacks.length === 0) && <p>No feedbacks yet.</p>}
      <h2>📦 Live Orders</h2>
      {orders.map(o => (
        <div key={o.fbKey || o.id} style={{ border: '1px solid #ddd', padding: 15, borderRadius: 14, marginBottom: 12, background: 'white' }}>
          <h3>{o.customerName} - {o.id} - ₹{o.total}</h3>
          <p>📞 {o.phone} | 📍 {o.address} | 💳 {o.payment} | 🕒 {o.time}</p>
          <p>🏪 {o.restaurant}</p>
          <p>🧾 {o.items?.map(i => `${i.name} (${i.resName}) x ${i.qty}`).join(', ')}</p>
          <p>Status: <b style={{ color: '#22c55e' }}>{o.status}</b></p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><button onClick={() => updateStatus(o.fbKey, 'Preparing')}>Preparing</button><button onClick={() => updateStatus(o.fbKey, 'On the Way')}>On the Way 🛵</button><button onClick={() => updateStatus(o.fbKey, 'Delivered')}>Delivered ✅</button></div>
        </div>
      ))}
    </div>
  )
}
export default Admin