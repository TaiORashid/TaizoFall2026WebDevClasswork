import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register({ setUser }) {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, username, password })
        });
        // If the Express server isn't running there's no JSON to read
        const data = await res.json().catch(() => ({ error: 'Can\'t reach the server. Is npm run server running?' }));
        if (!res.ok) return setError(data.error);
        setUser(data);
        navigate('/home');
    }

    return (
        <div className="h-screen overflow-hidden bg-gray-800 text-white flex items-center justify-center p-6">
            <form onSubmit={handleSubmit} className="bg-white/10 rounded-2xl shadow-lg p-8 w-80 flex flex-col gap-4">
                <h1 className="text-3xl font-bold text-center">Create Account</h1>
                <input
                    type="text" placeholder="Your name" required value={name}
                    onChange={e => setName(e.target.value)}
                    className="rounded-lg px-4 py-2 bg-white text-slate-900"
                />
                <input
                    type="text" placeholder="Username" required value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="rounded-lg px-4 py-2 bg-white text-slate-900"
                />
                <input
                    type="password" placeholder="Password" required value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="rounded-lg px-4 py-2 bg-white text-slate-900"
                />
                {error && <p className="text-red-300 text-sm">{error}</p>}
                <button className="bg-amber-400 text-slate-900 font-semibold py-2 rounded-full hover:bg-amber-300">
                    Create Account
                </button>
                <Link to="/login" className="text-center text-sm text-amber-200 hover:underline">
                    Already have an account? Login
                </Link>
            </form>
        </div>
    );
}
