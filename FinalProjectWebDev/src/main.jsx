import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import Nav from './components/Nav';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import About from './pages/About';
import MyWatches from './pages/MyWatches';
import Discover from './pages/Discover';

// Nav bar + grey background for every page except Landing, Login and Register
function Page({ user, children }) {
    return (
        <div className="min-h-screen bg-gray-800 text-white">
            <Nav user={user} />
            <main className="p-8">{children}</main>
        </div>
    );
}

// Page for logged in users only, otherwise sends them to login
function Private({ user, children }) {
    if (user === undefined) return null; // still asking the server
    return user ? <Page user={user}>{children}</Page> : <Navigate to="/login" />;
}

function App() {
    // { id, name } when logged in, null when logged out, undefined while loading
    const [user, setUser] = useState(undefined);

    // Ask the server if someone is already logged in
    useEffect(() => {
        fetch('/api/me').then(res => res.json()).then(setUser);
    }, []);

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login setUser={setUser} />} />
                <Route path="/register" element={<Register setUser={setUser} />} />
                <Route path="/home" element={<Private user={user}><Home user={user} /></Private>} />
                <Route path="/discover" element={<Private user={user}><Discover /></Private>} />
                <Route path="/my-watches" element={<Private user={user}><MyWatches /></Private>} />
                {/* About is public */}
                <Route path="/about" element={<Page user={user}><About /></Page>} />
            </Routes>
        </BrowserRouter>
    );
}

createRoot(document.getElementById('root')).render(<App />);
