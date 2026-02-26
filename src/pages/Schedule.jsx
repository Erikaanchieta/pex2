import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import ClientLayout from '../layouts/ClientLayout';
import { services } from '../mocks/services';
import { users } from '../mocks/users';
import { horariosDisponiveis } from '../mocks/appointments';
import { ServiceIcon } from '../utils/serviceIcons';
import { FiCheckCircle, FiClock, FiArrowLeft } from 'react-icons/fi';

const profissionais = users.filter(u => u.tipo === 'profissional');

const steps = ['Serviço', 'Profissional', 'Data & Hora', 'Confirmar'];

export default function Schedule() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ servico: null, profissional: null, data: '', hora: '' });
  const [confirmado, setConfirmado] = useState(false);

  const next = () => setStep(s => Math.min(s + 1, 3));
  const back = () => setStep(s => Math.max(s - 1, 0));

  const handleConfirm = () => {
    setConfirmado(true);
    toast.success('Agendamento confirmado com sucesso!');
  };

  if (confirmado) {
    const s = services.find(x => x.id === form.servico);
    const p = profissionais.find(x => x.id === form.profissional);
    return (
      <ClientLayout>
        <div className="max-w-md mx-auto text-center py-20">
          <div className="flex justify-center mb-4">
            <FiCheckCircle size={72} className="text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Agendamento confirmado!</h2>
          <p className="text-gray-500 mb-6">Você receberá uma confirmação em breve.</p>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 text-left shadow-sm mb-6 space-y-3">
            <Row label="Serviço"      value={s?.nome} />
            <Row label="Profissional" value={p?.nome} />
            <Row label="Data"         value={form.data} />
            <Row label="Horário"      value={form.hora} />
          </div>
          <button
            onClick={() => navigate('/')}
            className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-3 rounded-full text-sm transition-colors"
          >
            Voltar ao início
          </button>
        </div>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Agendar serviço</h1>
        <p className="text-gray-500 text-sm mb-8">Siga os passos abaixo para concluir seu agendamento.</p>

        {/* Stepper */}
        <div className="flex items-center mb-10">
          {steps.map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  i < step ? 'bg-rose-500 text-white' :
                  i === step ? 'bg-rose-500 text-white ring-4 ring-rose-100' :
                  'bg-gray-200 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs mt-1 font-medium ${i === step ? 'text-rose-500' : 'text-gray-400'}`}>{label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-5 ${i < step ? 'bg-rose-400' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 0: Escolher serviço */}
        {step === 0 && (
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map(s => (
              <button
                key={s.id}
                onClick={() => { setForm(f => ({ ...f, servico: s.id })); }}
                className={`text-left p-5 rounded-2xl border-2 transition-all ${
                  form.servico === s.id
                    ? 'border-rose-500 bg-rose-50'
                    : 'border-gray-100 bg-white hover:border-rose-200 hover:shadow-sm'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500 mb-3">
                  <ServiceIcon name={s.iconKey} size={20} />
                </div>
                <h3 className="font-semibold text-gray-800 mt-2">{s.nome}</h3>
                <div className="flex justify-between mt-2">
                  <span className="text-rose-500 font-bold">R$ {s.preco}</span>
                  <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full flex items-center gap-1"><FiClock size={10} /> {s.duracao} min</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 1: Escolher profissional */}
        {step === 1 && (
          <div className="grid sm:grid-cols-3 gap-4">
            {profissionais.map(p => (
              <button
                key={p.id}
                onClick={() => setForm(f => ({ ...f, profissional: p.id }))}
                className={`text-center p-6 rounded-2xl border-2 transition-all ${
                  form.profissional === p.id
                    ? 'border-rose-500 bg-rose-50'
                    : 'border-gray-100 bg-white hover:border-rose-200 hover:shadow-sm'
                }`}
              >
                <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 text-xl font-bold flex items-center justify-center mx-auto mb-3">
                  {p.avatar}
                </div>
                <p className="font-semibold text-gray-800 text-sm">{p.nome}</p>
                <p className="text-xs text-gray-400 mt-1">{p.profissao}</p>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Data e hora */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Escolha a data</label>
              <input
                type="date"
                value={form.data}
                onChange={e => setForm(f => ({ ...f, data: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
                className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Horário disponível</label>
              <div className="grid grid-cols-4 gap-2">
                {horariosDisponiveis.map(h => (
                  <button
                    key={h}
                    onClick={() => setForm(f => ({ ...f, hora: h }))}
                    className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                      form.hora === h
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'border-gray-200 text-gray-600 hover:border-rose-300 hover:text-rose-500 bg-white'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirmar */}
        {step === 3 && (() => {
          const s = services.find(x => x.id === form.servico);
          const p = profissionais.find(x => x.id === form.profissional);
          return (
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-4">
              <h3 className="font-semibold text-gray-800 text-lg mb-4">Resumo do agendamento</h3>
              <Row label="Serviço"      value={`${s?.icon} ${s?.nome}`} />
              <Row label="Profissional" value={p?.nome} />
              <Row label="Profissão"    value={p?.profissao} />
              <Row label="Data"         value={form.data} />
              <Row label="Horário"      value={form.hora} />
              <div className="border-t pt-4 flex justify-between items-center">
                <span className="text-gray-600 font-medium">Total:</span>
                <span className="text-rose-500 font-bold text-xl">R$ {s?.preco}</span>
              </div>
            </div>
          );
        })()}

        {/* Nav buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={back}
            disabled={step === 0}
            className="px-6 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-30 transition-colors"
          >
            Voltar
          </button>
          {step < 3 ? (
            <button
              onClick={next}
              disabled={
                (step === 0 && !form.servico) ||
                (step === 1 && !form.profissional) ||
                (step === 2 && (!form.data || !form.hora))
              }
              className="px-6 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white text-sm font-semibold transition-colors"
            >
              Próximo
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              className="px-8 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold transition-colors"
            >
              Confirmar agendamento ✓
            </button>
          )}
        </div>
      </div>
    </ClientLayout>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-50">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-semibold text-gray-800">{value}</span>
    </div>
  );
}
