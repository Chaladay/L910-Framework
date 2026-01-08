const http = require('http');
const Router = require('./router');

module.exports = function () {
  const router = new Router();
  const middlewares = [];

  const app = {};

  // Middleware
  app.use = (fn) => {
    middlewares.push(fn);
  };

  // HTTP methods
  ['get', 'post', 'put', 'patch', 'delete'].forEach(method => {
    app[method] = (path, handler) => {
      router.register(method.toUpperCase(), path, handler);
    };
  });

  // Server start
  app.listen = (PORT, callback) => {
    const server = http.createServer((req, res) => {
         enhanceRes(res);
      let index = 0;

      const next = (err) => {
        if (err) {
          res.statusCode = 500;
          res.end('Internal Server Error');
          return;
        }

        const middleware = middlewares[index++];
        if (middleware) {
          middleware(req, res, next);
        } else {
          router.handle(req, res);
        }
      };

      next();
    });

    server.listen(PORT, callback);
  };

  return app;
};
function enhanceRes(res) {
  res.status = function(code) {
    this.statusCode = code;
    return this; // чтобы можно было цепочкой вызвать .json()
  };
  res.send = function(data) {
    if (typeof data === 'object') {
      this.setHeader('Content-Type', 'application/json');
      this.end(JSON.stringify(data));
    } else {
      this.end(data);
    }
  };
  res.json = function(obj) {
    this.setHeader('Content-Type', 'application/json');
    this.end(JSON.stringify(obj));
  };
  return res;
}
