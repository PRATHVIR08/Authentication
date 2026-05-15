import { useState } from 'react';

export default function Login({ onSwitch }) {
    const [form, setForm] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!form.email || !form.password) {
            setIsError(true);
            setMessage('Email and password are required.');
            return;
        }

        try {
            setLoading(true);
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: form.email, password: form.password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setIsError(true);
                setMessage(data.message || 'Login failed.');
            } else {
                setIsError(false);
                setMessage(data.message || 'Login successful!');
                // Store token for future authenticated requests
                localStorage.setItem('token', data.token);
            }
        } catch (err) {
            setIsError(true);
            setMessage('Cannot reach server. Make sure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="left">
                <h1>Welcome Back</h1>
                <p>Sign in to continue your journey.</p>
            </div>

            <div className="right">
                <h2>Login</h2>

                {message && (
                    <p className={isError ? 'msg error' : 'msg success'}>{message}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p>
                    Don't have an account?{' '}
                    <span
                        style={{ cursor: 'pointer', color: '#fcfcfeff', fontWeight: 600 }}
                        onClick={onSwitch}
                    >
                        Register
                    </span>
                </p>
            </div>
        </div>
    );
}