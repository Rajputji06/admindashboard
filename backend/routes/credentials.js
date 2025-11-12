const express = require('express');
const router = express.Router();
const Credential = require('../models/Credential');
const Client = require('../models/Client');
const auth = require('../middleware/auth');
const { exportCredentialsToCSV } = require('../utils/csvExport');
const multer = require('multer');
const upload = multer();

// Create one credential
router.post('/', auth, async (req, res) => {
  try {
    const cred = new Credential(req.body);
    await cred.save();
    res.json(cred);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Bulk upload CSV (simple parser)
// Expects file field "file" and body.client (client id) optional
// CSV rows: email,url,type,source,severity
router.post('/bulk-upload', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const text = req.file.buffer.toString('utf8');
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    const creds = [];
    for (const line of lines) {
      // naive CSV split (no quoted-commas support) — good for basic csvs
      const [email, url, type, source, severity] = line.split(',').map(s => s && s.trim());
      if (!email) continue;
      creds.push({
        email,
        url: url || '',
        type: type || 'Credential',
        source: source || '',
        severity: severity || 'Medium',
        client: req.body.client || null
      });
    }

    if (creds.length === 0) return res.status(400).json({ message: 'No valid rows found' });
    const inserted = await Credential.insertMany(creds);
    res.json({ inserted: inserted.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get credentials with filters & pagination
// Query params: q, type, status, severity, client, page, pageSize
router.get('/', auth, async (req, res) => {
  try {
    const {
      q, type, status, severity, client, page = 1, pageSize = 25, sortBy = 'date', sortDir = 'desc'
    } = req.query;

    const filter = {};
    if (client) filter.client = client;
    if (type && type !== 'All Types') filter.type = type;
    if (status && status !== 'All Status') filter.status = status;
    if (severity && severity !== 'All Severity') filter.severity = severity;
    if (q) {
      // search email or source or url
      filter.$or = [
        { email: { $regex: q, $options: 'i' } },
        { source: { $regex: q, $options: 'i' } },
        { url: { $regex: q, $options: 'i' } }
      ];
    }

    const pageNum = Math.max(parseInt(page, 10), 1);
    const limit = Math.max(parseInt(pageSize, 10), 1);

    const total = await Credential.countDocuments(filter);
    const sort = {};
    sort[sortBy] = sortDir === 'asc' ? 1 : -1;

    const credentials = await Credential.find(filter)
      .populate('client')
      .sort(sort)
      .skip((pageNum - 1) * limit)
      .limit(limit);

    res.json({ total, credentials });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Export CSV
// /api/credentials/export?client=<id>
router.get('/export', auth, async (req, res) => {
  try {
    const { client } = req.query;
    const filter = client ? { client } : {};
    const creds = await Credential.find(filter);
    const csv = exportCredentialsToCSV(creds);
    res.setHeader('Content-Disposition', 'attachment; filename=credentials.csv');
    res.setHeader('Content-Type', 'text/csv');
    res.status(200).send(csv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Bulk delete - expects { ids: [id1, id2, ...] }
router.post('/bulk-delete', auth, async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) return res.status(400).json({ message: 'No ids provided' });
    await Credential.deleteMany({ _id: { $in: ids } });
    res.json({ deleted: ids.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Bulk resolve - expects { ids: [id1, id2, ...] }
router.post('/bulk-resolve', auth, async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) return res.status(400).json({ message: 'No ids provided' });
    await Credential.updateMany({ _id: { $in: ids } }, { status: 'Resolved' });
    res.json({ updated: ids.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update single credential
router.put('/:id', auth, async (req, res) => {
  try {
    const updated = await Credential.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete single credential
router.delete('/:id', auth, async (req, res) => {
  try {
    await Credential.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
