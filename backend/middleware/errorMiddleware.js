function errorHandler(err, req, res, next) {
  // default status
  const status = err.status || 500;

  // don't leak stack to clients in production
  const response = {
    message: err.message || 'Server Error',
  };
  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  console.error(err);
  res.status(status).json(response);
}

module.exports = errorHandler;
