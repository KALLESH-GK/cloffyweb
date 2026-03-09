import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/Homepage';
import MenuPage from './pages/MenuPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <Router>
      {/* Navbar will be visible on all pages */}
    
      
      <Routes>
        {/* Home route */}
        <Route path="/" element={<HomePage />} />
        
        {/* Menu route */}
        <Route path="/menu" element={<MenuPage />} />
         <Route path="/Contact" element={<ContactPage/>} />
          <Route path="/about" element={<AboutPage/>} />
        
        {/* Add more routes as needed */}
      </Routes>
      
      {/* Footer will be visible on all pages */}
    
    </Router>
    
  );
}

export default App;