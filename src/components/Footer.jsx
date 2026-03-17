
import React from 'react';

const Footer = () => {
    return (
        <footer className="mx-auto mt-auto w-full max-w-[1200px] px-6 pb-8 pt-6">
            <div className="flex flex-col gap-4 rounded-[28px] border border-border bg-card/80 px-6 py-5 text-sm text-text-muted shadow-soft-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="font-display text-lg text-text-primary">Cafe Randomizer</div>
                    <div>Made for indecisive remote work mornings.</div>
                </div>
                <div className="flex items-center gap-4 sm:justify-end">
                    <a href="https://github.com/takedaxz" target="_blank" rel="noopener noreferrer" className="text-text-secondary no-underline transition-colors duration-200 hover:underline hover:text-primary-500">
                        GitHub
                    </a>
                    <a href="mailto:pattaradanait@outlook.com" className="text-text-secondary no-underline transition-colors duration-200 hover:underline hover:text-primary-500">Email</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
