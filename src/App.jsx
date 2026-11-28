import { useState, useEffect } from 'react'


const FOODS = [
  { id: 1, name: 'Chicken Biryani', price: 199, emoji: '🍗', desc: 'Shannu Special Dum Biryani' },
  { id: 2, name: 'Paneer Butter Masala', price: 149, emoji: '🧀', desc: 'Creamy & Tasty' },
  { id: 3, name: 'Chicken 65', price: 129, emoji: '🍖', desc: 'Spicy Crispy Starter' },
  { id: 4, name: 'Veg Fried Rice', price: 99, emoji: '🍚', desc: 'Indo-Chinese Style' },
  { id: 5, name: 'Mango Lassi', price: 59, emoji: '🥭', desc: 'Chilled Sweet Lassi' },
  { id: 6, name: 'Chocolate Brownie', price: 79, emoji: '🍫', desc: 'Hot & Sweet' },
]

function App() {
  const [cart, setCart] = useState([])
  const [name, setName] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('shannu_orders') || '[]'))

  // Admin page ki vellali ante URL lo /admin unte
  useEffect(() => {
    if (window.location.pathname === '/admin') setShowAdmin(true)
  }, [])

  const addToCart = (food) => setCart([...cart, food])
  const total = cart.reduce((s, i) => s + i.price, 0)

  const placeOrder = () => {
    if (!name) return alert('Nee peru pettu partner!')
    if (cart.length === 0) return alert('Cart empty undi!')
    const newOrder = { id: Date.now(), customerName: name, items: cart, total, status: 'Preparing', time: new Date().toLocaleTimeString() }
    const updated = [newOrder, ...orders]
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
    setCart([])
    alert('Order Success! 🎉 Admin chustunnadu!')
  }

  const updateStatus = (id, status) => {
    const updated = orders.map(o => o.id === id ? { ...o, status } : o)
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
  }

 
  if (showAdmin) {
    return (
      <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif' }}>
        <h1>👨‍🍳 Shannu Admin Panel</h1>
        <button onClick={() => { window.location.href = '/' }}>⬅ Back to Shop</button>
        <h3>Total Orders: {orders.length}</h3>
        {orders.length === 0 && <p>Inka orders levu partner. Customer order cheste ikkada vasthundi.</p>}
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

  
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>🍔 Shannu Foodie Zone</h1>
      <p style={{ textAlign: 'center' }}>Hyderabad's Best Food!</p>

      <input placeholder="Nee peru enti?" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 15 }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {FOODS.map(f => (
          <div key={f.id} style={{ border: '1px solid #eee', padding: 15, borderRadius: 15, textAlign: 'center' }}>
            <div style={{ fontSize: 40 }}>{f.emoji}</div>
            <h3>{f.name}</h3>
            <p>{f.desc}</p>
            <b>₹{f.price}</b><br /><br />
            <button onClick={() => addToCart(f)} style={{ padding: '8px 16px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20 }}>Add +</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, background: '#fff3e0', padding: 15, borderRadius: 15 }}>
        <h2>🛒 Cart ({cart.length}) - Total: ₹{total}</h2>
        <p>{cart.map(i => i.name).join(', ') || 'Cart empty'}</p>
        <button onClick={placeOrder} style={{ width: '100%', padding: 12, background: 'green', color: 'white', border: 'none', borderRadius: 10, fontSize: 16 }}>Place Order 🚀</button>
      </div>
      <p style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>Admin? <a href="/admin">Click Here</a></p>
    </div>
  )
}

export default App