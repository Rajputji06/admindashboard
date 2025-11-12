// src/components/Sidebar.jsx (COMPLETE, UPDATED FILE)
import React, { useState } from 'react';
import { 
    HomeIcon, UserGroupIcon, MagnifyingGlassIcon,
    ChartBarSquareIcon, ChevronDownIcon, DocumentPlusIcon
} from '@heroicons/react/24/outline';


const Sidebar = ({ 
    clients, 
    activeClient, 
    setActiveClient,
    setIsActivityModalOpen,
    setIsAddClientModalOpen,
    setIsViewAnalyticsModalOpen
}) => {
    const [isUsersDropdownOpen, setIsUsersDropdownOpen] = useState(false);


    return (
        <div className="flex flex-col w-64 bg-white border-r border-gray-200 shadow-xl overflow-y-auto">
            {/* Header / Logo */}
            <div className="flex items-center justify-center h-16 border-b border-gray-200">
                <h1 className="text-xl font-extrabold text-blue-700">MAYONG</h1>
            </div>


            <nav className="flex-1 p-4 space-y-4">
                {/* Primary Navigation */}
                <div className="space-y-1">
                    <a
                        href="#"
                        className="flex items-center px-4 py-2 text-white bg-blue-600 rounded-lg font-medium transition-colors"
                    >
                        <HomeIcon className="h-6 w-6 mr-3" />
                        Dashboard
                    </a>


                    {/* Users/Admin Dropdown */}
                    <button
                        onClick={() => setIsUsersDropdownOpen(!isUsersDropdownOpen)}
                        className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                    >
                        <span className="flex items-center">
                            <UserGroupIcon className="h-6 w-6 mr-3" />
                            Admin & Users
                        </span>
                        <ChevronDownIcon className={`h-4 w-4 transform transition-transform ${isUsersDropdownOpen ? 'rotate-180' : 'rotate-0'}`} />
                    </button>
                    {isUsersDropdownOpen && (
                        <div className="pl-6 space-y-1 border-l-2 border-gray-200 ml-4">
                            <button
                                onClick={() => setIsActivityModalOpen(true)}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-600 rounded-md hover:bg-gray-50"
                            >
                                Activity (History)
                            </button>
                            <button
                                onClick={() => alert("Contact Users (Email) will open here.")}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-600 rounded-md hover:bg-gray-50"
                            >
                                Contact users (Email)
                            </button>
                        </div>
                    )}
                </div>


                <div className="border-t border-gray-200 pt-4 space-y-2">
                    {/* Client Management Header */}
                    <div className="flex items-center justify-between px-4">
                        <h2 className="text-xs font-semibold uppercase text-gray-500 tracking-wider">Clients</h2>
                        <button
                            onClick={setIsAddClientModalOpen}
                            className="text-blue-600 hover:text-blue-800 transition-colors"
                            title="Add New Client"
                        >
                            <DocumentPlusIcon className="h-5 w-5" />
                        </button>
                    </div>


                    {/* Client List */}
                    <ul className="space-y-1">
                        {clients.map(client => {
                            const clientId = client._id || client.id;
                            const activeClientId = activeClient?._id || activeClient?.id;
                            
                            return (
                                <li key={clientId}>
                                    <button
                                        onClick={() => setActiveClient(clientId)}
                                        className={`flex items-center w-full px-4 py-2 text-sm font-medium rounded-lg transition-colors text-left ${
                                            activeClientId === clientId
                                            ? 'bg-blue-100 text-blue-700 font-semibold' 
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                    >
                                        <span 
                                            className={`mr-2 h-2 w-2 rounded-full ${
                                                client.status === 'Active' ? 'bg-green-500' : 
                                                client.status === 'Pending' ? 'bg-yellow-500' : 
                                                'bg-gray-500'
                                            }`}
                                        ></span>
                                        {client.name}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>
        </div>
    );
};


export default Sidebar;
