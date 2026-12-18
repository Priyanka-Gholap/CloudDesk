export function getHealth(_req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'clouddesk-api',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    message: 'API connected',
  })
}
