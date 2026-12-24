/**
 * Test setup: lets plain Node run the app's data-layer modules.
 * Native-only packages are replaced by small in-memory stubs from ./stubs.
 */
const Module = require('module');
const path = require('path');

const STUBS = {
  'react-native': 'react-native.cjs',
  'expo-secure-store': 'expo-secure-store.cjs',
  '@react-native-async-storage/async-storage': 'async-storage.cjs',
};

const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => (storage.has(key) ? storage.get(key) : null),
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key),
  clear: () => storage.clear(),
};

const originalResolve = Module._resolveFilename;
Module._resolveFilename = function resolveWithStubs(request, ...rest) {
  if (STUBS[request]) return path.join(__dirname, 'stubs', STUBS[request]);
  return originalResolve.call(this, request, ...rest);
};
