import React from 'react';
import AdminLayout from '../../layouts/MainLayout';
import { appointments } from '../../mocks/appointments';
import { users } from '../../mocks/users';
import { services } from '../../mocks/services';
import { FiCalendar, FiUsers, FiUser, FiDollarSign } from 'react-icons/fi';

const statusColors = {
  confirmado: 'bg-emerald-100 text-emerald-700',
  pendente:   'bg-yellow-100 text-yellow-700',
  cancelado:  'bg-red-100 text-red-600',
};

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const hoje = '2026-02-27';
  const agendamentosHoje = appointments.filter(a => a.data === hoje);
  const clientes = users.filter(u => u.tipo === 'cliente');
  const profissionais = users.filter(u => u.tipo === 'profissional');
  const faturamento = appointments
    .filter(a => a.status !== 'cancelado')
    .reduce((sum, a) => sum + (services.find(s => s.id === a.servicoId)?.preco || 0), 0);

  return (
    <AdminLayout>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Visão geral do salão — {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        <StatCard label="Agendamentos hoje" value={agendamentosHoje.length} icon={<FiCalendar size={22} className="text-rose-500" />}   color="bg-rose-50" />
        <StatCard label="Total de clientes"  value={clientes.length}         icon={<FiUsers size={22} className="text-blue-500" />}      color="bg-blue-50" />
        <StatCard label="Profissionais"      value={profissionais.length}    icon={<FiUser size={22} className="text-purple-500" />}    color="bg-purple-50" />
        <StatCard label="Faturamento (mês)"  value={`R$ ${faturamento}`}     icon={<FiDollarSign size={22} className="text-emerald-500" />} color="bg-emerald-50" />
      </div>

      {/* Recent appointments */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">Agendamentos recentes</h2>
          <span className="text-xs text-gray-400">{appointments.length} no total</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 text-left">Cliente</th>
                <th className="px-6 py-3 text-left">Serviço</th>
                <th className="px-6 py-3 text-left">Profissional</th>
                <th className="px-6 py-3 text-left">Data & Hora</th>
                <th className="px-6 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {appointments.map(a => {
                const cliente      = users.find(u => u.id === a.clienteId);
                const profissional = users.find(u => u.id === a.profissionalId);
                const servico      = services.find(s => s.id === a.servicoId);
                return (
                  <tr key={a.id} className="hover:bg-gray-50/50 transition-colors">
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
                    <td className="px-6 py-4 text-sm text-gray-500">{a.data} às {a.hora}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[a.status]}`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
