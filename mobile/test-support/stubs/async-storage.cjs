const AsyncStorage = {
  getItem: async (key) => globalThis.localStorage.getItem(key),
  setItem: async (key, value) => globalThis.localStorage.setItem(key, value),
  removeItem: async (key) => globalThis.localStorage.removeItem(key),
};
module.exports = AsyncStorage;
module.exports.default = AsyncStorage;
