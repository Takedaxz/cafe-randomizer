
import React from 'react';
import { Link } from 'react-router-dom';
import { Shuffle, Bookmark, Map, Palette, Lock, Zap } from 'lucide-react';

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center mt-20 mb-24 px-6 relative z-10 animate-slideInUp">
                <div className="absolute inset-0 bg-primary-500/5 blur-[120px] rounded-full z-[-1] pointer-events-none w-[60%] h-[60%] mx-auto top-1/2 -translate-y-1/2"></div>
                <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight text-text-primary drop-shadow-sm">
                    Discover Your Next<br /> Favorite Spot.
                </h2>
                <p className="text-lg md:text-xl text-text-secondary max-w-[650px] mx-auto mb-10 leading-relaxed">
                    The ultimate tool for remote workers and coffee lovers.
                    Break decision fatigue and explore new cafés beautifully.
                </p>
                <div className="flex gap-4 items-center">
                    <Link
                        to="/randomizer"
                        className="bg-primary-500 text-white font-bold text-lg py-4 px-10 rounded-full shadow-glow transition-all duration-300 hover:bg-primary-600 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(111,78,55,0.6)] no-underline"
                    >
                        Get Started
                    </Link>
                    <Link
                        to="/all-cafes"
                        className="bg-card text-text-primary text-lg font-semibold py-4 px-8 rounded-full border-2 border-border shadow-soft-sm transition-all duration-300 hover:bg-bg-tertiary hover:-translate-y-1 no-underline"
                    >
                        Browse Cafés
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-[1000px] mx-auto px-6 mb-24">
                <h3 className="text-center text-3xl font-bold mb-12 text-text-primary">
                    Why You'll Love It
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-soft-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-xl hover:bg-bg-secondary">
                        <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/40 text-primary-500 flex items-center justify-center mb-6 shadow-soft-sm">
                            <Shuffle size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-text-primary">Smart Randomizer</h4>
                        <p className="text-text-secondary leading-relaxed">
                            Weighted algorithm considers your preferences and ratings to suggest the perfect spot.
                        </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-soft-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-xl hover:bg-bg-secondary">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-500 flex items-center justify-center mb-6 shadow-soft-sm">
                            <Bookmark size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-text-primary">Personal List</h4>
                        <p className="text-text-secondary leading-relaxed">
                            Curate your own collection. Add notes, ratings, and track amenities.
                        </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-soft-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-xl hover:bg-bg-secondary">
                        <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/40 text-green-500 flex items-center justify-center mb-6 shadow-soft-sm">
                            <Map size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-text-primary">Discover Places</h4>
                        <p className="text-text-secondary leading-relaxed">
                            Browse a curated list of top-rated cafés and add them instantly.
                        </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-soft-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-xl hover:bg-bg-secondary">
                        <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-500 flex items-center justify-center mb-6 shadow-soft-sm">
                            <Palette size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-text-primary">Beautiful Themes</h4>
                        <p className="text-text-secondary leading-relaxed">
                            Enjoy a stunning interface in both light and dark modes.
                        </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-soft-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-xl hover:bg-bg-secondary">
                        <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 flex items-center justify-center mb-6 shadow-soft-sm">
                            <Lock size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-text-primary">100% Private</h4>
                        <p className="text-text-secondary leading-relaxed">
                            Your data never leaves your browser. No account required.
                        </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-soft-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-xl hover:bg-bg-secondary">
                        <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/40 text-yellow-500 flex items-center justify-center mb-6 shadow-soft-sm">
                            <Zap size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-text-primary">Lighting Fast</h4>
                        <p className="text-text-secondary leading-relaxed">
                            Instant loads and smooth animations for a premium feel.
                        </p>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="max-w-[800px] mx-auto px-6 mb-24">
                <div className="bg-card border border-border rounded-3xl p-10 md:p-14 shadow-soft-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                    <h3 className="text-3xl font-bold mb-8 text-text-primary relative z-10">
                        How It Works
                    </h3>
                    <ol className="text-lg text-text-secondary list-decimal pl-6 space-y-4 relative z-10 marker:text-primary-500 marker:font-bold">
                        <li className="pl-2">Browse the global list or manually add your trusted cafés.</li>
                        <li className="pl-2">
                            Hit the <Link to="/randomizer" className="text-primary-600 font-bold hover:underline">Shuffle button</Link> to let the algorithm decide.
                        </li>
                        <li className="pl-2">Edit your list, rate your visits, and refine your preferences over time.</li>
                        <li className="pl-2">Enjoy coffee without the decision fatigue.</li>
                    </ol>
                </div>
            </section>
        </>
    );
};

export default Home;
