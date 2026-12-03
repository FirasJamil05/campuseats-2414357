import { describe, it, expect } from 'vitest'
import { prepareCartLinesForOrder } from '../features.js'

// Sample cart item used for testing.
const cartLine = {
  item: {
    id: 'burger-01',
    name: 'Chicken Burger',
    price: 8,
  },
  qty: 1,
  note: '  No spicy, please.  ',
}

describe('prepareCartLinesForOrder', () => {

  // Test 1: A normal note should be trimmed and saved.
  it('saves a normal note with the cart item and trims spaces', () => {
    const result = prepareCartLinesForOrder([cartLine])

    expect(result[0].note).toBe('No spicy, please.')
    expect(result[0].item).toEqual(cartLine.item)
    expect(result[0].qty).toBe(1)
  })

  // Test 2: A note containing only spaces should become empty.
  it('converts a spaces-only note into an empty string', () => {
    const result = prepareCartLinesForOrder([
      { ...cartLine, note: '     ' },
    ])

    expect(result[0].note).toBe('')
  })

  // Test 3: A long note should be preserved.
  it('keeps a long note without cutting its content', () => {
    const longNote = 'A'.repeat(200)

    const result = prepareCartLinesForOrder([
      { ...cartLine, note: longNote },
    ])

    expect(result[0].note).toBe(longNote)
    expect(result[0].note.length).toBe(200)
  })

})