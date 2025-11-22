import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchOrders } from '../redux/slices/ordersSlice'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const orders = useSelector(s => s.orders.list)

  useEffect(() => {
    dispatch(fetchOrders())
  }, [dispatch])

  return (
    <div className="container">
      <div className="header">
        <h2>Home</h2>
        <button className="button" onClick={() => navigate('/order')}>Add New</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Invoice No</th>
            <th>Customer</th>
            <th>Invoice Date</th>
            <th>Total Incl</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} onDoubleClick={() => navigate(`/order/${o.id}`)} style={{cursor:'pointer'}}>
              <td>{o.id}</td>
              <td>{o.invoiceNo || ''}</td>
              <td>{o.client?.name || ''}</td>
              <td>{o.invoiceDate ? new Date(o.invoiceDate).toLocaleDateString() : ''}</td>
              <td>{o.totalIncl?.toFixed(2) || '0.00'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
