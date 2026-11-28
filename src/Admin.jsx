import { useState, useEffect } from 'react'

export default function Admin() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('shannu_orders') || '[]')
    setOrders(saved)
  }, [])

  const updateStatus = (id, status) => {
    const updated = orders.map(o => o.id === id ? {...o, status} : o)
    setOrders(updated)
    localStorage.setItem('shannu_orders', JSON.stringify(updated))
  }

  return (
    <div style={{padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif'}}>
      <h1>👨‍🍳 Shannu Admin Panel</h1>
      <p>Total Orders: {orders.length}</p>
      {orders.length === 0 && <p>Inka orders levu. Customer order cheste ikkada vasthundi!</p>}
      {orders.map(o => (
        <div key={o.id} style={{border: '1px solid #ddd', padding: '15px', borderRadius: '12px', marginBottom: '12px'}}>
          <h3>{o.customerName} - ₹{o.total}</h3>
          <p>{o.items?.map(i=>i.name).join(', ')}</p>
          <p>Status: <b>{o.status}</b></p>
          <div style={{display:'flex', gap:'8px'}}>
            <button onClick={()=>updateStatus(o.id, 'Preparing')}>Preparing</button>
            <button onClick={()=>updateStatus(o.id, 'On the Way')}>On the Way</button>
            <button onClick={()=>updateStatus(o.id, 'Delivered')}>Delivered ✅</button>
          </div>
        </div>
      ))}
    </div>
  )
}