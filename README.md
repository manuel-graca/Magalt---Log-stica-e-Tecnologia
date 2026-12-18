# MAGALT – Logística e Tecnologia

Plataforma institucional e de solicitação de propostas comerciais da **MAGALT – Logística e Tecnologia** (Luanda, Angola | NIF: `5002663163`).

## Estrutura do Projecto

- `src/components/` — Componentes modulares (`Navbar`, `HeroSection`, `AboutSection`, `ServicesSection`, `AcademySection`, `ContactSection`, `QuoteModal`, `Footer`, `MagaltLogo`)
- `src/pages/` — Composição da SPA institucional (`HomePage.tsx`)
- `src/data/companyData.js` — Repositório centralizado dos textos, serviços, valores e contactos da MAGALT
- `src/services/api.ts` — Cliente HTTP para comunicação com os endpoints REST
- `backend/` — API REST em Python (**FastAPI** + **SQLAlchemy** + **SQLite** + **Pydantic**)
- `server.ts` — Servidor integrado Express + Vite (utilizado para pré-visualização imediata na porta `3000` partilhando a base `backend/magalt.db`)

---

## Como Executar Localmente

### 1. Back-end Python (FastAPI + SQLite)

```bash
cd backend
python -m venv .venv
# Linux/macOS:
source .venv/bin/activate
# Windows (PowerShell):
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

Documentação interactiva automática disponível em `http://localhost:8000/docs`.

### 2. Front-end React (Vite)

Num segundo terminal, na raiz do projecto:

```bash
npm install
# Aponte o front-end para o servidor FastAPI na porta 8000:
VITE_API_URL=http://localhost:8000 npm run dev
```

*(Caso execute `npm run dev` sem `VITE_API_URL`, o servidor integrado `server.ts` na porta `3000` serve o Front-end e os endpoints `/api/*` directamente sobre o mesmo ficheiro `backend/magalt.db`.)*
