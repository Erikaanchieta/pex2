import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '../mocks/services';
import ClientLayout from '../layouts/ClientLayout';
import { ServiceIcon } from '../utils/serviceIcons';
import { FiScissors, FiArrowRight, FiClock } from 'react-icons/fi';

export default function Home() {
  return (
    <ClientLayout>
      {/* Hero */}
      <section className="relative bg-linear-to-r from-rose-500 to-pink-400 rounded-3xl overflow-hidden mb-16 px-10 py-16 text-white">
        <div className="max-w-lg">
          <p className="uppercase tracking-widest text-rose-100 text-xs font-semibold mb-3">Beauty Clinic</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Realce sua beleza com quem entende
          </h1>
          <p className="text-rose-100 text-base mb-8">
            Agende seu horário online em segundos e deixe o resto com a gente.
          </p>
          <div className="flex gap-3">
            <Link
              to="/schedule"
              className="bg-white text-rose-600 font-semibold px-6 py-3 rounded-full hover:bg-rose-50 transition-colors text-sm"
            >
              Agendar agora
            </Link>
            <Link
              to="/login"
              className="border border-white/50 text-white font-medium px-6 py-3 rounded-full hover:bg-white/10 transition-colors text-sm"
            >
              Entrar
            </Link>
          </div>
        </div>
        <div className="absolute -right-8 -bottom-8 opacity-10 select-none text-white">
          <FiScissors size={200} />
        </div>
      </section>

      {/* Services */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-rose-400 font-semibold mb-1">O que oferecemos</p>
            <h2 className="text-2xl font-bold text-gray-800">Nossos Serviços</h2>
          </div>
          <Link to="/schedule" className="text-sm text-rose-500 hover:text-rose-600 font-medium flex items-center gap-1">
            Agendar <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(s => (
            <div
              key={s.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 mb-4">
                <ServiceIcon name={s.iconKey} size={22} />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">{s.nome}</h3>
              <p className="text-gray-500 text-sm mb-4">{s.descricao}</p>
              <div className="flex items-center justify-between">
                <span className="text-rose-500 font-bold text-lg">R$ {s.preco}</span>
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full flex items-center gap-1"><FiClock size={11} /> {s.duracao} min</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA bottom */}
      <section className="mt-16 bg-gray-900 rounded-3xl px-10 py-12 text-center text-white">
        <h2 className="text-2xl font-bold mb-2">Pronta para se cuidar?</h2>
        <p className="text-gray-400 mb-6 text-sm">Agende seu horário agora mesmo, rapidinho e sem filas.</p>
        <Link
          to="/schedule"
          className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm"
        >
          Fazer agendamento
        </Link>
      </section>
    </ClientLayout>
  );
}