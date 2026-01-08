module.exports = class Layer {
  constructor(method, path, handler) {
    this.method = method;
    this.path = path;
    this.handler = handler;
  }

  match(method, pathname) {
    if (this.method !== method) return null;

    const routeParts = this.path.split('/').filter(Boolean);
    const urlParts = pathname.split('/').filter(Boolean);

    if (routeParts.length !== urlParts.length) return null;

    const params = {};

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        params[routeParts[i].slice(1)] = urlParts[i];
      } else if (routeParts[i] !== urlParts[i]) {
        return null;
      }
    }

    return params;
  }
};

