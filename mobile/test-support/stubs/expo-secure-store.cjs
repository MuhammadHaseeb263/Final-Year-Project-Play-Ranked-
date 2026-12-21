module.exports = {
  getItemAsync: async (key) => globalThis.localStorage.getItem(key),
  setItemAsync: async (key, value) => globalThis.localStorage.setItem(key, value),
  deleteItemAsync: async (key) => globalThis.localStorage.removeItem(key),
};
