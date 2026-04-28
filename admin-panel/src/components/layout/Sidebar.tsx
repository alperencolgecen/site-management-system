import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
    LayoutDashboard, Users, Building2, Wallet,
    Wrench, Shield, BarChart3, ChevronLeft, ChevronRight
} from 'lucide-react';

interface MenuItem {
    label: string;
    path: string;
    icon: React.ReactNode;
    children?: MenuItem[];
}

const menuItems: MenuItem[] = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard className="w-5 h-5" /> },
    {
        label: 'Kullanıcı Yönetimi',
        path: '/kullanicilar',
        icon: <Users className="w-5 h-5" />,
        children: [
            { label: 'Kullanıcılar', path: '/kullanicilar', icon: null },
            { label: 'Roller', path: '/roller', icon: null },
            { label: 'Yetkiler', path: '/yetkiler', icon: null },
        ]
    },
    {
        label: 'Site Yönetimi',
        path: '/siteler',
        icon: <Building2 className="w-5 h-5" />,
        children: [
            { label: 'Siteler', path: '/siteler', icon: null },
            { label: 'Bloklar', path: '/bloklar', icon: null },
            { label: 'Birimler', path: '/birimler', icon: null },
        ]
    },
    // ... diğer menü öğeleri
];

export const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

    const toggleGroup = (label: string) => {
        setExpandedGroups(prev =>
            prev.includes(label)
                ? prev.filter(g => g !== label)
                : [...prev, label]
        );
    };

    return (
        <aside
            className={clsx(
                'fixed left-0 top-0 h-full bg-gray-900 border-r border-gray-800',
                'transition-all duration-300 ease-in-out z-40',
                'flex flex-col',
                collapsed ? 'w-16' : 'w-64'
            )}
        >
            {/* Logo */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
                {!collapsed && (
                    <span className="text-lg font-bold text-white">Admin Panel</span>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1 rounded-lg hover:bg-gray-800 text-gray-400"
                >
                    {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
            </div>

            {/* Menu */}
            <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
                {menuItems.map(item => (
                    <div key={item.path}>
                        {item.children ? (
                            // Grup menü
                            <div>
                                <button
                                    onClick={() => toggleGroup(item.label)}
                                    className={clsx(
                                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg',
                                        'text-gray-400 hover:bg-gray-800 hover:text-white',
                                        'transition-colors'
                                    )}
                                >
                                    {item.icon}
                                    {!collapsed && (
                                        <>
                                            <span className="flex-1 text-sm text-left">{item.label}</span>
                                            <ChevronRight
                                                className={clsx(
                                                    'w-4 h-4 transition-transform',
                                                    expandedGroups.includes(item.label) && 'rotate-90'
                                                )}
                                            />
                                        </>
                                    )}
                                </button>
                                {!collapsed && expandedGroups.includes(item.label) && (
                                    <div className="ml-9 mt-1 space-y-1">
                                        {item.children.map(child => (
                                            <NavLink
                                                key={child.path}
                                                to={child.path}
                                                className={({ isActive }) => clsx(
                                                    'block px-3 py-2 rounded-lg text-sm transition-colors',
                                                    isActive
                                                        ? 'bg-primary-500/20 text-primary-400'
                                                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                                )}
                                            >
                                                {child.label}
                                            </NavLink>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            // Tekli menü
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => clsx(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-lg',
                                    'transition-colors',
                                    isActive
                                        ? 'bg-primary-500/20 text-primary-400'
                                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                )}
                            >
                                {item.icon}
                                {!collapsed && <span className="text-sm">{item.label}</span>}
                            </NavLink>
                        )}
                    </div>
                ))}
            </nav>

            {/* Bottom */}
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm font-medium shrink-0">
                        A
                    </div>
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">Admin User</p>
                            <p className="text-xs text-gray-500">admin@example.com</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};
