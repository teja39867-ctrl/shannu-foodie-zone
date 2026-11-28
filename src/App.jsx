import { useState } from 'react'
import Admin from './Admin.jsx'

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

  const total = cart.reduce((s, i) => s + i.price, 0)

  const placeOrder = () => {
    if (!name) return alert('Nee peru pettu partner!')
    if (cart.length === 0) return alert('Cart empty undi!')
    const newOrder = { id: Date.now(), customerName: name, items: cart, total, status: 'Preparing', time: new Date().toLocaleTimeString() }
    const updated = [newOrder, ...orders]
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
    setCart([])
    alert('Order Success! 🎉')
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
            <button onClick={() => setCart([...cart, f])} style={{ padding: '8px 16px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20 }}>Add +</button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, background: '#fff3e0', padding: 15, borderRadius: 15 }}>
        <h2>🛒 Cart ({cart.length}) - Total: ₹{total}</h2>
        <p>{cart.map(i => i.name).join(', ') || 'Cart empty'}</p>
        <button onClick={placeOrder} style={{ width: '100%', padding: 12, background: 'green', color: 'white', border: 'none', borderRadius: 10, fontSize: 16 }}>Place Order 🚀</button>
      </div>
      <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 12, background: '#333', color: 'white', border: 'none', borderRadius: 10 }}>👨‍🍳 Admin Panel Open Chey</button>
    </div>
  )
}

export default App