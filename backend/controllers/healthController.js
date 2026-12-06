import mongoose from 'mongoose';

export function getHealth(_req, res) {
  const dbStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.status(200).json({
    success: true,
    service: 'testimonial-ui-builder-api',
    database: dbStateMap[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString(),
  });
}
