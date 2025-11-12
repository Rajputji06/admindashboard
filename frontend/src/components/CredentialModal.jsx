// src/components/CredentialModal.jsx (COMPLETE, NEW FILE)
import React, { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const defaultCredential = {
    email: '',
    url: '',
    source: 'BreachDB',
    severity: 'Medium',
    status: 'Unresolved',
    dateFound: new Date().toISOString().split('T')[0],
};

const CredentialModal = ({ isOpen, onClose, onSave, initialData }) => {
    // Initialize form state using initialData for edit, or defaultCredential for add
    const [formData, setFormData] = useState(defaultCredential);

    // Effect to update formData when initialData (credential to edit) changes
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            // Reset to default when opening for 'Add'
            setFormData(defaultCredential);
        }
    }, [initialData, isOpen]); 

    if (!isOpen) return null;
    
    const isEditMode = !!initialData;
    const modalTitle = isEditMode ? 'Edit Breached Credential' : 'Add New Breached Credential';
    const submitButtonText = isEditMode ? 'Save Changes' : 'Add Credential';

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!formData.email || !formData.url) {
            alert('Email and URL are required.');
            return;
        }
        
        // Pass the data to the onSave handler (which is handleAddCredential or handleUpdateCredential in Layout)
        onSave(formData);
        
        // onClose is called by the parent component (Layout) after successful save
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center pb-3 border-b">
                    <h3 className="text-xl font-semibold text-gray-900">{modalTitle}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    
                    {/* Email/Username */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email/Username</label>
                        <input
                            type="text"
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    
                    {/* URL */}
                    <div>
                        <label htmlFor="url" className="block text-sm font-medium text-gray-700">URL</label>
                        <input
                            type="url"
                            name="url"
                            id="url"
                            value={formData.url}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>

                    {/* Source */}
                    <div>
                        <label htmlFor="source" className="block text-sm font-medium text-gray-700">Source</label>
                        <select
                            name="source"
                            id="source"
                            value={formData.source}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        >
                            <option value="BreachDB">BreachDB</option>
                            <option value="Pastebin">Pastebin</option>
                            <option value="Marketplace">Marketplace</option>
                            <option value="PrivateLeak">PrivateLeak</option>
                        </select>
                    </div>

                    {/* Severity */}
                    <div>
                        <label htmlFor="severity" className="block text-sm font-medium text-gray-700">Severity</label>
                        <select
                            name="severity"
                            id="severity"
                            value={formData.severity}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        >
                            <option value="Critical">Critical</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>

                    {/* Status (Read-only or disabled in Add mode usually, but editable in Edit mode) */}
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                        <select
                            name="status"
                            id="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        >
                            <option value="Unresolved">Unresolved</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                    
                    {/* Date Found (can be made a date input if desired) */}
                    <div>
                        <label htmlFor="dateFound" className="block text-sm font-medium text-gray-700">Date Found</label>
                        <input
                            type="text"
                            name="dateFound"
                            id="dateFound"
                            value={formData.dateFound}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>

                    <div className="flex justify-end pt-4 space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-md hover:bg-blue-700 transition-colors"
                        >
                            {submitButtonText}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CredentialModal;