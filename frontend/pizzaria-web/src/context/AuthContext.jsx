import { createContext, useContext, useEffect, useState } from 'react';
import { login as loginRequest, salvarSessao, obterSessao } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    setSession(obterSessao());
  }, []);

  const login = async (email, senha) => {
    const response = await loginRequest(email, senha);
    salvarSessao(response);
    setSession(response);
    return response;
  };

  const logout = () => {
    localStorage.removeItem('pizzaria_sessao');
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
