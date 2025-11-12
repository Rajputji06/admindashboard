// backend/routes/clients.js
const express = require('express');
const router = express.Router();
const Client = require('../models/Client');

// Get all clients
router.get('/', async (req, res) => {
    try {
        const clients = await Client.find();
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single client
router.get('/:id', async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }
        res.json(client);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new client
router.post('/', async (req, res) => {
    const client = new Client({
        name: req.body.name,
        code: req.body.code,
        status: req.body.status,
        priority: req.body.priority,
        credentials: req.body.credentials || [],
        vulnerabilities: req.body.vulnerabilities || []
    });

    try {
        const newClient = await client.save();
        res.status(201).json(newClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update client
router.put('/:id', async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        if (req.body.name) client.name = req.body.name;
        if (req.body.code) client.code = req.body.code;
        if (req.body.status) client.status = req.body.status;
        if (req.body.priority) client.priority = req.body.priority;
        if (req.body.credentials) client.credentials = req.body.credentials;
        if (req.body.vulnerabilities) client.vulnerabilities = req.body.vulnerabilities;

        const updatedClient = await client.save();
        res.json(updatedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete client
router.delete('/:id', async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }
        await client.deleteOne();
        res.json({ message: 'Client deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add credential to client
router.post('/:id/credentials', async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        const newCredential = {
            email: req.body.email,
            password: req.body.password,
            url: req.body.url,
            source: req.body.source,
            severity: req.body.severity,
            status: req.body.status,
            dateFound: req.body.dateFound
        };

        client.credentials.push(newCredential);
        const updatedClient = await client.save();
        res.status(201).json(updatedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update credential
router.put('/:clientId/credentials/:credentialId', async (req, res) => {
    try {
        const client = await Client.findById(req.params.clientId);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        const credential = client.credentials.id(req.params.credentialId);
        if (!credential) {
            return res.status(404).json({ message: 'Credential not found' });
        }

        if (req.body.email) credential.email = req.body.email;
        if (req.body.password) credential.password = req.body.password;
        if (req.body.url) credential.url = req.body.url;
        if (req.body.source) credential.source = req.body.source;
        if (req.body.severity) credential.severity = req.body.severity;
        if (req.body.status) credential.status = req.body.status;
        if (req.body.dateFound) credential.dateFound = req.body.dateFound;

        const updatedClient = await client.save();
        res.json(updatedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete credential
router.delete('/:clientId/credentials/:credentialId', async (req, res) => {
    try {
        const client = await Client.findById(req.params.clientId);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        client.credentials.pull(req.params.credentialId);
        await client.save();
        res.json({ message: 'Credential deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Bulk delete credentials
router.post('/:clientId/credentials/bulk-delete', async (req, res) => {
    try {
        const client = await Client.findById(req.params.clientId);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        const idsToDelete = req.body.ids;
        client.credentials = client.credentials.filter(
            cred => !idsToDelete.includes(cred._id.toString())
        );

        await client.save();
        res.json({ message: `${idsToDelete.length} credentials deleted successfully` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add vulnerability to client
router.post('/:id/vulnerabilities', async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        const newVulnerability = {
            vulnerabilityTitle: req.body.vulnerabilityTitle,
            severity: req.body.severity,
            cvssScore: req.body.cvssScore,
            dreadScore: req.body.dreadScore,
            category: req.body.category,
            pocId: req.body.pocId,
            vulnerabilityAbstract: req.body.vulnerabilityAbstract,
            replicationEffort: req.body.replicationEffort,
            impact: req.body.impact,
            vulnerableUrl: req.body.vulnerableUrl,
            remediationRecommendation: req.body.remediationRecommendation,
            status: req.body.status,
            dateFound: req.body.dateFound
        };

        client.vulnerabilities.push(newVulnerability);
        const updatedClient = await client.save();
        res.status(201).json(updatedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update vulnerability
router.put('/:clientId/vulnerabilities/:vulnerabilityId', async (req, res) => {
    try {
        const client = await Client.findById(req.params.clientId);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        const vulnerability = client.vulnerabilities.id(req.params.vulnerabilityId);
        if (!vulnerability) {
            return res.status(404).json({ message: 'Vulnerability not found' });
        }

        Object.keys(req.body).forEach(key => {
            if (req.body[key] !== undefined) {
                vulnerability[key] = req.body[key];
            }
        });

        const updatedClient = await client.save();
        res.json(updatedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete vulnerability
router.delete('/:clientId/vulnerabilities/:vulnerabilityId', async (req, res) => {
    try {
        const client = await Client.findById(req.params.clientId);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        client.vulnerabilities.pull(req.params.vulnerabilityId);
        await client.save();
        res.json({ message: 'Vulnerability deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Bulk delete vulnerabilities
router.post('/:clientId/vulnerabilities/bulk-delete', async (req, res) => {
    try {
        const client = await Client.findById(req.params.clientId);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }

        const idsToDelete = req.body.ids;
        client.vulnerabilities = client.vulnerabilities.filter(
            vuln => !idsToDelete.includes(vuln._id.toString())
        );

        await client.save();
        res.json({ message: `${idsToDelete.length} vulnerabilities deleted successfully` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;