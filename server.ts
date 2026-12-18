/**
 * Servidor integrado Express + Vite para o ambiente de execução na porta 3000.
 * Implementa o mesmo contrato REST da API Python FastAPI (/api/health, /api/contact,
 * /api/careers/apply, /api/leads, /api/careers, /api/admin/*) com persistência SQLite
 * em backend/magalt.db e controlos defensivos contra ataques comuns.
 */

import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const ENV_ADMIN_API_KEY = (process.env.ADMIN_API_KEY || '').trim();
const SESSION_SIGNING_SECRET =
  (process.env.SESSION_SECRET || '').trim() ||
  crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 horas

// Garante a existência da pasta backend/ e inicializa o ficheiro SQLite partilhado
const backendDir = path.resolve(process.cwd(), 'backend');
if (!fs.existsSync(backendDir)) {
  fs.mkdirSync(backendDir, { recursive: true });
}
const dbPath = path.join(backendDir, 'magalt.db');
const db = new DatabaseSync(dbPath);

// Cria as tabelas 'leads', 'career_applications' e 'admin_credentials'
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    protocolo VARCHAR(32) NOT NULL UNIQUE,
    area_interesse VARCHAR(80) NOT NULL,
    servico_especifico VARCHAR(140) NOT NULL,
    nome_completo VARCHAR(120) NOT NULL,
    empresa VARCHAR(140) DEFAULT '',
    telefone VARCHAR(40) NOT NULL,
    email VARCHAR(140) NOT NULL,
    descricao TEXT NOT NULL,
    origem VARCHAR(60) NOT NULL DEFAULT 'website_magalt',
    estado VARCHAR(40) NOT NULL DEFAULT 'pendente',
    criado_em DATETIME NOT NULL
  );
  CREATE INDEX IF NOT EXISTS ix_leads_protocolo ON leads (protocolo);
  CREATE INDEX IF NOT EXISTS ix_leads_email ON leads (email);

  CREATE TABLE IF NOT EXISTS career_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    protocolo VARCHAR(32) NOT NULL UNIQUE,
    tipo_candidatura VARCHAR(60) NOT NULL,
    vaga_area VARCHAR(140) NOT NULL,
    nome_completo VARCHAR(120) NOT NULL,
    telefone VARCHAR(40) NOT NULL,
    email VARCHAR(140) NOT NULL,
    nivel_academico VARCHAR(120) NOT NULL,
    experiencia VARCHAR(120) NOT NULL,
    portfolio_cv_url VARCHAR(260) DEFAULT '',
    mensagem TEXT NOT NULL,
    estado VARCHAR(40) NOT NULL DEFAULT 'recebida',
    criado_em DATETIME NOT NULL
  );
  CREATE INDEX IF NOT EXISTS ix_careers_protocolo ON career_applications (protocolo);
  CREATE INDEX IF NOT EXISTS ix_careers_email ON career_applications (email);

  CREATE TABLE IF NOT EXISTS admin_credentials (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    salt VARCHAR(64) NOT NULL,
    password_hash VARCHAR(128) NOT NULL,
    created_at DATETIME NOT NULL
  );
