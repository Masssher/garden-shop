import { createSlice } from '@reduxjs/toolkit'
import { loadCatalog } from './catalog.js'

export const storageKey = 'garden-shop:cart:v1'
export const limit = 999

export function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
    return Object.fromEntries(Object.entries(saved).filter(([id, qty]) =>
      /^[1-9]\d*$/.test(id) && Number.isInteger(qty) && qty > 0 && qty <= limit
    ))
  } catch {
    return {}
  }
}

const cart = createSlice({
  name: 'cart',
  initialState: readCart,
  reducers: {
    add(state, { payload: { id, quantity = 1 } }) {
      state[id] = Math.min(limit, (state[id] || 0) + quantity)
    },
    change(state, { payload: { id, quantity } }) {
      if (state[id]) state[id] = Math.max(1, Math.min(limit, quantity))
    },
    remove(state, { payload: id }) {
      delete state[id]
    },
    clear: () => ({}),
  },
  extraReducers: builder => {
    builder.addCase(loadCatalog.fulfilled, (state, { payload: { products } }) => {
      const known = new Set(products.map(p => String(p.id)))
      for (const id of Object.keys(state)) {
        if (!known.has(id)) delete state[id]
      }
    })
  },
})

export const { add, change, remove, clear } = cart.actions
export default cart.reducer
