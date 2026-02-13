import React, { useEffect, useState } from 'react';
import { FilmIndustryMockService } from '../services/FilmIndustryMockService.js';
import { display, value } from '../utils/fields.js';

export default function ExecutiveConsole({ onNavigate }) {
  const [filmService] = useState(() => new FilmIndustryMockService());
  const [pendingDecisions, setPendingDecisions] = useState([]);
  const [selectedScript, setSelectedScript] = useState(null);
  const [decisionModal, setDecisionModal] = useState(false);
  const [executiveOverrides, setExecutiveOverrides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExecutiveData();
  }, []);

  const loadExecutiveData = async () => {
    setLoading(true);
    try {
      const [pending, overrides] = await Promise.all([
        filmService.getPendingDecisions(),
        filmService.getExecutiveOverrides()
      ]);
      
      setPendingDecisions(pending);
      setExecutiveOverrides(overrides);
    } catch (error) {
      console.error('Failed to load executive data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return `$${(amount / 1000).toFixed(0)}K`;
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#28a745';
    if (score >= 50) return '#ffc107';
    return '#dc3545';
  };

  const getRiskLevel = (score) => {
    if (score >= 70) return { label: 'High', color: '#dc3545' };
    if (score >= 40) return { label: 'Medium', color: '#ffc107' };
    return { label: 'Low', color: '#28a745' };
  };

  const handleScriptSelect = (script) => {
    setSelectedScript(script);
    setDecisionModal(true);
  };

  const handleDecision = async (decision, reasoning) => {
    // Simulate decision processing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Executive Decision:', {
      script: selectedScript.u_script_title.display_value,
      decision,
      reasoning
    });
    
    setDecisionModal(false);
    setSelectedScript(null);
    // Reload data to reflect changes
    loadExecutiveData();
  };

  if (loading) {
    return (
      <div className="executive-console-loading">
        <div className="cinema-spinner"></div>
        <p>Loading executive dashboard...</p>
      </div>
    );
  }

  return (
    <div className="executive-console">
      <div className="cinema-container">
        {/* Console Header */}
        <div className="console-header">
          <div className="header-content">
            <h1 className="cinema-title-large">Executive Decision Console</h1>
            <p className="cinema-subtitle">AI-Assisted Production Intelligence & Decision Governance</p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-value">{pendingDecisions.length}</span>
              <span className="stat-label">Pending Decisions</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{executiveOverrides.length}</span>
              <span className="stat-label">Recent Overrides</span>
            </div>
          </div>
        </div>

        {/* Pending Decisions */}
        <div className="decisions-section">
          <div className="section-header">
            <h2>Scripts Requiring Executive Decision</h2>
            <p>AI analysis complete • Awaiting final approval</p>
          </div>

          {pendingDecisions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <h3>No Pending Decisions</h3>
              <p>All scripts in pipeline have been processed</p>
            </div>
          ) : (
            <div className="scripts-grid">
              {pendingDecisions.map((script) => (
                <div key={script.sys_id.value} className="decision-card">
                  <div className="script-header">
                    <div className="script-info">
                      <h3 className="script-title">{display(script.u_script_title)}</h3>
                      <div className="script-meta">
                        <span className="genre-tag">{display(script.u_genre)}</span>
                        <span className="writer">by {display(script.u_writer_name)}</span>
                      </div>
                    </div>
                    <div className="ai-score">
                      <div 
                        className="score-circle"
                        style={{ 
                          background: `conic-gradient(${getScoreColor(script.decision?.u_greenlight_score?.value || 64)} ${(script.decision?.u_greenlight_score?.value || 64) * 3.6}deg, #e0e0e0 0deg)`
                        }}
                      >
                        <span className="score-value">{script.decision?.u_greenlight_score?.value || 64}</span>
                      </div>
                      <span className="score-label">AI Score</span>
                    </div>
                  </div>

                  {script.ai && (
                    <div className="ai-insights">
                      <div className="insight-row">
                        <div className="insight-item">
                          <span className="insight-label">Audience Appeal</span>
                          <div className="insight-bar">
                            <div 
                              className="bar-fill"
                              style={{ 
                                width: `${script.ai.u_audience_interest_score.value}%`,
                                background: getScoreColor(script.ai.u_audience_interest_score.value)
                              }}
                            />
                            <span className="bar-value">{script.ai.u_audience_interest_score.value}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="insight-row">
                        <div className="insight-item">
                          <span className="insight-label">Risk Level</span>
                          <div className="risk-indicator">
                            <span 
                              className="risk-badge"
                              style={{ background: getRiskLevel(script.ai.u_risk_score.value).color }}
                            >
                              {getRiskLevel(script.ai.u_risk_score.value).label}
                            </span>
                            <span className="risk-value">{script.ai.u_risk_score.value}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="insight-row">
                        <div className="insight-item">
                          <span className="insight-label">Budget Range</span>
                          <span className="budget-range">
                            {formatCurrency(parseInt(script.ai.u_budget_estimated_min.value))} - {formatCurrency(parseInt(script.ai.u_budget_estimated_max.value))}
                          </span>
                        </div>
                      </div>

                      <div className="insight-row">
                        <div className="insight-item similarity">
                          <span className="insight-label">Similar to:</span>
                          <span className="similar-titles">{script.ai.u_similar_titles.value}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="synopsis">
                    <p>{display(script.u_synopsis)}</p>
                  </div>

                  <div className="card-actions">
                    <button 
                      className="action-btn secondary"
                      onClick={() => console.log('View full analysis')}
                    >
                      📊 Full Analysis
                    </button>
                    <button 
                      className="action-btn primary decision-btn"
                      onClick={() => handleScriptSelect(script)}
                    >
                      🎯 Make Decision
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Executive Overrides */}
        {executiveOverrides.length > 0 && (
          <div className="overrides-section">
            <div className="section-header">
              <h2>Recent Executive Overrides</h2>
              <p>Decisions where executives overrode AI recommendations</p>
            </div>

            <div className="overrides-list">
              {executiveOverrides.map((script) => (
                <div key={script.sys_id.value} className="override-card">
                  <div className="override-header">
                    <div className="script-info">
                      <h4>{display(script.u_script_title)}</h4>
                      <span className="override-decision">
                        {script.decision.u_decision.display_value === 'approved' ? '✅ Approved' : '❌ Rejected'} 
                        (Override)
                      </span>
                    </div>
                    <div className="executive-info">
                      <span className="executive-name">{script.decision.u_decided_by.display_value}</span>
                      <span className="decision-date">
                        {new Date(script.decision.u_decided_on.value).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="override-reasoning">
                    <strong>Executive Reasoning:</strong>
                    <p>{script.decision.u_decision_reasoning.display_value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Decision Modal */}
      {decisionModal && selectedScript && (
        <ExecutiveDecisionModal
          script={selectedScript}
          onDecision={handleDecision}
          onCancel={() => {
            setDecisionModal(false);
            setSelectedScript(null);
          }}
        />
      )}
    </div>
  );
}

// Executive Decision Modal Component
function ExecutiveDecisionModal({ script, onDecision, onCancel }) {
  const [decision, setDecision] = useState('');
  const [reasoning, setReasoning] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!decision || !reasoning.trim()) {
      alert('Please select a decision and provide reasoning');
      return;
    }

    setIsSubmitting(true);
    await onDecision(decision, reasoning);
    setIsSubmitting(false);
  };

  return (
    <div className="decision-modal-overlay">
      <div className="decision-modal">
        <div className="modal-header">
          <h2>Executive Decision Required</h2>
          <button onClick={onCancel} className="close-btn">×</button>
        </div>

        <div className="modal-content">
          <div className="script-summary">
            <h3>{display(script.u_script_title)}</h3>
            <p className="script-genre">{display(script.u_genre)} • by {display(script.u_writer_name)}</p>
            
            {script.ai && (
              <div className="ai-summary">
                <div className="score-display">
                  <span className="ai-score-large">{script.decision?.u_greenlight_score?.value || 64}</span>
                  <span className="score-label">AI Recommendation Score</span>
                </div>
                <p className="ai-reasoning">{script.ai.u_summary.display_value}</p>
              </div>
            )}
          </div>

          <div className="decision-form">
            <div className="decision-options">
              <label className="decision-option">
                <input
                  type="radio"
                  name="decision"
                  value="approved"
                  checked={decision === 'approved'}
                  onChange={(e) => setDecision(e.target.value)}
                />
                <span className="option-label approve">✅ GREEN LIGHT</span>
                <span className="option-desc">Approve for production</span>
              </label>

              <label className="decision-option">
                <input
                  type="radio"
                  name="decision"
                  value="hold"
                  checked={decision === 'hold'}
                  onChange={(e) => setDecision(e.target.value)}
                />
                <span className="option-label hold">⏸️ HOLD</span>
                <span className="option-desc">Require additional review</span>
              </label>

              <label className="decision-option">
                <input
                  type="radio"
                  name="decision"
                  value="rejected"
                  checked={decision === 'rejected'}
                  onChange={(e) => setDecision(e.target.value)}
                />
                <span className="option-label reject">❌ PASS</span>
                <span className="option-desc">Decline for production</span>
              </label>
            </div>

            <div className="reasoning-section">
              <label htmlFor="reasoning">Executive Decision Reasoning *</label>
              <textarea
                id="reasoning"
                value={reasoning}
                onChange={(e) => setReasoning(e.target.value)}
                placeholder="Provide detailed reasoning for this decision, including business considerations, market factors, or strategic alignment..."
                rows={6}
                maxLength={1000}
                required
              />
              <div className="char-count">{reasoning.length}/1000</div>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button 
            className="action-btn secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button 
            className="action-btn primary"
            onClick={handleSubmit}
            disabled={isSubmitting || !decision || !reasoning.trim()}
          >
            {isSubmitting ? 'Processing...' : 'Submit Decision'}
          </button>
        </div>
      </div>
    </div>
  );
}