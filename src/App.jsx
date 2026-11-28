import { useState, useEffect } from 'react'
import Admin from './Admin.jsx'

const FIREBASE_URL = "https://shannu-foodie-zone-default-rtdb.firebaseio.com/orders.json"

const FOODS = [
  { id: 1, name: 'Chicken Biryani', price: 199, type: 'nonveg', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Shannu Special Dum Biryani' },
  { id: 2, name: 'Paneer Butter Masala', price: 149, type: 'veg', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Creamy & Delicious' },
  { id: 3, name: 'Chicken 65', price: 129, type: 'nonveg', img: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400', desc: 'Spicy Crispy Starter' },
  { id: 4, name: 'Veg Fried Rice', price: 99, type: 'veg', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400', desc: 'Indo-Chinese Style' },
  { id: 5, name: 'Veg Biryani', price: 149, type: 'veg', img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400', desc: 'Fragrant Veg Dum Biryani' },
  { id: 6, name: 'Butter Chicken', price: 199, type: 'nonveg', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2c9f0d?w=400', desc: 'Creamy Tomato Gravy' },
  { id: 7, name: 'Mango Lassi', price: 59, type: 'veg', img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400', desc: 'Chilled Sweet Lassi' },
  { id: 8, name: 'Chocolate Brownie', price: 79, type: 'veg', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400', desc: 'Hot & Sweet' },
  { id: 9, name: 'Chicken Fried Rice', price: 129, type: 'nonveg', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', desc: 'Spicy Chicken Fried Rice' },
  { id: 10, name: 'Paneer Tikka', price: 139, type: 'veg', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400', desc: 'Grilled Paneer Starter' },
]

function App() {
  const [cart, setCart] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('UPI')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem('favs') || '[]'))
  const [showAdmin, setShowAdmin] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [orders, setOrders] = useState([])

  const total = cart.reduce((s, i) => s + i.price, 0)
  const grandTotal = total + (cart.length > 0 ? 30 : 0)

  const loadOrders = async () => {
    try {
      const res = await fetch(FIREBASE_URL)
      const data = await res.json()
      if (data) {
        const list = Object.entries(data).map(([key, val]) => ({ ...val, fbKey: key }))
        setOrders(list.reverse())
        if (lastOrder) {
          const found = list.find(o => o.id === lastOrder.id)
          if (found) setLastOrder(found)
        }
      }
    } catch (e) {}
  }

  useEffect(() => { loadOrders(); const t = setInterval(loadOrders, 5000); return () => clearInterval(t) }, [])

  const toggleFav = (id) => {
    const updated = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]
    setFavs(updated)
    localStorage.setItem('favs', JSON.stringify(updated))
  }

  const filtered = FOODS.filter(f => {
    if (filter === 'veg' && f.type !== 'veg') return false
    if (filter === 'nonveg' && f.type !== 'nonveg') return false
    if (filter === 'fav' && !favs.includes(f.id)) return false
    if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const placeOrder = async () => {
    if (!name) return alert('Please enter your name!')
    if (!phone) return alert('Please enter phone!')
    if (!address) return alert('Please enter address!')
    if (cart.length === 0) return alert('Cart is empty!')
    const newOrder = { id: 'SF' + Date.now().toString().slice(-6), customerName: name, phone, address, items: cart, total: grandTotal, payment, status: 'Preparing', time: new Date().toLocaleTimeString() }
    await fetch(FIREBASE_URL, { method: 'POST', body: JSON.stringify(newOrder) })
    setLastOrder(newOrder)
    setCart([])
    alert('Order Placed Successfully!')
  }

  const updateStatus = async (fbKey, status) => {
    const base = FIREBASE_URL.replace('/orders.json', '')
    await fetch(`${base}/orders/${fbKey}.json`, { method: 'PATCH', body: JSON.stringify({ status }) })
    loadOrders()
  }

  if (showAdmin) return <Admin orders={orders} updateStatus={updateStatus} onBack={() => setShowAdmin(false)} />

  if (lastOrder) {
    const steps = ['Preparing', 'On the Way', 'Delivered']
    const current = steps.indexOf(lastOrder.status)
    return (
      <div style={{ padding: 20, maxWidth: 600, margin: '0 auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <h1>✅ Order Placed!</h1><p>Order ID: <b>{lastOrder.id}</b></p>
        <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'left', border: '1px solid #eee' }}>
          <h3>📍 Live Tracking - {lastOrder.status}</h3>
          {steps.map((s, i) => <div key={s} style={{ display: 'flex', gap: 10, marginBottom: 10 }}><span>{i <= current ? '✅' : '⚪'}</span><b style={{ color: i <= current ? 'green' : '#999' }}>{s}</b></div>)}
          <p>Total: ₹{lastOrder.total} | Payment: {lastOrder.payment}</p>
          <p>Address: {lastOrder.address}</p>
        </div>
        <button onClick={() => setLastOrder(null)} style={{ marginTop: 20, padding: '12px 20px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 10 }}>Order More Food</button>
      </div>
    )
  }

  return (
    <div style={{ padding: 16, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif', background: '#fff8f0', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center' }}>🍔 Shannu Foodie Zone</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>Hyderabad's Best Food - Fresh & Hot</p>
      <input placeholder="🔍 Search Biryani, Paneer..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', marginBottom: 12, boxSizing: 'border-box' }} />
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button onClick={() => setFilter('all')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'all' ? '#ff5722' : 'white', color: filter === 'all' ? 'white' : 'black' }}>All 🍽️</button>
        <button onClick={() => setFilter('veg')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'veg' ? '#22c55e' : 'white', color: filter === 'veg' ? 'white' : 'black' }}>🟢 Veg Only</button>
        <button onClick={() => setFilter('nonveg')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'nonveg' ? '#dc2626' : 'white', color: filter === 'nonveg' ? 'white' : 'black' }}>🔴 Non-Veg</button>
        <button onClick={() => setFilter('fav')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'fav' ? '#e11d48' : 'white', color: filter === 'fav' ? 'white' : 'black' }}>❤️ Favourites ({favs.length})</button>
      </div>
      <input placeholder="Enter Your Name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
      <input placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
      <input placeholder="Delivery Address" value={address} onChange={e => setAddress(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 15, boxSizing: 'border-box' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {filtered.map(f => (
          <div key={f.id} style={{ border: '1px solid #eee', borderRadius: 18, overflow: 'hidden', background: 'white', position: 'relative' }}>
            <img src={f.img} alt={f.name} style={{ width: '100%', height: 130, objectFit: 'cover' }} />
            <button onClick={() => toggleFav(f.id)} style={{ position: 'absolute', top: 8, right: 8, border: 'none', background: 'white', borderRadius: '50%', width: 32, height: 32, fontSize: 16 }}>{favs.includes(f.id) ? '❤️' : '🤍'}</button>
            <span style={{ position: 'absolute', top: 8, left: 8, background: f.type === 'veg' ? '#22c55e' : '#dc2626', color: 'white', fontSize: 11, padding: '3px 8px', borderRadius: 10 }}>{f.type === 'veg' ? '🟢 VEG' : '🔴 NON-VEG'}</span>
            <div style={{ padding: 12, textAlign: 'center' }}>
              <h3 style={{ margin: '4px 0' }}>{f.name}</h3>
              <p style={{ color: '#888', fontSize: 12, margin: 0 }}>{f.desc}</p>
              <b>₹{f.price}</b><br /><br />
              <button onClick={() => setCart([...cart, f])} style={{ padding: '8px 18px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20, fontWeight: 'bold' }}>Add +</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, background: 'white', padding: 18, borderRadius: 18 }}>
        <h2>🧾 Checklist ({cart.length}) - Total ₹{grandTotal}</h2>
        {cart.map((item, idx) => <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}><span>✅ {item.name}</span><span>₹{item.price} <button onClick={() => setCart(cart.filter((_, i) => i !== idx))}>❌</button></span></div>)}
        <h3>💳 Payment</h3>
        <label style={{ display: 'block', padding: 10, border: payment === 'UPI' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 8 }}><input type="radio" checked={payment === 'UPI'} onChange={() => setPayment('UPI')} /> UPI - GPay / PhonePe</label>
        <label style={{ display: 'block', padding: 10, border: payment === 'Card' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 8 }}><input type="radio" checked={payment === 'Card'} onChange={() => setPayment('Card')} /> Card</label>
        <label style={{ display: 'block', padding: 10, border: payment === 'Cash on Delivery' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 12 }}><input type="radio" checked={payment === 'Cash on Delivery'} onChange={() => setPayment('Cash on Delivery')} /> Cash on Delivery</label>
        <button onClick={placeOrder} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 'bold' }}>Pay ₹{grandTotal} & Place Order 🚀</button>
      </div>
      <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 13, background: '#1f2937', color: 'white', border: 'none', borderRadius: 12 }}>👨‍🍳 Open Admin Panel</button>
    </div>
  )
}
export default App