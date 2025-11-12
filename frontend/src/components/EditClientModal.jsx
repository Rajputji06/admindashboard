// src/components/EditClientModal.jsx (FIXED VERSION)
import React, { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const EditClientModal = ({ isOpen, onClose, onSave, initialData }) => {
    // Initial state based on whether we are editing (initialData is present) or adding
    const [clientData, setClientData] = useState({
        name: '',
        code: '',
        status: 'Active',
        priority: 'Medium',
    });

    // Sync state with initialData when the modal opens for editing
    useEffect(() => {
        if (initialData) {
            setClientData({
                name: initialData.name,
                code: initialData.code,
                status: initialData.status,
                priority: initialData.priority,
                // Crucial: Keep the ID for updating
                id: initialData.id,
                // Preserve existing credentials and vulnerabilities
                credentials: initialData.credentials || [],
                vulnerabilities: initialData.vulnerabilities || [],
            });
        } else {
            // Reset state for adding a new client
            setClientData({
                name: '',
                code: '',
                status: 'Active',
                priority: 'Medium',
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setClientData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!clientData.name || !clientData.code) {
            alert("Client Name and Code are required.");
            return;
        }

        // Call the onSave function provided by Layout (will be handleAddClient or handleUpdateClient)
        onSave(clientData);
        
        // onClose handles resetting the 'clientToEdit' state in Layout.jsx
        onClose(); 
    };

    const title = initialData ? 'Edit Client Details' : 'Add New Client';

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50 flex justify-center items-center">
            <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    {/* Client Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Client Name</label>
                        <input
                            type="text"
                            name="name"
                            value={clientData.name}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>

                    {/* Client Code */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Client Code (Unique)</label>
                        <input
                            type="text"
                            name="code"
                            value={clientData.code}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <select
                                name="status"
                                value={clientData.status}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        {/* Priority */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Priority</label>
                            <select
                                name="priority"
                                value={clientData.priority}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            >
                                <option value="Critical">Critical</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="pt-4 flex justify-end space-x-3 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700"
                        >
                            {initialData ? 'Save Changes' : 'Add Client'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditClientModal;