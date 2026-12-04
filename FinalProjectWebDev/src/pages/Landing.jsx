import { Link } from 'react-router-dom';

// Landing page: fits the screen with no scrolling
export default function Landing() {
    return (
        <div className="h-screen overflow-hidden bg-gray-800 text-white flex flex-col items-center justify-center gap-8 p-6">
            <h1 className="text-5xl font-bold">WristWatch Tracker</h1>
            <p className="text-lg text-amber-200">Track what your watch collection is worth.</p>

            <div className="flex gap-6">
                <img src="https://media.rolex.com/image/upload/q_auto/f_auto/t_v7-cover-majesty-landscape/c_limit,w_1200/v1/a677b2c664f6/catalogue/2026/upright-c/m126720vtnr-0001" alt="Rolex GMT-Master II" className="w-48 h-48 object-contain bg-white rounded-2xl shadow-lg" />
                <img src="https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425001001-3ccf4a.png?w=700" alt="Omega Speedmaster" className="w-48 h-48 object-contain bg-white rounded-2xl shadow-lg" />
                <img src="https://orient-watch.com/en/orient/collection/contemporary/others/RA-AC0E01B/product_en_file/file/RA-AC0E01B_main.webp" alt="Orient Maestro" className="w-48 h-48 object-contain bg-white rounded-2xl shadow-lg" />
            </div>

            <Link to="/login" className="bg-amber-400 text-slate-900 font-semibold px-8 py-3 rounded-full hover:bg-amber-300">
                Login
            </Link>
        </div>
    );
}
