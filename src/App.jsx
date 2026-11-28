import { useState, useEffect } from 'react'
import Admin from './Admin.jsx'

const FIREBASE_URL = "https://shannu-foodie-zone-default-rtdb.firebaseio.com/orders.json"

const FOODS = [
  { id: 1, name: 'Chicken Biryani', price: 199, oldPrice: 249, type: 'nonveg', cat: 'Biryani', rating: 4.9, reviews: 342, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Shannu Special Dum Biryani' },
  { id: 2, name: 'Paneer Butter Masala', price: 149, oldPrice: 189, type: 'veg', cat: 'Curry', rating: 4.7, reviews: 210, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Creamy & Delicious' },
  { id: 3, name: 'Chicken 65', price: 129, oldPrice: 159, type: 'nonveg', cat: 'Starters', rating: 4.8, reviews: 189, img: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400', desc: 'Spicy Crispy Starter' },
  { id: 4, name: 'Veg Fried Rice', price: 99, oldPrice: 129, type: 'veg', cat: 'Rice', rating: 4.5, reviews: 156, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400', desc: 'Indo-Chinese Style' },
  { id: 5, name: 'Veg Biryani', price: 149, oldPrice: 179, type: 'veg', cat: 'Biryani', rating: 4.6, reviews: 178, img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400', desc: 'Fragrant Veg Dum Biryani' },
  { id: 6, name: 'Butter Chicken', price: 199, oldPrice: 249, type: 'nonveg', cat: 'Curry', rating: 4.8, reviews: 265, img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2c9f0d?w=400', desc: 'Creamy Tomato Gravy' },
  { id: 7, name: 'Chocolate Sundae', price: 120, oldPrice: 150, type: 'veg', cat: 'Desserts', rating: 4.9, reviews: 410, img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', desc: 'Choco + Ice Cream + Nuts' },
  { id: 8, name: 'Butterscotch', price: 100, oldPrice: 130, type: 'veg', cat: 'Desserts', rating: 4.7, reviews: 290, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', desc: 'Creamy Butterscotch Delight' },
  { id: 9, name: 'Falooda', price: 140, oldPrice: 170, type: 'veg', cat: 'Desserts', rating: 4.8, reviews: 320, img: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400', desc: 'Royal Falooda with Dry Fruits' },
  { id: 10, name: 'Mango Lassi', price: 59, oldPrice: 79, type: 'veg', cat: 'Drinks', rating: 4.6, reviews: 145, img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400', desc: 'Chilled Sweet Lassi' },
  { id: 11, name: 'Chocolate Brownie', price: 79, oldPrice: 99, type: 'veg', cat: 'Desserts', rating: 4.8, reviews: 230, img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400', desc: 'Hot & Sweet' },
  { id: 12, name: 'Chicken Fried Rice', price: 129, oldPrice: 159, type: 'nonveg', cat: 'Rice', rating: 4.7, reviews: 198, img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', desc: 'Spicy Chicken Fried Rice' },
]

function App() {
  const [cart, setCart] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('UPI')
  const [filter, setFilter] = useState('all')
  const [catFilter, setCatFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [dark, setDark] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem('favs') || '[]'))
  const [showAdmin, setShowAdmin] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [orders, setOrders] = useState([])

  // CART WITH QTY
  const addToCart = (item) => {
    const ex = cart.find(c => c.id === item.id)
    if (ex) setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
    else setCart([...cart, { ...item, qty: 1 }])
  }
  const incQty = (id) => setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty + 1 } : c))
  const decQty = (id) => setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c).filter(c => c.qty > 0))
  const removeItem = (id) => setCart(cart.filter(c => c.id !== id))

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  let discount = 0
  if (appliedCoupon === 'SHANNU50') discount = 50
  if (appliedCoupon === 'WELCOME20') discount = Math.round(subtotal * 0.20)
  let delivery = subtotal > 0 ? 40 : 0
  if (appliedCoupon === 'FREEDEL') delivery = 0
  if (subtotal >= 499) delivery = 0
  const grandTotal = Math.max(0, subtotal - discount + delivery)
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  const applyCoupon = () => {
    const c = coupon.trim().toUpperCase()
    if (['SHANNU50', 'WELCOME20', 'FREEDEL'].includes(c)) { setAppliedCoupon(c); alert(c + ' Applied! 🎉') }
    else { alert('Invalid Coupon! Try SHANNU50'); setAppliedCoupon('') }
  }

  const loadOrders = async () => {
    try {
      const res = await fetch(FIREBASE_URL)
      const data = await res.json()
      if (data) {
        const list = Object.entries(data).map(([key, val]) => ({ ...val, fbKey: key }))
        setOrders(list.reverse())
        if (lastOrder) { const f = list.find(o => o.id === lastOrder.id); if (f) setLastOrder(f) }
      }
    } catch (e) {}
  }
  useEffect(() => { loadOrders(); const t = setInterval(loadOrders, 5000); return () => clearInterval(t) }, [])

  const toggleFav = (id) => {
    const u = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]
    setFavs(u); localStorage.setItem('favs', JSON.stringify(u))
  }

  const filtered = FOODS.filter(f => {
    if (filter === 'veg' && f.type !== 'veg') return false
    if (filter === 'nonveg' && f.type !== 'nonveg') return false
    if (filter === 'fav' && !favs.includes(f.id)) return false
    if (catFilter !== 'All' && f.cat !== catFilter) return false
    if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const placeOrder = async () => {
    if (!name) return alert('Please enter your name!')
    if (!phone) return alert('Please enter phone!')
    if (!address) return alert('Please enter address!')
    if (cart.length === 0) return alert('Cart is empty!')
    const newOrder = { id: 'SF' + Date.now().toString().slice(-6), customerName: name, phone, address, items: cart, total: grandTotal, subtotal, discount, delivery, coupon: appliedCoupon, payment, status: 'Preparing', time: new Date().toLocaleTimeString() }
    await fetch(FIREBASE_URL, { method: 'POST', body: JSON.stringify(newOrder) })
    setLastOrder(newOrder); setCart([]); setAppliedCoupon(''); setCoupon('')
    alert('Order Placed Successfully! 🎉')
  }

  const updateStatus = async (fbKey, status) => {
    const base = FIREBASE_URL.replace('/orders.json', '')
    await fetch(`${base}/orders/${fbKey}.json`, { method: 'PATCH', body: JSON.stringify({ status }) })
    loadOrders()
  }

  const bg = dark ? '#1a1a1a' : '#fff8f0'
  const cardBg = dark ? '#2d2d2d' : 'white'
  const text = dark ? 'white' : 'black'
  const subText = dark ? '#aaa' : '#666'

  if (showAdmin) return <Admin orders={orders} updateStatus={updateStatus} onBack={() => setShowAdmin(false)} />

  if (lastOrder) {
    const steps = ['Preparing', 'On the Way', 'Delivered']
    const cur = steps.indexOf(lastOrder.status)
    return (
      <div style={{ padding: 20, maxWidth: 600, margin: '0 auto', fontFamily: 'sans-serif', textAlign: 'center', background: bg, minHeight: '100vh', color: text }}>
        <h1>✅ Order Placed!</h1><p>Order ID: <b>{lastOrder.id}</b> | Coupon: {lastOrder.coupon || 'None'}</p>
        <div style={{ background: cardBg, padding: 20, borderRadius: 16, textAlign: 'left', border: '1px solid #eee' }}>
          <h3>📍 Live Tracking - {lastOrder.status}</h3>
          {steps.map((s, i) => <div key={s} style={{ display: 'flex', gap: 10, marginBottom: 10 }}><span>{i <= cur ? '✅' : '⚪'}</span><b style={{ color: i <= cur ? 'green' : '#999' }}>{s}</b></div>)}
          <p>Total: ₹{lastOrder.total} | Payment: {lastOrder.payment}</p><p>Address: {lastOrder.address}</p>
          <p>⭐ Please Rate Us After Delivery!</p>
        </div>
        <button onClick={() => setLastOrder(null)} style={{ marginTop: 20, padding: '12px 20px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 10 }}>Order More Food</button>
      </div>
    )
  }

  return (
    <div style={{ background: bg, color: text, minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#ff7a00', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <h1 style={{ margin: 0, fontSize: 26 }}>🍔 Shannu Foodie Zone</h1>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button onClick={() => setDark(!dark)} style={{ padding: '6px 12px', borderRadius: 20, border: 'none', background: 'white' }}>{dark ? '☀️ Light' : '🌙 Dark'}</button>
          <b>🛒 Cart: {cartCount} | ₹{grandTotal}</b>
        </div>
      </div>

      <div style={{ background: '#ffe0b2', padding: '10px', textAlign: 'center', fontWeight: 'bold', color: '#e65100', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        🔥 OFFER: SHANNU50 = ₹50 OFF | WELCOME20 = 20% OFF | FREEDEL = Free Delivery | ₹499+ Free Delivery 🔥
      </div>

      <div style={{ padding: 16, maxWidth: 750, margin: '0 auto' }}>
        <input placeholder="🔍 Search Biryani, Falooda..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', marginBottom: 12, boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', gap: 8, marginBottom: 10, overflowX: 'auto', paddingBottom: 4 }}>
          {['All', 'Biryani', 'Curry', 'Starters', 'Rice', 'Desserts', 'Drinks'].map(c => <button key={c} onClick={() => setCatFilter(c)} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: catFilter === c ? '#ff5722' : cardBg, color: catFilter === c ? 'white' : text, whiteSpace: 'nowrap' }}>{c}</button>)}
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <button onClick={() => setFilter('all')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'all' ? '#ff5722' : cardBg, color: filter === 'all' ? 'white' : text }}>All 🍽️</button>
          <button onClick={() => setFilter('veg')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'veg' ? '#22c55e' : cardBg, color: filter === 'veg' ? 'white' : text }}>🟢 Veg</button>
          <button onClick={() => setFilter('nonveg')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'nonveg' ? '#dc2626' : cardBg, color: filter === 'nonveg' ? 'white' : text }}>🔴 Non-Veg</button>
          <button onClick={() => setFilter('fav')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'fav' ? '#e11d48' : cardBg, color: filter === 'fav' ? 'white' : text }}>❤️ Favs ({favs.length})</button>
        </div>

        <input placeholder="Enter Your Name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
        <input placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
        <input placeholder="Delivery Address" value={address} onChange={e => setAddress(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 15, boxSizing: 'border-box' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {filtered.map(f => (
            <div key={f.id} style={{ border: '1px solid #eee', borderRadius: 18, overflow: 'hidden', background: cardBg, position: 'relative' }}>
              <img src={f.img} alt={f.name} style={{ width: '100%', height: 130, objectFit: 'cover' }} />
              <span style={{ position: 'absolute', top: 8, left: 8, background: '#ff5722', color: 'white', fontSize: 11, padding: '3px 8px', borderRadius: 10, fontWeight: 'bold' }}>{Math.round((1 - f.price / f.oldPrice) * 100)}% OFF</span>
              <button onClick={() => toggleFav(f.id)} style={{ position: 'absolute', top: 8, right: 8, border: 'none', background: 'white', borderRadius: '50%', width: 32, height: 32 }}>{favs.includes(f.id) ? '❤️' : '🤍'}</button>
              <span style={{ position: 'absolute', bottom: 88, left: 8, background: f.type === 'veg' ? '#22c55e' : '#dc2626', color: 'white', fontSize: 11, padding: '3px 8px', borderRadius: 10 }}>{f.type === 'veg' ? '🟢 VEG' : '🔴 NON-VEG'}</span>
              <div style={{ padding: 12, textAlign: 'center' }}>
                <h3 style={{ margin: '4px 0' }}>{f.name}</h3>
                <p style={{ color: '#f59e0b', fontWeight: 'bold', margin: '4px 0', fontSize: 14 }}>⭐ {f.rating} <span style={{ color: subText, fontWeight: 'normal', fontSize: 12 }}>({f.reviews} reviews)</span></p>
                <p style={{ color: subText, fontSize: 12, margin: 0 }}>{f.desc}</p>
                <p><span style={{ textDecoration: 'line-through', color: '#999' }}>₹{f.oldPrice}</span> <b style={{ fontSize: 18 }}>₹{f.price}</b></p>
                <button onClick={() => addToCart(f)} style={{ padding: '8px 18px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20, fontWeight: 'bold' }}>Add +</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, background: cardBg, padding: 18, borderRadius: 18 }}>
          <h2 style={{ textAlign: 'center' }}>Your Cart</h2>
          {cart.length === 0 && <p style={{ textAlign: 'center', color: subText }}>Cart empty - Add something yummy!</p>}
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' }}>
              <span>{item.name} - ₹{item.price} x {item.qty}</span>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={() => decQty(item.id)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #ddd' }}>-</button>
                <b>{item.qty}</b>
                <button onClick={() => incQty(item.id)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #ddd' }}>+</button>
                <button onClick={() => removeItem(item.id)} style={{ border: 'none', background: 'none' }}>❌</button>
              </span>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <input placeholder="Coupon Code - SHANNU50" value={coupon} onChange={e => setCoupon(e.target.value)} style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            <button onClick={applyCoupon} style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', background: '#f0f0f0', fontWeight: 'bold' }}>Apply</button>
          </div>
          {appliedCoupon && <p style={{ color: 'green', fontWeight: 'bold' }}>✅ {appliedCoupon} Applied!</p>}
          <div style={{ textAlign: 'right', marginTop: 12, lineHeight: 1.8 }}>
            <div>Subtotal: ₹{subtotal}</div>
            <div>Discount: -₹{discount}</div>
            <div>Delivery: ₹{delivery} {delivery === 0 && subtotal > 0 ? '(FREE 🎉)' : ''}</div>
            <div style={{ fontSize: 20, fontWeight: 'bold' }}>Total: ₹{grandTotal}</div>
          </div>
          <h3>💳 Payment</h3>
          <label style={{ display: 'block', padding: 10, border: payment === 'UPI' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 8 }}><input type="radio" checked={payment === 'UPI'} onChange={() => setPayment('UPI')} /> UPI - GPay / PhonePe</label>
          <label style={{ display: 'block', padding: 10, border: payment === 'Card' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 8 }}><input type="radio" checked={payment === 'Card'} onChange={() => setPayment('Card')} /> Card</label>
          <label style={{ display: 'block', padding: 10, border: payment === 'Cash on Delivery' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 12 }}><input type="radio" checked={payment === 'Cash on Delivery'} onChange={() => setPayment('Cash on Delivery')} /> Cash on Delivery</label>
          <button onClick={placeOrder} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 'bold' }}>Proceed to Checkout - ₹{grandTotal}</button>
        </div>
        <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 13, background: '#1f2937', color: 'white', border: 'none', borderRadius: 12 }}>👨‍🍳 Open Admin Panel</button>
      </div>
    </div>
  )
}
export default App