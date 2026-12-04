import { Link } from 'react-router-dom';

// Top bar: page links, the user's name, and login/logout
export default function Nav({ user }) {
    async function logout() {
        await fetch('/api/logout', { method: 'POST' });
        window.location.href = '/'; // full reload so the app forgets the user
    }

    return (
        <nav className="bg-slate-900/80 text-white px-6 py-4 flex items-center gap-6">
            <Link to="/" className="text-xl font-bold text-amber-400 mr-auto">WristWatch Tracker</Link>
            <Link to="/home" className="hover:text-amber-300">Home</Link>
            <Link to="/discover" className="hover:text-amber-300">Discover</Link>
            <Link to="/my-watches" className="hover:text-amber-300">My Watches</Link>
            <Link to="/about" className="hover:text-amber-300">About Me</Link>
            {user ? (
                <>
                    <span className="text-amber-200">Hi, {user.name}</span>
                    <button onClick={logout} className="bg-amber-400 text-slate-900 font-semibold px-4 py-1 rounded-full hover:bg-amber-300">
                        Logout
                    </button>
                </>
            ) : (
                <Link to="/login" className="bg-amber-400 text-slate-900 font-semibold px-4 py-1 rounded-full hover:bg-amber-300">
                    Login
                </Link>
            )}
        </nav>
    );
}
