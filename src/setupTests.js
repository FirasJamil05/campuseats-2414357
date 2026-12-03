// Adds extra matchers for testing React components.
import '@testing-library/jest-dom/vitest'

// Import afterEach from Vitest.
import { afterEach } from 'vitest'

// Import cleanup from React Testing Library.
import { cleanup } from '@testing-library/react'

// Run these actions after every test.
afterEach(() => {
  cleanup()
  localStorage.clear()
})