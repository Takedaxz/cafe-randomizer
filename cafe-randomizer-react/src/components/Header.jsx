
import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Header = ({ onOpenSettings }) => {
    return (
        <header class="app-header">
            <h1 class="app-title">
                <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                    Café Randomizer
                </Link>
            </h1>
            <div class="header-links">
                <NavLink
                    to="/"
                    className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
                    end
                >
                    Home
                </NavLink>
                <NavLink
                    to="/randomizer"
                    className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
                >
                    Randomizer
                </NavLink>
                <NavLink
                    to="/all-cafes"
                    className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
                >
                    All Cafés
                </NavLink>
                {/* Settings button trigger - to be connected to context/modal later */}
                <button class="header-link settings-btn" aria-label="Settings" onClick={() => console.log('Open Settings')}>
                    Settings
                </button>
            </div>
        </header>
    );
};

export default Header;