`);

const AREAS_VALIDAS = new Set([
  'Serviços Logísticos',
  'Tecnologia da Informação',
  'Academia Profissional',
  'Produtos Comerciais',
]);

const TIPOS_CANDIDATURA_VALIDOS = new Set([
  'Emprego',
  'Estágio Profissional',
  'Estágio Curricular',
]);

interface ContactPayload {
  area_interesse?: unknown;
  servico_especifico?: unknown;
  nome_completo?: unknown;
  empresa?: unknown;
  telefone?: unknown;
  email?: unknown;
  descricao?: unknown;
}

interface CareerPayload {
  tipo_candidatura?: unknown;
  vaga_area?: unknown;
  nome_completo?: unknown;
  telefone?: unknown;
  email?: unknown;
  nivel_academico?: unknown;
  experiencia?: unknown;
  portfolio_cv_url?: unknown;
  mensagem?: unknown;
}

interface AdminAuthRow {
  salt: string;
  password_hash: string;
}

function sanitizarTexto(valor: unknown): string {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim();
}

function validarUrlHttpSegura(urlTexto: string): boolean {
  if (!urlTexto) return true;
  if (urlTexto.length > 260) return false;
  try {
    const parsed = new URL(urlTexto);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      Boolean(parsed.hostname)
    );
  } catch {
    return false;
  }
}

function validarContacto(body: ContactPayload): string | null {
  const area = sanitizarTexto(body.area_interesse);
  const servico = sanitizarTexto(body.servico_especifico);
  const nome = sanitizarTexto(body.nome_completo);
  const empresa = sanitizarTexto(body.empresa);
  const telefone = sanitizarTexto(body.telefone);
  const email = sanitizarTexto(body.email);
  const descricao = sanitizarTexto(body.descricao);

  if (!AREAS_VALIDAS.has(area)) {
    return 'Seleccione uma área de interesse válida.';
  }
  if (servico.length < 2 || servico.length > 140) {
    return 'Seleccione o serviço, produto ou programa específico.';
  }
  if (nome.length < 3 || nome.length > 120) {
    return 'Indique o seu nome completo (mínimo de 3 caracteres).';
  }
  if (empresa.length > 140) {
    return 'O nome da empresa não deve ultrapassar 140 caracteres.';
  }
  const telLimpo = telefone.replace(/[\s\-()]/g, '');
  if (!/^\+?[0-9]{8,15}$/.test(telLimpo)) {
    return 'Indique um número de telefone ou WhatsApp válido (ex: +244 972 308 005).';
  }
  if (email.length > 140 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Indique um endereço de e-mail válido.';
  }
  if (descricao.length < 10 || descricao.length > 2000) {
    return 'Descreva a sua necessidade com pelo menos 10 caracteres.';
  }
  return null;
}

function validarCandidatura(body: CareerPayload): string | null {
  const tipo = sanitizarTexto(body.tipo_candidatura);
  const vaga = sanitizarTexto(body.vaga_area);
  const nome = sanitizarTexto(body.nome_completo);
  const telefone = sanitizarTexto(body.telefone);
  const email = sanitizarTexto(body.email);
  const nivel = sanitizarTexto(body.nivel_academico);
  const experiencia = sanitizarTexto(body.experiencia);
  const portfolioUrl = sanitizarTexto(body.portfolio_cv_url);
  const mensagem = sanitizarTexto(body.mensagem);

  if (!TIPOS_CANDIDATURA_VALIDOS.has(tipo)) {
    return 'Seleccione um tipo de candidatura válido (Emprego ou Estágio).';
  }
  if (vaga.length < 2 || vaga.length > 140) {
    return 'Seleccione a vaga ou área pretendida.';
  }
  if (nome.length < 3 || nome.length > 120) {
    return 'Indique o seu nome completo (mínimo de 3 caracteres).';
  }
  const telLimpo = telefone.replace(/[\s\-()]/g, '');
  if (!/^\+?[0-9]{8,15}$/.test(telLimpo)) {
    return 'Indique um número de telefone ou WhatsApp válido (ex: +244 972 308 005).';
  }
  if (email.length > 140 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Indique um endereço de e-mail válido.';
  }
  if (nivel.length < 2 || nivel.length > 120) {
    return 'Indique a sua formação ou nível académico.';
  }
  if (experiencia.length < 1 || experiencia.length > 120) {
    return 'Indique o seu nível de experiência.';
  }
  if (!validarUrlHttpSegura(portfolioUrl)) {
    return 'O link do CV ou portfólio deve começar por https:// ou http://.';
  }
  if (mensagem.length < 15 || mensagem.length > 2500) {
    return 'Apresente brevemente o seu perfil e motivação (mínimo de 15 caracteres).';
  }
  return null;
}

// --- Gestão segura de credenciais administrativas e sessões Bearer ---

function obterCredencialGuardada(): AdminAuthRow | undefined {
  return db
    .prepare('SELECT salt, password_hash FROM admin_credentials WHERE id = 1')
    .get() as AdminAuthRow | undefined;
}

function hashPasscodeScrypt(passcode: string, saltHex: string): Buffer {
  return crypto.scryptSync(passcode, saltHex, 64);
}

function compararTextoConstante(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verificarSegredoAdmin(candidato: string): boolean {
  const segredo = candidato.trim();
  if (!segredo) return false;

  // Variável de ambiente configurada pelo servidor tem precedência absoluta
  if (ENV_ADMIN_API_KEY) {
    return compararTextoConstante(segredo, ENV_ADMIN_API_KEY);
  }

  const credencial = obterCredencialGuardada();
  if (!credencial) return false;

  const derivado = hashPasscodeScrypt(segredo, credencial.salt);
  const esperado = Buffer.from(credencial.password_hash, 'hex');
  if (derivado.length !== esperado.length) return false;
  return crypto.timingSafeEqual(derivado, esperado);
}

function emitirTokenSessaoAdmin(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const assinatura = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${assinatura}`;
}

