import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { authErrorMessage } from '../authErrors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function LoginPage() {
    const online = useOnlineStatus()
    const { login, loginWithGoogle } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const goTo = location.state?.from ?? '/'
    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)
    
    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setBusy(true)
        
        try {
            await login(email, password)
            navigate(goTo, { replace: true })
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setBusy(false)
        }
    }
    
    async function handleGoogle() {
        setError('')
        setBusy(true)
        
        try {
            await loginWithGoogle()
            navigate(goTo, { replace: true })
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setBusy(false)
        }
    }
    
    return (
    <section className="auth-page">
        <form className="card form" onSubmit={handleSubmit}>
            <h2>Log in</h2>
            
            <label htmlFor="email">Email</label>
            <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            />
            
            <label htmlFor="password">Password</label>
            <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            />
            
            {!online && <p className="field-error">You need a connection to log in.</p>}
            
            <button type="submit" className="btn" disabled={busy || !online}>
                {busy ? 'Logging in…' : 'Log in'}
                </button>
                
                <button
                type="button"
                className="btn btn-outline"
                onClick={handleGoogle}
                disabled={busy || !online}
                >
                    Continue with Google
                    </button>
                    
                    <p className="muted">
                        No account? <Link to="/register" state={location.state}>Register</Link>
                        </p>
                        </form>
                        </section>
                        )
                    }
                    
                    export default LoginPage