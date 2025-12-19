import React from 'react';
import { LayoutDashboard, Droplets, Wallet, Settings } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="flex min-h-screen bg-gray-50 font-sans text-slate-800">
            {/* Main Sidebar (Left) - Minimal for now based on image focus */}
            <aside className="w-20 bg-white border-r border-gray-100 flex flex-col items-center py-6 gap-8">
                <div className="p-2 mb-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
                </div>
                <nav className="flex flex-col gap-6 w-full items-center">
                    <button className="p-3 bg-blue-50 text-blue-600 rounded-xl transition-colors">
                        <LayoutDashboard size={24} />
                    </button>
                    <button className="p-3 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-xl transition-colors">
                        <Droplets size={24} />
                    </button>
                    <button className="p-3 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-xl transition-colors">
                        <Wallet size={24} />
                    </button>
                </nav>
                <div className="mt-auto mb-4">
                    <button className="p-3 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-xl transition-colors">
                        <Settings size={24} />
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default Layout;
