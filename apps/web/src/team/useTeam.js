import { useCallback, useEffect, useRef, useState } from 'react';
import { request } from '../shared/api.js';

export function useTeam(token, onExpire) {
  const [result, setResult] = useState(null);
  const reading = useRef(null);

  const refresh = useCallback(async (draft) => {
    reading.current?.abort();
    const controller = new AbortController();
    reading.current = controller;
    setResult(null);

    try {
      const { team } = await request('/heroes/team', { token, signal: controller.signal });
      if (!Array.isArray(team)) throw new Error('A API não retornou uma lista de heróis.');
      if (controller.signal.aborted) return null;
      setResult({ team });
      return team;
    } catch (error) {
      if (controller.signal.aborted) return null;
      if (error.sessionExpired) onExpire(token, draft);
      else setResult({ error: error.message });
      return null;
    }
  }, [token, onExpire]);

  useEffect(() => {
    void refresh();
    return () => reading.current?.abort();
  }, [refresh]);

  return { result, refresh };
}
