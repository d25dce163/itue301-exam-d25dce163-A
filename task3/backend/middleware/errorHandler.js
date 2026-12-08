// 404 for unknown routes + global error handler (registered last). Never leaks stack traces.
exports.notFound = (req, res) =>
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });

exports.errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('[ERROR]', err.message);
  res.status(err.status || 500).json({ success: false, message: err.status ? err.message : 'Internal server error' });
};
