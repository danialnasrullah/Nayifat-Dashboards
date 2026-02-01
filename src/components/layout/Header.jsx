import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';

const Header = () => {
    const location = useLocation();

    // Format path to title: "/executive" -> "Executive"
    const getPageTitle = () => {
        const path = location.pathname.split('/')[1];
        if (!path) return 'Dashboard';
        return path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ');
    };

    const currentDate = new Date().toLocaleDateString('en-GB', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <header className="h-16 bg-[var(--bg-header)] border-b border-[var(--border-color)] px-6 flex items-center justify-between sticky top-0 z-10 w-full">
            <div className="flex flex-col">
                <h2 className="text-lg font-semibold text-[var(--text-main)] leading-tight">
                    {getPageTitle()}
                </h2>
                <div className="text-xs text-[var(--text-secondary)] flex items-center gap-2">
                    <span>Enterprise BI</span>
                    <span className="text-slate-300">/</span>
                    <span>{getPageTitle()}</span>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="text-sm font-medium text-[var(--text-secondary)] hidden md:block">
                    {currentDate}
                </div>

                <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

                <div className="flex items-center gap-4">
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white translate-x-1/4 -translate-y-1/4"></span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
