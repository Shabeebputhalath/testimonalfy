import crypto from 'node:crypto';

/**
 * Generates a URL-safe public key for identifying a project's embedded widget.
 * Example format: "pub_a1b2c3d4e5f6g7h8"
 */
export function generatePublicKey(prefix = 'pub') {
  const token = crypto.randomBytes(12).toString('hex');
  return `${prefix}_${token}`;
}
