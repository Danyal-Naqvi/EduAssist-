/**
 * Shared TypeScript-like type definitions
 * Can be used for documentation purposes
 */

// User Types
const UserRole = ['student', 'tutor', 'admin'];
const SessionStatus = ['pending', 'confirmed', 'completed', 'cancelled'];
const PaymentStatus = ['pending', 'completed', 'failed', 'refunded'];

module.exports = {
  UserRole,
  SessionStatus,
  PaymentStatus
};
