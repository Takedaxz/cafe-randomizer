
import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SettingsModal from './SettingsModal';
import HowToModal from './HowToModal';

const Layout = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isHowToOpen, setIsHowToOpen] = useState(false);

    useEffect(() => {
        // Check if we should show HowTo on first load
        const seen = localStorage.getItem('cafe-randomizer-howto-seen');
        if (!seen) {
            setIsHowToOpen(true);
        }
    }, []);

    return (
        <div className="app-container">
            <Header onOpenSettings={() => setIsSettingsOpen(true)} />
            <main>
                <Outlet />
            </main>
            <Footer />

            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                onOpenHowTo={() => {
                    setIsSettingsOpen(false);
                    setIsHowToOpen(true);
                }}
            />

            <HowToModal
                isOpen={isHowToOpen}
                onClose={() => setIsHowToOpen(false)}
            />
        </div>
    );
};

export default Layout;
