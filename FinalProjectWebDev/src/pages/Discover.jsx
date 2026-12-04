import { useState, useEffect } from 'react';
import WatchCard from '../components/WatchCard';
import PricePopup from '../components/PricePopup';

// Browse all watches and add them to My Watches
export default function Discover() {
    const [watches, setWatches] = useState([]);
    const [adding, setAdding] = useState(null); // the watch whose + was clicked
    const [price, setPrice] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('/api/watches').then(res => res.json()).then(data => {
            if (Array.isArray(data)) setWatches(data);
        });
    }, []);

    function openPopup(watch) {
        setAdding(watch);
        setPrice('');
        setMessage('');
    }

    async function addWatch(e) {
        e.preventDefault();
        const res = await fetch('/api/my-watches', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ watch_id: adding.id, purchase_price: price })
        });
        setMessage(res.ok ? 'Added to My Watches' : (await res.json()).error);
    }

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">Discover</h1>
            <div className="grid grid-cols-3 gap-6">
                {watches.map(w => (
                    <WatchCard key={w.id} watch={w}>
                        <button onClick={() => openPopup(w)} className="bg-green-500 text-white font-bold w-9 h-9 rounded-full hover:bg-green-400">
                            +
                        </button>
                    </WatchCard>
                ))}
            </div>

            {adding && (
                <PricePopup title={`Add ${adding.make} ${adding.model}`} price={price} setPrice={setPrice}
                    message={message} onSubmit={addWatch} onClose={() => setAdding(null)}>
                    <button type="submit" className="bg-green-500 text-white font-semibold px-4 py-1 rounded-full hover:bg-green-400">Add</button>
                </PricePopup>
            )}
        </div>
    );
}
