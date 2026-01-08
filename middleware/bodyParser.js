// middleware/bodyParser.js
module.exports = (req, res, next) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        req.body = body ? JSON.parse(body) : {};
        next();
      } catch (err) {
        next(err); // отправляем в errorHandler
      }
    });
  } else {
    req.body = {}; // пустой объект для GET/DELETE
    next();
  }
};


