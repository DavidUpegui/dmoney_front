import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { TokenStore } from '@/types';

const TOKEN_KEY = 'auth_token';

/**
 * `expo-secure-store` has no web implementation: its platform module resolves
 * to an empty object, so every call throws. The browser keeps the token in
 * `localStorage` instead, behind the same `tokenStore` interface.
 */
function webStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

const nativeStore: TokenStore = {
  async get() {
    try {
      return await SecureStore.getItemAsync(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  async set(token) {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  },
  async clear() {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};

/**
 * Writes are best-effort: when the browser blocks storage (private mode,
 * quota) the session stays usable for the current page and simply does not
 * survive a reload, instead of turning a valid login into an error.
 */
const webStore: TokenStore = {
  async get() {
    try {
      return webStorage()?.getItem(TOKEN_KEY) ?? null;
    } catch {
      return null;
    }
  },
  async set(token) {
    try {
      webStorage()?.setItem(TOKEN_KEY, token);
    } catch {
      // Storage unreachable: keep the in-memory session only.
    }
  },
  async clear() {
    try {
      webStorage()?.removeItem(TOKEN_KEY);
    } catch {
      // Storage unreachable: nothing to clear.
    }
  },
};

export const tokenStore: TokenStore = {
  get: () => (Platform.OS === 'web' ? webStore.get() : nativeStore.get()),
  set: (token) => (Platform.OS === 'web' ? webStore.set(token) : nativeStore.set(token)),
  clear: () => (Platform.OS === 'web' ? webStore.clear() : nativeStore.clear()),
};
