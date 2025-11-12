// src/components/AddClientModal.jsx (NEW FILE)
import React, { useState } from 'react';
import { XMarkIcon, PlusIcon } from '@heroicons/react/24/outline';

const AddClientModal = ({ isOpen, onClose, onSave }) => {
    const [clientName, setClientName] = useState('');
    const [clientCode, setClientCode] = useState('');
    const [priority, setPriority] = useState('Medium'); // Default to Medium

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!clientName.trim() || !clientCode.trim()) {
            alert('Client Name and Code are required.');
            return;
        }

        const newClientData = {
            name: clientName.trim(),
            code: clientCode.trim().toUpperCase(),
            priority: priority,
            status: 'Active', // New clients are active by default
            credentials: [],
            vulnerabilities: [],
        };
        
        onSave(newClientData);

        // Reset and close
        setClientName('');
        setClientCode('');
        setPriority('Medium');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-600 bg-opacity-50 flex justify-center items-center">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4">
                {/* Modal Header */}
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                        <PlusIcon className="h-6 w-6 mr-2 text-blue-600" />
                        Add New Client
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>

                {/* Modal Body (Form) */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    
                    {/* Client Name Input */}
                    <div>
                        <label htmlFor="clientName" className="block text-sm font-medium text-gray-700">Client Name</label>
                        <input
                            type="text"
                            id="clientName"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                        />
                    </div>

                    {/* Client Code Input */}
                    <div>
                        <label htmlFor="clientCode" className="block text-sm font-medium text-gray-700">Client Code (e.g., C004)</label>
                        <input
                            type="text"
                            id="clientCode"
                            value={clientCode}
                            onChange={(e) => setClientCode(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                        />
                    </div>
                    
                    {/* Priority Select */}
                    <div>
                        <label htmlFor="priority" className="block text-sm font-medium text-gray-700">Priority</label>
                        <select
                            id="priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="Critical">Critical</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>

                    {/* Status (Non-Editable for new clients) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Status</label>
                        <p className="mt-1 block w-full text-sm font-semibold text-green-700 bg-green-50 p-2 rounded-md border border-green-200">Active (Default)</p>
                    </div>

                    {/* Modal Footer (Buttons) */}
                    <div className="flex justify-end space-x-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-md hover:bg-blue-700 transition-colors flex items-center"
                        >
                            <PlusIcon className="h-4 w-4 mr-1" />
                            Add Client
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddClientModal;