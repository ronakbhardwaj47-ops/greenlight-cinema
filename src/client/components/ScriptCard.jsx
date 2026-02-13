import React from 'react';
import { display, value } from '../utils/fields.js';
import { MockDataService } from '../services/MockDataService.js';

export default function ScriptCard({ script, onSelectScript, size = 'normal' }) {
  const mockService = new MockDataService();
  const { ai } = script;
  
  const title = display(script.u_script_title) || 'Untitled Script';
  const genre = display(script.u_genre) || 'Drama';
  const synopsis = display(script.u_synopsis) || 'No synopsis available';
  const writer = display(script.u_writer_name) || 'Anonymous';
  const scriptId = value(script.sys_id);
  
  // AI Analysis data
  const audienceScore = ai ? display(ai.u_audience_interest_score) : null;
  const riskScore = ai ? display(ai.u_risk_score) : null;
  const budget = ai ? {
    min: display(ai.u_budget_estimated_min),
    max: display(ai.u_budget_estimated_max)
  } : null;

  // Generate background based on genre or use poster type
  const posterType = script.poster || genre.toLowerCase().replace(/[^a-z-]/g, '');
  const posterStyle = mockService.getPosterStyle(posterType);
  
  const backgroundStyle = {
    background: posterStyle.background,
    position: 'relative'
  };
  
  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: posterStyle.overlay,
    zIndex: 1
  };

  const getScoreColorClass = (score) => {
    if (!score || score === 'N/A') return 'cinema-score-low';
    const numScore = parseInt(score, 10);
    if (isNaN(numScore)) return 'cinema-score-low';
    
    if (numScore >= 70) return 'cinema-score-high';
    if (numScore >= 40) return 'cinema-score-medium';
    return 'cinema-score-low';
  };

  const formatBudget = (budget) => {
    if (!budget || (!budget.min && !budget.max)) return 'TBD';
    
    const formatMoney = (amount) => {
      if (!amount) return '';
      const num = parseInt(amount, 10);
      if (isNaN(num)) return '';
      
      if (num >= 1000000) {
        return `$${(num / 1000000).toFixed(1)}M`;
      } else if (num >= 1000) {
        return `$${(num / 1000).toFixed(0)}K`;
      }
      return `$${num}`;
    };

    const minFormatted = formatMoney(budget.min);
    const maxFormatted = formatMoney(budget.max);
    
    if (minFormatted && maxFormatted && minFormatted !== maxFormatted) {
      return `${minFormatted} - ${maxFormatted}`;
    }
    return minFormatted || maxFormatted || 'TBD';
  };

  const truncateText = (text, maxLength) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const cardClassName = `cinema-card cinema-card-aspect-16-9 ${size === 'large' ? 'script-card-large' : 'script-card-normal'}`;

  return (
    <div 
      className={cardClassName}
      onClick={() => onSelectScript(scriptId)}
      style={{ cursor: 'pointer' }}
    >
      <div 
        className="cinema-card-image script-poster"
        style={backgroundStyle}
      >
        <div style={overlayStyle} />
        <div className="poster-content">
          <div className="poster-title">{truncateText(title, 25)}</div>
          <div className="poster-genre">{genre}</div>
        </div>
      </div>
      
      <div className="cinema-card-content">
        {/* Scores Row */}
        {(audienceScore || riskScore) && (
          <div className="script-card-scores">
            {audienceScore && (
              <span className={`cinema-score-badge ${getScoreColorClass(audienceScore)}`}>
                {audienceScore}% Match
              </span>
            )}
            {riskScore && (
              <span className={`cinema-score-badge script-risk-badge ${getScoreColorClass(100 - parseInt(riskScore, 10))}`}>
                Risk: {riskScore}%
              </span>
            )}
          </div>
        )}

        {/* Main Content */}
        <h3 className="script-card-title">
          {truncateText(title, 40)}
        </h3>
        
        <div className="script-card-meta">
          <span className="script-card-genre">{genre}</span>
          <span className="script-card-separator">•</span>
          <span className="script-card-writer">{truncateText(writer, 20)}</span>
        </div>

        {budget && (
          <div className="script-card-budget">
            Budget: {formatBudget(budget)}
          </div>
        )}

        {/* Synopsis (visible on hover for normal size) */}
        <div className="script-card-synopsis">
          {truncateText(synopsis, size === 'large' ? 120 : 80)}
        </div>
      </div>
    </div>
  );
}