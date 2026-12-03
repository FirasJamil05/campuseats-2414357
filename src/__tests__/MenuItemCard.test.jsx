import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'

// Sample menu item used for testing.
const item = {
  id: 'x1',
  name: 'Nasi Lemak Ayam',
  description: 'Coconut rice',
  price: 7.5,
  category: 'Rice',
  available: true,
}

describe('MenuItemCard', () => {

  // Test 1: Check the food name and price.
  it('shows the name and the price with two decimals', () => {
    render(<MenuItemCard item={item} onAdd={() => {}} />)

    expect(screen.getByText('Nasi Lemak Ayam')).toBeInTheDocument()
    expect(screen.getByText('RM 7.50')).toBeInTheDocument()
  })

  // Test 2: Check whether Add to cart works.
  it('calls onAdd with the item when Add to cart is clicked', async () => {
    const onAdd = vi.fn()

    render(<MenuItemCard item={item} onAdd={onAdd} />)

    await userEvent.click(
      screen.getByRole('button', { name: 'Add to cart' })
    )

    expect(onAdd).toHaveBeenCalledWith(item)
  })

  // Test 3: TODO 3 - Check whether the button is disabled when sold out.
  it('disables the button when the item is sold out', () => {
    render(
      <MenuItemCard
        item={{ ...item, available: false }}
        onAdd={() => {}}
      />
    )

    const button = screen.getByRole('button', { name: 'Sold out' })

    expect(button).toBeDisabled()
  })

})