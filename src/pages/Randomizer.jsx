import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { useToast } from '../components/Toast';
import CafeList from '../components/CafeList';
import CafeFormModal from '../components/CafeFormModal';
import { AMENITIES_MAP } from '../utils/amenities';
import { MapPin, Clock, Coffee, Shuffle } from 'lucide-react';
import { isCafeOpenNow, toMapUrl } from '../utils/cafeUtils';

const Randomizer = () => {
    const { cafes, addToHistory, updateLastVisited } = useCafe();
    const { addToast } = useToast();
    const [result, setResult] = useState(null);
    const [isShuffling, setIsShuffling] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCafe, setEditingCafe] = useState(null);

    const handleShuffle = () => {
        const eligibleCafes = cafes.filter(c => !c.isExcluded && isCafeOpenNow(c.openingHours));

        if (eligibleCafes.length === 0) {
            addToast('No open cafés available to shuffle. Please add cafés, unhide them, or check opening hours.', 'error');
            return;
        }

        setIsShuffling(true);
        setResult(null);

        let counter = 0;
        const interval = setInterval(() => {
            counter++;

            if (counter > 10) {
                clearInterval(interval);
                finalizeShuffle(eligibleCafes);
            }
        }, 100);
    };

    const finalizeShuffle = (eligibleCafes) => {
        const pool = [];
        eligibleCafes.forEach(cafe => {
            pool.push(cafe.id);
            if (cafe.isFavorite) {
                pool.push(cafe.id);
            }
        });

        const randomId = pool[Math.floor(Math.random() * pool.length)];
        const selectedCafe = eligibleCafes.find(c => c.id === randomId);

        setResult(selectedCafe);
        setIsShuffling(false);
        updateLastVisited(selectedCafe.id);
        addToHistory(selectedCafe.id);
    };

    const openAddModal = () => {
        setEditingCafe(null);
        setIsFormOpen(true);
    };

    const openEditModal = (cafe) => {
        setEditingCafe(cafe);
        setIsFormOpen(true);
    };

    return (
        <div className="mx-auto w-full max-w-[1200px] px-6 py-8 sm:px-8">
            <section className="mb-10">
                <div className="animate-slideInUp max-w-[52rem]">
                    <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-text-muted">Decision desk</div>
                    <h1 className="mt-4 max-w-[11ch] font-display text-5xl leading-[0.96] text-text-primary sm:text-6xl">
                        Pick today&apos;s cafe before your tabs multiply.
                    </h1>
                    <p className="mt-5 max-w-[42rem] text-lg leading-8 text-text-secondary">
                        Shuffle from the places you already trust. Favorites appear more often, hidden cafes stay out, and the answer arrives with enough context to leave immediately.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                            className="group inline-flex items-center justify-center gap-4 rounded-full bg-primary-500 px-8 py-5 text-lg font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-70"
                            onClick={handleShuffle}
                            disabled={isShuffling}
                        >
                            {isShuffling ? (
                                <Shuffle size={26} className="animate-spin" />
                            ) : (
                                <Coffee size={26} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                            )}
                            <span className="tracking-[0.22em] uppercase">{isShuffling ? 'Brewing...' : 'Shuffle now'}</span>
                        </button>
                        <button
                            className="rounded-full border border-border bg-card/80 px-6 py-4 text-base font-semibold text-text-primary shadow-soft-sm backdrop-blur-sm transition-all duration-200 hover:bg-bg-secondary"
                            onClick={openAddModal}
                        >
                            Add a cafe
                        </button>
                    </div>
                </div>
            </section>

            <section className="mb-10">
                {result ? (
                    <div className="animate-slideInUp rounded-[36px] border border-border bg-card/80 p-8 shadow-paper backdrop-blur-sm md:p-10">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-text-muted">Today&apos;s suggestion</div>
                                <h3 className="mt-2 font-display text-3xl text-text-primary md:text-4xl">How about this spot?</h3>
                            </div>
                            <div className="rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600">Picked from your active list</div>
                        </div>
                        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                            <div className="text-left">
                                {result.image && (
                                    <div className="mb-6 overflow-hidden rounded-[26px] border border-border bg-bg-secondary">
                                        <img
                                            src={result.image}
                                            alt={result.name}
                                            className="h-48 w-full object-cover"
                                        />
                                    </div>
                                )}
                                <div className="mb-6 flex justify-between items-start gap-4">
                                    <h2 className="m-0 text-3xl font-bold leading-tight tracking-tight text-text-primary break-words">{result.name}</h2>
                                </div>
                                <div className="flex flex-col gap-5">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="flex gap-[3px] text-xl text-warning-500">
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className={i < result.rating ? 'opacity-100 text-warning-500' : 'opacity-20 text-text-muted'}>★</span>
                                            ))}
                                        </div>
                                        <span className={`text-sm font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${isCafeOpenNow(result.openingHours) ? 'bg-success-50 text-success-700 border-success-200 dark:bg-success-900/40 dark:text-success-300 dark:border-success-800' : 'bg-error-50 text-error-700 border-error-200 dark:bg-error-900/40 dark:text-error-300 dark:border-error-800'}`}>
                                            <div className={`w-2 h-2 rounded-full animate-pulse ${isCafeOpenNow(result.openingHours) ? 'bg-success-500' : 'bg-error-500'}`}></div>
                                            {isCafeOpenNow(result.openingHours) ? 'Open Now' : 'Closed'}
                                        </span>
                                        <span className="text-sm font-semibold text-text-secondary flex items-center bg-bg-secondary px-3 py-1.5 rounded-full border border-border">
                                            <Clock size={16} className="mr-2 text-primary-500" />
                                            {result.openingHours || 'Hours not set'}
                                        </span>
                                    </div>
                                    <a
                                        href={toMapUrl(result.location)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 no-underline font-bold text-base transition-all duration-200 hover:text-primary-500 hover:gap-3 w-fit group/link"
                                    >
                                        <MapPin size={20} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                                        <span>Get Directions</span>
                                    </a>
                                    {result.notes && <p className="m-0 border-l-2 border-primary-300 pl-4 text-lg italic text-text-secondary">&quot;{result.notes}&quot;</p>}
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {result.amenities && result.amenities.map(key => {
                                            const am = AMENITIES_MAP[key];
                                            return am ? (
                                                <span key={key} className="flex items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3 py-2 text-sm font-medium text-text-primary">
                                                    <span className="text-primary-500">{am.icon}</span> {am.label}
                                                </span>
                                            ) : null;
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-[28px] border border-border bg-bg-secondary p-5">
                                <div className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-text-muted">What the app considered</div>
                                <div className="mt-4 space-y-3">
                                    <div className="rounded-2xl bg-card px-4 py-4">
                                        <div className="font-semibold text-text-primary">Weighted favorites</div>
                                        <div className="mt-1 text-sm leading-6 text-text-secondary">Reliable spots get extra odds without making the result predictable.</div>
                                    </div>
                                    <div className="rounded-2xl bg-card px-4 py-4">
                                        <div className="font-semibold text-text-primary">Open right now</div>
                                        <div className="mt-1 text-sm leading-6 text-text-secondary">Closed cafes stay out of the draw, so the answer is actually usable.</div>
                                    </div>
                                    <div className="rounded-2xl bg-card px-4 py-4">
                                        <div className="font-semibold text-text-primary">Your own notes</div>
                                        <div className="mt-1 text-sm leading-6 text-text-secondary">Wi-Fi, outlets, and little reminders travel with each place.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
                        <div className="rounded-[34px] border border-dashed border-border bg-card/55 p-8 text-left shadow-soft-sm">
                            <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-text-muted">No pick yet</div>
                            <h3 className="mt-3 font-display text-3xl text-text-primary">Hit shuffle when you want the app to decide.</h3>
                            <p className="mt-4 max-w-[46rem] text-base leading-7 text-text-secondary">
                                The result will appear here with opening hours, directions, and the details you saved. If your collection is empty, add a few reliable places first.
                            </p>
                        </div>

                        <div className="rounded-[34px] border border-border bg-card/75 p-6 shadow-soft-sm backdrop-blur-sm">
                            <div className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-text-muted">What the app considers</div>
                            <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                                <div className="rounded-2xl bg-bg-secondary px-4 py-4">
                                    <div className="font-semibold text-text-primary">Weighted favorites</div>
                                    <div className="mt-1 text-sm leading-6 text-text-secondary">Reliable spots get extra odds without making the result predictable.</div>
                                </div>
                                <div className="rounded-2xl bg-bg-secondary px-4 py-4">
                                    <div className="font-semibold text-text-primary">Open right now</div>
                                    <div className="mt-1 text-sm leading-6 text-text-secondary">Closed cafes stay out of the draw, so the answer is actually usable.</div>
                                </div>
                                <div className="rounded-2xl bg-bg-secondary px-4 py-4">
                                    <div className="font-semibold text-text-primary">Your own notes</div>
                                    <div className="mt-1 text-sm leading-6 text-text-secondary">Wi-Fi, outlets, and little reminders travel with each place.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            <section>
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-text-muted">Your shortlist</div>
                        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-text-primary">My Collection</h2>
                    </div>
                    <div className="text-sm leading-6 text-text-secondary">
                        Favorite the standouts, hide the spots you are not feeling today, and keep the pool honest.
                    </div>
                </div>
                <CafeList onEditCafe={openEditModal} />
            </section>

            <CafeFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                cafeToEdit={editingCafe}
            />
        </div>
    );
};

export default Randomizer;
