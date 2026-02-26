// Mock de agendamentos
export const appointments = [
  { id: 1, clienteId: 1, profissionalId: 3, servicoId: 1, data: '2026-02-27', hora: '09:00', status: 'confirmado' },
  { id: 2, clienteId: 2, profissionalId: 4, servicoId: 3, data: '2026-02-27', hora: '10:00', status: 'confirmado' },
  { id: 3, clienteId: 1, profissionalId: 5, servicoId: 2, data: '2026-02-27', hora: '11:30', status: 'pendente'   },
  { id: 4, clienteId: 2, profissionalId: 3, servicoId: 6, data: '2026-02-28', hora: '14:00', status: 'confirmado' },
  { id: 5, clienteId: 1, profissionalId: 4, servicoId: 4, data: '2026-03-01', hora: '15:00', status: 'cancelado'  },
];

export const horariosDisponiveis = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30'];