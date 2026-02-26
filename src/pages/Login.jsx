import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { FiScissors, FiMail, FiLock } from 'react-icons/fi';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');
    const ok = login(email, senha);
    if (ok) {
      toast.success('Bem-vinda de volta! 💅');
      if (email === 'eliane@clinic.com') navigate('/admin');
      else navigate('/');
    } else {
      toast.error('E-mail não encontrado.');
      setErro('E-mail não encontrado. Tente um dos e-mails de demonstração.');
    }
  };

  // Dicas de demo
  const demos = [
    { label: 'Admin', email: 'eliane@clinic.com' },
    { label: 'Cliente', email: 'maria@email.com' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <span className="w-16 h-16 bg-rose-100 text-rose-500 rounded-2xl flex items-center justify-center">
              <FiScissors size={32} />
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-gray-800">Eliane Barbieri</h1>
          <p className="text-gray-500 text-sm mt-1 tracking-widest uppercase">Beauty Clinic</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Acessar sistema</h2>

          {erro && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
              {erro}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FiMail size={15} /></span>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FiLock size={15} /></span>
                <input
                  type="password"
                  value={senha}
                  onChange={e => setSenha(e.target.value)}
                  placeholder="qualquer senha (demo)"
                  required
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
            >
              Entrar
            </button>
          </form>

          {/* Demo hints */}
          <div className="mt-6 border-t pt-4">
            <p className="text-xs text-gray-400 mb-2">Acesso rápido (demonstração):</p>
            <div className="flex gap-2">
              {demos.map(d => (
                <button
                  key={d.email}
                  onClick={() => setEmail(d.email)}
                  className="text-xs bg-gray-100 hover:bg-rose-50 hover:text-rose-600 px-3 py-1.5 rounded-full transition-colors"
                >
                  {d.label}: {d.email}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
