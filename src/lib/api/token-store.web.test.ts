import { Platform } from 'react-native';

import { tokenStore } from './token-store';

const originalOS = Platform.OS;
const stored = new Map<string, string>();

function fakeLocalStorage(): Storage {
  return {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => {
      stored.set(key, String(value));
    },
    removeItem: (key: string) => {
      stored.delete(key);
    },
  } as Storage;
}

function setPlatform(os: typeof Platform.OS) {
  Object.defineProperty(Platform, 'OS', { value: os, configurable: true });
}

describe('tokenStore on web', () => {
  beforeEach(() => {
    stored.clear();
    setPlatform('web');
    Object.defineProperty(globalThis, 'localStorage', {
      value: fakeLocalStorage(),
      configurable: true,
    });
  });

  afterEach(() => {
    setPlatform(originalOS);
    Reflect.deleteProperty(globalThis, 'localStorage');
  });

  it('ffound01_persists_the_token_in_local_storage_on_web', async () => {
    await tokenStore.set('token-123');

    expect(stored.get('auth_token')).toBe('token-123');
    await expect(tokenStore.get()).resolves.toBe('token-123');

    await tokenStore.clear();

    await expect(tokenStore.get()).resolves.toBeNull();
  });

  it('ffound01_treats_blocked_web_storage_as_logged_out', async () => {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('blocked');
      },
    });

    await expect(tokenStore.get()).resolves.toBeNull();
    await expect(tokenStore.set('token-123')).resolves.toBeUndefined();
    await expect(tokenStore.clear()).resolves.toBeUndefined();
  });
});
