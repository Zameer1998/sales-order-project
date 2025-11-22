import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'

const emptyLine = () => ({
  itemId: 0,
  itemCode: '',
  description: '',
  note: '',
  quantity: 1,
  price: 0,
  taxRate: 0,
  exclAmount: 0,
  taxAmount: 0,
  inclAmount: 0
})

export default function SalesOrder(){
  const { id } = useParams()
  const navigate = useNavigate()

  const [clients, setClients] = useState([])
  const [items, setItems] = useState([])
  const [order, setOrder] = useState({
    id: 0,
    clientId: 0,
    invoiceNo: '',
    invoiceDate: new Date().toISOString().slice(0,10),
    referenceNo: '',
    note: '',
    address1: '',
    address2: '',
    address3: '',
    suburb: '',
    state: '',
    postCode: '',
    lines: [emptyLine()],
    totalExcl: 0,
    totalTax: 0,
    totalIncl: 0
  })

  useEffect(() => {
    // load clients and items
    api.get('/clients').then(r => setClients(r.data)).catch(()=>{})
    api.get('/items').then(r => setItems(r.data)).catch(()=>{})
    if (id) {
      api.get(`/orders/${id}`).then(r => {
        const dto = r.data
        setOrder({
          id: dto.id,
          clientId: dto.clientId || 0,
          invoiceNo: dto.invoiceNo || '',
          invoiceDate: dto.invoiceDate ? dto.invoiceDate.split('T')[0] : new Date().toISOString().slice(0,10),
          referenceNo: dto.referenceNo || '',
          note: dto.note || '',
          address1: dto.client?.address1 || '',
          address2: dto.client?.address2 || '',
          address3: dto.client?.address3 || '',
          suburb: dto.client?.suburb || '',
          state: dto.client?.state || '',
          postCode: dto.client?.postCode || '',
          lines: dto.lines.map(l => ({
            itemId: l.itemId,
            itemCode: l.item?.code ?? '',
            description: l.item?.description ?? '',
            note: l.note ?? '',
            quantity: l.quantity,
            price: l.price,
            taxRate: l.taxRate,
            exclAmount: l.exclAmount ?? (l.quantity * l.price),
            taxAmount: l.taxAmount ?? 0,
            inclAmount: l.inclAmount ?? 0
          })),
          totalExcl: dto.totalExcl || 0,
          totalTax: dto.totalTax || 0,
          totalIncl: dto.totalIncl || 0
        })
      })
    }
  }, [id])

  function handleCustomerChange(cid) {
    const c = clients.find(x => x.id === +cid)
    setOrder(prev => ({
      ...prev,
      clientId: +cid,
      address1: c?.address1 || '',
      address2: c?.address2 || '',
      address3: c?.address3 || '',
      suburb: c?.suburb || '',
      state: c?.state || '',
      postCode: c?.postCode || ''
    }))
  }

  function addLine(){
    setOrder(prev => ({...prev, lines: [...prev.lines, emptyLine()]}))
  }

  function removeLine(index) {
    const lines = [...order.lines]
    lines.splice(index,1)
    setOrder(prev => ({...prev, lines}))
    recalcTotals(lines)
  }

  function updateLine(index, key, value){
    const lines = [...order.lines]
    const line = {...lines[index]}
    if (key === 'itemId') {
      const item = items.find(i => i.id === +value)
      if (item){
        line.itemId = item.id
        line.itemCode = item.code
        line.description = item.description
        line.price = item.price
        line.taxRate = item.taxPercent || item.taxRate || 0
      } else {
        line.itemId = 0
        line.itemCode = ''
        line.description = ''
        line.price = 0
      }
    } else if (key === 'itemCode'){
      const item = items.find(i => i.code === value)
      if (item) {
        line.itemId = item.id
        line.itemCode = item.code
        line.description = item.description
        line.price = item.price
        line.taxRate = item.taxPercent || 0
      } else {
        line.itemId = 0
        line.itemCode = value
      }
    } else if (key === 'description'){
      const item = items.find(i => i.description === value)
      if (item) {
        line.itemId = item.id
        line.itemCode = item.code
        line.description = item.description
        line.price = item.price
        line.taxRate = item.taxPercent || 0
      } else {
        line.description = value
      }
    } else if (key === 'quantity' || key === 'price' || key === 'taxRate'){
      line[key] = parseFloat(value) || 0
    } else {
      line[key] = value
    }

    // recalc amounts for this line
    line.exclAmount = +( (line.quantity || 0) * (line.price || 0) )
    line.taxAmount = +( (line.exclAmount * (line.taxRate || 0)) / 100 )
    line.inclAmount = +(line.exclAmount + line.taxAmount)

    lines[index] = line
    setOrder(prev => ({...prev, lines}))
    recalcTotals(lines)
  }

  function recalcTotals(lines){
    const totalExcl = lines.reduce((s,l) => s + (l.exclAmount || 0), 0)
    const totalTax = lines.reduce((s,l) => s + (l.taxAmount || 0), 0)
    const totalIncl = lines.reduce((s,l) => s + (l.inclAmount || 0), 0)
    setOrder(prev => ({...prev, totalExcl, totalTax, totalIncl, lines}))
  }

  async function save(){
    if (!order.clientId) { alert('Select customer'); return; }

    const dto = {
      id: order.id,
      clientId: order.clientId,
      invoiceNo: order.invoiceNo,
      invoiceDate: order.invoiceDate,
      referenceNo: order.referenceNo,
      note: order.note,
      totalExcl: order.totalExcl,
      totalTax: order.totalTax,
      totalIncl: order.totalIncl,
      lines: order.lines.map(l => ({
        itemId: l.itemId,
        note: l.note,
        quantity: l.quantity,
        price: l.price,
        taxRate: l.taxRate,
        exclAmount: l.exclAmount,
        taxAmount: l.taxAmount,
        inclAmount: l.inclAmount
      }))
    }

    try {
      if (order.id) {
        await api.put(`/orders/${order.id}`, dto)
      } else {
        await api.post('/orders', dto)
      }
      alert('Order saved')
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Failed to save')
    }
  }

  return (
    <div className="container">
      <h2>Sales Order</h2>
      <div className="flex">
        <div className="col">
          <label>Customer Name</label>
          <select className="input" value={order.clientId} onChange={e => handleCustomerChange(e.target.value)}>
            <option value="0">--Select--</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <div>
            <label>Address 1</label>
            <input className="input" value={order.address1} onChange={e => setOrder(prev => ({...prev, address1:e.target.value}))} />
          </div>
          <div>
            <label>Address 2</label>
            <input className="input" value={order.address2} onChange={e => setOrder(prev => ({...prev, address2:e.target.value}))} />
          </div>
          <div>
            <label>Suburb</label>
            <input className="input" value={order.suburb} onChange={e => setOrder(prev => ({...prev, suburb:e.target.value}))} />
          </div>
          <div>
            <label>State</label>
            <input className="input" value={order.state} onChange={e => setOrder(prev => ({...prev, state:e.target.value}))} />
          </div>
          <div>
            <label>Post Code</label>
            <input className="input" value={order.postCode} onChange={e => setOrder(prev => ({...prev, postCode:e.target.value}))} />
          </div>
        </div>

        <div className="col">
          <div>
            <label>Invoice No.</label>
            <input className="input" value={order.invoiceNo} onChange={e => setOrder(prev => ({...prev, invoiceNo: e.target.value}))} />
          </div>
          <div>
            <label>Invoice Date</label>
            <input className="input" type="date" value={order.invoiceDate} onChange={e => setOrder(prev => ({...prev, invoiceDate: e.target.value}))} />
          </div>
          <div>
            <label>Reference no</label>
            <input className="input" value={order.referenceNo} onChange={e => setOrder(prev => ({...prev, referenceNo: e.target.value}))} />
          </div>
          <div>
            <label>Note</label>
            <textarea className="input" value={order.note} onChange={e => setOrder(prev => ({...prev, note: e.target.value}))} rows={6} />
          </div>
        </div>
      </div>

      <div style={{marginTop:16}}>
        <table className="table">
          <thead>
            <tr>
              <th>Item Code</th>
              <th>Description</th>
              <th>Note</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Tax %</th>
              <th>Excl Amount</th>
              <th>Tax Amount</th>
              <th>Incl Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line, idx) => (
              <tr key={idx}>
                <td style={{minWidth:120}}>
                  <select className="input" value={line.itemId} onChange={e => updateLine(idx, 'itemId', e.target.value)}>
                    <option value="0">--</option>
                    {items.map(it => <option key={it.id} value={it.id}>{it.code}</option>)}
                  </select>
                </td>
                <td style={{minWidth:200}}>
                  <select className="input" value={line.description} onChange={e => updateLine(idx, 'description', e.target.value)}>
                    <option value="">--</option>
                    {items.map(it => <option key={it.id} value={it.description}>{it.description}</option>)}
                  </select>
                </td>
                <td><input className="input" value={line.note} onChange={e => updateLine(idx, 'note', e.target.value)} /></td>
                <td style={{width:80}}><input type="number" className="input" value={line.quantity} min="0" onChange={e => updateLine(idx, 'quantity', e.target.value)} /></td>
                <td style={{width:100}}>{(line.price || 0).toFixed(2)}</td>
                <td style={{width:100}}><input type="number" className="input" value={line.taxRate} onChange={e => updateLine(idx, 'taxRate', e.target.value)} /></td>
                <td style={{width:120}} className="right">{(line.exclAmount || 0).toFixed(2)}</td>
                <td style={{width:120}} className="right">{(line.taxAmount || 0).toFixed(2)}</td>
                <td style={{width:120}} className="right">{(line.inclAmount || 0).toFixed(2)}</td>
                <td><button className="button" onClick={() => removeLine(idx)}>Del</button></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{marginTop:8}}>
          <button className="button" onClick={addLine}>Add Line</button>
        </div>

        <div style={{marginTop:12, textAlign:'right'}}>
          <div>Total Excl: {order.totalExcl?.toFixed(2) || '0.00'}</div>
          <div>Total Tax: {order.totalTax?.toFixed(2) || '0.00'}</div>
          <div>Total Incl: {order.totalIncl?.toFixed(2) || '0.00'}</div>
        </div>

        <div style={{marginTop:12}}>
          <button className="button" onClick={save}>Save Order</button>
          <button className="button" style={{marginLeft:8}} onClick={() => navigate('/')}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
