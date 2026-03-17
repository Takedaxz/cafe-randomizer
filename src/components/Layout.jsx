
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SettingsModal from './SettingsModal';
import HowToModal from './HowToModal';

const Layout = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isHowToOpen, setIsHowToOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[linear-gradient(180deg,rgba(201,159,120,0.18),rgba(201,159,120,0.08)_42%,transparent_100%)] dark:bg-[linear-gradient(180deg,rgba(201,159,120,0.09),rgba(201,159,120,0.04)_42%,transparent_100%)]"></div>
            <Header onOpenSettings={() => setIsSettingsOpen(true)} />
            <main className="flex-1 pt-[96px] relative z-10">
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
