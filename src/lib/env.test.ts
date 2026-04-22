import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('env', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  it('valide des env vars correctes', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://abc.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOi.valid.token');
    const { env } = await import('./env');
    expect(env.VITE_SUPABASE_URL).toBe('https://abc.supabase.co');
    expect(env.VITE_SUPABASE_ANON_KEY).toBe('eyJhbGciOi.valid.token');
  });

  it('crashe explicitement si VITE_SUPABASE_URL manque', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOi.valid.token');
    await expect(import('./env')).rejects.toThrow(/VITE_SUPABASE_URL/);
  });

  it("crashe si VITE_SUPABASE_URL n'est pas une URL", async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'pas-une-url');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOi.valid.token');
    await expect(import('./env')).rejects.toThrow();
  });

  it('crashe si VITE_SUPABASE_ANON_KEY est trop courte', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://abc.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'court');
    await expect(import('./env')).rejects.toThrow();
  });
});
