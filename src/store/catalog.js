import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchCatalog } from '../utils/api.js'

export const loadCatalog = createAsyncThunk('catalog/load', fetchCatalog, {
  condition: (_, { getState }) => getState().catalog.status !== 'loading',
})

const catalog = createSlice({
  name: 'catalog',
  initialState: { products: [], categories: [], status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadCatalog.pending, state => { state.status = 'loading' })
      .addCase(loadCatalog.fulfilled, (state, { payload }) => {
        Object.assign(state, payload, { status: 'ready' })
      })
      .addCase(loadCatalog.rejected, state => { state.status = 'error' })
  },
})

export default catalog.reducer
