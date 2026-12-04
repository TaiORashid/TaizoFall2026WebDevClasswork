// Popup with a purchase price box, used by Discover (Add) and My Watches (Save)
export default function PricePopup({ title, price, setPrice, message, onSubmit, onClose, children }) {
    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
            <form onSubmit={onSubmit} className="bg-gray-700 rounded-2xl p-6 flex flex-col gap-3 w-80">
                <h2 className="text-xl font-semibold">{title}</h2>
                <input type="number" placeholder="Purchase price" value={price} onChange={e => setPrice(e.target.value)} required
                    className="rounded-lg px-3 py-2 text-black bg-white" />
                {message && <p className="text-amber-200">{message}</p>}
                <div className="flex gap-2">
                    {children}
                    <button type="button" onClick={onClose} className="bg-gray-500 text-white px-4 py-1 rounded-full hover:bg-gray-400">Close</button>
                </div>
            </form>
        </div>
    );
}
