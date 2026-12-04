// Watch card shared by Discover and My Watches. Each page passes its own buttons as children.
export default function WatchCard({ watch, children }) {
    return (
        <div className="bg-white/10 rounded-2xl p-6 shadow-lg flex flex-col gap-1">
            {watch.image && <img src={watch.image} alt={`${watch.make} ${watch.model}`} className="w-full h-48 object-contain bg-white rounded-xl mb-3" />}
            <p className="text-sm text-gray-400">Ref. {watch.ref_number}</p>
            <h2 className="text-xl font-semibold">{watch.make} {watch.model}</h2>
            {watch.year && <p>Year: {watch.year}</p>}
            {watch.purchase_price != null && <p>Purchase Price: ${watch.purchase_price.toLocaleString()}</p>}
            <p className="text-amber-200">Current Price: ${watch.current_price.toLocaleString()}</p>
            <div className="flex gap-2 mt-3">{children}</div>
        </div>
    );
}
