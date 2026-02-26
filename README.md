# 💅 Eliane Barbieri Beauty Clinic — Sistema de Agendamento

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=for-the-badge&logo=tailwindcss)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?style=for-the-badge&logo=reactrouter)

> Sistema web de agendamento desenvolvido como projeto de extensão universitária para a clínica de beleza **Eliane Barbieri Beauty Clinic**. Permite que clientes agendem serviços online e que administradores gerenciem toda a operação do salão por meio de um painel dedicado.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Como Rodar](#-como-rodar)
- [Usuários de Demo](#-usuários-de-demo)
- [Rotas da Aplicação](#-rotas-da-aplicação)
- [Screenshots](#-screenshots)
- [Próximos Passos](#-próximos-passos)
- [Autores](#-autores)

---

## 📖 Sobre o Projeto

Antes deste sistema, todos os agendamentos da clínica eram feitos via WhatsApp ou "boca a boca", anotados em agenda de papel. Isso causava:

- ❌ Agendamentos duplicados no mesmo horário
- ❌ Dificuldade para encontrar horários vagos
- ❌ Perda de tempo dos profissionais
- ❌ Alta taxa de não comparecimento por falta de lembretes

Este sistema resolve todos esses problemas centralizando e automatizando a gestão da agenda.

---

## ✨ Funcionalidades

### 👩 Área do Cliente
- [x] Landing page com apresentação dos serviços
- [x] Fluxo de agendamento em 4 etapas (serviço → profissional → data/hora → confirmação)
- [x] Login e cadastro
- [x] Visualização de agendamentos

### 🛠️ Painel Administrativo
- [x] Dashboard com estatísticas (agendamentos, clientes, faturamento, profissionais)
- [x] Gestão completa da agenda (confirmar, cancelar, reagendar)
- [x] Cadastro e gestão de clientes
- [x] Cadastro e gestão de serviços (nome, preço, duração)
- [x] Cadastro e gestão de profissionais
- [x] Interface totalmente responsiva (mobile + desktop)

### 🔔 UX & Notificações
- [x] Toasts de feedback em todas as ações (Sonner)
- [x] Ícones contextuais em toda a interface (React Icons)
- [x] Sidebar com drawer responsivo no mobile
- [x] Proteção de rotas por perfil (cliente / admin)

---

## 🚀 Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| [React](https://react.dev/) | 18 | Framework principal |
| [Vite](https://vitejs.dev/) | 5 | Bundler e dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Estilização |
| [React Router DOM](https://reactrouter.com/) | 6 | Navegação e rotas |
| [React Icons](https://react-icons.github.io/react-icons/) | 5 | Ícones |
| [Sonner](https://sonner.emilkowal.ski/) | 1 | Toasts de notificação |

---

## 📁 Estrutura de Pastas

```
beauty-clinic/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header responsivo (cliente e admin)
│   │   └── Sidebar.jsx         # Sidebar do painel admin
│   │
│   ├── context/
│   │   └── AuthContext.jsx     # Contexto global de autenticação
│   │
│   ├── layouts/
│   │   ├── ClientLayout.jsx    # Layout para páginas do cliente
│   │   └── MainLayout.jsx      # Layout para o painel admin (com drawer mobile)
│   │
│   ├── mocks/
│   │   ├── appointments.js     # Mock de agendamentos
│   │   ├── clients.js          # Mock de clientes
│   │   ├── professionals.js    # Mock de profissionais
│   │   └── services.js         # Mock de serviços
│   │
│   ├── pages/
│   │   ├── Home.jsx            # Landing page da clínica
│   │   ├── Login.jsx           # Tela de login
│   │   ├── Schedule.jsx        # Fluxo de agendamento (4 etapas)
│   │   └── admin/
│   │       ├── Dashboard.jsx           # Painel com métricas gerais
│   │       ├── AdminSchedule.jsx       # Gestão da agenda
│   │       ├── AdminClients.jsx        # Gestão de clientes
│   │       ├── AdminServices.jsx       # Gestão de serviços
│   │       └── AdminProfessionals.jsx  # Gestão de profissionais
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx       # Definição de todas as rotas
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ⚙️ Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- [npm](https://www.npmjs.com/) v9 ou superior

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/beauty-clinic.git

# 2. Acesse a pasta do projeto
cd beauty-clinic

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

---

## 👤 Usuários de Demo

Como o projeto ainda utiliza **mock de dados**, use as credenciais abaixo para testar:

| Perfil | E-mail | Senha | Acesso |
|---|---|---|---|
| **Admin** | `eliane@clinic.com` | `123456` | Painel completo `/admin` |
| **Cliente** | `maria@email.com` | `123456` | Área do cliente `/` |

---

## 🗺️ Rotas da Aplicação

### Área Pública / Cliente

| Rota | Página | Descrição |
|---|---|---|
| `/` | Home | Landing page da clínica |
| `/login` | Login | Autenticação |
| `/schedule` | Schedule | Fluxo de agendamento em 4 etapas |

### Painel Administrativo (protegido)

| Rota | Página | Descrição |
|---|---|---|
| `/admin` | Dashboard | Visão geral e métricas |
| `/admin/schedule` | AdminSchedule | Gerenciar todos os agendamentos |
| `/admin/clients` | AdminClients | Gerenciar clientes |
| `/admin/services` | AdminServices | Gerenciar serviços |
| `/admin/professionals` | AdminProfessionals | Gerenciar profissionais |

---

## 📸 Screenshots
<img width="1281" height="947" alt="image" src="https://github.com/user-attachments/assets/bb69b48f-1117-4a25-b9ca-171427266e6b" />
<img width="1183" height="816" alt="image" src="https://github.com/user-attachments/assets/3076cc23-0e89-4ab1-a17f-4e6612cdf74e" />
<img width="1892" height="853" alt="image" src="https://github.com/user-attachments/assets/5da87c55-0e0f-4c97-828a-366f14423051" />
<img width="1884" height="718" alt="image" src="https://github.com/user-attachments/assets/6f78229b-0001-4014-9209-7e22332269cf" />
<img width="1909" height="490" alt="image" src="https://github.com/user-attachments/assets/d6df9d8a-63ae-4737-a9c6-b4b43297600a" />
<img width="1876" height="798" alt="image" src="https://github.com/user-attachments/assets/a3a9304b-208e-48dc-817e-9cf4255d00e4" />
<img width="1902" height="668" alt="image" src="https://github.com/user-attachments/assets/adbe8d5f-1daf-4bea-9218-aaf8b15695f7" />


---

## 🔮 Próximos Passos

- [ ] Integração com banco de dados real 
- [ ] Autenticação real com JWT
- [ ] Envio de lembretes por e-mail / WhatsApp
- [ ] Relatórios de faturamento para o(a) dono(a) do salão
- [ ] Integração com sistema de pagamento

---

## 🎓 Contexto Acadêmico

Este projeto foi desenvolvido como **Projeto de Extensão Universitária**, com o objetivo de aplicar conhecimentos de desenvolvimento web na solução de um problema real de uma empresa local, contribuindo para a comunidade e para o aprendizado prático dos desenvolvedores.

---
