// Works out the status code for errors that come from Mongoose / MongoDB.
function getStatus(err) {
  if (err.name === 'CastError' || err.name === 'ValidationError') return 400;
  if (err.code === 11000) return 409; // duplicate value in a unique index
  return err.status || err.statusCode || 500;
}

// Turns an error into a message that is safe to show to the client.
function getMessage(err, status) {
  if (status >= 500) return 'Internal server error';
  if (err.name === 'CastError') return `Invalid ${err.path}`;
  if (err.code === 11000) return 'Value already exists';
  return err.message;
}

// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  const status = getStatus(err);

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({ message: getMessage(err, status) });
}

module.exports = errorHandler;
