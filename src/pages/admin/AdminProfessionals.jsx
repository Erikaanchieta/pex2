import React from 'react';
import { toast } from 'sonner';
import AdminLayout from '../../layouts/MainLayout';
import { users } from '../../mocks/users';
import { appointments } from '../../mocks/appointments';
import { FiPlus, FiCalendar, FiEdit2 } from 'react-icons/fi';

const profColors = ['bg-blue-100 text-blue-600', 'bg-purple-100 text-purple-600', 'bg-emerald-100 text-emerald-600'];

export default function AdminProfessionals() {
  const profissionais = users.filter(u => u.tipo === 'profissional');

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Profissionais</h1>
          <p className="text-gray-500 text-sm mt-1">{profissionais.length} profissionais na equipe</p>
        </div>
        <button
          onClick={() => toast.info('Em breve: modal de novo profissional')}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
        >
          <FiPlus size={16} /> Novo profissional
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {profissionais.map((p, i) => {
          const qtd = appointments.filter(a => a.profissionalId === p.id).length;
          return (
            <div key={p.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold ${profColors[i % profColors.length]}`}>
                  {p.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{p.nome}</p>
                  <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{p.profissao}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm border-t pt-4 border-gray-50">
                <span className="text-gray-500 text-xs">{qtd} atendimento{qtd !== 1 ? 's' : ''}</span>
              <div className="flex gap-3">
                  <button
                    onClick={() => toast.info(`Agenda de ${p.nome} em breve`)}
                    className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 font-medium"
                  >
                    <FiCalendar size={13} /> Ver agenda
                  </button>
                  <button
                    onClick={() => toast.success(`Dados de ${p.nome} editados`)}
                    className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 font-medium"
                  >
                    <FiEdit2 size={13} /> Editar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
