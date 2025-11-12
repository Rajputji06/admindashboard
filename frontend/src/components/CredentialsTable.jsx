// src/components/CredentialsTable.jsx (COMPLETE, CORRECTED FILE)
import React from 'react';
import { PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';

const CredentialsTable = ({ 
    credentials = [], 
    onEdit, 
    onDelete, 
    selectedCredentials, 
    onToggleCredential,
    onToggleAllCredentials,
    isAllSelected,
}) => {
    
    // Helper function for status styling
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Unresolved':
                return 'bg-red-100 text-red-800';
            case 'Resolved':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    // Helper function for severity styling
    const getSeverityStyle = (severity) => {
        switch (severity) {
            case 'Critical':
                return 'bg-red-600 text-white';
            case 'High':
                return 'bg-yellow-500 text-gray-900';
            case 'Medium':
                return 'bg-yellow-300 text-gray-900';
            case 'Low':
                return 'bg-green-300 text-gray-900';
            default:
                return 'bg-gray-300 text-gray-900';
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {/* Checkbox Header */}
                        <th 
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10"
                        >
                            <input 
                                type="checkbox"
                                checked={isAllSelected}
                                onChange={onToggleAllCredentials}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                            />
                        </th>

                        {/* Updated Header */}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email / Username
                        </th>
                        
                        {/* 🔥 FIX: Added Password Header */}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Password
                        </th>

                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Found</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {credentials.length > 0 ? ( 
                        credentials.map((credential) => (
                            <tr key={credential.id} className="hover:bg-gray-50">
                                {/* Checkbox Cell */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <input 
                                        type="checkbox"
                                        checked={selectedCredentials.has(credential.id)}
                                        onChange={() => onToggleCredential(credential.id)}
                                        className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                                    />
                                </td>
                                
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    <div className="flex items-center">
                                        <EyeIcon className="h-4 w-4 mr-1 text-gray-400" title="Password exposed"/>
                                        {credential.email}
                                    </div>
                                </td>

                                {/* 🔥 FIX: Added Password Data Cell */}
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-mono">
                                    {credential.password}
                                </td>

                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-xs">{credential.url}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{credential.source}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSeverityStyle(credential.severity)}`}>
                                        {credential.severity}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusStyle(credential.status)}`}>
                                        {credential.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{credential.dateFound}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex space-x-2">
                                        <button 
                                            onClick={() => onEdit(credential)}
                                            className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-50 transition-colors"
                                            title="Edit Credential"
                                        >
                                            <PencilIcon className="h-5 w-5" />
                                        </button>
                                        <button 
                                            onClick={() => onDelete(credential.id)}
                                            className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-50 transition-colors"
                                            title="Delete Credential"
                                        >
                                            <TrashIcon className="h-5 w-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            {/* 🔥 FIX: ColSpan updated to 9 */}
                            <td colSpan="9" className="px-6 py-10 text-center text-gray-500">
                                No breached credentials found for this client matching the current filters.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default CredentialsTable;