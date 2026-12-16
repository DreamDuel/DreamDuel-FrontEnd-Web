import { readStorage, writeStorage } from './storage';

const SESSION_KEY = 'guest_session_id';

let memorySessionId: string | null = null;

/** Devuelve el ID de sesión anónima del navegador (identifica el dispositivo), creándolo si no existe */
export function getSessionId(): string {
  const stored = readStorage(localStorage, SESSION_KEY) ?? memorySessionId;
  if (stored) return stored;

  const sessionId = crypto.randomUUID();
  memorySessionId = sessionId;
  writeStorage(localStorage, SESSION_KEY, sessionId);
  return sessionId;
}
