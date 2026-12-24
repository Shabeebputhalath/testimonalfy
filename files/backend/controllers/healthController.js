import mongoose from 'mongoose';

export function getHealth(_req, res) {
  const dbStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const database = dbStateMap[mongoose.connection.readyState] || 'unknown';

  res.status(200).json({
    success: true,
    message: 'Testimonalfy API is running',
    service: 'testimonalfy-api',
    database,
    timestamp: new Date().toISOString(),
  });
}
