const fs = require('fs');
const path = require('path');
const { Log } = require('../models');
const logFile = path.join(__dirname, '..', 'logs', 'audit.log');

// Simple middleware to capture actions via req.auditAction or x-audit-action header
module.exports = async (req, res, next) => {
  req.audit = async (userId, action, details) => {
    const entry = `[${new Date().toISOString()}] User '${userId}' ${action} ${details || ''}`;
    // append to file
    fs.appendFileSync(logFile, entry + "\n");
    // also save to DB asynchronously (don't block response)
    try { await Log.create({ userId: userId, action, details }); } catch(e){ /* ignore */ }
  };
  next();
};
