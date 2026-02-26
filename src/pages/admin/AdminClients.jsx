import React from 'react';
import { toast } from 'sonner';
import AdminLayout from '../../layouts/MainLayout';
import { users } from '../../mocks/users';
import { appointments } from '../../mocks/appointments';
import { FiPlus, FiUser } from 'react-icons/fi';

export default function AdminClients() {
  const clientes = users.filter(u => u.tipo === 'cliente');

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Clientes</h1>
          <p className="text-gray-500 text-sm mt-1">{clientes.length} clientes cadastrados</p>
        </div>
        <button
          onClick={() => toast.info('Em breve: modal de novo cliente')}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
        >
          <FiPlus size={16} /> Novo cliente
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {clientes.map(c => {
          const qtd = appointments.filter(a => a.clienteId === c.id).length;
          return (
            <div key={c.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                  <FiUser size={22} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{c.nome}</p>
                  <p className="text-xs text-gray-400">{c.email}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{qtd} agendamento{qtd !== 1 ? 's' : ''}</span>
                <button
                  onClick={() => toast.info(`Histórico de ${c.nome} em breve`)}
                  className="text-rose-500 text-xs hover:underline font-medium"
                >
                  Ver histórico
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
