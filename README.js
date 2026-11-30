const crypto = require('crypto');

function generateSessionId(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

console.log("Generated Session ID:", generateSessionId());
