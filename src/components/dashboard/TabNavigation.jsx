import React from 'react';

const TabNavigation = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className="border-b border-slate-200 mb-8 pb-1">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`
              whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm transition-colors
              ${activeTab === tab.id
                                ? 'border-[var(--color-secondary)] text-[var(--color-secondary)]'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                            }
            `}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>
        </div>
    );
};

export default TabNavigation;
