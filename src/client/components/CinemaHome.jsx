import React, { useEffect, useState } from 'react';
import { CinemaService } from '../services/CinemaService.js';
import HeroBanner from './HeroBanner.jsx';
import ScriptCard from './ScriptCard.jsx';
import './HeroBanner.css';
import './ScriptCard.css';

export default function CinemaHome({ onNavigate, onSelectScript }) {
  const [cinemaService] = useState(() => new CinemaService());
  const [featuredScript, setFeaturedScript] = useState(null);
  const [trendingScripts, setTrendingScripts] = useState([]);
  const [highRiskScripts, setHighRiskScripts] = useState([]);
  const [recentScripts, setRecentScripts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCinemaData();
  }, []);

  const loadCinemaData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load all data in parallel
      const [trending, highRisk, recent] = await Promise.all([
        cinemaService.getTopRatedScripts(12),
        cinemaService.getHighRiskScripts(12),
        cinemaService.getRecentScripts(12)
      ]);

      setTrendingScripts(trending);
      setHighRiskScripts(highRisk);
      setRecentScripts(recent);

      // Set featured script (highest rated one)
      if (trending && trending.length > 0) {
        setFeaturedScript(trending[0]);
      }

    } catch (err) {
      console.error('Failed to load cinema data:', err);
      setError('Unable to load cinema data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (scriptId) => {
    onSelectScript(scriptId);
    onNavigate('details');
  };

  const handleViewAnalysis = (scriptId) => {
    onSelectScript(scriptId);
    onNavigate('analysis');
  };

  const renderCarousel = (scripts, title, emptyMessage) => {
    if (!scripts || scripts.length === 0) {
      return (
        <section className="cinema-swimlane">
          <div className="cinema-container">
            <h2 className="cinema-title-medium cinema-swimlane-title">{title}</h2>
            <div className="cinema-loading">
              <p className="cinema-caption">{emptyMessage}</p>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="cinema-swimlane">
        <div className="cinema-container">
          <h2 className="cinema-title-medium cinema-swimlane-title">{title}</h2>
          
          <div className="cinema-carousel">
            <div className="cinema-carousel-track">
              {scripts.map((script, index) => (
                <div key={`${title}-${index}`} className="cinema-carousel-item">
                  <ScriptCard 
                    script={script}
                    onSelectScript={handleViewDetails}
                    size="normal"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  if (loading) {
    return (
      <div className="cinema-loading">
        <div className="cinema-spinner"></div>
        <p>Loading your cinema experience...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cinema-container cinema-text-center cinema-mt-4">
        <h2 className="cinema-title-medium">Something went wrong</h2>
        <p className="cinema-subtitle">{error}</p>
        <button 
          className="cinema-btn cinema-btn-primary"
          onClick={loadCinemaData}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="cinema-home">
      {/* Hero/Billboard Section */}
      <HeroBanner
        featuredScript={featuredScript}
        onViewDetails={handleViewDetails}
        onViewAnalysis={handleViewAnalysis}
      />

      {/* Trending Now Swimlane */}
      {renderCarousel(
        trendingScripts, 
        'Trending Now', 
        'No trending scripts available'
      )}

      {/* High Risk / High Reward Swimlane */}
      {renderCarousel(
        highRiskScripts, 
        'High Risk / High Reward', 
        'No high-risk scripts available'
      )}

      {/* New Releases Swimlane */}
      {renderCarousel(
        recentScripts, 
        'New Releases', 
        'No recent submissions available'
      )}

      {/* Call to Action Section */}
      <section className="cinema-cta-section">
        <div className="cinema-container cinema-text-center">
          <h2 className="cinema-title-large cinema-mb-2">Ready to Submit Your Script?</h2>
          <p className="cinema-subtitle cinema-mb-3">
            Join our community of storytellers and get AI-powered insights on your screenplay
          </p>
          <button 
            className="cinema-btn cinema-btn-primary cinema-btn-large"
            onClick={() => onNavigate('submit')}
          >
            Submit Your Script
          </button>
        </div>
      </section>
    </div>
  );
}