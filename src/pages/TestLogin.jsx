import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const DASHBOARD = { participant: '/dashboard/participant', faculty: '/dashboard/faculty', coordinator: '/dashboard/coordinator' }

/**
 * LOCAL TEST ENVIRONMENT ONLY (routed only when VITE_TEST_MODE is set by npm run test-env).
 * /__test/login-as/<who> signs in as a test account and opens its dashboard.
 */
const TestLogin = () => {
    const { who } = useParams()
    const [error, setError] = useState('')

    useEffect(() => {
        fetch(`http://localhost:3002/login-as/${encodeURIComponent(who)}`)
            .then(r => r.json())
            .then(data => {
                if (!data.token) throw new Error(data.error || 'Sign-in failed')
                localStorage.setItem('summitUser', JSON.stringify(data))
                // Full page load so the app starts with this session
                window.location.replace(DASHBOARD[data.role] || '/')
            })
            .catch(err => setError(err.message))
    }, [who])

    return (
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#F4EFE4', background: '#061A12', fontFamily: 'Inter, sans-serif', padding: 24, textAlign: 'center' }}>
            {error
                ? <p>Couldn&apos;t sign in as “{who}”: {error}<br />Is <code>npm run test-env</code> running?</p>
                : <p>Signing in as “{who}”…</p>}
        </div>
    )
}

export default TestLogin
