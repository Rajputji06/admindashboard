import React, { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import DashboardPage from '../pages/DashboardPage';
import LoginPage from '../pages/LoginPage';
import CredentialModal from './CredentialModal'; 
import BulkUploadModal from './BulkUploadModal'; 
import EditClientModal from './EditClientModal';
import VulnerabilityModal from './VulnerabilityModal';
import AnalyticsModal from './AnalyticsModal';
import { clientAPI, credentialAPI, vulnerabilityAPI } from '../services/api';

const Layout = () => {
    // Authentication State
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('authToken') === 'valid');

    // Client/Data State
    const [clients, setClients] = useState([]);
    const [activeClient, setActiveClient] = useState(null);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [isCredentialModalOpen, setIsCredentialModalOpen] = useState(false);
    const [credentialToEdit, setCredentialToEdit] = useState(null);
    const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);
    const [isEditClientModalOpen, setIsEditClientModalOpen] = useState(false);
    const [clientToEdit, setClientToEdit] = useState(null);
    const [isVulnerabilityModalOpen, setIsVulnerabilityModalOpen] = useState(false);
    const [vulnerabilityToEdit, setVulnerabilityToEdit] = useState(null);
    const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
    const [isViewAnalyticsModalOpen, setIsViewAnalyticsModalOpen] = useState(false);

    // Dark Mode State
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode');
        return saved ? JSON.parse(saved) : false;
    });

    // Fetch clients from backend on mount
    useEffect(() => {
        if (isLoggedIn) {
            fetchClients();
        }
    }, [isLoggedIn]);

    // Apply dark mode class to root div
    useEffect(() => {
        const root = document.getElementById('root');
        if (root) {
            if (isDarkMode) {
                root.classList.add('dark-mode');
            } else {
                root.classList.remove('dark-mode');
            }
        }
    }, [isDarkMode]);

    // Fetch all clients from backend
    const fetchClients = async () => {
        try {
            setLoading(true);
            const data = await clientAPI.getAll();
            setClients(data);
            if (data.length > 0 && !activeClient) {
                setActiveClient(data[0]);
            }
        } catch (error) {
            console.error('Error fetching clients:', error);
            alert('Failed to load clients. Please check your backend connection.');
        } finally {
            setLoading(false);
        }
    };

    // --- AUTH HANDLERS ---
    const handleLogin = (username, password) => {
        if (username === 'admin' && password === 'password') {
            localStorage.setItem('authToken', 'valid');
            setIsLoggedIn(true);
            return true;
        } else {
            alert('Invalid credentials. Use admin / password');
            return false;
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setIsLoggedIn(false);
        setActiveClient(null);
    };

    // --- CLIENT HANDLERS (CRUD) ---

    const handleAddClient = async (newClientData) => {
        try {
            const newClient = await clientAPI.create(newClientData);
            setClients(prevClients => [...prevClients, newClient]);
            setActiveClient(newClient);
            alert(`Client ${newClient.name} added successfully!`);
        } catch (error) {
            console.error('Error adding client:', error);
            alert('Failed to add client. Please try again.');
        }
    };

    const handleUpdateClient = async (updatedClientData) => {
        try {
            const updatedClient = await clientAPI.update(updatedClientData._id, {
                name: updatedClientData.name,
                code: updatedClientData.code,
                status: updatedClientData.status,
                priority: updatedClientData.priority,
            });
            
            setClients(prevClients => prevClients.map(c => 
                c._id === updatedClient._id ? updatedClient : c
            ));
            
            if (activeClient && activeClient._id === updatedClient._id) {
                setActiveClient(updatedClient);
            }
            
            alert(`Client ${updatedClient.name} updated successfully!`);
        } catch (error) {
            console.error('Error updating client:', error);
            alert('Failed to update client. Please try again.');
        }
    };

    // --- CREDENTIAL HANDLERS (CRUD) ---

    const handleOpenCredentialModal = (credential = null) => {
        setCredentialToEdit(credential);
        setIsCredentialModalOpen(true);
    };

    const handleCloseCredentialModal = () => {
        setIsCredentialModalOpen(false);
        setCredentialToEdit(null);
    };

    const handleAddCredential = async (newCredential) => {
        if (!activeClient) return;
        
        try {
            const updatedClient = await credentialAPI.create(activeClient._id, newCredential);
            setClients(prevClients => prevClients.map(c => 
                c._id === updatedClient._id ? updatedClient : c
            ));
            setActiveClient(updatedClient);
            handleCloseCredentialModal();
            alert('Credential added successfully!');
        } catch (error) {
            console.error('Error adding credential:', error);
            alert('Failed to add credential. Please try again.');
        }
    };

    const handleUpdateCredential = async (updatedCredential) => {
        if (!activeClient) return;
        
        try {
            const updatedClient = await credentialAPI.update(
                activeClient._id,
                updatedCredential._id,
                updatedCredential
            );
            setClients(prevClients => prevClients.map(c => 
                c._id === updatedClient._id ? updatedClient : c
            ));
            setActiveClient(updatedClient);
            handleCloseCredentialModal();
            alert('Credential updated successfully!');
        } catch (error) {
            console.error('Error updating credential:', error);
            alert('Failed to update credential. Please try again.');
        }
    };

    const handleDeleteCredential = async (credentialId) => {
        if (!activeClient || !window.confirm("Are you sure you want to delete this credential?")) return;
        
        try {
            await credentialAPI.delete(activeClient._id, credentialId);
            await fetchClients();
            // Update active client
            const updatedClient = clients.find(c => c._id === activeClient._id);
            if (updatedClient) setActiveClient(updatedClient);
            alert('Credential deleted successfully!');
        } catch (error) {
            console.error('Error deleting credential:', error);
            alert('Failed to delete credential. Please try again.');
        }
    };

    const handleBulkDeleteCredentials = async (idsToDelete) => {
        if (!activeClient) return;
        
        try {
            await credentialAPI.bulkDelete(activeClient._id, idsToDelete);
            await fetchClients();
            const updatedClient = clients.find(c => c._id === activeClient._id);
            if (updatedClient) setActiveClient(updatedClient);
            alert(`Successfully deleted ${idsToDelete.length} credentials!`);
        } catch (error) {
            console.error('Error bulk deleting credentials:', error);
            alert('Failed to delete credentials. Please try again.');
        }
    };

    // --- VULNERABILITY HANDLERS (CRUD) ---
    
    const handleOpenVulnerabilityModal = (vulnerability = null) => {
        setVulnerabilityToEdit(vulnerability);
        setIsVulnerabilityModalOpen(true);
    };

    const handleCloseVulnerabilityModal = () => {
        setIsVulnerabilityModalOpen(false);
        setVulnerabilityToEdit(null);
    };

    const handleAddVulnerability = async (newVulnerability) => {
        if (!activeClient) return;
        
        try {
            const updatedClient = await vulnerabilityAPI.create(activeClient._id, newVulnerability);
            setClients(prevClients => prevClients.map(c => 
                c._id === updatedClient._id ? updatedClient : c
            ));
            setActiveClient(updatedClient);
            handleCloseVulnerabilityModal();
            alert('Vulnerability added successfully!');
        } catch (error) {
            console.error('Error adding vulnerability:', error);
            alert('Failed to add vulnerability. Please try again.');
        }
    };

    const handleUpdateVulnerability = async (updatedVulnerability) => {
        if (!activeClient) return;
        
        try {
            const updatedClient = await vulnerabilityAPI.update(
                activeClient._id,
                updatedVulnerability._id,
                updatedVulnerability
            );
            setClients(prevClients => prevClients.map(c => 
                c._id === updatedClient._id ? updatedClient : c
            ));
            setActiveClient(updatedClient);
            handleCloseVulnerabilityModal();
            alert('Vulnerability updated successfully!');
        } catch (error) {
            console.error('Error updating vulnerability:', error);
            alert('Failed to update vulnerability. Please try again.');
        }
    };
    
    const handleDeleteVulnerability = async (vulnerabilityId) => {
        if (!activeClient || !window.confirm("Are you sure you want to delete this vulnerability?")) return;
        
        try {
            await vulnerabilityAPI.delete(activeClient._id, vulnerabilityId);
            await fetchClients();
            const updatedClient = clients.find(c => c._id === activeClient._id);
            if (updatedClient) setActiveClient(updatedClient);
            alert('Vulnerability deleted successfully!');
        } catch (error) {
            console.error('Error deleting vulnerability:', error);
            alert('Failed to delete vulnerability. Please try again.');
        }
    };

    const handleBulkDeleteVulnerabilities = async (idsToDelete) => {
        if (!activeClient) return;
        
        try {
            await vulnerabilityAPI.bulkDelete(activeClient._id, idsToDelete);
            await fetchClients();
            const updatedClient = clients.find(c => c._id === activeClient._id);
            if (updatedClient) setActiveClient(updatedClient);
            alert(`Successfully deleted ${idsToDelete.length} vulnerabilities!`);
        } catch (error) {
            console.error('Error bulk deleting vulnerabilities:', error);
            alert('Failed to delete vulnerabilities. Please try again.');
        }
    };

    // --- BULK UPLOAD HANDLER ---
    const handleBulkUploadData = async (parsedData, dataType) => {
        if (!activeClient) {
            alert("Please select a client before bulk uploading.");
            return;
        }
        
        console.log('Starting bulk upload...', { dataType, rowCount: parsedData.length });
        
        try {
            let successCount = 0;
            let errorCount = 0;
            const errors = [];

            // Process each item sequentially to better track errors
            for (let i = 0; i < parsedData.length; i++) {
                const data = parsedData[i];
                
                try {
                    if (dataType === 'credentials') {
                        // Validate required fields
                        if (!data.email || !data.url) {
                            console.warn(`Row ${i + 1}: Missing required fields (email or url)`);
                            errorCount++;
                            errors.push(`Row ${i + 1}: Missing email or url`);
                            continue;
                        }

                        await credentialAPI.create(activeClient._id, {
                            email: data.email,
                            password: data.password || '●●●●●●●●',
                            url: data.url,
                            source: data.source || 'BreachDB',
                            severity: data.severity || 'Medium',
                            status: data.status || 'Unresolved',
                            dateFound: data.dateFound || new Date().toISOString().split('T')[0],
                        });
                        successCount++;
                    } else {
                        // Validate required fields for vulnerabilities
                        if (!data.vulnerabilityTitle || !data.vulnerableUrl) {
                            console.warn(`Row ${i + 1}: Missing required fields (title or url)`);
                            errorCount++;
                            errors.push(`Row ${i + 1}: Missing vulnerability title or URL`);
                            continue;
                        }

                        await vulnerabilityAPI.create(activeClient._id, {
                            vulnerabilityTitle: data.vulnerabilityTitle,
                            severity: data.severity || 'Medium',
                            cvssScore: data.cvssScore || '',
                            dreadScore: data.dreadScore || '',
                            category: data.category || '',
                            pocId: data.pocId || '',
                            vulnerabilityAbstract: data.vulnerabilityAbstract || '',
                            replicationEffort: data.replicationEffort || 'Medium',
                            impact: data.impact || '',
                            vulnerableUrl: data.vulnerableUrl,
                            remediationRecommendation: data.remediationRecommendation || '',
                            status: data.status || 'Unresolved',
                            dateFound: data.dateFound || new Date().toISOString().split('T')[0],
                        });
                        successCount++;
                    }
                } catch (itemError) {
                    console.error(`Error uploading row ${i + 1}:`, itemError);
                    errorCount++;
                    errors.push(`Row ${i + 1}: ${itemError.message}`);
                }
            }

            // Refresh data from backend
            await fetchClients();
            const updatedClient = clients.find(c => c._id === activeClient._id);
            if (updatedClient) {
                setActiveClient(updatedClient);
            }
            
            setIsBulkUploadModalOpen(false);

            // Show detailed result
            if (errorCount === 0) {
                alert(`✅ Successfully uploaded all ${successCount} ${dataType}!`);
            } else {
                alert(`⚠️ Upload completed with issues:\n✅ Success: ${successCount}\n❌ Failed: ${errorCount}\n\nErrors:\n${errors.slice(0, 5).join('\n')}${errorCount > 5 ? '\n... and more' : ''}`);
            }

            console.log('Bulk upload completed:', { successCount, errorCount });
        } catch (error) {
            console.error('Bulk upload error:', error);
            alert(`❌ Failed to upload data: ${error.message}\n\nPlease check:\n1. Backend server is running\n2. MongoDB is connected\n3. CSV format is correct`);
            setIsBulkUploadModalOpen(false);
        }
    };
    
    // --- RENDER LOGIC ---

    if (!isLoggedIn) {
        return <LoginPage onLogin={handleLogin} />;
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-100">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading clients...</p>
                </div>
            </div>
        );
    }

    const currentActiveClient = clients.find(c => c._id === activeClient?._id) || clients[0];
    
    const dashboardComponent = (
        <DashboardPage
            activeClient={currentActiveClient}
            
            // Credential CRUD
            onOpenCredentialModal={handleOpenCredentialModal}
            onEditCredential={handleOpenCredentialModal}
            onDeleteCredential={handleDeleteCredential}
            onBulkDeleteCredentials={handleBulkDeleteCredentials}

            // Vulnerability CRUD
            onOpenVulnerabilityModal={handleOpenVulnerabilityModal}
            onEditVulnerability={handleOpenVulnerabilityModal}
            onDeleteVulnerability={handleDeleteVulnerability}
            onBulkDeleteVulnerabilities={handleBulkDeleteVulnerabilities}

            // Bulk Upload
            onOpenBulkUploadModal={() => setIsBulkUploadModalOpen(true)}
            
            // Modal Toggles
            setIsActivityModalOpen={setIsActivityModalOpen}
            setIsViewAnalyticsModalOpen={setIsViewAnalyticsModalOpen}
            
            // Edit Client Modal Handler
            onOpenEditClientModal={() => {
                setClientToEdit(currentActiveClient);
                setIsEditClientModalOpen(true);
            }}

            // Dark Mode
            isDarkMode={isDarkMode}
        />
    );

    return (
        <div className={`flex h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            {/* Sidebar */}
            <Sidebar
                clients={clients}
                activeClient={currentActiveClient}
                setActiveClient={id => setActiveClient(clients.find(c => c._id === id))}
                setIsActivityModalOpen={setIsActivityModalOpen}
                setIsAddClientModalOpen={() => {
                    setClientToEdit(null);
                    setIsEditClientModalOpen(true);
                }}
                setIsViewAnalyticsModalOpen={setIsViewAnalyticsModalOpen}
                isDarkMode={isDarkMode}
            />

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <Header onLogout={handleLogout} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto">
                    {dashboardComponent}
                </main>
            </div>
            
            {/* Modal Components */}
            <CredentialModal
                isOpen={isCredentialModalOpen}
                onClose={handleCloseCredentialModal} 
                onSave={credentialToEdit ? handleUpdateCredential : handleAddCredential} 
                initialData={credentialToEdit} 
            />
            <BulkUploadModal
                isOpen={isBulkUploadModalOpen}
                onClose={() => setIsBulkUploadModalOpen(false)}
                onUpload={handleBulkUploadData}
            />
            <EditClientModal
                isOpen={isEditClientModalOpen}
                onClose={() => {
                    setIsEditClientModalOpen(false);
                    setClientToEdit(null);
                }}
                initialData={clientToEdit}
                onSave={clientToEdit ? handleUpdateClient : handleAddClient}
            />
            <VulnerabilityModal
                isOpen={isVulnerabilityModalOpen}
                onClose={handleCloseVulnerabilityModal}
                onSave={vulnerabilityToEdit ? handleUpdateVulnerability : handleAddVulnerability}
                initialData={vulnerabilityToEdit} 
            />
            <AnalyticsModal
                isOpen={isViewAnalyticsModalOpen}
                onClose={() => setIsViewAnalyticsModalOpen(false)}
                activeClient={currentActiveClient}
            />
        </div>
    );
};

export default Layout;