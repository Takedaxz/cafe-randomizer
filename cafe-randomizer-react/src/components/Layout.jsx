
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SettingsModal from './SettingsModal';
import HowToModal from './HowToModal';

const Layout = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isHowToOpen, setIsHowToOpen] = useState(
        () => !localStorage.getItem('cafe-randomizer-howto-seen')
    );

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
