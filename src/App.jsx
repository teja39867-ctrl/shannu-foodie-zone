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
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('UPI')
  const [showAdmin, setShowAdmin] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('shannu_orders') || '[]'))

  const total = cart.reduce((s, i) => s + i.price, 0)
  const delivery = cart.length > 0 ? 30 : 0
  const grandTotal = total + delivery

  const placeOrder = () => {
    if (!name) return alert('Please enter your name!')
    if (!phone) return alert('Please enter phone number!')
    if (!address) return alert('Please enter address!')
    if (cart.length === 0) return alert('Your cart is empty!')
    const newOrder = { id: 'SF' + Date.now().toString().slice(-6), customerName: name, phone, address, items: cart, total: grandTotal, payment, status: 'Preparing', time: new Date().toLocaleTimeString() }
    const updated = [newOrder, ...orders]
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
    setLastOrder(newOrder)
    setCart([])
  }

  const updateStatus = (id, status) => {
    const updated = orders.map(o => o.id === id ? { ...o, status } : o)
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
    if (lastOrder && lastOrder.id === id) setLastOrder({ ...lastOrder, status })
  }

  if (showAdmin) return <Admin orders={orders} updateStatus={updateStatus} onBack={() => setShowAdmin(false)} />

  // TRACKING PAGE
  if (lastOrder) {
    const steps = ['Preparing', 'On the Way', 'Delivered']
    const current = steps.indexOf(lastOrder.status === 'Delivered ✅' ? 'Delivered' : lastOrder.status)
    return (
      <div style={{ padding: 20, maxWidth: 600, margin: '0 auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <h1>✅ Order Placed!</h1>
        <p>Order ID: <b>{lastOrder.id}</b></p>
        <p>Thank you {lastOrder.customerName}! Your food is on the way.</p>
        <div style={{ background: 'white', padding: 20, borderRadius: 16, border: '1px solid #eee', textAlign: 'left' }}>
          <h3>📍 Live Tracking</h3>
          {steps.map((s, i) => (
            <div key={s} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 22 }}>{i <= current ? '✅' : '⚪'}</span>
              <div><b style={{ color: i <= current ? 'green' : '#999' }}>{s}</b><br /><span style={{ fontSize: 13, color: '#888' }}>{i === 0 ? 'Chef is cooking' : i === 1 ? 'Delivery partner is coming - 20 mins' : 'Enjoy your food!'}</span></div>
            </div>
          ))}
          <div style={{ height: 8, background: '#eee', borderRadius: 10, overflow: 'hidden' }}><div style={{ width: `${((current + 1) / 3) * 100}%`, height: '100%', background: '#22c55e' }} /></div>
          <p>Current Status: <b>{lastOrder.status}</b></p>
          <p>Payment: {lastOrder.payment} | Total Paid: ₹{lastOrder.total}</p>
          <p>Address: {lastOrder.address}</p>
        </div>
        <button onClick={() => setLastOrder(null)} style={{ marginTop: 20, padding: '12px 20px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 10 }}>Order More Food</button>
      </div>
    )
  }

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: '0 auto', fontFamily: 'sans-serif', background: '#fff8f0', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center' }}>🍔 Shannu Foodie Zone</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>Hyderabad's Best Food - Fresh & Hot</p>
      <input placeholder="Enter Your Name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 10, boxSizing: 'border-box' }} />
      <input placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 10, boxSizing: 'border-box' }} />
      <input placeholder="Delivery Address" value={address} onChange={e => setAddress(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 15, boxSizing: 'border-box' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {FOODS.map(f => (
          <div key={f.id} style={{ border: '1px solid #eee', padding: 15, borderRadius: 18, textAlign: 'center', background: 'white' }}>
            <div style={{ fontSize: 45 }}>{f.emoji}</div>
            <h3>{f.name}</h3><p style={{ color: '#888', fontSize: 13 }}>{f.desc}</p><b>₹{f.price}</b><br /><br />
            <button onClick={() => setCart([...cart, f])} style={{ padding: '8px 18px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20 }}>Add +</button>
          </div>
        ))}
      </div>

      {/* CHECKLIST + PAYMENT */}
      <div style={{ marginTop: 20, background: 'white', padding: 18, borderRadius: 18 }}>
        <h2>🧾 Order Checklist ({cart.length} items)</h2>
        {cart.length === 0 && <p>Your cart is empty</p>}
        {cart.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
            <span>✅ {item.name}</span>
            <span>₹{item.price} <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} style={{ marginLeft: 8, border: 'none', background: '#ffe0e0', borderRadius: 6, cursor: 'pointer' }}>❌</button></span>
          </div>
        ))}
        <p>Subtotal: ₹{total}</p>
        <p>Delivery: ₹{delivery}</p>
        <h3>Total to Pay: ₹{grandTotal}</h3>
        <h3>💳 Payment Method</h3>
        <label style={{ display: 'block', padding: 10, border: payment === 'UPI' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 8 }}><input type="radio" checked={payment === 'UPI'} onChange={() => setPayment('UPI')} /> UPI - GPay / PhonePe / Paytm</label>
        <label style={{ display: 'block', padding: 10, border: payment === 'Card' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 8 }}><input type="radio" checked={payment === 'Card'} onChange={() => setPayment('Card')} /> Card - Credit / Debit Card</label>
        <label style={{ display: 'block', padding: 10, border: payment === 'Cash on Delivery' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 12 }}><input type="radio" checked={payment === 'Cash on Delivery'} onChange={() => setPayment('Cash on Delivery')} /> Cash on Delivery</label>
        <button onClick={placeOrder} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 'bold' }}>Pay ₹{grandTotal} & Place Order 🚀</button>
      </div>

      <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 13, background: '#1f2937', color: 'white', border: 'none', borderRadius: 12 }}>👨‍🍳 Open Admin Panel</button>
    </div>
  )
}
export default App