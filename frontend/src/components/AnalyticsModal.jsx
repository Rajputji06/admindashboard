// src/components/AnalyticsModal.jsx (COMPLETE FILE)
import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const AnalyticsModal = ({ isOpen, onClose, activeClient }) => {
    
    if (!isOpen) return null;

    // Use a placeholder client object if activeClient is null to prevent crashes
    const client = activeClient || { name: 'No Client Selected' };

    // Placeholder data for demonstration
    const analyticsData = [
        { title: 'Total Credentials Found', value: client.credentials?.length || 0, color: 'bg-blue-100 text-blue-800' },
        { title: 'Total Vulnerabilities Found', value: client.vulnerabilities?.length || 0, color: 'bg-indigo-100 text-indigo-800' },
        { title: 'Critical Vulnerabilities', value: client.vulnerabilities?.filter(v => v.severity === 'Critical').length || 0, color: 'bg-red-100 text-red-800' },
        { title: 'Unresolved Credentials', value: client.credentials?.filter(c => c.status === 'Unresolved').length || 0, color: 'bg-yellow-100 text-yellow-800' },
    ];


    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-600 bg-opacity-75 transition-opacity">
            <div className="flex items-center justify-center min-h-screen">
                <div className="bg-white rounded-lg shadow-xl transform transition-all w-full max-w-4xl p-6">
                    
                    {/* Modal Header */}
                    <div className="flex justify-between items-start border-b pb-3 mb-4">
                        {/* FIX: This is where your code snippet belongs, now correctly closed */}
                        <h3 className="text-2xl font-bold text-gray-800">
                            Analytics Dashboard for: <span className="text-blue-600">{client.name}</span>
                        </h3>
                        
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-500 transition-colors"
                        >
                            <XMarkIcon className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Modal Body: Analytics Content */}
                    <div className="space-y-6">
                        <h4 className="text-xl font-semibold text-gray-700">Key Metrics</h4>
                        
                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {analyticsData.map((item, index) => (
                                <div 
                                    key={index} 
                                    className={`${item.color} p-4 rounded-lg shadow-sm`}
                                >
                                    <p className="text-sm font-medium">{item.title}</p>
                                    <p className="text-3xl font-extrabold mt-1">{item.value}</p>
                                </div>
                            ))}
                        </div>

                        <h4 className="text-xl font-semibold text-gray-700 pt-4 border-t">Visualizations (Placeholder)</h4>
                        
                        {/* Placeholder for Charts/Graphs */}
                        <div className="h-64 border border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 text-gray-500">
                            
                            Charts (e.g., Severity Breakdown, Trend Over Time) would go here.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsModal;