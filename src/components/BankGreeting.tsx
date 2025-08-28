import { useState } from 'react'

export default function BankGreeting() {
    const [showOffers, setShowOffers] = useState(false)

    return (
        <div>
            <h1>Welcome to XYZ Bank</h1>

            {showOffers ? (
                <button onClick={() => setShowOffers(false)}>Hide Offers</button>
            ) : (
                <button onClick={() => setShowOffers(true)}>Show Offers</button>
            )}

            {showOffers && <p>Your loan offers are available!</p>}
        </div>
    )
}
