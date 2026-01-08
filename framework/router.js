const Layer = require('./layer');
const url = require('url');

module.exports = class Router {
  constructor() {
    this.stack = [];
  }

  register(method, path, handler) {
    this.stack.push(new Layer(method, path, handler));
  }

  handle(req, res) {
    const { pathname, query } = url.parse(req.url, true);
    req.query = query;

    for (const layer of this.stack) {
      const params = layer.match(req.method, pathname);
      if (params) {
        req.params = params;
        return layer.handler(req, res);
      }
    }

    res.statusCode = 404;
    res.end('Not Found');
  }
};
