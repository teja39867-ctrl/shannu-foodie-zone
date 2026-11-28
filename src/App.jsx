import { useState } from 'react'
import Admin from './Admin.jsx'

const FOODS = [
  { id: 1, name: 'Chicken Biryani', price: 199, emoji: '🍗', desc: 'Shannu Special Dum Biryani' },
  { id: 2, name: 'Paneer Butter Masala', price: 149, emoji: '🧀', desc: 'Creamy & Delicious' },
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

  const total = cart.reduce((s, i) => s + i.price, 0)

  const placeOrder = () => {
    if (!name) return alert('Please enter your name!')
    if (cart.length === 0) return alert('Your cart is empty!')
    const newOrder = { id: Date.now(), customerName: name, items: cart, total, status: 'Preparing', time: new Date().toLocaleTimeString() }
    const updated = [newOrder, ...orders]
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
    setCart([])
    alert('Order Placed Successfully! 🎉')
  }

  const updateStatus = (id, status) => {
    const updated = orders.map(o => o.id === id ? { ...o, status } : o)
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
  }

  if (showAdmin) {
    return <Admin orders={orders} updateStatus={updateStatus} onBack={() => setShowAdmin(false)} />
  }

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif', background: '#fff8f0', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', fontSize: 32 }}>🍔 Shannu Foodie Zone</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>Hyderabad's Best Food - Fresh & Hot</p>
      
      <input placeholder="Enter Your Name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #ddd', marginBottom: 15, boxSizing: 'border-box', fontSize: 16 }} />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {FOODS.map(f => (
          <div key={f.id} style={{ border: '1px solid #eee', padding: 15, borderRadius: 18, textAlign: 'center', background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: 45 }}>{f.emoji}</div>
            <h3 style={{ margin: '10px 0 5px' }}>{f.name}</h3>
            <p style={{ color: '#888', fontSize: 13, margin: 0 }}>{f.desc}</p>
            <b style={{ fontSize: 18 }}>₹{f.price}</b><br /><br />
            <button onClick={() => setCart([...cart, f])} style={{ padding: '9px 20px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20, fontWeight: 'bold', cursor: 'pointer' }}>Add +</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, background: 'white', padding: 18, borderRadius: 18, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2>🛒 Cart ({cart.length}) - Total: ₹{total}</h2>
        <p style={{ color: '#666' }}>{cart.map(i => i.name).join(', ') || 'Your cart is empty'}</p>
        <button onClick={placeOrder} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 'bold', cursor: 'pointer' }}>Place Order 🚀</button>
      </div>

      <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 13, background: '#1f2937', color: 'white', border: 'none', borderRadius: 12, cursor: 'pointer' }}>👨‍🍳 Open Admin Panel</button>
    </div>
  )
}

export default App