function validarTokenSessaoAdmin(token: string): boolean {
  const partes = token.split('.');
  if (partes.length !== 2) return false;
  const [payload, assinatura] = partes;
  const assinaturaEsperada = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');

  if (!compararTextoConstante(assinatura, assinaturaEsperada)) {
    return false;
  }

  try {
    const dados = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return (
      dados.role === 'admin' &&
      typeof dados.exp === 'number' &&
      dados.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function validarAcessoAdmin(req: Request): boolean {
  const authHeader = req.header('Authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (validarTokenSessaoAdmin(token)) {
      return true;
    }
  }
  const apiKeyHeader = req.header('X-API-Key') || '';
  return verificarSegredoAdmin(apiKeyHeader);
}

// --- Limitador de taxa em memória (anti-brute-force e anti-spam) ---

interface RateBucket {
  count: number;
  resetAt: number;
}

function criarRateLimiter(maxRequests: number, windowMs: number, message: string) {
  const buckets = new Map<string, RateBucket>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const agora = Date.now();
    const existente = buckets.get(ip);

    if (!existente || agora > existente.resetAt) {
      buckets.set(ip, { count: 1, resetAt: agora + windowMs });
      if (buckets.size > 2000) {
        for (const [key, bucket] of buckets.entries()) {
          if (agora > bucket.resetAt) buckets.delete(key);
        }
      }
      next();
      return;
    }

    if (existente.count >= maxRequests) {
      res.status(429).json({ detail: message });
      return;
    }

    existente.count += 1;
    next();
  };
}

const formRateLimiter = criarRateLimiter(
  15,
  10 * 60 * 1000,
  'Limite temporário de submissões atingido. Aguarde alguns minutos e tente novamente.'
);

const adminRateLimiter = criarRateLimiter(
  20,
  15 * 60 * 1000,
  'Demasiadas tentativas de autenticação administrativa. Aguarde alguns minutos.'
);

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '256kb' }));

  // Cabeçalhos defensivos globais (compatíveis com pré-visualização em iframe)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader(
      'Content-Security-Policy',
      "base-uri 'self'; object-src 'none'; img-src 'self' data: blob:; font-src 'self' https://fonts.gstatic.com data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; connect-src 'self' ws: wss:"
    );
    next();
  });

  // Evita armazenamento em cache de dados sensíveis ou sessões administrativas
  app.use(['/api/leads', '/api/careers', '/api/admin'], (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    next();
  });

  // Endpoint de verificação de estado do servidor
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      servico: 'MAGALT API',
      versao: '1.2.0',
      timestamp: new Date().toISOString(),
    });
  });

  // Estado da configuração administrativa (env vs. primeiro registo vs. configurada)
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    if (ENV_ADMIN_API_KEY) {
      res.json({ mode: 'env' });
      return;
    }
    const credencial = obterCredencialGuardada();
    res.json({ mode: credencial ? 'claimed' : 'unclaimed' });
  });

  // Arranque único: permite definir a palavra-passe administrativa se ainda não existir
  app.post('/api/admin/setup', adminRateLimiter, (req: Request, res: Response) => {
    if (ENV_ADMIN_API_KEY || obterCredencialGuardada()) {
      res.status(403).json({
        detail: 'A credencial administrativa já foi configurada no servidor.',
      });
      return;
    }

    const passcode = sanitizarTexto((req.body || {}).passcode);
    if (passcode.length < 10 || passcode.length > 128) {
      res.status(422).json({
        detail: 'Defina uma chave administrativa com pelo menos 10 caracteres.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscodeScrypt(passcode, salt).toString('hex');

    try {
      db.prepare(
        'INSERT INTO admin_credentials (id, salt, password_hash, created_at) VALUES (1, ?, ?, ?)'
      ).run(salt, hash, new Date().toISOString());
    } catch {
      res.status(409).json({
        detail: 'A credencial administrativa já se encontra registada.',
      });
      return;
    }

    res.status(201).json({
      token: emitirTokenSessaoAdmin(),
    });
  });

  // Autenticação administrativa devolvendo token Bearer em memória
  app.post('/api/admin/login', adminRateLimiter, (req: Request, res: Response) => {
    if (!ENV_ADMIN_API_KEY && !obterCredencialGuardada()) {
      res.status(409).json({
        detail: 'Configure primeiro a chave administrativa inicial.',
      });
      return;
    }

    const passcode = sanitizarTexto((req.body || {}).passcode);
    if (!verificarSegredoAdmin(passcode)) {
      res.status(401).json({
        detail: 'Chave de API ou palavra-passe administrativa inválida.',
      });
      return;
    }

    res.json({
      token: emitirTokenSessaoAdmin(),
    });
  });

  // Endpoint para recepção e gravação de cotações, produtos comerciais, contactos e pré-inscrições
  app.post('/api/contact', formRateLimiter, (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactPayload;
    const erro = validarContacto(body);
    if (erro) {
      res.status(422).json({ detail: erro });
      return;
    }

    const agora = new Date();
    const yy = String(agora.getUTCFullYear()).slice(-2);
    const mm = String(agora.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(agora.getUTCDate()).padStart(2, '0');
    const sufixo = crypto.randomBytes(2).toString('hex').toUpperCase();
    const protocolo = `MGL-${yy}${mm}${dd}-${sufixo}`;
    const criadoEm = agora.toISOString();

    const stmt = db.prepare(`
      INSERT INTO leads (
        protocolo, area_interesse, servico_especifico, nome_completo,
        empresa, telefone, email, descricao, origem, estado, criado_em
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const resultado = stmt.run(
      protocolo,
      sanitizarTexto(body.area_interesse),
      sanitizarTexto(body.servico_especifico),
      sanitizarTexto(body.nome_completo),
      sanitizarTexto(body.empresa),
      sanitizarTexto(body.telefone),
      sanitizarTexto(body.email).toLowerCase(),
      sanitizarTexto(body.descricao),
      'website_magalt',
      'pendente',
      criadoEm
    );

    res.status(201).json({
      sucesso: true,
      mensagem:
        'Solicitação registada com sucesso. A nossa equipa comercial responderá brevemente.',
      protocolo,
      id: Number(resultado.lastInsertRowid),
      criado_em: criadoEm,
    });
  });

  // Endpoint para recepção e gravação de candidaturas a emprego e vagas de estágio
  app.post('/api/careers/apply', formRateLimiter, (req: Request, res: Response) => {
    const body = (req.body || {}) as CareerPayload;
    const erro = validarCandidatura(body);
    if (erro) {
      res.status(422).json({ detail: erro });
      return;
    }

    const agora = new Date();
    const yy = String(agora.getUTCFullYear()).slice(-2);
    const mm = String(agora.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(agora.getUTCDate()).padStart(2, '0');
    const sufixo = crypto.randomBytes(2).toString('hex').toUpperCase();
    const protocolo = `MGL-RH-${yy}${mm}${dd}-${sufixo}`;
    const criadoEm = agora.toISOString();

    const stmt = db.prepare(`
      INSERT INTO career_applications (
        protocolo, tipo_candidatura, vaga_area, nome_completo,
        telefone, email, nivel_academico, experiencia,
        portfolio_cv_url, mensagem, estado, criado_em
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const resultado = stmt.run(
      protocolo,
      sanitizarTexto(body.tipo_candidatura),
      sanitizarTexto(body.vaga_area),
      sanitizarTexto(body.nome_completo),
      sanitizarTexto(body.telefone),
      sanitizarTexto(body.email).toLowerCase(),
      sanitizarTexto(body.nivel_academico),
      sanitizarTexto(body.experiencia),
      sanitizarTexto(body.portfolio_cv_url),
      sanitizarTexto(body.mensagem),
      'recebida',
      criadoEm
    );

    res.status(201).json({
      sucesso: true,
      mensagem:
        'Candidatura registada com sucesso na equipa de Capital Humano da MAGALT.',
      protocolo,
      id: Number(resultado.lastInsertRowid),
      criado_em: criadoEm,
    });
  });

  // Endpoint protegido por Bearer token ou X-API-Key para consulta das solicitações recebidas
  app.get('/api/leads', adminRateLimiter, (req: Request, res: Response) => {
    if (!validarAcessoAdmin(req)) {
      res.status(401).json({
        detail: 'Credencial administrativa inválida ou sem autorização.',
      });
      return;
    }

    const limitParam = Number(req.query.limit || 50);
    const limit = Number.isFinite(limitParam)
      ? Math.max(1, Math.min(limitParam, 200))
      : 50;

    const leads = db
      .prepare('SELECT * FROM leads ORDER BY id DESC LIMIT ?')
      .all(limit);

    res.json(leads);
  });

  // Endpoint protegido por Bearer token ou X-API-Key para consulta de candidaturas de emprego e estágio
  app.get('/api/careers', adminRateLimiter, (req: Request, res: Response) => {
    if (!validarAcessoAdmin(req)) {
      res.status(401).json({
        detail: 'Credencial administrativa inválida ou sem autorização.',
      });
      return;
    }

    const limitParam = Number(req.query.limit || 50);
    const limit = Number.isFinite(limitParam)
      ? Math.max(1, Math.min(limitParam, 200))
      : 50;

    const applications = db
      .prepare('SELECT * FROM career_applications ORDER BY id DESC LIMIT ?')
      .all(limit);

    res.json(applications);
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor MAGALT disponível em http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Erro ao iniciar o servidor MAGALT:', err);
  process.exit(1);
});
