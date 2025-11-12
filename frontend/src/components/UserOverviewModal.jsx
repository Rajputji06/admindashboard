// src/components/UserOverviewModal.jsx
import React from 'react';
import { XMarkIcon, UserIcon } from '@heroicons/react/24/outline';

const UserOverviewModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div 
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
                    aria-hidden="true"
                    onClick={onClose}
                ></div>

                {/* Modal Container */}
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
                    
                    {/* Header */}
                    <div className="bg-white px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <div className="flex items-center">
                            <UserIcon className="h-6 w-6 text-blue-600 mr-3" />
                            <h3 className="text-lg font-bold text-gray-900" id="modal-title">
                                User Overview
                            </h3>
                        </div>
                        <button 
                            type="button" 
                            className="text-gray-400 hover:text-gray-500 transition-colors"
                            onClick={onClose}
                        >
                            <XMarkIcon className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Content Body */}
                    <div className="p-6">
                        <div className="text-gray-700 space-y-4">
                            <p className="font-semibold text-lg">Current User Statistics</p>
                            <div className="grid grid-cols-3 gap-4 border p-4 rounded-lg bg-gray-50">
                                <div>
                                    <p className="text-sm text-gray-500">Total Users</p>
                                    <p className="text-2xl font-bold">45</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Active Sessions</p>
                                    <p className="text-2xl font-bold text-green-600">5</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Admins</p>
                                    <p className="text-2xl font-bold">2</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-500">
                                This modal provides mock data for user activity and status within the platform.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 border-t">
                        <button
                            type="button"
                            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-100 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default UserOverviewModal;