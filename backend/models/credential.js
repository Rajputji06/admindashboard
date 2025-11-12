const mongoose = require('mongoose');

const CredentialSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  email: { type: String, required: true },
  url: { type: String },
  type: { type: String, enum: ['Credential', 'Personal Data', 'Other'], default: 'Credential' },
  source: { type: String },
  status: { type: String, enum: ['Unresolved', 'Resolved'], default: 'Unresolved' },
  severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Credential', CredentialSchema);
