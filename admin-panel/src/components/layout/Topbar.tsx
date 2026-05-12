import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface TopbarProps {
    onMenuClick: () => void;
    notificationCount?: number;
}

export const Topbar: React.FC<TopbarProps> = ({ onMenuClick, notificationCount = 0 }) => {
    return (
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-4 lg:px-6 fixed top-0 left-0 right-0 z-[60] lg:left-[14.285%] modern-topbar">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="sm"
                    className="lg:hidden p-2"
                    onClick={onMenuClick}
                >
                    <Menu className="w-5 h-5 text-gray-400" />
                </Button>

                <div className="relative hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Ara..."
                        className="w-64 pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="relative p-2 text-gray-400 hover:text-white">
                    <Bell className="w-5 h-5" />
                    {notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            {notificationCount}
                        </span>
                    )}
                </Button>
            </div>
        </header>
    );
};
