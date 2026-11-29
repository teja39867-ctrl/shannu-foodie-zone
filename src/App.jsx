import { useState, useEffect } from 'react'
import Admin from './Admin.jsx'

const FIREBASE_URL = "https://shannu-foodie-zone-default-rtdb.firebaseio.com/orders.json"
const FEEDBACK_URL = "https://shannu-foodie-zone-default-rtdb.firebaseio.com/feedbacks.json"

const RESTAURANTS = [
  { id: 1, name: 'Kakinada Biryani House', rating: 4.5, time: '30-40 mins', price: '₹200 for two', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600', tag: 'Biryani Specialist' },
  { id: 2, name: 'Shannu Tiffins', rating: 4.2, time: '15-20 mins', price: '₹100 for two', img: 'https://images.unsplash.com/photo-1630383242702-3e0c0a8a9a0e?w=600', tag: 'Tiffins & Idly' },
  { id: 3, name: 'Pizza Point Kakinada', rating: 4.4, time: '25-30 mins', price: '₹300 for two', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', tag: 'Pizza & Fast Food' },
]

const FOODS = [
  { id: 1, resId: 1, name: 'Chicken Biryani', price: 199, oldPrice: 249, type: 'nonveg', rating: 4.9, reviews: 342, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', desc: 'Kakinada Special Dum Biryani' },
  { id: 2, resId: 1, name: 'Veg Biryani', price: 149, oldPrice: 179, type: 'veg', rating: 4.6, reviews: 178, img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400', desc: 'Fragrant Veg Biryani' },
  { id: 3, resId: 2, name: 'Idly (2 Pcs)', price: 40, oldPrice: 50, type: 'veg', rating: 4.7, reviews: 210, img: 'https://images.unsplash.com/photo-1630383242702-3e0c0a8a9a0e?w=400', desc: 'Soft Idly + Chutney' },
  { id: 4, resId: 2, name: 'Masala Dosa', price: 60, oldPrice: 80, type: 'veg', rating: 4.8, reviews: 320, img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400', desc: 'Crispy Masala Dosa' },
  { id: 5, resId: 3, name: 'Chicken Pizza', price: 249, oldPrice: 299, type: 'nonveg', rating: 4.5, reviews: 190, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', desc: 'Cheesy Chicken Pizza' },
  { id: 6, resId: 3, name: 'Veg Pizza', price: 199, oldPrice: 249, type: 'veg', rating: 4.4, reviews: 150, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', desc: 'Veg Loaded Pizza' },
  { id: 7, resId: 1, name: 'Chicken 65', price: 129, oldPrice: 159, type: 'nonveg', rating: 4.8, reviews: 189, img: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400', desc: 'Spicy Starter' },
  { id: 8, resId: 2, name: 'Puri', price: 50, oldPrice: 60, type: 'veg', rating: 4.6, reviews: 140, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', desc: 'Puri + Curry' },
  { id: 9, resId: 1, name: 'Chocolate Sundae', price: 120, oldPrice: 150, type: 'veg', rating: 4.9, reviews: 410, img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', desc: 'Choco + Ice Cream' },
  { id: 10, resId: 3, name: 'Falooda', price: 140, oldPrice: 170, type: 'veg', rating: 4.8, reviews: 320, img: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400', desc: 'Royal Falooda' },
]

function App() {
  const [selectedRes, setSelectedRes] = useState(null)
  const [cart, setCart] = useState([])
  
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('UPI')
  const [showCheckout, setShowCheckout] = useState(false) // Checkout Form Show/Hide
  const [search, setSearch] = useState('')
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [orders, setOrders] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [stars, setStars] = useState(5)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackDone, setFeedbackDone] = useState(false)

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
    else alert('Invalid Coupon! Try SHANNU50')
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
    if (!feedbackText) return alert('Please write feedback!')
    await fetch(FEEDBACK_URL, { method: 'POST', body: JSON.stringify({ name: name || 'Customer', stars, text: feedbackText, time: new Date().toLocaleString(), item: 'Overall' }) })
    setFeedbackDone(true); setFeedbackText(''); loadFeedbacks(); alert('Thank you! ⭐')
  }

  
  const placeOrder = async () => {
    if (!name) return alert('Please Enter Your Name!')
    if (!phone) return alert('Please Enter Phone Number!')
    if (!address) return alert('Please Enter Delivery Address!')
    if (cart.length === 0) return alert('Cart empty!')
    const newOrder = { id: 'SF' + Date.now().toString().slice(-6), customerName: name, phone, address, items: cart, total: grandTotal, payment, status: 'Preparing', time: new Date().toLocaleTimeString(), coupon: appliedCoupon, restaurant: selectedRes?.name || 'Shannu Foodie Zone' }
    await fetch(FIREBASE_URL, { method: 'POST', body: JSON.stringify(newOrder) })
    setLastOrder(newOrder); setCart([]); setShowCheckout(false); setFeedbackDone(false); alert('Order Placed! 🎉')
  }

  const updateStatus = async (fbKey, status) => {
    const base = FIREBASE_URL.replace('/orders.json', '')
    await fetch(`${base}/orders/${fbKey}.json`, { method: 'PATCH', body: JSON.stringify({ status }) }); loadOrders()
  }

  if (showAdmin) return <Admin orders={orders} feedbacks={feedbacks} updateStatus={updateStatus} onBack={() => setShowAdmin(false)} />

  if (lastOrder) {
    return (
      <div style={{ padding: 20, maxWidth: 600, margin: '0 auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <h1>✅ Order Placed!</h1><p>Order ID: <b>{lastOrder.id}</b> | {lastOrder.restaurant}</p>
        <p>Hi {lastOrder.customerName}! Status: <b>{lastOrder.status}</b> | Total: ₹{lastOrder.total} | 📍 {lastOrder.address}</p>
        {!feedbackDone ? (
          <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'left', border: '1px solid #eee' }}>
            <h3>⭐ Rate Your Food</h3>
            <div style={{ fontSize: 32 }}>{[1, 2, 3, 4, 5].map(n => <span key={n} onClick={() => setStars(n)} style={{ cursor: 'pointer' }}>{n <= stars ? '⭐' : '☆'}</span>)}</div>
            <textarea placeholder="Biryani super undi!" value={feedbackText} onChange={e => setFeedbackText(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginTop: 10, minHeight: 70, boxSizing: 'border-box' }} />
            <button onClick={submitFeedback} style={{ width: '100%', padding: 12, background: '#f59e0b', color: 'white', border: 'none', borderRadius: 10, fontWeight: 'bold', marginTop: 10 }}>Submit Feedback ⭐</button>
          </div>
        ) : <p>🙏 Thank you!</p>}
        <button onClick={() => { setLastOrder(null); setSelectedRes(null) }} style={{ marginTop: 20, padding: '12px 20px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 10 }}>Back to Restaurants</button>
      </div>
    )
  }

  
  if (selectedRes) {
    const menu = FOODS.filter(f => f.resId === selectedRes.id)
    return (
      <div style={{ fontFamily: 'sans-serif', background: '#fff8f0', minHeight: '100vh' }}>
        <div style={{ background: '#ff7a00', padding: '14px 20px', display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={() => setSelectedRes(null)} style={{ border: 'none', background: 'white', padding: '6px 14px', borderRadius: 20 }}>⬅ Back</button>
          <b>🛒 Cart: {cartCount} | ₹{grandTotal}</b>
        </div>
        <div style={{ padding: 16, maxWidth: 750, margin: '0 auto' }}>
          <img src={selectedRes.img} style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 16 }} />
          <h1>{selectedRes.name}</h1>
          <p>⭐ {selectedRes.rating} • {selectedRes.time} • {selectedRes.price} • {selectedRes.tag}</p>

          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {menu.map(f => (
              <div key={f.id} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid #eee' }}>
                <img src={f.img} style={{ width: '100%', height: 130, objectFit: 'cover' }} />
                <div style={{ padding: 12, textAlign: 'center' }}>
                  <h3 style={{ margin: 4 }}>{f.name}</h3>
                  <p style={{ color: '#f59e0b', margin: 4 }}>⭐ {f.rating} ({f.reviews} reviews)</p>
                  <p style={{ color: '#666', fontSize: 12, margin: 0 }}>{f.desc}</p>
                  <p><s style={{ color: '#999' }}>₹{f.oldPrice}</s> <b>₹{f.price}</b></p>
                  <button onClick={() => addToCart(f)} style={{ padding: '8px 18px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20, fontWeight: 'bold' }}>Add +</button>
                </div>
              </div>
            ))}
          </div>

          
          <div style={{ background: 'white', padding: 18, borderRadius: 18, marginTop: 20 }}>
            <h2>Your Cart</h2>
            {cart.length === 0 && <p>Cart empty - Add food!</p>}
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                <span>{item.name} - ₹{item.price} x {item.qty}</span>
                <span><button onClick={() => decQty(item.id)}>-</button> <b>{item.qty}</b> <button onClick={() => incQty(item.id)}>+</button> <button onClick={() => removeItem(item.id)}>❌</button></span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input placeholder="Coupon SHANNU50" value={coupon} onChange={e => setCoupon(e.target.value)} style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
              <button onClick={applyCoupon}>Apply</button>
            </div>
            <p style={{ textAlign: 'right' }}>Subtotal ₹{subtotal} | Discount -₹{discount} | Delivery ₹{delivery} | <b>Total ₹{grandTotal}</b></p>

            {/* CHECKOUT BUTTON - Click cheste Details Form vasthundi */}
            {!showCheckout ? (
              <button onClick={() => { if (cart.length === 0) return alert('Cart empty!'); setShowCheckout(true) }} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontWeight: 'bold', fontSize: 16 }}>Proceed to Checkout - ₹{grandTotal} →</button>
            ) : (
              <div style={{ background: '#fff7ed', padding: 16, borderRadius: 14, border: '2px solid #ff7a00', marginTop: 10 }}>
                <h3>📝 Delivery Details - Ikkada Fill Cheyandi</h3>
                <input placeholder="👤 Your Full Name *" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
                <input placeholder="📞 Phone Number *" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 8, boxSizing: 'border-box' }} />
                <input placeholder="📍 Full Delivery Address *" value={address} onChange={e => setAddress(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 10, boxSizing: 'border-box' }} />
                <h4>💳 Payment</h4>
                <label style={{ display: 'block', padding: 10, border: payment === 'UPI' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 6 }}><input type="radio" checked={payment === 'UPI'} onChange={() => setPayment('UPI')} /> UPI - GPay / PhonePe</label>
                <label style={{ display: 'block', padding: 10, border: payment === 'Card' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 6 }}><input type="radio" checked={payment === 'Card'} onChange={() => setPayment('Card')} /> Card</label>
                <label style={{ display: 'block', padding: 10, border: payment === 'Cash on Delivery' ? '2px solid green' : '1px solid #ddd', borderRadius: 10, marginBottom: 10 }}><input type="radio" checked={payment === 'Cash on Delivery'} onChange={() => setPayment('Cash on Delivery')} /> Cash on Delivery</label>
                <button onClick={placeOrder} style={{ width: '100%', padding: 14, background: '#22c55e', color: 'white', border: 'none', borderRadius: 12, fontWeight: 'bold' }}>✅ Confirm Order - ₹{grandTotal}</button>
                <button onClick={() => setShowCheckout(false)} style={{ width: '100%', padding: 10, background: 'white', border: '1px solid #ddd', borderRadius: 10, marginTop: 8 }}>Cancel</button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  
  return (
    <div style={{ fontFamily: 'sans-serif', background: '#fff8f0', minHeight: '100vh' }}>
      <div style={{ background: '#ff7a00', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>🍔 Shannu Foodie Zone</h1>
        <b>🛒 Cart: {cartCount} | ₹{grandTotal}</b>
      </div>
      <div style={{ background: '#ffe0b2', padding: 10, textAlign: 'center', fontWeight: 'bold', color: '#e65100' }}>🔥 SHANNU50 = ₹50 OFF | FREEDEL = Free Delivery 🔥</div>
      <div style={{ padding: 16, maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center' }}>Craving something? Order now!</h2>
        <input placeholder="Search Biryani, Pizza..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', maxWidth: 500, display: 'block', margin: '0 auto 20px', padding: 12, borderRadius: 12, border: '1px solid #ddd' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {RESTAURANTS.filter(r => !search || r.name.toLowerCase().includes(search.toLowerCase())).map(r => (
            <div key={r.id} onClick={() => setSelectedRes(r)} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', border: '1px solid #eee' }}>
              <img src={r.img} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
              <div style={{ padding: 14, textAlign: 'center' }}>
                <h3 style={{ margin: 4 }}>{r.name}</h3>
                <p style={{ color: '#666' }}>⭐ {r.rating} • {r.time} • {r.price}</p>
                <button style={{ padding: '8px 18px', background: '#ff5722', color: 'white', border: 'none', borderRadius: 20 }}>View Menu →</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: 'white', padding: 18, borderRadius: 18, marginTop: 25 }}>
          <h2>⭐ Customer Reviews ({feedbacks.length})</h2>
          {feedbacks.length === 0 && <p>No reviews yet. Be first!</p>}
          {feedbacks.slice(0, 5).map((fb, i) => <div key={i} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}><b>{fb.name}</b> - {'⭐'.repeat(fb.stars)}<p style={{ margin: 4 }}>{fb.text}</p></div>)}
        </div>
        <button onClick={() => setShowAdmin(true)} style={{ width: '100%', marginTop: 20, padding: 13, background: '#1f2937', color: 'white', border: 'none', borderRadius: 12 }}>👨‍🍳 Open Admin Panel</button>
      </div>
    </div>
  )
}
export default App