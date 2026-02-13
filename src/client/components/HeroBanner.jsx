import React from 'react';
import { display, value } from '../utils/fields.js';

export default function HeroBanner({ featuredScript, onViewDetails, onViewAnalysis }) {
  if (!featuredScript) {
    return (
      <section className="cinema-hero">
        <div className="cinema-hero-background" style={{ 
          background: 'linear-gradient(135deg, #141414, #2d3436)' 
        }} />
        <div className="cinema-hero-gradient" />
        
        <div className="cinema-hero-content">
          <h1 className="cinema-title-hero">Welcome to GreenLight Studio</h1>
          <p className="cinema-subtitle">
            Discover the next generation of cinematic storytelling through AI-powered script analysis
          </p>
        </div>
      </section>
    );
  }

  const { ai } = featuredScript;
  const title = display(featuredScript.u_script_title) || 'Featured Script';
  const synopsis = display(featuredScript.u_synopsis) || 'An exciting new story awaits...';
  const genre = display(featuredScript.u_genre) || 'Drama';
  const writer = display(featuredScript.u_writer_name) || 'Anonymous';
  const scriptId = value(featuredScript.sys_id);
  
  // AI Analysis data
  const audienceScore = ai ? display(ai.u_audience_interest_score) : null;
  const summary = ai ? display(ai.u_summary) : null;
  const targetAudience = ai ? display(ai.u_target_audience) : null;

  // Generate background based on genre
  const genreBackgrounds = {
    action: 'linear-gradient(135deg, rgba(255, 107, 107, 0.8), rgba(238, 90, 36, 0.8)), radial-gradient(circle, #ff6b6b, #ee5a24)',
    drama: 'linear-gradient(135deg, rgba(72, 52, 212, 0.8), rgba(104, 109, 224, 0.8)), radial-gradient(circle, #4834d4, #686de0)',
    comedy: 'linear-gradient(135deg, rgba(249, 202, 36, 0.8), rgba(240, 147, 43, 0.8)), radial-gradient(circle, #f9ca24, #f0932b)',
    horror: 'linear-gradient(135deg, rgba(45, 52, 54, 0.9), rgba(99, 110, 114, 0.8)), radial-gradient(circle, #2d3436, #636e72)',
    romance: 'linear-gradient(135deg, rgba(253, 121, 168, 0.8), rgba(232, 67, 147, 0.8)), radial-gradient(circle, #fd79a8, #e84393)',
    thriller: 'linear-gradient(135deg, rgba(45, 52, 54, 0.9), rgba(99, 110, 114, 0.8)), radial-gradient(circle, #2d3436, #636e72)',
    'sci-fi': 'linear-gradient(135deg, rgba(0, 184, 148, 0.8), rgba(0, 206, 201, 0.8)), radial-gradient(circle, #00b894, #00cec9)',
    fantasy: 'linear-gradient(135deg, rgba(108, 92, 231, 0.8), rgba(162, 155, 254, 0.8)), radial-gradient(circle, #6c5ce7, #a29bfe)',
    default: 'linear-gradient(135deg, rgba(99, 110, 114, 0.8), rgba(45, 52, 54, 0.8)), radial-gradient(circle, #636e72, #2d3436)'
  };

  const genreKey = genre.toLowerCase().replace(/[^a-z-]/g, '');
  const background = genreBackgrounds[genreKey] || genreBackgrounds.default;

  const getScoreColorClass = (score) => {
    if (!score || score === 'N/A') return 'cinema-score-low';
    const numScore = parseInt(score, 10);
    if (isNaN(numScore)) return 'cinema-score-low';
    
    if (numScore >= 70) return 'cinema-score-high';
    if (numScore >= 40) return 'cinema-score-medium';
    return 'cinema-score-low';
  };

  return (
    <section className="cinema-hero">
      <div 
        className="cinema-hero-background"
        style={{ background }}
      />
      <div className="cinema-hero-gradient" />
      
      <div className="cinema-hero-content">
        {/* Badge/Genre */}
        <div className="hero-badges">
          <span className="hero-genre-badge">{genre}</span>
          {audienceScore && (
            <span className={`cinema-score-badge hero-score-badge ${getScoreColorClass(audienceScore)}`}>
              {audienceScore}% Audience Match
            </span>
          )}
        </div>

        {/* Main Title */}
        <h1 className="cinema-title-hero hero-title">
          {title}
        </h1>

        {/* Writer Info */}
        <div className="hero-writer">
          <span>Written by</span>
          <strong>{writer}</strong>
        </div>

        {/* AI Summary or Synopsis */}
        <p className="cinema-subtitle hero-description">
          {summary || synopsis}
        </p>

        {/* Target Audience */}
        {targetAudience && (
          <div className="hero-audience">
            <strong>Target Audience:</strong> {targetAudience}
          </div>
        )}

        {/* Action Buttons */}
        <div className="cinema-hero-actions">
          <button
            className="cinema-btn cinema-btn-primary cinema-btn-large"
            onClick={() => onViewDetails(scriptId)}
          >
            📄 Read Script
          </button>
          
          {ai && (
            <button
              className="cinema-btn cinema-btn-secondary cinema-btn-large"
              onClick={() => onViewAnalysis(scriptId)}
            >
              📊 View AI Analysis
            </button>
          )}
        </div>
      </div>
    </section>
  );
}