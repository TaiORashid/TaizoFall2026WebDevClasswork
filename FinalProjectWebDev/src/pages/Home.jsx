// Home dashboard: all numbers are hardcoded dummy data
const stats = [
    { label: 'Portfolio Value', value: '$38,650' },
    { label: 'Total Gain', value: '+$4,200 (12%)' },
    { label: 'Watches Owned', value: '4' }
];

// Portfolio value for the last 12 months (in thousands)
const months = [30, 31, 30.5, 32, 33, 32.5, 34, 35, 34.5, 36, 37.5, 38.6];

// Value by brand (in thousands)
const brands = [
    { name: 'Rolex', value: 14.5 },
    { name: 'Cartier', value: 7.2 },
    { name: 'Omega', value: 6.8 },
    { name: 'Grand Seiko', value: 5.4 },
    { name: 'Tudor', value: 3.7 }
];

export default function Home({ user }) {
    // Turn the monthly values into points for the SVG line chart (400 x 150 box)
    const points = months.map((v, i) => `${i * (400 / 11)},${150 - (v - 28) * 13}`).join(' ');

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">Welcome back, {user.name}</h1>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-6">
                {stats.map(s => (
                    <div key={s.label} className="bg-white/10 rounded-2xl p-6 shadow-lg">
                        <p className="text-amber-200">{s.label}</p>
                        <p className="text-3xl font-bold mt-2">{s.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* Line chart */}
                <div className="bg-white/10 rounded-2xl p-6 shadow-lg">
                    <p className="text-amber-200 mb-4">Portfolio Value (last 12 months)</p>
                    <svg viewBox="0 0 400 150" className="w-full h-48">
                        <polyline points={points} fill="none" stroke="#fbbf24" strokeWidth="4" />
                    </svg>
                </div>

                {/* Bar chart */}
                <div className="bg-white/10 rounded-2xl p-6 shadow-lg">
                    <p className="text-amber-200 mb-4">Value by Brand</p>
                    <div className="flex flex-col gap-3">
                        {brands.map(b => (
                            <div key={b.name} className="flex items-center gap-3">
                                <span className="w-24 shrink-0">{b.name}</span>
                                <div className="bg-amber-400 h-5 rounded-full" style={{ width: `${b.value * 5}%` }}></div>
                                <span>${b.value}k</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
