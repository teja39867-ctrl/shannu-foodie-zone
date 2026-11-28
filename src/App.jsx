import { useState } from 'react'
import { restaurants } from './restaurants'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState(null)
  const [dark, setDark] = useState(false)
  const [vegOnly, setVegOnly] = useState(false)
  const [topRated, setTopRated] = useState(false)
  const [fast, setFast] = useState(false)
  const [showFav, setShowFav] = useState(false)
  const [favs, setFavs] = useState([])
  const [coupon, setCoupon] = useState("")
  const [discount, setDiscount] = useState(0)
  const [deliveryFree, setDeliveryFree] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "COD" })

  const addToCart = (item) => {
    const ex = cart.find(c => c.id === item.id)
    if (ex) setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
    else setCart([...cart, { ...item, qty: 1 }])
  }
  const changeQty = (id, d) => setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty + d } : c).filter(c => c.qty > 0))
  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id))
  const toggleFav = (id, e) => { e.stopPropagation(); setFavs(favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]) }

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "SHANNU50") { setDiscount(0.5); setDeliveryFree(false); alert("SHANNU50 Applied! 50% OFF 🎉") }
    else if (coupon.toUpperCase() === "FREEDEL") { setDeliveryFree(true); setDiscount(0); alert("FREEDEL Applied! Free Delivery 🛵") }
    else { setDiscount(0); setDeliveryFree(false); alert("Invalid Coupon ❌ Try SHANNU50") }
  }

  const filtered = restaurants.filter(r => {
    if (!r.name.toLowerCase().includes(search.toLowerCase())) return false
    if (vegOnly && !r.veg) return false
    if (topRated && r.rating < 4.3) return false
    if (fast && r.time > 25) return false
    if (showFav && !favs.includes(r.id)) return false
    return true
  })

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const totalItems = cart.reduce((s, i) => s + i.qty, 0)
  const delivery = deliveryFree || total === 0 ? 0 : 40
  const finalTotal = Math.round(total * (1 - discount) + delivery)

  const placeOrder = () => {
    if (!form.name || !form.phone || !form.address) { alert("Please fill Name, Phone, Address!"); return }
    setOrderPlaced(true); setCheckout(false); setCart([]); setDiscount(0); setCoupon("")
  }

  if (orderPlaced) return (
    <div className={dark ? "dark" : ""}>
      <div className="success">
        <h1>🎉 Order Placed!</h1>
        <p>Thanks {form.name}! Your food will arrive in 30 mins.</p>
        <p>Payment: {form.payment} • Address: {form.address}</p>
        <button onClick={() => { setOrderPlaced(false); setSelected(null) }}>Continue Ordering →</button>
      </div>
    </div>
  )

  return (
    <div className={dark ? "dark" : ""}>
      <nav className="navbar">
        <h1>🍔 Shannu Foodie Zone</h1>
        <div>
          <button onClick={() => setDark(!dark)}>{dark ? "☀️ Light" : "🌙 Dark"}</button>
          <span style={{marginLeft:10}}>🛒 Cart: {totalItems} | ₹{finalTotal}</span>
        </div>
      </nav>

      <div className="hero">
        <h2>Craving something? Order now!</h2>
        <input placeholder="Search Biryani, Pizza..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="filters">
          <button className={vegOnly?"active":""} onClick={()=>setVegOnly(!vegOnly)}>🟢 Veg Only</button>
          <button className={topRated?"active":""} onClick={()=>setTopRated(!topRated)}>⭐ 4.3+ Rated</button>
          <button className={fast?"active":""} onClick={()=>setFast(!fast)}>⚡ Fast Delivery</button>
          <button className={showFav?"active":""} onClick={()=>setShowFav(!showFav)}>❤️ Favourites ({favs.length})</button>
        </div>
        <div className="offers"><b>Offers:</b> SHANNU50 = 50% OFF | FREEDEL = Free Delivery</div>
      </div>

      {!selected && !checkout ? (
        <div className="grid">
          {filtered.length === 0 && <p style={{padding:20}}>No restaurants found 😢</p>}
          {filtered.map(r => (
            <div key={r.id} className="card" onClick={() => setSelected(r)}>
              <img src={r.image} alt={r.name} />
              <button className="fav-btn" onClick={(e)=>toggleFav(r.id,e)}>{favs.includes(r.id)?"❤️":"🤍"}</button>
              <h3>{r.name} {r.veg?"🟢":"🔴"}</h3>
              <p>⭐ {r.rating} • {r.time} mins • {r.price}</p>
              <p>{r.type}</p>
              <button>View Menu →</button>
            </div>
          ))}
        </div>
      ) : checkout ? (
        <div className="menu-page">
          <button onClick={()=>setCheckout(false)}>← Back to Cart</button>
          <h2>Checkout</h2>
          <input className="checkout-input" placeholder="Your Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <input className="checkout-input" placeholder="Phone Number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
          <textarea className="checkout-input" placeholder="Delivery Address - Kakinada" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
          <div>
            <label><input type="radio" checked={form.payment==="COD"} onChange={()=>setForm({...form,payment:"COD"})} /> Cash on Delivery</label><br/>
            <label><input type="radio" checked={form.payment==="UPI"} onChange={()=>setForm({...form,payment:"UPI"})} /> UPI / GPay</label><br/>
            <label><input type="radio" checked={form.payment==="Card"} onChange={()=>setForm({...form,payment:"Card"})} /> Card</label>
          </div>
          <h3 style={{marginTop:15}}>To Pay: ₹{finalTotal}</h3>
          <button className="order-btn" onClick={placeOrder}>Confirm Order - ₹{finalTotal}</button>
        </div>
      ) : (
        <div className="menu-page">
          <button onClick={() => setSelected(null)}>← Back</button>
          <h2>{selected.name}</h2>
          <p>⭐ {selected.rating} • {selected.time} mins • {selected.type}</p><br/>
          {selected.menu.map(item => (
            <div key={item.id} className="menu-item">
              <div><h4>{item.veg?"🟢":"🔴"} {item.name} - ₹{item.price}</h4><p>{item.desc}</p></div>
              <button onClick={() => addToCart(item)}>ADD +</button>
            </div>
          ))}
          {cart.length > 0 && (
            <div className="cart-box">
              <h3>Your Cart</h3>
              {cart.map(c => (
                <div key={c.id} className="cart-row">
                  <p>{c.name} - ₹{c.price} x {c.qty}</p>
                  <div><button onClick={()=>changeQty(c.id,-1)}>-</button><span style={{margin:'0 8px'}}>{c.qty}</span><button onClick={()=>changeQty(c.id,1)}>+</button><button onClick={()=>removeFromCart(c.id)} style={{marginLeft:10,color:'red'}}>❌</button></div>
                </div>
              ))}
              <div style={{display:'flex',gap:10,marginTop:10}}>
                <input placeholder="Coupon Code - SHANNU50" value={coupon} onChange={e=>setCoupon(e.target.value)} style={{flex:1,padding:8}} />
                <button onClick={applyCoupon}>Apply</button>
              </div>
              <p style={{marginTop:10}}>Subtotal: ₹{total}</p>
              <p>Discount: -₹{Math.round(total*discount)}</p>
              <p>Delivery: {delivery===0?"FREE":"₹"+delivery}</p>
              <h3>Total: ₹{finalTotal}</h3>
              <button className="order-btn" onClick={()=>setCheckout(true)}>Proceed to Checkout - ₹{finalTotal}</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
export default App