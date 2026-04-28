import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const Layout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-950">
            {/* Sidebar - Desktop: sabit, Mobile: overlay */}
            <div className="hidden lg:block">
                <Sidebar />
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <div className="fixed left-0 top-0 h-full z-40 lg:hidden">
                        <Sidebar />
                    </div>
                </>
            )}

            {/* Main Content */}
            <div className="lg:ml-64 min-h-screen flex flex-col">
                <Topbar
                    onMenuClick={() => setMobileMenuOpen(true)}
                    notificationCount={3}
                />

                <main className="flex-1 p-4 lg:p-6 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
