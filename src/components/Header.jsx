
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Coffee, Menu, X } from 'lucide-react';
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
            <header className={`fixed top-0 left-0 right-0 z-[60] border-b border-border shadow-soft-sm py-4 px-6 flex justify-between items-center h-[88px] transition-all duration-300 ${isMenuOpen ? 'bg-white dark:bg-[#1a1a1a]' : 'bg-white/80 dark:bg-[#1a1a1a]/80 backdrop-blur-xl'}`}>
                <h1 className="text-2xl font-extrabold text-text-primary tracking-tight m-0 drop-shadow-sm">
                    <Link to="/" className="no-underline text-inherit flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                        <Coffee size={24} className="text-primary-500" />
                        <span className="hidden sm:inline">Café Randomizer</span>
                        <span className="sm:hidden">Café</span>
                    </Link>
                </h1>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex gap-2 items-center">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => `text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 ${isActive ? 'bg-primary-500 text-white shadow-glow-sm' : 'text-text-secondary hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30'}`}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                    <button
                        className="ml-2 text-sm font-semibold px-4 py-2 rounded-full border-2 border-primary-500 text-primary-500 bg-transparent transition-all duration-200 hover:bg-primary-500 hover:text-white hover:shadow-glow-sm cursor-pointer"
                        aria-label="Settings"
                        onClick={onOpenSettings}
                    >
                        Settings
                    </button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-text-primary bg-transparent border-none cursor-pointer"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </header>

            {/* Mobile Navigation Overlay - Moved out of header for better control */}
            {isMenuOpen && (
                <div className="md:hidden fixed inset-x-0 bottom-0 top-[88px] bg-white dark:bg-[#1a1a1a] z-[55] animate-fadeIn overflow-y-auto">
                    <nav className="flex flex-col items-center justify-start pt-12 gap-6 min-h-full px-6 pb-12">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) => `text-xl font-bold w-full text-center py-4 rounded-2xl transition-all duration-200 ${isActive ? 'bg-primary-500 text-white shadow-glow' : 'text-text-primary hover:bg-primary-50 dark:hover:bg-primary-900/30'}`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                        <button
                            className="w-full text-xl font-bold py-4 rounded-2xl border-2 border-primary-500 text-primary-500 bg-transparent mt-4"
                            onClick={() => {
                                setIsMenuOpen(false);
                                onOpenSettings();
                            }}
                        >
                            Settings
                        </button>
                    </nav>
                </div>
            )}
        </>
    );
};

export default Header;
