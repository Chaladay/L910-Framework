module.exports = (req, res, next) => {
  try {
    next();
  } catch (err) {
    res.statusCode = 500;
    res.end(err.message);
  }
};
