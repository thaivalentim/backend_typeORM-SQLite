const apiBase = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export async function request(path, { method = 'GET', body, token, signal } = {}) {
  const timeout = AbortSignal.timeout(15000);
  let response;

  try {
    response = await fetch(`${apiBase}${path}`, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
  } catch {
    throw new Error('Não foi possível conectar à API. Tente novamente.');
  }

  if (token && (response.status === 401 || response.status === 403)) {
    throw Object.assign(new Error('Sua sessão terminou. Entre novamente.'), { sessionExpired: true });
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    const message = response.status < 500 && data?.error
      ? data.error
      : 'Não foi possível completar a operação. Tente novamente.';
    throw Object.assign(new Error(message), { status: response.status });
  }
  return data;
}
