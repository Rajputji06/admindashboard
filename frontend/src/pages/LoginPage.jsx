// src/pages/LoginPage.jsx (COMPLETE, CORRECTED FILE)
import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
    // 1. Local State to capture user input
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    // 2. Handler for form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Pass the captured state values to the onLogin prop from Layout.jsx
        onLogin(username, password); 
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl border border-gray-200">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-blue-600">Login to MAYONG</h2>
                    <p className="mt-2 text-sm text-gray-500">Use admin / password</p>
                </div>
                
                <form className="space-y-4" onSubmit={handleSubmit}>
                    {/* Username Field */}
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            autoComplete="username"
                            required
                            value={username} // ⬅️ Controlled component: value tied to state
                            onChange={(e) => setUsername(e.target.value)} // ⬅️ Updates state on change
                            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    
                    {/* Password Field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password} // ⬅️ Controlled component: value tied to state
                            onChange={(e) => setPassword(e.target.value)} // ⬅️ Updates state on change
                            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    
                    {/* Sign In Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            Sign In
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;     