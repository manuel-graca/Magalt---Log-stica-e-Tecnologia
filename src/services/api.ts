/**
 * Camada de comunicação HTTP com o Back-end (FastAPI Python ou servidor Express local).
 * Utiliza VITE_API_URL se configurado (ex: http://localhost:8000) ou caminhos relativos /api/*.
 */

import type {
  CareerApplicationPayload,
  CareerApplicationRecord,
  CareerApplicationResponse,
  ContactRequestPayload,
  ContactResponsePayload,
  LeadRecord,
} from '../types/magalt';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function buildUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

export interface AdminStatusResponse {
  mode: 'env' | 'claimed' | 'unclaimed';
}

export async function checkApiHealth(): Promise<{ status: string; servico: string }> {
  const response = await fetch(buildUrl('/api/health'));
  if (!response.ok) {
    throw new Error('Serviço temporariamente indisponível.');
  }
  return response.json();
}

export async function getAdminStatus(): Promise<AdminStatusResponse> {
  const response = await fetch(buildUrl('/api/admin/status'));
  if (!response.ok) {
    throw new Error('Não foi possível verificar o estado de acesso.');
  }
  return response.json();
}

export async function setupAdminPasscode(passcode: string): Promise<{ token: string }> {
  const response = await fetch(buildUrl('/api/admin/setup'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ passcode }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data.detail === 'string'
        ? data.detail
        : 'Não foi possível registar a chave administrativa.'
    );
  }
  return data as { token: string };
}

export async function loginAdmin(passcode: string): Promise<{ token: string }> {
  const response = await fetch(buildUrl('/api/admin/login'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ passcode }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data.detail === 'string'
        ? data.detail
        : 'Credencial administrativa inválida.'
    );
  }
  return data as { token: string };
}

export async function submitContactRequest(
  payload: ContactRequestPayload
): Promise<ContactResponsePayload> {
  const response = await fetch(buildUrl('/api/contact'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail =
      typeof data.detail === 'string'
        ? data.detail
        : Array.isArray(data.detail) && data.detail[0]?.msg
          ? data.detail[0].msg
          : 'Não foi possível registar a solicitação. Verifique os dados inseridos.';
    throw new Error(detail);
  }

  return data as ContactResponsePayload;
}

export async function fetchLeads(authTokenOrKey: string): Promise<LeadRecord[]> {
  const headers: Record<string, string> = authTokenOrKey.includes('.')
    ? { Authorization: `Bearer ${authTokenOrKey.trim()}` }
    : { 'X-API-Key': authTokenOrKey.trim() };

  const response = await fetch(buildUrl('/api/leads'), {
    method: 'GET',
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail =
      typeof data.detail === 'string'
        ? data.detail
        : 'Chave de acesso inválida ou erro ao consultar registos.';
    throw new Error(detail);
  }

  return data as LeadRecord[];
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<CareerApplicationResponse> {
  const response = await fetch(buildUrl('/api/careers/apply'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail =
      typeof data.detail === 'string'
        ? data.detail
        : Array.isArray(data.detail) && data.detail[0]?.msg
          ? data.detail[0].msg
          : 'Não foi possível submeter a candidatura. Verifique os dados inseridos.';
    throw new Error(detail);
  }

  return data as CareerApplicationResponse;
}

export async function fetchCareerApplications(
  authTokenOrKey: string
): Promise<CareerApplicationRecord[]> {
  const headers: Record<string, string> = authTokenOrKey.includes('.')
    ? { Authorization: `Bearer ${authTokenOrKey.trim()}` }
    : { 'X-API-Key': authTokenOrKey.trim() };

  const response = await fetch(buildUrl('/api/careers'), {
    method: 'GET',
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail =
      typeof data.detail === 'string'
        ? data.detail
        : 'Chave de acesso inválida ou erro ao consultar candidaturas.';
    throw new Error(detail);
  }

  return data as CareerApplicationRecord[];
}
