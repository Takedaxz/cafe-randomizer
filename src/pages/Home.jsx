import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, MapPinned, NotebookPen } from 'lucide-react';

const Home = () => {
    return (
        <>
            <section className="mx-auto grid max-w-[1200px] gap-10 px-6 pb-10 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div className="animate-slideInUp">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-text-secondary shadow-soft-sm backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-primary-500"></span>
                        Personal work-cafe notebook
                    </div>
                    <h2 className="max-w-[10ch] font-display text-5xl leading-[0.95] text-text-primary sm:text-6xl lg:text-7xl">
                        Stop overthinking where to work today.
                    </h2>
                    <p className="mt-6 max-w-[42rem] text-lg leading-8 text-text-secondary sm:text-xl">
                        Keep your best Bangkok cafe picks in one place, then let the app choose a spot with good odds, clean notes, and no decision spiral.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            to="/randomizer"
                            className="inline-flex items-center gap-3 rounded-full bg-primary-500 px-7 py-4 text-base font-bold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-600"
                        >
                            Open the randomizer
                            <ArrowRight size={18} />
                        </Link>
                        <Link
                            to="/all-cafes"
                            className="inline-flex items-center gap-3 rounded-full border border-border bg-card/80 px-7 py-4 text-base font-semibold text-text-primary no-underline shadow-soft-sm backdrop-blur-sm transition-all duration-300 hover:bg-bg-secondary"
                        >
                            Browse the cafe archive
                        </Link>
                    </div>
                </div>

                <div className="animate-slideInUp rounded-[32px] border border-border bg-card/80 p-6 shadow-paper backdrop-blur-sm lg:rotate-[-1.5deg]">
                    <div className="rounded-[26px] border border-border/70 bg-bg-secondary p-6 lg:rotate-[2deg]">
                        <div className="flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-text-muted">
                            <span>Field note</span>
                            <span>Today&apos;s pick</span>
                        </div>
                        <div className="mt-5">
                            <div className="font-display text-4xl leading-none text-text-primary">A peaceful table, chosen fast.</div>
                            <p className="mt-4 text-base leading-7 text-text-secondary">
                                Favorites get a little extra weight. Hidden spots stay out of the way. Notes, hours, and directions stay close to the decision.
                            </p>
                        </div>
                        <div className="mt-8 space-y-4">
                            <div className="flex items-start gap-4 rounded-2xl bg-card px-4 py-4">
                                <Compass className="mt-1 text-primary-500" size={18} />
                                <div>
                                    <div className="font-semibold text-text-primary">Shuffle when your brain is full</div>
                                    <div className="text-sm leading-6 text-text-secondary">One main button. One clear answer. No dashboard theater.</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 rounded-2xl bg-card px-4 py-4">
                                <NotebookPen className="mt-1 text-primary-500" size={18} />
                                <div>
                                    <div className="font-semibold text-text-primary">Keep the details that matter</div>
                                    <div className="text-sm leading-6 text-text-secondary">Hours, notes, Wi-Fi, plugs, and your own rating all stay attached to the place.</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 rounded-2xl bg-card px-4 py-4">
                                <MapPinned className="mt-1 text-primary-500" size={18} />
                                <div>
                                    <div className="font-semibold text-text-primary">Head out immediately</div>
                                    <div className="text-sm leading-6 text-text-secondary">Open directions and go, instead of doing another round of comparing tabs.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto mb-24 grid max-w-[1200px] gap-6 px-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-[30px] border border-border bg-card/75 p-7 shadow-soft-md backdrop-blur-sm">
                    <div className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-text-muted">Why it feels better</div>
                    <h3 className="mt-4 font-display text-3xl text-text-primary">Built for one real morning problem.</h3>
                    <p className="mt-4 text-base leading-7 text-text-secondary">
                        This works best when it feels like a private shortlist you trust, not a platform trying to impress you. The interface should help you choose, then disappear.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[28px] border border-border bg-bg-secondary p-6">
                        <div className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-text-muted">01</div>
                        <div className="mt-6 text-xl font-bold text-text-primary">Shortlist your good spots</div>
                        <p className="mt-3 text-sm leading-6 text-text-secondary">Keep a tight set of cafes you would actually work from again.</p>
                    </div>
                    <div className="rounded-[28px] border border-border bg-bg-secondary p-6">
                        <div className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-text-muted">02</div>
                        <div className="mt-6 text-xl font-bold text-text-primary">Favor the places you trust</div>
                        <p className="mt-3 text-sm leading-6 text-text-secondary">Give repeat winners better odds without forcing the result every time.</p>
                    </div>
                    <div className="rounded-[28px] border border-border bg-bg-secondary p-6">
                        <div className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-text-muted">03</div>
                        <div className="mt-6 text-xl font-bold text-text-primary">Leave with one answer</div>
                        <p className="mt-3 text-sm leading-6 text-text-secondary">Open maps, grab your bag, and go before indecision comes back.</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
