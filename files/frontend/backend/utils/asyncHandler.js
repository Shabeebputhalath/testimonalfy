/**
 * Wraps an async Express route handler and forwards rejections to Express error middleware.
 */
export function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}
