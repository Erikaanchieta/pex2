import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiScissors, FiLogOut, FiCalendar, FiHome } from 'react-icons/fi';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-rose-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-rose-500"><FiScissors size={24} /></span>
          <div>
            <span className="font-bold text-rose-600 text-lg leading-none block">Eliane Barbieri</span>
            <span className="text-xs text-gray-400 tracking-widest uppercase">Beauty Clinic</span>
          </div>
        </Link>

        {/* Nav (cliente) */}
        {user?.tipo === 'cliente' && (
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <Link to="/" className="flex items-center gap-1.5 hover:text-rose-500 transition-colors"><FiHome size={15} /> Início</Link>
            <Link to="/schedule" className="flex items-center gap-1.5 hover:text-rose-500 transition-colors"><FiCalendar size={15} /> Agendar</Link>
          </nav>
        )}

        {/* Nav (admin) */}
        {user?.tipo === 'admin' && (
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <Link to="/admin" className="hover:text-rose-500 transition-colors">Dashboard</Link>
          </nav>
        )}

        {/* User area */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center">
                  {user.avatar}
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">{user.nome.split(' ')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                title="Sair"
                className="text-gray-400 hover:text-rose-500 transition-colors"
              >
                <FiLogOut size={16} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
