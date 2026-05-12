import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0C10] flex">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col min-w-0 ml-[14.285%]">
        <Topbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} notificationCount={3} />
        <main className="flex-1 overflow-auto p-4 lg:p-6 pt-28">{children}</main>
      </div>
    </div>
  );
};
