import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { setupTestDb, type TestDbHandle } from './helpers/test-db';
import { POST } from '../app/api/chat/route';

let handle: TestDbHandle | null = null;

beforeEach(() => {
  handle = setupTestDb();
});

afterEach(() => {
  if (handle) {
    handle.cleanup();
    handle = null;
  }
  delete process.env.CHAT_DEMO_NO_BACKEND;
  delete process.env.CHAT_DEMO_MODE;
});

describe('chat API demo mode', () => {
  it('returns a canned response without calling the backend', async () => {
    process.env.CHAT_DEMO_NO_BACKEND = '1';

    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: 'demo-session', question: 'What is the meaning of life?' }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.answer).toContain('Demo mode:');
    expect(data.citations).toEqual([]);
    expect(data.pages_used).toEqual([]);
  });
});
