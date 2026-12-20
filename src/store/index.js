import { configureStore } from '@reduxjs/toolkit'
import cart, { storageKey } from './cart.js'
import catalog, { loadCatalog } from './catalog.js'

export const store = configureStore({ reducer: { cart, catalog } })
let lastCart = store.getState().cart
store.subscribe(() => {
  const { cart } = store.getState()
  if (cart === lastCart) return
  lastCart = cart
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart))
  } catch {
    // Shopping still works in memory when storage is disabled.
  }
})
store.dispatch(loadCatalog())
