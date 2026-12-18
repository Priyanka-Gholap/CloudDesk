export default function errorHandler(err, _req, res, _next) {
  const status = Number(err.statusCode || err.status) || 500
  const message =
    status >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error'

  res.status(status).json({
    success: false,
    error: {
      message,
    },
  })
}
