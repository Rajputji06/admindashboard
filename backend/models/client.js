// backend/models/Client.js
const mongoose = require('mongoose');

const credentialSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        default: '●●●●●●●●'
    },
    url: {
        type: String,
        required: true
    },
    source: {
        type: String,
        enum: ['BreachDB', 'Pastebin', 'Marketplace', 'PrivateLeak', 'DarkForum'],
        default: 'BreachDB'
    },
    severity: {
        type: String,
        enum: ['Critical', 'High', 'Medium', 'Low'],
        default: 'Medium'
    },
    status: {
        type: String,
        enum: ['Unresolved', 'Resolved'],
        default: 'Unresolved'
    },
    dateFound: {
        type: String,
        default: () => new Date().toISOString().split('T')[0]
    }
}, { timestamps: true });

const vulnerabilitySchema = new mongoose.Schema({
    vulnerabilityTitle: {
        type: String,
        required: true
    },
    severity: {
        type: String,
        enum: ['Critical', 'High', 'Medium', 'Low'],
        default: 'Medium'
    },
    cvssScore: String,
    dreadScore: String,
    category: String,
    pocId: String,
    vulnerabilityAbstract: String,
    replicationEffort: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    impact: String,
    vulnerableUrl: {
        type: String,
        required: true
    },
    remediationRecommendation: String,
    status: {
        type: String,
        enum: ['Unresolved', 'Resolved'],
        default: 'Unresolved'
    },
    dateFound: {
        type: String,
        default: () => new Date().toISOString().split('T')[0]
    }
}, { timestamps: true });

const clientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Pending'],
        default: 'Active'
    },
    priority: {
        type: String,
        enum: ['Critical', 'High', 'Medium', 'Low'],
        default: 'Medium'
    },
    credentials: [credentialSchema],
    vulnerabilities: [vulnerabilitySchema]
}, { timestamps: true });

module.exports = mongoose.model('Client', clientSchema);