// frontend/src/services/api.js
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'API request failed');
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

// Client APIs
export const clientAPI = {
    // Get all clients
    getAll: () => apiCall('/clients'),

    // Get single client
    getById: (id) => apiCall(`/clients/${id}`),

    // Create new client
    create: (clientData) => apiCall('/clients', {
        method: 'POST',
        body: JSON.stringify(clientData),
    }),

    // Update client
    update: (id, clientData) => apiCall(`/clients/${id}`, {
        method: 'PUT',
        body: JSON.stringify(clientData),
    }),

    // Delete client
    delete: (id) => apiCall(`/clients/${id}`, {
        method: 'DELETE',
    }),
};

// Credential APIs
export const credentialAPI = {
    // Add credential to client
    create: (clientId, credentialData) => apiCall(`/clients/${clientId}/credentials`, {
        method: 'POST',
        body: JSON.stringify(credentialData),
    }),

    // Update credential
    update: (clientId, credentialId, credentialData) => 
        apiCall(`/clients/${clientId}/credentials/${credentialId}`, {
            method: 'PUT',
            body: JSON.stringify(credentialData),
        }),

    // Delete credential
    delete: (clientId, credentialId) => 
        apiCall(`/clients/${clientId}/credentials/${credentialId}`, {
            method: 'DELETE',
        }),

    // Bulk delete credentials
    bulkDelete: (clientId, ids) => 
        apiCall(`/clients/${clientId}/credentials/bulk-delete`, {
            method: 'POST',
            body: JSON.stringify({ ids }),
        }),
};

// Vulnerability APIs
export const vulnerabilityAPI = {
    // Add vulnerability to client
    create: (clientId, vulnerabilityData) => 
        apiCall(`/clients/${clientId}/vulnerabilities`, {
            method: 'POST',
            body: JSON.stringify(vulnerabilityData),
        }),

    // Update vulnerability
    update: (clientId, vulnerabilityId, vulnerabilityData) => 
        apiCall(`/clients/${clientId}/vulnerabilities/${vulnerabilityId}`, {
            method: 'PUT',
            body: JSON.stringify(vulnerabilityData),
        }),

    // Delete vulnerability
    delete: (clientId, vulnerabilityId) => 
        apiCall(`/clients/${clientId}/vulnerabilities/${vulnerabilityId}`, {
            method: 'DELETE',
        }),

    // Bulk delete vulnerabilities
    bulkDelete: (clientId, ids) => 
        apiCall(`/clients/${clientId}/vulnerabilities/bulk-delete`, {
            method: 'POST',
            body: JSON.stringify({ ids }),
        }),
};