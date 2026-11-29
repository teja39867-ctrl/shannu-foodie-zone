import { useState, useEffect } from 'react'
import Admin from './Admin.jsx'

const FIREBASE_URL = "https://shannu-foodie-zone-default-rtdb.firebaseio.com/orders.json"
const FEEDBACK_URL = "https://shannu-foodie-zone-default-rtdb.firebaseio.com/feedbacks.json"

const RESTAURANTS = [
  { id: 1, name: 'Kakinada Biryani House', rating: 4.5, time: '30-40 mins', price: '₹200 for two', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600', tag: 'Biryani Specialist' },
  { id: 2, name: 'Shannu Tiffins', rating: 4.2, time: '15-20 mins', price: '₹100 for two', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600', tag: 'Tiffins & Idly' },
  { id: 3, name: 'Pizza Point Kakinada', rating: 4.4, time: '25-30 mins', price: '₹300 for two', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', tag: 'Pizza & Fast Food' },
  { id: 4, name: 'Shannu Desserts & Shakes', rating: 4.8, time: '10-15 mins', price: '₹150 for two', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', tag: 'Desserts & Ice Cream' },
]

const FOODS = [
  { id: 1, resId: 1, resName: 'Kakinada Biryani House', name: 'Chicken Biryani', price: 199, oldPrice: 249, type: 'nonveg', cat: 'Biryani', rating: 4.9, reviews: 342, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Kakinada Special Dum Biryani' },
  { id: 2, resId: 1, resName: 'Kakinada Biryani House', name: 'Veg Biryani', price: 149, oldPrice: 179, type: 'veg', cat: 'Biryani', rating: 4.6, reviews: 178, img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400', desc: 'Fragrant Veg Biryani' },
  { id: 3, resId: 1, resName: 'Kakinada Biryani House', name: 'Mutton Biryani', price: 299, oldPrice: 349, type: 'nonveg', cat: 'Biryani', rating: 4.9, reviews: 410, img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', desc: 'Premium Mutton Biryani' },
  { id: 4, resId: 1, resName: 'Kakinada Biryani House', name: 'Chicken 65', price: 129, oldPrice: 159, type: 'nonveg', cat: 'Starters', rating: 4.8, reviews: 189, img: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400', desc: 'Spicy Crispy Starter' },
  { id: 5, resId: 1, resName: 'Kakinada Biryani House', name: 'Butter Chicken', price: 199, oldPrice: 249, type: 'nonveg', cat: 'Curry', rating: 4.8, reviews: 265, img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2c9f0d?w=400', desc: 'Creamy Tomato Gravy' },
  { id: 6, resId: 1, resName: 'Kakinada Biryani House', name: 'Chicken Fried Rice', price: 129, oldPrice: 159, type: 'nonveg', cat: 'Rice', rating: 4.7, reviews: 198, img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', desc: 'Spicy Fried Rice' },
  { id: 7, resId: 2, resName: 'Shannu Tiffins', name: 'Idly (2 Pcs)', price: 40, oldPrice: 50, type: 'veg', cat: 'Tiffins', rating: 4.7, reviews: 210, img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', desc: 'Soft Idly + Chutney' },
  { id: 8, resId: 2, resName: 'Shannu Tiffins', name: 'Masala Dosa', price: 60, oldPrice: 80, type: 'veg', cat: 'Tiffins', rating: 4.8, reviews: 320, img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400', desc: 'Crispy Masala Dosa' },
  { id: 9, resId: 2, resName: 'Shannu Tiffins', name: 'Puri (2 Pcs)', price: 50, oldPrice: 60, type: 'veg', cat: 'Tiffins', rating: 4.6, reviews: 140, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', desc: 'Puri + Curry' },
  { id: 10, resId: 2, resName: 'Shannu Tiffins', name: 'Vada', price: 35, oldPrice: 45, type: 'veg', cat: 'Tiffins', rating: 4.5, reviews: 120, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Crispy Garelu' },
  { id: 11, resId: 2, resName: 'Shannu Tiffins', name: 'Upma', price: 40, oldPrice: 50, type: 'veg', cat: 'Tiffins', rating: 4.4, reviews: 98, img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', desc: 'Hot Upma' },
  { id: 12, resId: 3, resName: 'Pizza Point Kakinada', name: 'Chicken Pizza', price: 249, oldPrice: 299, type: 'nonveg', cat: 'Pizza', rating: 4.5, reviews: 190, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', desc: 'Cheesy Chicken Pizza' },
  { id: 13, resId: 3, resName: 'Pizza Point Kakinada', name: 'Veg Pizza', price: 199, oldPrice: 249, type: 'veg', cat: 'Pizza', rating: 4.4, reviews: 150, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', desc: 'Veg Loaded Pizza' },
  { id: 14, resId: 3, resName: 'Pizza Point Kakinada', name: 'Paneer Pizza', price: 229, oldPrice: 279, type: 'veg', cat: 'Pizza', rating: 4.6, reviews: 175, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', desc: 'Paneer Tikka Pizza' },
  { id: 15, resId: 3, resName: 'Pizza Point Kakinada', name: 'French Fries', price: 99, oldPrice: 129, type: 'veg', cat: 'Fast Food', rating: 4.5, reviews: 220, img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', desc: 'Crispy Fries' },
  { id: 16, resId: 3, resName: 'Pizza Point Kakinada', name: 'Chicken Burger', price: 129, oldPrice: 159, type: 'nonveg', cat: 'Fast Food', rating: 4.6, reviews: 180, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', desc: 'Juicy Burger' },
  { id: 17, resId: 4, resName: 'Shannu Desserts & Shakes', name: 'Chocolate Sundae', price: 120, oldPrice: 150, type: 'veg', cat: 'Desserts', rating: 4.9, reviews: 410, img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', desc: 'Choco + Ice Cream + Nuts' },
  { id: 18, resId: 4, resName: 'Shannu Desserts & Shakes', name: 'Butterscotch', price: 100, oldPrice: 130, type: 'veg', cat: 'Desserts', rating: 4.7, reviews: 290, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', desc: 'Creamy Butterscotch' },
  { id: 19, resId: 4, resName: 'Shannu Desserts & Shakes', name: 'Falooda', price: 140, oldPrice: 170, type: 'veg', cat: 'Desserts', rating: 4.8, reviews: 320, img: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400', desc: 'Royal Falooda' },
  { id: 20, resId: 4, resName: 'Shannu Desserts & Shakes', name: 'Mango Lassi', price: 59, oldPrice: 79, type: 'veg', cat: 'Drinks', rating: 4.6, reviews: 145, img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400', desc: 'Chilled Sweet Lassi' },
  { id: 21, resId: 4, resName: 'Shannu Desserts & Shakes', name: 'Chocolate Brownie', price: 79, oldPrice: 99, type: 'veg', cat: 'Desserts', rating: 4.8, reviews: 230, img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400', desc: 'Hot & Sweet Brownie' },
  { id: 22, resId: 4, resName: 'Shannu Desserts & Shakes', name: 'Oreo Shake', price: 119, oldPrice: 149, type: 'veg', cat: 'Drinks', rating: 4.7, reviews: 210, img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400', desc: 'Thick Oreo Shake' },
]

function App() {
  const [selectedRes, setSelectedRes] = useState(null)
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('shannu_cart') || '[]'))
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showMyOrders, setShowMyOrders] = useState(false)
  const [trackPhone, setTrackPhone] = useState('')
  const [trackOrderId, setTrackOrderId] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('UPI')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [orders, setOrders] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [stars, setStars] = useState(5)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackDone, setFeedbackDone] = useState(false)
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem('shannu_favs') || '[]'))

  useEffect(() => { localStorage.setItem('shannu_cart', JSON.stringify(cart)) }, [cart])

  const addToCart = (item) => {
    const ex = cart.find(c => c.id === item.id)
    if (ex) setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
    else setCart([...cart, { ...item, qty: 1 }])
  }
  const incQty = (id) => setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty + 1 } : c))
  const decQty = (id) => setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c).filter(c => c.qty > 0))
  const removeItem = (id) => setCart(cart.filter(c => c.id !== id))
  const toggleFav = (id) => {
    const u = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]
    setFavs(u); localStorage.setItem('shannu_favs', JSON.stringify(u))
  }
  const getQty = (id) => cart.find(c => c.id === id)?.qty || 0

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
    else alert('Invalid! Try SHANNU50')
  }

  const loadOrders = async () => {
    try {
      const res = await fetch(FIREBASE_URL); const data = await res.json()
      if (data) { const list = Object.entries(data).map(([k, v]) => ({ ...v, fbKey: k })); setOrders(list.reverse()); if (lastOrder) { const f = list.find(o => o.id === lastOrder.id); if (f) setLastOrder(f) } }
    } catch (e) {}
  }
  const loadFeedbacks = async () => {
    try { const res = await fetch(FEEDBACK_URL); const data = await res.json(); if (data) setFeedbacks(Object.values(data).reverse()) } catch (e) {}
  }
  useEffect(() => { loadOrders(); loadFeedbacks(); const t = setInterval(() => { loadOrders(); loadFeedbacks() }, 5000); return () => clearInterval(t) }, [])

  const submitFeedback = async () => {
    if (!feedbackText) return alert('Write feedback!')
    await fetch(FEEDBACK_URL, { method: 'POST', body: JSON.stringify({ name: name || 'Customer', stars, text: feedbackText, time: new Date().toLocaleString(), item: 'Overall' }) })
    setFeedbackDone(true); setFeedbackText(''); loadFeedbacks(); alert('Thank you! ⭐')
  }

  const placeOrder = async () => {
    if (!name) return alert('Enter Name!'); if (!phone) return alert('Enter Phone!'); if (!address) return alert('Enter Address!'); if (cart.length === 0) return alert('Cart empty!')
    const newOrder = { id: 'SF' + Date.now().toString().slice(-6), customerName: name, phone, address, items: cart, total: grandTotal, payment, status: 'Preparing', time: new Date().toLocaleTimeString(), coupon: appliedCoupon, restaurant: cart.map(c => c.resName).filter((v, i, a) => a.indexOf(v) === i).join(', ') }
    await fetch(FIREBASE_URL, { method: 'POST', body: JSON.stringify(newOrder) })
    setLastOrder(newOrder); setCart([]); localStorage.removeItem('shannu_cart'); setShowCart(false); setShowCheckout(false); setFeedbackDone(false); alert('Order Placed! 🎉 Order ID: ' + newOrder.id)
  }
  const updateStatus = async (fbKey, status) => {
    const base = FIREBASE_URL.replace('/orders.json', '')
    await fetch(`${base}/orders/${fbKey}.json`, { method: 'PATCH', body: JSON.stringify({ status }) }); loadOrders()
  }

  const filteredFoods = FOODS.filter(f => {
    if (selectedRes && f.resId !== selectedRes.id) return false
    if (filter === 'veg' && f.type !== 'veg') return false
    if (filter === 'nonveg' && f.type !== 'nonveg') return false
    if (filter === 'fav' && !favs.includes(f.id)) return false
    if (search && !f.name.toLowerCase().includes(search.toLowerCase()) && !f.resName.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  if (showAdmin) return <Admin orders={orders} feedbacks={feedbacks} updateStatus={updateStatus} onBack={() => setShowAdmin(false)} />

  if (lastOrder) {
    const steps = ['Preparing', 'On the Way', 'Delivered']
    const cur = steps.indexOf(lastOrder.status)
    return (
      <div style={{ padding: 20, maxWidth: 600, margin: '0 auto', fontFamily: 'sans-serif', textAlign: 'center', background: '#fff8f0', minHeight: '100vh' }}>
        <h1>✅ Order Placed!</h1><p>Order ID: <b>{lastOrder.id}</b></p>
        <p>Hi {lastOrder.customerName}! | 📍 {lastOrder.address} | 📞 {lastOrder.phone}</p>
        <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'left', border: '1px solid #eee' }}>
          <h3>📍 Live Tracking - {lastOrder.status} {lastOrder.status === 'On the Way' ? '🛵' : ''}</h3>
          {steps.map((s, i) => <div key={s} style={{ display: 'flex', gap: 10, marginBottom: 12 }}><span style={{ fontSize: 22 }}>{i <= cur ? '✅' : '⚪'}</span><b style={{ color: i <= cur ? 'green' : '#999', fontSize: 16 }}>{s} {i === cur ? '← You are here' : ''}</b></div>)}
          <p>Total: ₹{lastOrder.total} | Payment: {lastOrder.payment}</p>
          <p>🧾 {lastOrder.items.map(i => `${i.name} x ${i.qty}`).join(', ')}</p>
        </div>
        {!feedbackDone ? (
          <div style={{ background: 'white', padding: 20, borderRadius: 16, marginTop: 15, textAlign: 'left' }}>
            <h3>⭐ Rate Your Food</h3>
            <div style={{ fontSize: 34 }}>{[1, 2, 3, 4, 5].map(n => <span key={n} onClick={() => setStars(n)} style={{ cursor: 'pointer' }}>{n <= stars ? '⭐' : '☆'}</span>)}</div>
            <textarea placeholder="Biryani super undi!" value={feedbackText} onChange={e => setFeedbackText(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginTop: 10, minHeight: 70, boxSizing: 'border-box' }} />
            <button onClick={submitFeedback} style={{ width: '100%', padding: 12, background: '#f59e0b', color: 'white', border: 'none', borderRadius: 10, fontWeight: 'bold', marginTop: 10 }}>Submit Feedback ⭐</button>
          </div>
        ) : <p style={{ background: '#dcfce7', padding: 12, borderRadius: 10 }}>🙏 Thank you for rating!</p>}
        <button onClick={() => { setLastOrder(null); setSelectedRes(null) }} style={{ marginTop: 20, padding: '12px 20px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 10 }}>Back to Home</button>
        <button onClick={() => { setLastOrder(null); setTrackPhone(phone); setShowMyOrders(true) }} style={{ marginTop: 10, marginLeft: 8, padding: '12px 20px', background: '#1f2937', color: 'white', border: 'none', borderRadius: 10 }}>📦 My Orders</button>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#fff8f0', minHeight: '100vh', paddingBottom: 90 }}>
      <div style={{ background: '#ff7a00', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 20, flexWrap: 'wrap', gap: 8 }}>
        <h1 style={{ margin: 0, fontSize: 22, cursor: 'pointer' }} onClick={() => setSelectedRes(null)}>🍔 Shannu Foodie Zone</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setShowMyOrders(true)} style={{ background: 'white', border: 'none', padding: '8px 12px', borderRadius: 20, fontWeight: 'bold' }}>📦 My Orders</button>
          <button onClick={() => setShowCart(true)} style={{ background: 'white', border: 'none', padding: '8px 14px', borderRadius: 20, fontWeight: 'bold' }}>🛒 Cart {cartCount > 0 && <span style={{ background: 'red', color: 'white', borderRadius: '50%', padding: '2px 7px', marginLeft: 4 }}>{cartCount}</span>} ₹{grandTotal}</button>
        </div>
      </div>
      <div style={{ background: '#ffe0b2', padding: 10, textAlign: 'center', fontWeight: 'bold', color: '#e65100' }}>🔥 SHANNU50 = ₹50 OFF | WELCOME20 = 20% OFF | FREEDEL = Free Delivery | ₹499+ Free Delivery 🔥</div>

      <div style={{ padding: 16, maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', margin: '8px 0' }}>Craving something? Order now!</h2>
        <input placeholder="🔍 Search Biryani, Pizza, Falooda, Restaurant..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', marginBottom: 12, boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, overflowX: 'auto', paddingBottom: 4 }}>
          <button onClick={() => setFilter('all')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'all' ? '#ff5722' : 'white', color: filter === 'all' ? 'white' : 'black', whiteSpace: 'nowrap' }}>All 🍽️</button>
          <button onClick={() => setFilter('veg')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'veg' ? '#22c55e' : 'white', color: filter === 'veg' ? 'white' : 'black', whiteSpace: 'nowrap' }}>🟢 Veg</button>
          <button onClick={() => setFilter('nonveg')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'nonveg' ? '#dc2626' : 'white', color: filter === 'nonveg' ? 'white' : 'black', whiteSpace: 'nowrap' }}>🔴 Non-Veg</button>
          <button onClick={() => setFilter('fav')} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', background: filter === 'fav' ? '#e11d48' : 'white', color: filter === 'fav' ? 'white' : 'black', whiteSpace: 'nowrap' }}>❤️ Favourites ({favs.length})</button>
        </div>

        {!selectedRes && (
          <>
            <h3>🍽️ Restaurants Near You</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
              {RESTAURANTS.map(r => (
                <div key={r.id} onClick={() => setSelectedRes(r)} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', border: '1px solid #eee' }}>
                  <img src={r.img} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                  <div style={{ padding: 12, textAlign: 'center' }}>
                    <h3 style={{ margin: 4, fontSize: 16 }}>{r.name}</h3>
                    <p style={{ color: '#666', fontSize: 13, margin: 4 }}>⭐ {r.rating} • {r.time} • {r.price}</p>
                    <button style={{ padding: '7px 16px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20 }}>View Menu →</button>
                  </div>
                </div>
              ))}
            </div>
            <h3>🔥 All Items - Different Restaurants nundi kalipi add cheyochu!</h3>
          </>
        )}

        {selectedRes && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '10px 14px', borderRadius: 12, marginBottom: 12 }}>
            <b>📍 {selectedRes.name} - ⭐ {selectedRes.rating}</b>
            <button onClick={() => setSelectedRes(null)} style={{ border: 'none', background: '#eee', padding: '6px 12px', borderRadius: 20 }}>✕ All Restaurants</button>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {filteredFoods.map(f => {
            const qty = getQty(f.id)
            return (
              <div key={f.id} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid #eee', position: 'relative' }}>
                <img src={f.img} style={{ width: '100%', height: 130, objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: 8, left: 8, background: '#ff5722', color: 'white', fontSize: 11, padding: '3px 8px', borderRadius: 10, fontWeight: 'bold' }}>{Math.round((1 - f.price / f.oldPrice) * 100)}% OFF</span>
                <button onClick={() => toggleFav(f.id)} style={{ position: 'absolute', top: 8, right: 8, border: 'none', background: 'white', borderRadius: '50%', width: 32, height: 32, fontSize: 16 }}>{favs.includes(f.id) ? '❤️' : '🤍'}</button>
                <div style={{ padding: 12, textAlign: 'center' }}>
                  <small style={{ color: '#ff5722', fontWeight: 'bold' }}>{f.resName}</small>
                  <h3 style={{ margin: '4px 0' }}>{f.name}</h3>
                  <p style={{ color: '#f59e0b', margin: 4, fontWeight: 'bold' }}>⭐ {f.rating} <span style={{ color: '#666', fontWeight: 'normal', fontSize: 12 }}>({f.reviews} reviews)</span></p>
                  <p style={{ color: '#666', fontSize: 12, margin: 0 }}>{f.desc}</p>
                  <p><s style={{ color: '#999' }}>₹{f.oldPrice}</s> <b style={{ fontSize: 18 }}>₹{f.price}</b> <span style={{ fontSize: 11, color: f.type === 'veg' ? 'green' : 'red' }}>{f.type === 'veg' ? '🟢 VEG' : '🔴 NON-VEG'}</span></p>
                  {qty === 0 ? (
                    <button onClick={() => addToCart(f)} style={{ padding: '8px 18px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20, fontWeight: 'bold' }}>Add +</button>
                  ) : (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'center' }}>
                      <button onClick={() => decQty(f.id)} style={{ width: 30, height: 30, borderRadius: '50%', border: '1px solid #ddd', background: 'white', fontSize: 18 }}>-</button>
                      <b>{qty} in Cart</b>
                      <button onClick={() => incQty(f.id)} style={{ width: 30, height: 30, borderRadius: '50%', border: '1px solid #ddd', background: 'white', fontSize: 18 }}>+</button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        {filteredFoods.length === 0 && <p style={{ textAlign: 'center' }}>No items found! Favourites lo emi levu - ❤️ kotti add chey!</p>}

        <div style={{ background: 'white', padding: 18, borderRadius: 18, marginTop: 20 }}>
          <h2>⭐ Customer Reviews ({feedbacks.length})</h2>
          {feedbacks.length === 0 && <p>No reviews yet. Be first!</p>}
          {feedbacks.slice(0, 5).map((fb, i) => <div key={i} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}><b>{fb.name}</b> - {'⭐'.repeat(fb.stars)}<p style={{ margin: 4 }}>{fb.text}</p></div>)}
        </div>
        <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 13, background: '#1f2937', color: 'white', border: 'none', borderRadius: 12 }}>👨‍🍳 Open Admin Panel</button>
      </div>

      {cartCount > 0 && !showCart && (
        <button onClick={() => setShowCart(true)} style={{ position: 'fixed', bottom: 16, left: 16, right: 16, padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 'bold', zIndex: 30, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>🛒 View Cart - {cartCount} items | ₹{grandTotal} →</button>
      )}

      {showCart && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 50, display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
          <div style={{ background: 'white', width: '100%', maxWidth: 600, maxHeight: '90vh', overflowY: 'auto', borderRadius: '20px 20px 0 0', padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><h2>🛒 Your Cart ({cartCount})</h2><button onClick={() => { setShowCart(false); setShowCheckout(false) }} style={{ border: 'none', background: '#eee', padding: '6px 12px', borderRadius: 20 }}>✕ Close</button></div>
            {cart.length === 0 && <p>Cart empty! Food add chey!</p>}
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                <img src={item.img} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 10 }} />
                <div style={{ flex: 1 }}><b>{item.name}</b><br /><small style={{ color: '#ff5722' }}>{item.resName}</small><br />₹{item.price} x {item.qty} = ₹{item.price * item.qty}</div>
                <button onClick={() => decQty(item.id)} style={{ width: 28, height: 28, borderRadius: '50%' }}>-</button><b>{item.qty}</b><button onClick={() => incQty(item.id)} style={{ width: 28, height: 28, borderRadius: '50%' }}>+</button><button onClick={() => removeItem(item.id)} style={{ border: 'none', background: 'none' }}>❌</button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input placeholder="Coupon SHANNU50" value={coupon} onChange={e => setCoupon(e.target.value)} style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
              <button onClick={applyCoupon}>Apply</button>
            </div>
            {appliedCoupon && <p style={{ color: 'green', fontWeight: 'bold' }}>✅ {appliedCoupon} Applied!</p>}
            <p style={{ textAlign: 'right', lineHeight: 1.8 }}>Subtotal ₹{subtotal} | Discount -₹{discount} | Delivery ₹{delivery}<br /><b style={{ fontSize: 20 }}>Total ₹{grandTotal}</b></p>
            {!showCheckout ? (
              <button onClick={() => { if (cart.length === 0) return alert('Cart empty!'); setShowCheckout(true) }} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontWeight: 'bold', fontSize: 16 }}>Proceed to Checkout →</button>
            ) : (
              <div style={{ background: '#fff7ed', padding: 16, borderRadius: 14, border: '2px solid #ff7a00', marginTop: 10 }}>
                <h3>📝 Delivery Details - Checkout lo matrame</h3>
                <input placeholder="👤 Your Full Name *" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
                <input placeholder="📞 Phone Number *" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
                <input placeholder="📍 Full Delivery Address *" value={address} onChange={e => setAddress(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 10, boxSizing: 'border-box' }} />
                <label style={{ display: 'block', padding: 10, border: payment === 'UPI' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 6 }}><input type="radio" checked={payment === 'UPI'} onChange={() => setPayment('UPI')} /> UPI - GPay / PhonePe</label>
                <label style={{ display: 'block', padding: 10, border: payment === 'Card' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 6 }}><input type="radio" checked={payment === 'Card'} onChange={() => setPayment('Card')} /> Card</label>
                <label style={{ display: 'block', padding: 10, border: payment === 'Cash on Delivery' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 10 }}><input type="radio" checked={payment === 'Cash on Delivery'} onChange={() => setPayment('Cash on Delivery')} /> Cash on Delivery</label>
                <button onClick={placeOrder} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontWeight: 'bold' }}>✅ Confirm Order - ₹{grandTotal}</button>
                <button onClick={() => setShowCheckout(false)} style={{ width: '100%', padding: 10, background: 'white', border: '1px solid #ddd', borderRadius: 10, marginTop: 8 }}>Back</button>
              </div>
            )}
          </div>
        </div>
      )}

      {showMyOrders && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 60, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 40 }}>
          <div style={{ background: 'white', width: '92%', maxWidth: 600, maxHeight: '85vh', overflowY: 'auto', borderRadius: 20, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2>📦 My Orders - Track Here</h2>
              <button onClick={() => setShowMyOrders(false)} style={{ border: 'none', background: '#eee', padding: '6px 12px', borderRadius: 20 }}>✕ Close</button>
            </div>
            <p style={{ color: '#666' }}>Order chesina Phone Number / Order ID enter cheyandi</p>
            <input placeholder="📞 Phone Number - Ex: 9876543210" value={trackPhone} onChange={e => setTrackPhone(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
            <input placeholder="🧾 Order ID - Ex: SF123456 (Optional)" value={trackOrderId} onChange={e => setTrackOrderId(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 12, boxSizing: 'border-box' }} />
            {(() => {
              if (!trackPhone && !trackOrderId) return <p style={{ textAlign: 'center', color: '#999' }}>👆 Phone Number enter cheste mee orders kanipisthayi</p>
              const myOrders = orders.filter(o => {
                if (trackOrderId && o.id.toLowerCase() !== trackOrderId.toLowerCase()) return false
                if (trackPhone && !o.phone.includes(trackPhone)) return false
                return true
              })
              if (myOrders.length === 0) return <p style={{ textAlign: 'center', color: 'red' }}>❌ No orders found! Phone number correct na check cheyandi</p>
              return myOrders.map(o => {
                const steps = ['Preparing', 'On the Way', 'Delivered']
                const cur = steps.indexOf(o.status)
                return (
                  <div key={o.fbKey} style={{ border: '2px solid #ff7a00', borderRadius: 14, padding: 14, marginBottom: 12 }}>
                    <h3 style={{ margin: '4px 0' }}>{o.id} - ₹{o.total} - <span style={{ color: 'green' }}>{o.status}</span></h3>
                    <p style={{ margin: 4, color: '#666', fontSize: 13 }}>🕒 {o.time} | 🏪 {o.restaurant} | 💳 {o.payment}</p>
                    <p style={{ margin: 4 }}>🧾 {o.items?.map(i => `${i.name} x ${i.qty}`).join(', ')}</p>
                    <p style={{ margin: 4 }}>📍 {o.address}</p>
                    <div style={{ marginTop: 10 }}>
                      {steps.map((s, i) => (
                        <div key={s} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                          <span>{i <= cur ? '✅' : '⚪'}</span>
                          <b style={{ color: i <= cur ? 'green' : '#999' }}>{s} {i === cur ? '← You are here' : ''} {s === 'On the Way' && i === cur ? '🛵' : ''}</b>
                        </div>
                      ))}
                    </div>
                    {o.status === 'Delivered' && <p style={{ background: '#dcfce7', padding: 8, borderRadius: 8 }}>🎉 Delivered! Food nachindha? ⭐ Rating ivvandi!</p>}
                  </div>
                )
              })
            })()}
            <button onClick={() => { setTrackPhone(''); setTrackOrderId('') }} style={{ width: '100%', padding: 10, background: 'white', border: '1px solid #ddd', borderRadius: 10 }}>Clear</button>
          </div>
        </div>
      )}
    </div>
  )
}
export default App