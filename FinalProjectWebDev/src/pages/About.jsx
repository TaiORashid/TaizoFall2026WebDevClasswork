export default function About() {
    return (
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <h1 className="text-3xl font-bold">About Us</h1>

            <div className="bg-white/10 rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-semibold text-amber-200 mb-2">The Website</h2>
                <p>
                    WristWatch Tracker lets you browse popular watches, add the ones you own to
                    your collection with what you paid, and see what your collection is worth today.
                </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 shadow-lg flex items-center gap-6">
                <img src="https://media.licdn.com/dms/image/v2/D4E03AQE5JdgDyX_tjw/profile-displayphoto-scale_400_400/B4EZlOKUK_GYAg-/0/1757952951484?e=1798070400&v=beta&t=cKTrIpyPuPhLVKfFttBtssfHM-blqGw8Kw9cZCbDWXU" alt="Taizo Rashid" className="w-40 h-40 object-cover rounded-full shrink-0" />
                <div>
                    <h2 className="text-xl font-semibold text-amber-200 mb-2">About Me</h2>
                    <p>
                        Im Taizo Rashid, a 4th year CS student at GSU. I like keeping track of watches for
                        designs and sentiment, but wanted to create a platform similar to other platforms
                        Ive come across collecting other items like Pokemon.
                    </p>
                </div>
            </div>
        </div>
    );
}
