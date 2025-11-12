// src/components/BulkDeleteModal.jsx (NEW FILE)

import React from 'react';
import { XMarkIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const BulkDeleteModal = ({ isOpen, onClose, count, type, onConfirmDelete }) => {
    if (!isOpen || count === 0) return null;

    const modalTitle = `Confirm Bulk Delete of ${type}`;
    const message = `Are you sure you want to permanently delete ${count} selected ${type} records? This action cannot be undone.`;

    const handleDelete = () => {
        onConfirmDelete();
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-600 bg-opacity-70 flex justify-center items-center">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all p-6">
                
                {/* Header */}
                <div className="flex justify-between items-start pb-4 border-b border-gray-200">
                    <div className="flex items-center">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-600 mr-3" />
                        <h3 className="text-xl font-semibold text-gray-900">{modalTitle}</h3>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>

                {/* Body */}
                <div className="py-5">
                    <p className="text-gray-700 text-lg">{message}</p>
                    
                    <div className="mt-4 p-3 border-l-4 border-red-500 bg-red-50">
                        <p className="text-sm font-medium text-red-700">
                            **Warning:** Deleting these records is permanent. Please ensure you have backed up any necessary data.
                        </p>
                    </div>
                </div>

                {/* Footer / Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg shadow-md hover:bg-red-700 transition-colors"
                    >
                        <ExclamationTriangleIcon className="h-4 w-4 mr-1 inline" />
                        Confirm Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BulkDeleteModal;