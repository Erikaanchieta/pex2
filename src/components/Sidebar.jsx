import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MdDashboard } from 'react-icons/md';
import { FiCalendar, FiUsers, FiScissors, FiUser } from 'react-icons/fi';

const navItems = [
  { to: '/admin',                label: 'Dashboard',      icon: <MdDashboard size={18} /> },
  { to: '/admin/schedule',       label: 'Agenda',         icon: <FiCalendar size={16} /> },
  { to: '/admin/clients',        label: 'Clientes',       icon: <FiUsers size={16} /> },
  { to: '/admin/services',       label: 'Serviços',       icon: <FiScissors size={16} /> },
  { to: '/admin/professionals',  label: 'Profissionais',  icon: <FiUser size={16} /> },
];

export default function Sidebar({ onNavigate }) {
  const { pathname } = useLocation();

  return (
    <aside className="w-60 bg-gray-900 text-white flex flex-col min-h-screen shadow-xl">
      <div className="px-6 py-6 border-b border-gray-700">
        <p className="text-xs text-gray-400 uppercase tracking-widest">Painel Admin</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-rose-500 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="px-6 py-4 border-t border-gray-700 text-xs text-gray-500">
        &copy; 2026 Eliane Barbieri
      </div>
    </aside>
  );
}
