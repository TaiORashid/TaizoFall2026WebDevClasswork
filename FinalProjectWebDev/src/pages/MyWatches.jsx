import { useState, useEffect } from 'react';
import WatchCard from '../components/WatchCard';
import PricePopup from '../components/PricePopup';

// The logged in user's watches: edit the purchase price or remove them
export default function MyWatches() {
    const [watches, setWatches] = useState([]);
    const [editing, setEditing] = useState(null); // the watch whose Edit Price was clicked
    const [price, setPrice] = useState('');
    const [message, setMessage] = useState('');

    function loadWatches() {
        fetch('/api/my-watches').then(res => res.json()).then(data => {
            if (Array.isArray(data)) setWatches(data);
        });
    }

    useEffect(loadWatches, []);

    function openPopup(watch) {
        setEditing(watch);
        setPrice(watch.purchase_price);
        setMessage('');
    }

    async function updatePrice(e) {
        e.preventDefault();
        const res = await fetch(`/api/my-watches/${editing.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ purchase_price: price })
        });
        if (!res.ok) return setMessage((await res.json()).error);
        setEditing(null);
        loadWatches();
    }

    async function removeWatch(watch) {
        await fetch(`/api/my-watches/${watch.id}`, { method: 'DELETE' });
        loadWatches();
    }

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">My Watches</h1>
            {watches.length === 0 && <p className="text-gray-300">No watches yet. Add some from the Discover page.</p>}
            <div className="grid grid-cols-3 gap-6">
                {watches.map(w => (
                    <WatchCard key={w.id} watch={w}>
                        <button onClick={() => openPopup(w)} className="bg-amber-400 text-slate-900 font-semibold px-4 py-1 rounded-full hover:bg-amber-300">
                            Edit Price
                        </button>
                        <button onClick={() => removeWatch(w)} className="bg-red-500 text-white font-bold w-9 h-9 rounded-full hover:bg-red-400">
                            -
                        </button>
                    </WatchCard>
                ))}
            </div>

            {editing && (
                <PricePopup title={`Edit ${editing.make} ${editing.model}`} price={price} setPrice={setPrice}
                    message={message} onSubmit={updatePrice} onClose={() => setEditing(null)}>
                    <button type="submit" className="bg-amber-400 text-slate-900 font-semibold px-4 py-1 rounded-full hover:bg-amber-300">Save</button>
                </PricePopup>
            )}
        </div>
    );
}
