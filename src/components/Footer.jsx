
import React from 'react';

const Footer = () => {
    return (
        <footer className="text-center p-8 text-sm text-text-muted mt-auto border-t border-border bg-bg-primary flex flex-col gap-2 transition-all duration-200 dark:text-[#bfbebd]">
            <div>© 2025 Café Randomizer by takedaxz</div>
            <div className="flex justify-center gap-4 items-center">
                <a href="https://github.com/takedaxz" target="_blank" rel="noopener noreferrer" className="text-text-secondary no-underline transition-colors duration-200 hover:underline hover:text-primary-500">
                    GitHub
                </a>
                <span className="dark:text-[#444]">·</span>
                <a href="mailto:pattaradanait@outlook.com" className="text-text-secondary no-underline transition-colors duration-200 hover:underline hover:text-primary-500">Email</a>
            </div>
        </footer>
    );
};

export default Footer;
