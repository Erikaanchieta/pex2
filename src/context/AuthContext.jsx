import React, { createContext, useContext, useState } from 'react';
import { users } from '../mocks/users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Começa sem usuário logado
  const [user, setUser] = useState(null);

  const login = (email, _senha) => {
    // Mock: aceita qualquer senha
    const found = users.find(u => u.email === email);
    if (found) { setUser(found); return true; }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
