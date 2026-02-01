import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    ShieldAlert,
    RotateCcw,
    CreditCard,
    Users,
    DollarSign,
    User,
    Scale,
    Database
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Executive Mgmt', path: '/executive', icon: LayoutDashboard },
        { name: 'Lending Business', path: '/lending', icon: Briefcase },
        { name: 'Risk & Delinquiency', path: '/risk', icon: ShieldAlert },
        { name: 'Collections', path: '/collections', icon: RotateCcw },
        { name: 'Credit Cards', path: '/cards', icon: CreditCard },
        { name: 'Crowdfunding', path: '/crowdfunding', icon: Users },
        { name: 'Finance & Profit', path: '/finance', icon: DollarSign },
        { name: 'HR & Workforce', path: '/hr', icon: User },
        { name: 'Compliance', path: '/compliance', icon: Scale },
        { name: 'Tech & Data', path: '/tech', icon: Database },
    ];

    return (
        <aside className="w-64 bg-[var(--bg-sidebar)] text-white flex flex-col h-full border-r border-[#1e293b]">
            <div className="h-16 flex items-center px-6 border-b border-[#1e293b]">
                <h1 className="text-xl font-bold tracking-tight text-white">FinAnalytics <span className="text-[var(--color-secondary)]">BI</span></h1>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-2 px-3">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                                        ? 'bg-[var(--color-primary-light)] text-[var(--color-secondary)]'
                                        : 'text-slate-400 hover:bg-[#1e293b] hover:text-white'
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5" />
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-4 border-t border-[#1e293b]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-white font-bold text-xs">
                        JD
                    </div>
                    <div>
                        <p className="text-sm font-medium text-white">John Doe</p>
                        <p className="text-xs text-slate-400">Chief Risk Officer</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
