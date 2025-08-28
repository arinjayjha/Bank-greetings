import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect } from 'vitest'  // 👈 add this line
import BankGreeting from '../components/BankGreeting'

// NOTE: Do NOT import '@testing-library/jest-dom' here when using Fix A

describe('<BankGreeting />', () => {
    test('renders greeting text (getByText)', () => {
        render(<BankGreeting />)
        expect(screen.getByText(/Welcome to XYZ Bank/i)).toBeInTheDocument()
    })

    test('offers text is not visible initially (queryByText)', () => {
        render(<BankGreeting />)
        expect(screen.queryByText(/Your loan offers are available!/i)).not.toBeInTheDocument()
    })

    test('shows offers after clicking "Show Offers"', async () => {
        render(<BankGreeting />)
        await userEvent.click(screen.getByRole('button', { name: /show offers/i }))
        expect(screen.getByText(/Your loan offers are available!/i)).toBeInTheDocument()
    })

    test('hides offers after clicking "Hide Offers"', async () => {
        render(<BankGreeting />)
        await userEvent.click(screen.getByRole('button', { name: /show offers/i }))
        expect(screen.getByText(/Your loan offers are available!/i)).toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: /hide offers/i }))
        expect(screen.queryByText(/Your loan offers are available!/i)).not.toBeInTheDocument()
    })
})
