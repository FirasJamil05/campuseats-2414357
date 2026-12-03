import { describe, it, expect } from 'vitest'
import { validateCheckout } from '../validation.js'

// Group all checkout validation tests together.
describe('validateCheckout', () => {

  // Test 1: Check a complete and valid order.
  it('accepts a complete, valid order', () => {
    expect(validateCheckout({
      name: 'Aisyah',
      mahallah: 'Aminah',
      pickupTime: '12:30',
    })).toEqual({})
  })

  // Test 2: Check whether missing fields produce errors.
  it('reports every missing field', () => {
    const errors = validateCheckout({
      name: '',
      mahallah: '',
      pickupTime: '',
    })

    expect(Object.keys(errors)).toEqual([
      'name',
      'mahallah',
      'pickupTime',
    ])
  })

  // Test 3: Check whether an invalid pickup time is rejected.
  it('rejects a pickup time outside opening hours', () => {
    const errors = validateCheckout({
      name: 'Aisyah',
      mahallah: 'Aminah',
      pickupTime: '23:15',
    })

    expect(errors.pickupTime).toMatch(/between/)
  })

})