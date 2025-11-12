// src/components/ClientModal.jsx
import React, { useState, useEffect } from 'react';
import { XMarkIcon, PlusIcon, PencilSquareIcon } from '@heroicons/react/24/outline';

const ClientModal = ({ isOpen, onClose, clientToEdit, onSave }) => {
    // Determine if we are in 'edit' mode
    const isEditing = !!clientToEdit;
    
    // Initial state for the form fields
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        priority: 'Low',
        status: 'Active', 
    });

    // Effect to populate the form when editing an existing client
    useEffect(() => {
        if (isEditing) {
            setFormData({
                name: clientToEdit.name || '',
                email: clientToEdit.email || '',
                priority: clientToEdit.priority || 'Medium',
                // We assume status exists if clientToEdit is present, otherwise default is set below
                status: clientToEdit.status || 'Active', 
            });
        } else {
            // Reset for 'Add' mode
            setFormData({
                name: '',
                email: '',
                priority: 'Low',
                status: 'Pending', // New clients start as Pending
            });
        }
    // Re-run when the modal opens or the client to edit changes
    }, [isEditing, clientToEdit, isOpen]); 

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const getPriorityFlagColor = (priority) => {
        switch (priority) {
            case 'Low': return 'bg-red-600'; 
            case 'Medium': return 'bg-yellow-500'; 
            case 'High': return 'bg-green-600'; 
            default: return 'bg-gray-400';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.name || !formData.email) {
            alert("Client Name and Email are required!");
            return;
        }

        // Call the onSave prop with the data
        onSave({ 
            ...formData,
            // Preserve existing ID and Code if editing, generate new ones if adding
            id: isEditing ? clientToEdit.id : `client${Date.now()}`, 
            code: isEditing ? clientToEdit.code : `C${Math.floor(Math.random() * 900) + 100}`, 
            // The status is only editable when editing, otherwise it is set to 'Pending' (default above)
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md transform scale-100 transition-transform duration-300">
                
                <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-200">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        {isEditing ? (
                            <>
                                <PencilSquareIcon className="w-5 h-5 mr-2 text-blue-600" />
                                Edit Client: {clientToEdit.name}
                            </>
                        ) : (
                            <>
                                <PlusIcon className="w-5 h-5 mr-2 text-blue-600" />
                                Add New Client
                            </>
                        )}
                    </h3>
                    <button 
                        onClick={onClose}
                        className="p-1 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                    >
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* Name */}
                    <div>
                        <label htmlFor="modal-name" className="block text-sm font-semibold text-gray-700 mb-1">Client Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            id="modal-name"
                            name="name"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow text-sm"
                            placeholder="e.g., Omni Consumer Products"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="modal-email" className="block text-sm font-semibold text-gray-700 mb-1">Client Email <span className="text-red-500">*</span></label>
                        <input
                            type="email"
                            id="modal-email"
                            name="email"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow text-sm"
                            placeholder="e.g., support@omni.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Priority */}
                    <div>
                        <label htmlFor="modal-priority" className="block text-sm font-semibold text-gray-700 mb-1">Priority Level</label>
                        <div className="flex items-center space-x-3">
                            <div className={`h-4 w-4 rounded-full ${getPriorityFlagColor(formData.priority)} shadow-md transition-colors duration-200 flex-shrink-0`}></div>
                            <select
                                id="modal-priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="flex-1 p-3 border border-gray-300 rounded-lg text-sm bg-white focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                            >
                                <option value="Low">Low Priority (Red Flag)</option>
                                <option value="Medium">Medium Priority (Yellow Flag)</option>
                                <option value="High">High Priority (Green Flag)</option>
                            </select>
                        </div>
                    </div>

                    {/* Status (Only visible/editable in Edit Mode) */}
                    {isEditing && (
                        <div>
                            <label htmlFor="modal-status" className="block text-sm font-semibold text-gray-700 mb-1">Client Status</label>
                            <select
                                id="modal-status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded-lg text-sm bg-white focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Pending">Pending</option>
                            </select>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex justify-end pt-3 space-x-3 border-t border-gray-100 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors shadow-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-400/50"
                        >
                            {isEditing ? 'Save Changes' : 'Save Client'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientModal;