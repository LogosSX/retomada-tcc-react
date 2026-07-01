# Sistema de Pizzaria Full Stack por Sprint Scrum

## Visão geral do sistema

O sistema será dividido em três camadas:

- Frontend React: interface usada pelo aluno, cliente ou atendente.
- Backend Spring Boot: recebe requisições, aplica regras de negócio e devolve JSON.
- Banco SQL Server: armazena usuários, produtos, pedidos e itens do pedido.

Fluxo básico:

1. O usuário acessa o frontend no navegador.
2. O frontend envia dados para a API.
3. O backend valida as informações e consulta o banco.
4. A resposta volta em JSON para a tela.

## Sprint Scrum proposta

### Sprint 1: planejamento e base do projeto

Objetivo:

- Definir escopo
- Organizar pastas
- Listar tecnologias
- Escrever a arquitetura do sistema

Entregas:

- README atualizado
- Documento de sprint
- Estrutura inicial do projeto

### Sprint 2: frontend base

Objetivo:

- Criar o projeto com Vite
- Instalar Bootstrap, React Router DOM, Axios e React Hook Form
- Montar `main.jsx`, `App.jsx` e rotas

Entregas:

- Telas iniciais de Login, Cardápio e Pedido
- Serviços de API

Status:

- Entregue em base inicial dentro de `frontend/pizzaria-web`

### Sprint 3: backend base

Objetivo:

- Criar projeto Spring Boot
- Configurar banco e CORS
- Criar entidades, DTOs, services e controllers

Entregas:

- API funcional
- Estrutura com tratamento de erro

Status:

- Entregue em base inicial dentro de `backend/pizzaria-api`

### Sprint 4: autenticação e pedidos

Objetivo:

- Implementar login
- Proteger endpoints
- Criar fluxo de pedido e itens

Entregas:

- Autenticação com senha criptografada
- Pedido calculado e persistido

### Sprint 5: integração e testes

Objetivo:

- Integrar frontend e backend
- Testar telas e rotas
- Validar banco e erros comuns

Entregas:

- Fluxo completo funcionando
- Checklist final de entrega

## Estrutura sugerida de pastas

```text
retomada-tcc-react/
├─ frontend/
│  └─ pizzaria-web/
├─ backend/
│  └─ pizzaria-api/
├─ database/
│  └─ scripts/
├─ docs/
└─ README.md
```

## Conceitos rápidos

### Conceito:
Scrum
### Explicação curta:
É uma forma de organizar o trabalho em entregas curtas chamadas sprints.
### Exemplo no projeto da pizzaria:
Cada sprint entrega uma parte do sistema, como telas, API ou banco.
### Erro comum:
Tentar fazer tudo de uma vez.
### Como corrigir:
Dividir o projeto em etapas menores e validáveis.

### Conceito:
API REST
### Explicação curta:
É uma forma de um sistema conversar com outro por meio de requisições HTTP.
### Exemplo no projeto da pizzaria:
O frontend envia um pedido para o backend em JSON.
### Erro comum:
Misturar regra de negócio com interface.
### Como corrigir:
Deixar a interface no React e a lógica no Spring Boot.

## Próximo passo

Após esta sprint de organização, a próxima entrega deve ser a base do frontend com Vite e as primeiras telas.

Na prática, essa base já foi criada. A Sprint 3 deve começar pela estrutura do backend Spring Boot.

Na prática, a base funcional do frontend e do backend já foi criada para demonstração.

## Entregáveis atuais

1. Estrutura final de pastas
2. Código base do frontend
3. Código base do backend
4. Script SQL inicial
5. Checklist de validação em evolução
6. Sugestão de melhorias para apresentação
7. Lista de erros comuns e soluções

## Checklist final de entrega

- [x] Frontend com rotas principais
- [x] Backend com controllers, services e CORS
- [x] Login com serviço de autenticação base
- [x] Cardápio consumindo API
- [x] Pedido com total e confirmação
- [x] Script SQL com banco e tabelas
- [ ] Execução local validada com `npm` e `mvn`
- [ ] Autenticação JWT completa
- [ ] Persistência real de pedido e itens

## Sugestões de melhoria

1. Trocar o login de demonstração por JWT completo.
2. Persistir `Pedido` e `ItemPedido` de forma real no banco.
3. Criar painel administrativo para produtos e pedidos.
4. Adicionar filtros de sabor, tamanho e promoção.
5. Registrar status do pedido em tempo real.
