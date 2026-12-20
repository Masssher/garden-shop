import { test } from 'node:test'
import assert from 'node:assert/strict'
import { discount, money, price, filterProducts, summarize } from '../src/utils/products.js'
import cart, { add, change, remove, clear, readCart, limit } from '../src/store/cart.js'
import { loadCatalog } from '../src/store/catalog.js'

const products = [
  { id: 1, title: 'Rose', price: 12.95, discont_price: 12.1, categoryId: 1 },
  { id: 2, title: 'Iris', price: 10.75, discont_price: null, categoryId: 1 },
  { id: 3, title: 'Apple', price: 30, discont_price: 25, categoryId: 2 },
]
const ids = list => list.map(p => p.id)

test('Display the sale price and round the discount to a percentage', () => {
  assert.equal(money(price(products[0])), '$12.10')
  assert.equal(discount(products[0]), 7)
  assert.equal(money(price(products[1])), '$10.75')
  assert.equal(money(price(products[2])), '$25')
})

test('Apply price, category and discount filters together, including bounds', () => {
  assert.deepEqual(ids(filterProducts(products, { sale: true, categoryId: 1, from: '12.1', to: '12.1' })), [1])
  assert.deepEqual(filterProducts(products, { to: '0' }), [])
  assert.deepEqual(filterProducts(products, { from: '36', to: '10' }), [])
})

test('Sorting never mutates the original catalog', () => {
  assert.deepEqual(ids(filterProducts(products, { sort: 'name' })), [3, 2, 1])
  assert.deepEqual(ids(filterProducts(products, { sort: 'asc' })), [2, 1, 3])
  assert.deepEqual(ids(filterProducts(products, { sort: 'desc' })), [3, 1, 2])
  assert.deepEqual(ids(products), [1, 2, 3])
})

test('Adding the same product updates its quantity, then remove or clear', () => {
  let state = cart({}, add({ id: 1 }))
  state = cart(state, add({ id: 1, quantity: 2 }))
  state = cart(state, add({ id: 2 }))
  assert.deepEqual(state, { 1: 3, 2: 1 })
  assert.deepEqual(cart(state, remove(1)), { 2: 1 })
  assert.deepEqual(cart(state, clear()), {})
})

test('Quantities stay in range', () => {
  assert.deepEqual(cart({ 2: 1 }, change({ id: 2, quantity: 0 })), { 2: 1 })
  assert.deepEqual(cart({ 2: limit }, add({ id: 2 })), { 2: limit })
})

test('Totals use integer cents and count individual units', () => {
  const { items, total, count } = summarize({ 1: 3, 2: 2 }, products)
  assert.equal(items.length, 2)
  assert.equal(count, 5)
  assert.equal(total, 57.8)
  assert.equal(money(total), '$57.80')
})

test('Remove discontinued products only when the catalog has loaded', () => {
  const state = { 1: 4, 42: 1 }
  assert.equal(cart(state, loadCatalog.rejected(new Error('Offline'))), state)
  assert.deepEqual(cart(state, loadCatalog.fulfilled({ products })), { 1: 4 })
})

test('Ignore invalid cart data in localStorage', () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  let value = '{'
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => value } })
  try {
    assert.deepEqual(readCart(), {})
    value = '{"1":3,"2":-1,"3":1.5,"bad":1}'
    assert.deepEqual(readCart(), { 1: 3 })
  } finally {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous)
    else delete globalThis.localStorage
  }
})
