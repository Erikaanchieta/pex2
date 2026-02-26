import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { FiMenu, FiX } from 'react-icons/fi';

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Mobile top bar com botão hamburger */}
      <div className="md:hidden flex items-center gap-3 bg-gray-900 px-4 py-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="text-gray-300 hover:text-white transition-colors"
        >
          <FiMenu size={22} />
        </button>
        <span className="text-xs text-gray-400 uppercase tracking-widest">Painel Admin</span>
      </div>

      <div className="flex">
        {/* Overlay mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar: fixa no desktop, drawer no mobile */}
        <div className={`
          fixed top-0 left-0 h-full z-50 transition-transform duration-300 md:static md:translate-x-0 md:z-auto md:h-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          {/* Botão fechar no mobile */}
          <div className="md:hidden absolute top-4 right-[-48px] z-50">
            <button
              onClick={() => setSidebarOpen(false)}
              className="bg-gray-800 text-gray-300 hover:text-white p-2 rounded-full"
            >
              <FiX size={18} />
            </button>
          </div>
          <Sidebar onNavigate={() => setSidebarOpen(false)} />
        </div>

        <main className="flex-1 p-4 md:p-8 overflow-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
