// Mock de usuários
export const users = [
  { id: 1, nome: 'Maria Silva',     tipo: 'cliente',       email: 'maria@email.com',   avatar: 'MS' },
  { id: 2, nome: 'Carlos Lima',     tipo: 'cliente',       email: 'carlos@email.com',  avatar: 'CL' },
  { id: 3, nome: 'João Souza',      tipo: 'profissional',  email: 'joao@clinic.com',   profissao: 'Cabeleireiro', avatar: 'JS' },
  { id: 4, nome: 'Ana Paula',       tipo: 'profissional',  email: 'ana@clinic.com',    profissao: 'Manicure',     avatar: 'AP' },
  { id: 5, nome: 'Fernanda Reis',   tipo: 'profissional',  email: 'fer@clinic.com',    profissao: 'Colorista',    avatar: 'FR' },
  { id: 6, nome: 'Eliane Barbieri', tipo: 'admin',         email: 'eliane@clinic.com', avatar: 'EB' },
];

export const currentUser = users[5]; 