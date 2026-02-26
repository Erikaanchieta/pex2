import React from 'react';
import { toast } from 'sonner';
import AdminLayout from '../../layouts/MainLayout';
import { services } from '../../mocks/services';
import { ServiceIcon } from '../../utils/serviceIcons';
import { FiPlus, FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';

export default function AdminServices() {
  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Serviços</h1>
          <p className="text-gray-500 text-sm mt-1">{services.length} serviços cadastrados</p>
        </div>
        <button
          onClick={() => toast.info('Em breve: modal de novo serviço')}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
        >
          <FiPlus size={16} /> Novo serviço
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {services.map(s => (
          <div key={s.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 mb-4">
              <ServiceIcon name={s.iconKey} size={22} />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">{s.nome}</h3>
            <p className="text-gray-500 text-xs mb-4">{s.descricao}</p>
            <div className="flex items-center justify-between">
              <span className="text-rose-500 font-bold">R$ {s.preco}</span>
              <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full flex items-center gap-1">
                <FiClock size={11} /> {s.duracao} min
              </span>
            </div>
            <div className="flex gap-3 mt-4 pt-4 border-t border-gray-50">
              <button
                onClick={() => toast.success(`Serviço "${s.nome}" editado`)}
                className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 font-medium"
              >
                <FiEdit2 size={12} /> Editar
              </button>
              <button
                onClick={() => toast.error(`Serviço "${s.nome}" removido`)}
                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 font-medium"
              >
                <FiTrash2 size={12} /> Remover
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
