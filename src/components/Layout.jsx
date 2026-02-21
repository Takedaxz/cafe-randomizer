
import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SettingsModal from './SettingsModal';
import HowToModal from './HowToModal';

const Layout = () => {
    const STORAGE_KEY = 'cafe_randomizer_v1_howto_seen';

    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isHowToOpen, setIsHowToOpen] = useState(() => {
        const seen = localStorage.getItem(STORAGE_KEY);
        const shouldOpen = !seen;
        console.log(`[HowToModal] Initial check: seen=${seen}, shouldOpen=${shouldOpen}`);
        return shouldOpen;
    });

    useEffect(() => {
        console.log('[Layout] Mounted. Current isHowToOpen state:', isHowToOpen);
    }, [isHowToOpen]);

    return (
        <div className="min-h-screen flex flex-col">
            <Header onOpenSettings={() => setIsSettingsOpen(true)} />
            <main className="flex-1 pt-[88px]">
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
