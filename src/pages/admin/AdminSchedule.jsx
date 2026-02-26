import React, { useState } from 'react';
import { toast } from 'sonner';
import AdminLayout from '../../layouts/MainLayout';
import { appointments } from '../../mocks/appointments';
import { users } from '../../mocks/users';
import { services } from '../../mocks/services';
import { FiPlus, FiEdit2, FiXCircle } from 'react-icons/fi';

const statusColors = {
  confirmado: 'bg-emerald-100 text-emerald-700',
  pendente:   'bg-yellow-100 text-yellow-700',
  cancelado:  'bg-red-100 text-red-600',
};

export default function AdminSchedule() {
  const [filter, setFilter] = useState('todos');

  const filtered = filter === 'todos'
    ? appointments
    : appointments.filter(a => a.status === filter);

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Agenda</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie todos os agendamentos do salão</p>
        </div>
        <button
          onClick={() => toast.info('Em breve: modal de novo agendamento')}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
        >
          <FiPlus size={16} /> Novo agendamento
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['todos', 'confirmado', 'pendente', 'cancelado'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm rounded-full font-medium transition-colors capitalize ${
              filter === f
                ? 'bg-rose-500 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-rose-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 text-left">#</th>
                <th className="px-6 py-3 text-left">Cliente</th>
                <th className="px-6 py-3 text-left">Serviço</th>
                <th className="px-6 py-3 text-left">Profissional</th>
                <th className="px-6 py-3 text-left">Data</th>
                <th className="px-6 py-3 text-left">Horário</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(a => {
                const cliente      = users.find(u => u.id === a.clienteId);
                const profissional = users.find(u => u.id === a.profissionalId);
                const servico      = services.find(s => s.id === a.servicoId);
                return (
                  <tr key={a.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-xs text-gray-400">#{a.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 text-xs font-bold flex items-center justify-center">
                          {cliente?.avatar}
                        </div>
                        <span className="text-sm font-medium text-gray-800">{cliente?.nome}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{servico?.icon} {servico?.nome}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{profissional?.nome}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{a.data}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{a.hora}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[a.status]}`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => toast.success(`Agendamento #${a.id} editado`)}
                          className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 font-medium"
                        >
                          <FiEdit2 size={13} /> Editar
                        </button>
                        <button
                          onClick={() => toast.error(`Agendamento #${a.id} cancelado`)}
                          className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 font-medium"
                        >
                          <FiXCircle size={13} /> Cancelar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">Nenhum agendamento encontrado.</div>
        )}
      </div>
    </AdminLayout>
  );
}
