import React, { useState, useMemo, useEffect } from 'react'; 
import { 
    PlusIcon, PencilSquareIcon, TrashIcon, CloudArrowUpIcon, FunnelIcon,
    ArrowPathIcon, ShieldExclamationIcon, ChartBarIcon, MagnifyingGlassIcon 
} from '@heroicons/react/24/outline';
import CredentialsTable from '../components/CredentialsTable';
import Pagination from '../components/Pagination';
import UserActivityModal from '../components/UserActivityModal';
import VulnerabilityTable from '../components/VulnerabilityTable'; 


// --- UTILITY FUNCTIONS ---
const convertToCSV = (jsonArray) => {
    if (jsonArray.length === 0) return '';
    const header = Object.keys(jsonArray[0]).join(',');
    const rows = jsonArray.map(obj => 
        Object.values(obj).map(value => 
            `\"${String(value).replace(/\"/g, '\"\"')}\"`
        ).join(',')
    );
    return [header, ...rows].join('\n');
};

const downloadCSV = (csvString, filename) => {
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) { 
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

const DashboardPage = ({ 
    activeClient, 
    onOpenCredentialModal, 
    onOpenVulnerabilityModal,
    onEditCredential, 
    onDeleteCredential, 
    onEditVulnerability, 
    onDeleteVulnerability,
    onOpenBulkUploadModal,
    setIsActivityModalOpen,
    setIsViewAnalyticsModalOpen,
    onBulkDeleteCredentials,
    onBulkDeleteVulnerabilities,
    onOpenEditClientModal,
}) => {
    // --- STATE MANAGEMENT ---
    
    // Search/Filter State
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSeverity, setFilterSeverity] = useState('');

    // Pagination State for Credentials
    const [credentialsCurrentPage, setCredentialsCurrentPage] = useState(1);
    const [credentialsItemsPerPage] = useState(10);

    // Pagination State for Vulnerabilities
    const [vulnerabilitiesCurrentPage, setVulnerabilitiesCurrentPage] = useState(1);
    const [vulnerabilitiesItemsPerPage] = useState(10);

    // Tab State
    const [activeTab, setActiveTab] = useState('credentials');

    // Selection State for Bulk Operations
    const [selectedCredentials, setSelectedCredentials] = useState(new Set());
    const [selectedVulnerabilities, setSelectedVulnerabilities] = useState(new Set());


    // --- HANDLERS ---
    
    // Pagination Handlers
    const handleCredentialsPageChange = (page) => setCredentialsCurrentPage(page);
    const handleVulnerabilitiesPageChange = (page) => setVulnerabilitiesCurrentPage(page);

    // Search Handler
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setCredentialsCurrentPage(1);
        setVulnerabilitiesCurrentPage(1);
    };

    // Filter Handler
    const handleFilterChange = (e) => {
        setFilterSeverity(e.target.value);
        setCredentialsCurrentPage(1);
        setVulnerabilitiesCurrentPage(1);
    };

    // Credential Selection Handlers
    const handleToggleCredential = (credentialId) => {
        const newSelection = new Set(selectedCredentials);
        if (newSelection.has(credentialId)) {
            newSelection.delete(credentialId);
        } else {
            newSelection.add(credentialId);
        }
        setSelectedCredentials(newSelection);
    };

    const handleToggleAllCredentials = (credentials) => {
        const allVisibleIds = credentials.map(c => c.id);
        const allSelected = allVisibleIds.every(id => selectedCredentials.has(id));

        if (allSelected) {
            const newSelection = new Set(selectedCredentials);
            allVisibleIds.forEach(id => newSelection.delete(id));
            setSelectedCredentials(newSelection);
        } else {
            const newSelection = new Set(selectedCredentials);
            allVisibleIds.forEach(id => newSelection.add(id));
            setSelectedCredentials(newSelection);
        }
    };
    
    // Vulnerability Selection Handlers
    const handleToggleVulnerability = (vulnerabilityId) => {
        const newSelection = new Set(selectedVulnerabilities);
        if (newSelection.has(vulnerabilityId)) {
            newSelection.delete(vulnerabilityId);
        } else {
            newSelection.add(vulnerabilityId);
        }
        setSelectedVulnerabilities(newSelection);
    };

    const handleToggleAllVulnerabilities = (vulnerabilities) => {
        const allVisibleIds = vulnerabilities.map(v => v.id);
        const allSelected = allVisibleIds.every(id => selectedVulnerabilities.has(id));

        if (allSelected) {
            const newSelection = new Set(selectedVulnerabilities);
            allVisibleIds.forEach(id => newSelection.delete(id));
            setSelectedVulnerabilities(newSelection);
        } else {
            const newSelection = new Set(selectedVulnerabilities);
            allVisibleIds.forEach(id => newSelection.add(id));
            setSelectedVulnerabilities(newSelection);
        }
    };

    // Bulk Delete Handlers
    const handleBulkDeleteCredentials = () => {
        if (selectedCredentials.size > 0) {
            if (window.confirm(`Are you sure you want to delete ${selectedCredentials.size} selected credentials?`)) {
                onBulkDeleteCredentials(Array.from(selectedCredentials));
                setSelectedCredentials(new Set());
            }
        }
    };
    
    const handleBulkDeleteVulnerabilities = () => {
        if (selectedVulnerabilities.size > 0) {
             if (window.confirm(`Are you sure you want to delete ${selectedVulnerabilities.size} selected vulnerabilities?`)) {
                onBulkDeleteVulnerabilities(Array.from(selectedVulnerabilities));
                setSelectedVulnerabilities(new Set());
            }
        }
    };


    // Export Handlers
    const handleExportCredentials = () => {
        if (!activeClient || activeClient.credentials.length === 0) return alert('No data to export.');
        const csv = convertToCSV(activeClient.credentials);
        downloadCSV(csv, `${activeClient.name}_credentials_export_${new Date().toISOString().split('T')[0]}.csv`);
    };
    
    const handleExportVulnerabilities = () => {
        if (!activeClient || activeClient.vulnerabilities.length === 0) return alert('No data to export.');
        const csv = convertToCSV(activeClient.vulnerabilities);
        downloadCSV(csv, `${activeClient.name}_vulnerabilities_export_${new Date().toISOString().split('T')[0]}.csv`);
    };


    // --- DATA FILTERING & PAGINATION LOGIC (MEMOIZED) ---
    const filteredCredentials = useMemo(() => {
        if (!activeClient) return [];
        let data = activeClient.credentials;

        if (searchTerm) {
            const lowerCaseSearch = searchTerm.toLowerCase();
            data = data.filter(c => 
                c.email.toLowerCase().includes(lowerCaseSearch) ||
                c.url.toLowerCase().includes(lowerCaseSearch) ||
                c.source.toLowerCase().includes(lowerCaseSearch)
            );
        }

        if (filterSeverity) {
            data = data.filter(c => c.severity === filterSeverity);
        }
        
        return data;
    }, [activeClient, searchTerm, filterSeverity]);

    const filteredVulnerabilities = useMemo(() => {
        if (!activeClient) return [];
        let data = activeClient.vulnerabilities;

        if (searchTerm) {
            const lowerCaseSearch = searchTerm.toLowerCase();
            data = data.filter(v => 
                v.vulnerabilityTitle.toLowerCase().includes(lowerCaseSearch) ||
                v.category.toLowerCase().includes(lowerCaseSearch) ||
                v.vulnerableUrl.toLowerCase().includes(lowerCaseSearch)
            );
        }

        if (filterSeverity) {
            data = data.filter(v => v.severity === filterSeverity);
        }
        
        return data;
    }, [activeClient, searchTerm, filterSeverity]);


    // Credential Pagination Logic
    const totalCredentials = filteredCredentials.length;
    const credentialsOffset = (credentialsCurrentPage - 1) * credentialsItemsPerPage;
    const credentialsToDisplay = filteredCredentials.slice(
        credentialsOffset, 
        credentialsOffset + credentialsItemsPerPage
    );
    const isAllCredsVisibleSelected = credentialsToDisplay.length > 0 && credentialsToDisplay.every(c => selectedCredentials.has(c.id));

    // Vulnerability Pagination Logic
    const totalVulnerabilities = filteredVulnerabilities.length;
    const vulnerabilitiesOffset = (vulnerabilitiesCurrentPage - 1) * vulnerabilitiesItemsPerPage;
    const vulnerabilitiesToDisplay = filteredVulnerabilities.slice(
        vulnerabilitiesOffset, 
        vulnerabilitiesOffset + vulnerabilitiesItemsPerPage
    );
    const isAllVulnsVisibleSelected = vulnerabilitiesToDisplay.length > 0 && vulnerabilitiesToDisplay.every(v => selectedVulnerabilities.has(v.id));

    
    // --- MAIN RENDER ---
    if (!activeClient) {
        return (
            <div className="p-6 h-full flex items-center justify-center">
                <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-blue-200">
                    <ShieldExclamationIcon className="h-10 w-10 text-blue-500 mx-auto mb-3" />
                    <h2 className="text-2xl font-semibold text-gray-800">No Client Selected</h2>
                    <p className="mt-2 text-gray-600">
                        Please select a client from the sidebar to view their dark web monitoring data.
                    </p>
                </div>
            </div>
        );
    }


    return (
        <div className="p-6">
            
            {/* 1. Client Header and Actions */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    Dashboard: {activeClient.name} <span className={`text-sm font-medium px-3 py-1 ml-2 rounded-full ${activeClient.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {activeClient.status}
                    </span>
                </h1>
                
                <div className="flex space-x-3">
                    <button
                        onClick={onOpenEditClientModal}
                        className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                        title="Edit Client Details"
                    >
                        <PencilSquareIcon className="h-5 w-5 mr-1" />
                        Edit Client
                    </button>
                    <button
                        onClick={() => setIsViewAnalyticsModalOpen(true)}
                        className="flex items-center px-4 py-2 text-sm font-medium text-green-600 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                        title="View Client Analytics"
                    >
                        <ChartBarIcon className="h-5 w-5 mr-1" />
                        Analytics
                    </button>
                </div>
            </div>

            {/* 2. Tabs for Data View */}
            <div className="mb-6 flex space-x-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('credentials')}
                    className={`px-4 py-2 text-lg font-semibold transition-colors ${
                        activeTab === 'credentials' 
                        ? 'text-blue-600 border-b-2 border-blue-600' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Breached Credentials ({activeClient.credentials.length})
                </button>
                <button
                    onClick={() => setActiveTab('vulnerabilities')}
                    className={`px-4 py-2 text-lg font-semibold transition-colors ${
                        activeTab === 'vulnerabilities' 
                        ? 'text-blue-600 border-b-2 border-blue-600' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Vulnerabilities ({activeClient.vulnerabilities.length})
                </button>
            </div>
            
            {/* 3. Data Tables and Controls */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                
                {/* --- Shared Search and Filter Bar --- */}
                <div className="flex space-x-4 mb-4">
                    <div className="relative flex-1">
                        <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            value={searchTerm}
                            onChange={handleSearch}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                        />
                    </div>
                    <div className="relative">
                        <FunnelIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <select
                            value={filterSeverity}
                            onChange={handleFilterChange}
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow appearance-none bg-white"
                        >
                            <option value="">All Severities</option>
                            <option value="Critical">Critical</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                </div>

                {/* --- Credentials Table Controls --- */}
                {activeClient && activeTab === 'credentials' && (
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">
                            Credential Records 
                        </h2>
                        
                        <div className="flex space-x-3">
                            <button
                                onClick={handleBulkDeleteCredentials}
                                disabled={selectedCredentials.size === 0}
                                title={`Bulk Delete ${selectedCredentials.size} Records`}
                                className={`flex items-center p-2 text-sm font-medium rounded-lg shadow-sm transition-colors ${
                                    selectedCredentials.size > 0 
                                    ? 'bg-red-600 text-white hover:bg-red-700' 
                                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                }`}
                            >
                                <TrashIcon className="h-5 w-5" />
                            </button>

                            <button
                                onClick={onOpenBulkUploadModal}
                                title="Bulk Upload Credentials"
                                className="flex items-center p-2 text-sm font-medium text-blue-600 border border-blue-600 bg-white rounded-lg shadow-sm hover:bg-blue-50 transition-colors"
                            >
                                <CloudArrowUpIcon className="h-5 w-5" />
                            </button>
                            
                            <button
                                onClick={() => onOpenCredentialModal()}
                                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
                            >
                                <PlusIcon className="h-5 w-5 mr-1" />
                                Add New
                            </button>

                            <button
                                onClick={handleExportCredentials}
                                className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg shadow-sm hover:bg-gray-300 transition-colors"
                            >
                                <ArrowPathIcon className="h-5 w-5 mr-1" />
                                Export CSV
                            </button>
                        </div>
                    </div>
                )}
                
                {/* --- Credentials Table Content --- */}
                {activeClient && activeTab === 'credentials' && (
                    <>
                        <CredentialsTable 
                            credentials={credentialsToDisplay} 
                            onEdit={onEditCredential} 
                            onDelete={onDeleteCredential}
                            selectedCredentials={selectedCredentials}
                            onToggleCredential={handleToggleCredential}
                            onToggleAllCredentials={() => handleToggleAllCredentials(credentialsToDisplay)}
                            isAllSelected={isAllCredsVisibleSelected}
                        />

                        <Pagination
                            totalItems={totalCredentials}
                            itemsPerPage={credentialsItemsPerPage}
                            currentPage={credentialsCurrentPage}
                            onPageChange={handleCredentialsPageChange}
                        />
                    </>
                )}


                {/* --- Vulnerabilities Table Controls --- */}
                {activeClient && activeTab === 'vulnerabilities' && (
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">
                            Vulnerability Records
                        </h2>
                        <div className="flex space-x-3">
                            
                            <button
                                onClick={handleBulkDeleteVulnerabilities}
                                disabled={selectedVulnerabilities.size === 0}
                                title={`Bulk Delete ${selectedVulnerabilities.size} Records`}
                                className={`flex items-center p-2 text-sm font-medium rounded-lg shadow-sm transition-colors ${
                                    selectedVulnerabilities.size > 0 
                                    ? 'bg-red-600 text-white hover:bg-red-700' 
                                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                }`}
                            >
                                <TrashIcon className="h-5 w-5" />
                            </button>
                            
                            <button
                                onClick={onOpenBulkUploadModal}
                                title="Bulk Upload Vulnerabilities"
                                className="flex items-center p-2 text-sm font-medium text-blue-600 border border-blue-600 bg-white rounded-lg shadow-sm hover:bg-blue-50 transition-colors"
                            >
                                <CloudArrowUpIcon className="h-5 w-5" />
                            </button>
                            
                            <button
                                onClick={() => onOpenVulnerabilityModal()}
                                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
                            >
                                <PlusIcon className="h-5 w-5 mr-1" />
                                Add New
                            </button>
                            
                            <button
                                onClick={handleExportVulnerabilities}
                                className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg shadow-sm hover:bg-gray-300 transition-colors"
                            >
                                <ArrowPathIcon className="h-5 w-5 mr-1" />
                                Export CSV
                            </button>
                        </div>
                    </div>
                )}

                {/* --- Vulnerabilities Table Content --- */}
                {activeClient && activeTab === 'vulnerabilities' && (
                    <>
                        <VulnerabilityTable 
                            vulnerabilities={vulnerabilitiesToDisplay}
                            onEdit={onEditVulnerability}
                            onDelete={onDeleteVulnerability}
                            selectedVulnerabilities={selectedVulnerabilities}
                            onToggleVulnerability={handleToggleVulnerability}
                            onToggleAllVulnerabilities={() => handleToggleAllVulnerabilities(vulnerabilitiesToDisplay)}
                            isAllSelected={isAllVulnsVisibleSelected}
                        />

                        <Pagination
                            totalItems={totalVulnerabilities}
                            itemsPerPage={vulnerabilitiesItemsPerPage}
                            currentPage={vulnerabilitiesCurrentPage}
                            onPageChange={handleVulnerabilitiesPageChange}
                        />
                    </>
                )}
            </div>
            
            {/* Modals */}
            <UserActivityModal
                isOpen={false}
                onClose={() => setIsActivityModalOpen(false)}
            />
        </div>
    );
};

export default DashboardPage;