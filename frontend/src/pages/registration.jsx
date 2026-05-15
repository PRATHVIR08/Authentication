import { useState } from 'react';

export default function Registration({ onSwitch }) {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!form.name || !form.email || !form.password || !form.confirm) {
            setIsError(true);
            setMessage('All fields are required.');
            return;
        }

        if (form.password !== form.confirm) {
            setIsError(true);
            setMessage('Passwords do not match.');
            return;
        }

        try {
            setLoading(true);
            const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setIsError(true);
                setMessage(data.message || 'Registration failed.');
            } else {
                setIsError(false);
                setMessage(data.message || 'Registered successfully!');
                setForm({ name: '', email: '', password: '', confirm: '' });
            }
        } catch (err) {
            setIsError(true);
            setMessage('Cannot reach server. Make sure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-box">
                <h1>Create Account</h1>

                {message && (
                    <p className={isError ? 'msg error' : 'msg success'}>{message}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={handleChange}
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="confirm"
                        placeholder="Confirm Password"
                        value={form.confirm}
                        onChange={handleChange}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Account'}
                    </button>
                </form>

                <p>
                    Already registered?{' '}
                    <span
                        style={{ cursor: 'pointer', color: '#fbfbffff', fontWeight: 600 }}
                        onClick={onSwitch}
                    >
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
}