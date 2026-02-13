import React, { useState, useEffect } from 'react';
import CinemaNavigation from './components/CinemaNavigation.jsx';
import CinemaHome from './components/CinemaHome.jsx';
import EnhancedScriptSubmissionModal from './components/EnhancedScriptSubmissionModal.jsx';
import AnalyticsDashboard from './components/AnalyticsDashboard.jsx';
import ExecutiveConsole from './components/ExecutiveConsole.jsx';
import './styles/cinemalux-theme.css';
import './components/CinemaNavigation.css';
import './components/EnhancedScriptSubmissionModal.css';
import './components/AnalyticsDashboard.css';
import './components/ExecutiveConsole.css';
import './app.css';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedScript, setSelectedScript] = useState(null);
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setCurrentView(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial load
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view, scriptId) => {
    if (scriptId) {
      setSelectedScript(scriptId);
    }
    
    if (view === 'submit') {
      setShowSubmissionForm(true);
      return;
    }
    
    setCurrentView(view);
    window.location.hash = view;
  };

  const handleScriptSelect = (scriptId) => {
    setSelectedScript(scriptId);
  };

  const handleSubmissionSuccess = (result) => {
    setShowSubmissionForm(false);
    setSuccessMessage('Script submitted successfully! Our AI is now analyzing your screenplay.');
    
    // Clear success message after 5 seconds
    setTimeout(() => {
      setSuccessMessage(null);
    }, 5000);
    
    // Navigate back to home
    navigate('home');
  };

  const handleSubmissionCancel = () => {
    setShowSubmissionForm(false);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
      default:
        return (
          <CinemaHome 
            onNavigate={navigate}
            onSelectScript={handleScriptSelect}
          />
        );
      
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'scripts', label: 'Scripts', icon: '📄' },
    { id: 'analysis', label: 'Analytics', icon: '📊' },
    { id: 'executive', label: 'Executive', icon: '🎯' },
    { id: 'mylist', label: 'My List', icon: '📋' }
  ];
        
      case 'analysis':
        return <AnalyticsDashboard />;
        
      case 'executive':
        return <ExecutiveConsole onNavigate={navigate} />;
        
      case 'mylist':
        return (
          <div className="cinema-container cinema-text-center cinema-mt-4">
            <h2 className="cinema-title-large">My List</h2>
            <p className="cinema-subtitle">Coming Soon - Your saved scripts and watchlist</p>
          </div>
        );
        
      case 'details':
        return (
          <div className="cinema-container cinema-text-center cinema-mt-4">
            <h2 className="cinema-title-large">Script Details</h2>
            <p className="cinema-subtitle">Coming Soon - Detailed script view with AI analysis</p>
            {selectedScript && (
              <p className="cinema-caption">Selected Script ID: {selectedScript}</p>
            )}
            <button 
              className="cinema-btn cinema-btn-secondary cinema-mt-2"
              onClick={() => navigate('home')}
            >
              Back to Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="cinema-app">
      <CinemaNavigation 
        currentView={currentView}
        onNavigate={navigate}
      />
      
      {/* Success Message */}
      {successMessage && (
        <div className="cinema-success-message">
          <div className="cinema-container">
            <div className="success-banner">
              <span className="success-icon">✅</span>
              {successMessage}
            </div>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <main className="cinema-main">
        {renderCurrentView()}
      </main>
      
      {/* Enhanced Script Submission Modal */}
      {showSubmissionForm && (
        <EnhancedScriptSubmissionModal 
          isOpen={showSubmissionForm}
          onSubmit={handleSubmissionSuccess}
          onCancel={handleSubmissionCancel}
        />
      )}
    </div>
  );
}