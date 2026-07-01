import api from './api';

export async function login(email, senha) {
  const response = await api.post('/auth/login', { email, senha });
  return response.data;
}

export function salvarSessao(dadosLogin) {
  localStorage.setItem('pizzaria_sessao', JSON.stringify(dadosLogin));
}

export function obterSessao() {
  const valor = localStorage.getItem('pizzaria_sessao');
  return valor ? JSON.parse(valor) : null;
}
