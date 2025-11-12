// src/components/UserActivityModal.jsx
import React from 'react';
import { XMarkIcon, ClockIcon } from '@heroicons/react/24/outline';

const mockActivity = [
    { id: 1, user: 'Admin User', action: 'Login successful', time: '10:05 AM', status: 'success' },
    { id: 2, user: 'Security Bot', action: 'Scan started on Acme Corp', time: '10:01 AM', status: 'info' },
    { id: 3, user: 'Analyst Jane', action: 'Deleted credential 104', time: '09:45 AM', status: 'warning' },
    { id: 4, user: 'Admin User', action: 'Failed login attempt', time: '09:40 AM', status: 'error' },
    { id: 5, user: 'Analyst Jane', action: 'Added new client Stark Industries', time: '09:30 AM', status: 'success' },
];

const getStatusColor = (status) => {
    switch (status) {
        case 'success': return 'text-green-600 bg-green-100';
        case 'error': return 'text-red-600 bg-red-100';
        case 'warning': return 'text-yellow-600 bg-yellow-100';
        case 'info':
        default: return 'text-blue-600 bg-blue-100';
    }
}

const UserActivityModal = ({ isOpen, onClose }) => {
    // FIX: This conditional rendering is critical for ensuring the modal is hidden on load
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
                <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                    
                    {/* Header */}
                    <div className="bg-white px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <div className="flex items-center">
                            <ClockIcon className="h-6 w-6 text-red-600 mr-3" />
                            <h3 className="text-lg font-bold text-gray-900" id="modal-title">
                                User Activity History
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
                        <div className="space-y-4">
                            <h4 className="font-semibold text-gray-700">Recent Platform Actions</h4>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {mockActivity.map(activity => (
                                            <tr key={activity.id}>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{activity.time}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{activity.user}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{activity.action}</td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(activity.status)}`}>
                                                        {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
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

export default UserActivityModal;