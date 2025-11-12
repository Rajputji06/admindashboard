// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './components/Layout'; 

const App = () => {
    // FIX: isAuthenticated state is managed at the highest level
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    return (
        <Router>
            {/* The Layout component receives the authentication state and the setter */}
            <Layout 
                isAuthenticated={isAuthenticated} 
                setIsAuthenticated={setIsAuthenticated} 
            />
        </Router>
    );
};

export default App;