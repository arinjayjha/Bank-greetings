// src/setupTests.ts
import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

// Add jest-dom's matchers to Vitest's expect
expect.extend(matchers)

// Clean up the DOM after each test
afterEach(() => {
    cleanup()
})
