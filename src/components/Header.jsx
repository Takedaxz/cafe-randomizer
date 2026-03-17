
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';

const Header = ({ onOpenSettings }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useScrollLock(isMenuOpen);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = [
        { to: '/', label: 'Home', end: true },
        { to: '/randomizer', label: 'Randomizer' },
        { to: '/all-cafes', label: 'All Cafés' },
    ];

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-[60] px-3 pt-3 transition-all duration-300 sm:px-6 sm:pt-4 ${isMenuOpen ? '' : ''}`}>
                <div className={`mx-auto flex h-[64px] max-w-[1200px] items-center justify-between rounded-[24px] border px-3 shadow-soft-md transition-all duration-300 sm:h-[72px] sm:rounded-[28px] sm:px-6 ${isMenuOpen ? 'border-border bg-bg-secondary' : 'border-[rgba(96,67,47,0.22)] bg-[rgba(252,248,242,0.98)] dark:bg-[rgba(35,28,24,0.96)]'}`}>
                <h1 className="m-0 min-w-0 flex-1 pr-3 text-xl font-semibold text-text-primary sm:flex-none sm:pr-0 sm:text-2xl">
                    <Link to="/" className="no-underline text-inherit flex min-w-0 items-center gap-2.5 sm:gap-3" onClick={() => setIsMenuOpen(false)}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full sm:h-10 sm:w-10">
                            <img src="/icon.png" alt="Cafe Randomizer" className="h-full w-full object-cover dark:invert" />
                        </span>
                        <span className="hidden min-w-0 sm:flex sm:flex-col sm:leading-none">
                            <span className="font-display text-[1.35rem]">Cafe Randomizer</span>
                            <span className="mt-1 text-[0.68rem] uppercase tracking-[0.22em] text-text-muted">Bangkok work spots</span>
                        </span>
                        <span className="flex min-w-0 flex-col sm:hidden">
                            <span className="truncate font-display text-[1.12rem] leading-none">Cafe Randomizer</span>
                            <span className="mt-1 truncate text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-text-muted">Bangkok picks</span>
                        </span>
                    </Link>
                </h1>

                <nav className="hidden md:flex gap-2 items-center">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive ? 'bg-primary-500 text-white' : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'}`}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                    <button
                        className="ml-2 rounded-full border border-border bg-bg-secondary px-4 py-2 text-sm font-semibold text-text-primary transition-all duration-200 hover:bg-bg-tertiary cursor-pointer"
                        aria-label="Settings"
                        onClick={onOpenSettings}
                    >
                        Settings
                    </button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-secondary text-text-primary border-none cursor-pointer transition-colors duration-200 hover:bg-bg-tertiary"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
                </div>
            </header>

            {isMenuOpen && (
                <div className="md:hidden fixed inset-x-3 bottom-3 top-[82px] rounded-[28px] border border-[rgba(96,67,47,0.22)] bg-[rgba(252,248,242,0.98)] dark:bg-[rgba(35,28,24,0.98)] z-[55] animate-fadeIn overflow-y-auto shadow-soft-lg sm:inset-x-4 sm:bottom-4 sm:top-[94px] sm:rounded-[32px]">
                    <nav className="flex min-h-full flex-col px-5 pb-6 pt-5">
                        <div className="rounded-[26px] border border-border bg-bg-secondary px-5 py-5">
                            <div className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-text-muted">Quick navigation</div>
                            <div className="mt-2 font-display text-2xl text-text-primary">Where to next?</div>
                            <div className="mt-2 text-sm leading-6 text-text-secondary">
                                Jump straight to the shuffle flow, your archive, or app settings.
                            </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-3">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) => `w-full rounded-[24px] border px-5 py-4 text-left transition-all duration-200 ${isActive ? 'border-primary-500 bg-primary-500 text-white shadow-soft-sm' : 'border-border bg-card/70 text-text-primary hover:bg-bg-tertiary'}`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <span className="block text-[0.68rem] uppercase tracking-[0.22em] opacity-70">
                                    {item.to === '/' ? 'Start' : item.to === '/randomizer' ? 'Main action' : 'Browse'}
                                </span>
                                <span className="mt-1 block text-lg font-bold">
                                    {item.label}
                                </span>
                            </NavLink>
                        ))}
                        </div>

                        <div className="mt-5 rounded-[26px] border border-border bg-card/70 p-3">
                        <button
                            className="w-full rounded-[22px] bg-bg-tertiary px-4 py-4 text-left text-text-primary transition-colors duration-200 hover:bg-button-hover"
                            onClick={() => {
                                setIsMenuOpen(false);
                                onOpenSettings();
                            }}
                        >
                            <span className="block text-[0.68rem] uppercase tracking-[0.22em] text-text-muted">Preferences</span>
                            <span className="mt-1 block text-lg font-bold">Settings</span>
                        </button>
                        </div>
                    </nav>
                </div>
            )}
        </>
    );
};

export default Header;
