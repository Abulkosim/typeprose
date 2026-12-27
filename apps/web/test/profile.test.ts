import { afterEach, expect, it, vi } from 'vitest';

import {
  clearProfileId,
  ensureProfileId,
  getStoredProfileId,
  setProfileId,
} from '../src/lib/profile';

const ID = '11111111-1111-4111-8111-111111111111';

afterEach(() => {
  clearProfileId();
  vi.unstubAllGlobals();
});

it('keeps one profile for results and stats when storage rejects writes', async () => {
  vi.stubGlobal('localStorage', {
    getItem: () => null,
    setItem: () => {
      throw new Error('quota exceeded');
    },
    removeItem: () => undefined,
  });
  const create = vi.fn(async () => Response.json({ id: ID }));
  vi.stubGlobal('fetch', create);
  await ensureProfileId();
  await ensureProfileId();
  expect(create).toHaveBeenCalledTimes(1);
  expect(getStoredProfileId()).toBe(ID);
  setProfileId('claimed');
  expect(await ensureProfileId()).toBe('claimed');
  clearProfileId();
  expect(getStoredProfileId()).toBeNull();
});

it('does not overwrite a claimed profile when an earlier create finishes', async () => {
  const storage = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  });
  vi.stubGlobal('fetch', async () => Response.json({ id: ID }));
  const pending = ensureProfileId();
  setProfileId('claimed');
  await pending;
  expect(getStoredProfileId()).toBe('claimed');
});
