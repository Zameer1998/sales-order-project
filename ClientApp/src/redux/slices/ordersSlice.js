import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchOrders = createAsyncThunk('orders/fetch', async () => {
  const res = await api.get('/orders')
  return res.data
})

const slice = createSlice({
  name: 'orders',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchOrders.pending, (state) => { state.status = 'loading' })
    builder.addCase(fetchOrders.fulfilled, (state, action) => {
      state.list = action.payload
      state.status = 'idle'
    })
  }
})

export default slice.reducer
