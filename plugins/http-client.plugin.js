//Objeto que contiene las promesas hacia las URL
const httpClientPlugin = {
  get: async (url) => {
    const resp = await fetch(url);
    return await resp.json();
  },

  // Este código es por si se requiere a futuro:
  post: async (url, body) => {},
  put: async (url, body) => {},
  delete: async (url, body) => {},
};

module.exports = {
  http: httpClientPlugin, // Se agrego un alias http
};