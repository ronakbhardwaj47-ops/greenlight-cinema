import React, { useEffect, useState } from 'react';
import { MockDataService } from '../services/MockDataService.js';

export default function AnalyticsDashboard() {
  const [mockService] = useState(() => new MockDataService());
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    const data = mockService.getAnalyticsData();
    setAnalyticsData(data);
    setLoading(false);
  };

  const formatCurrency = (amount) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount}`;
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#28a745';
    if (score >= 40) return '#ffc107';
    return '#dc3545';
  };

  if (loading) {
    return (
      <div className="analytics-loading">
        <div className="cinema-spinner"></div>
        <p>Loading analytics dashboard...</p>
      </div>
    );
  }

  return (
    <div className="analytics-dashboard">
      <div className="cinema-container">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="cinema-title-large">Analytics Dashboard</h1>
            <p className="cinema-subtitle">AI-powered insights for script submissions</p>
          </div>
          <div className="header-actions">
            <button className="cinema-btn cinema-btn-secondary cinema-btn-small">
              📊 Export Report
            </button>
            <button className="cinema-btn cinema-btn-primary cinema-btn-small">
              🔄 Refresh Data
            </button>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="metrics-grid">
          <div className="metric-card primary">
            <div className="metric-icon">📝</div>
            <div className="metric-content">
              <div className="metric-value">{analyticsData.totalScripts}</div>
              <div className="metric-label">Total Scripts</div>
              <div className="metric-change positive">+15% this month</div>
            </div>
          </div>

          <div className="metric-card success">
            <div className="metric-icon">🎯</div>
            <div className="metric-content">
              <div className="metric-value">{analyticsData.averageAudienceScore}%</div>
              <div className="metric-label">Avg Audience Score</div>
              <div className="metric-change positive">+8% from last month</div>
            </div>
          </div>

          <div className="metric-card warning">
            <div className="metric-icon">⚠️</div>
            <div className="metric-content">
              <div className="metric-value">{analyticsData.averageRiskScore}%</div>
              <div className="metric-label">Avg Risk Score</div>
              <div className="metric-change negative">-3% lower risk</div>
            </div>
          </div>

          <div className="metric-card info">
            <div className="metric-icon">💰</div>
            <div className="metric-content">
              <div className="metric-value">
                {formatCurrency(analyticsData.totalBudgetRange.min)} - {formatCurrency(analyticsData.totalBudgetRange.max)}
              </div>
              <div className="metric-label">Budget Range</div>
              <div className="metric-change neutral">Across all projects</div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          {/* Genre Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Genre Distribution</h3>
              <p>Breakdown of submitted scripts by genre</p>
            </div>
            <div className="genre-chart">
              {analyticsData.genreDistribution.map((item, index) => (
                <div key={item.genre} className="genre-bar">
                  <div className="genre-info">
                    <span className="genre-name">{item.genre}</span>
                    <span className="genre-count">{item.count}</span>
                  </div>
                  <div className="bar-container">
                    <div 
                      className="bar-fill"
                      style={{ 
                        width: `${(item.count / Math.max(...analyticsData.genreDistribution.map(g => g.count))) * 100}%`,
                        background: `hsl(${index * 45}, 70%, 50%)`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Submissions */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Monthly Trends</h3>
              <p>Submissions and green-lit projects over time</p>
            </div>
            <div className="monthly-chart">
              {analyticsData.monthlySubmissions.map((month) => (
                <div key={month.month} className="month-column">
                  <div className="column-bars">
                    <div 
                      className="submission-bar"
                      style={{ 
                        height: `${(month.submissions / 35) * 100}%`,
                        background: 'var(--brand-secondary)'
                      }}
                      title={`${month.submissions} submissions`}
                    />
                    <div 
                      className="greenlit-bar"
                      style={{ 
                        height: `${(month.greenlit / 10) * 100}%`,
                        background: 'var(--success-color)'
                      }}
                      title={`${month.greenlit} green-lit`}
                    />
                  </div>
                  <div className="month-label">{month.month}</div>
                  <div className="month-stats">
                    <div className="stat-item submissions">
                      <span className="stat-dot"></span>
                      {month.submissions}
                    </div>
                    <div className="stat-item greenlit">
                      <span className="stat-dot"></span>
                      {month.greenlit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color submissions"></span>
                Submissions
              </div>
              <div className="legend-item">
                <span className="legend-color greenlit"></span>
                Green-lit
              </div>
            </div>
          </div>

          {/* Risk vs Reward Scatter */}
          <div className="chart-card full-width">
            <div className="chart-header">
              <h3>Risk vs Reward Analysis</h3>
              <p>Portfolio view of all scripts by risk and audience appeal</p>
            </div>
            <div className="scatter-chart">
              <div className="scatter-grid">
                {/* Grid lines */}
                <div className="grid-lines">
                  {[25, 50, 75].map(line => (
                    <React.Fragment key={line}>
                      <div className="grid-line horizontal" style={{ bottom: `${line}%` }} />
                      <div className="grid-line vertical" style={{ left: `${line}%` }} />
                    </React.Fragment>
                  ))}
                </div>
                
                {/* Quadrant labels */}
                <div className="quadrant-labels">
                  <div className="quadrant top-left">High Reward<br />Low Risk</div>
                  <div className="quadrant top-right">High Reward<br />High Risk</div>
                  <div className="quadrant bottom-left">Low Reward<br />Low Risk</div>
                  <div className="quadrant bottom-right">Low Reward<br />High Risk</div>
                </div>
                
                {/* Data points */}
                {analyticsData.riskVsRewardData.map((script, index) => (
                  <div
                    key={script.title}
                    className="scatter-point"
                    style={{
                      left: `${script.risk}%`,
                      bottom: `${script.reward}%`,
                      background: getScoreColor(script.reward)
                    }}
                    title={`${script.title} - Risk: ${script.risk}%, Reward: ${script.reward}%`}
                  />
                ))}
              </div>
              
              {/* Axes labels */}
              <div className="scatter-axes">
                <div className="y-axis-label">Audience Appeal →</div>
                <div className="x-axis-label">← Risk Level →</div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Scripts Table */}
        <div className="table-card">
          <div className="table-header">
            <h3>Top Performing Scripts</h3>
            <p>Highest audience appeal scores this quarter</p>
          </div>
          <div className="scripts-table">
            <div className="table-headers">
              <div className="header-cell">Title</div>
              <div className="header-cell">Genre</div>
              <div className="header-cell">Audience Score</div>
              <div className="header-cell">Risk Level</div>
              <div className="header-cell">Budget Range</div>
              <div className="header-cell">Status</div>
            </div>
            {analyticsData.riskVsRewardData
              .sort((a, b) => b.reward - a.reward)
              .slice(0, 5)
              .map((script, index) => (
                <div key={script.title} className="table-row">
                  <div className="table-cell title-cell">
                    <div className="script-rank">#{index + 1}</div>
                    <div className="script-info">
                      <div className="script-title">{script.title}</div>
                    </div>
                  </div>
                  <div className="table-cell">
                    <span className="genre-tag">{script.genre}</span>
                  </div>
                  <div className="table-cell">
                    <div className="score-cell">
                      <span 
                        className="score-badge"
                        style={{ background: getScoreColor(script.reward) }}
                      >
                        {script.reward}%
                      </span>
                    </div>
                  </div>
                  <div className="table-cell">
                    <div className="risk-indicator">
                      <div 
                        className="risk-bar"
                        style={{ 
                          width: `${script.risk}%`,
                          background: script.risk > 60 ? '#dc3545' : script.risk > 30 ? '#ffc107' : '#28a745'
                        }}
                      />
                      <span className="risk-value">{script.risk}%</span>
                    </div>
                  </div>
                  <div className="table-cell">
                    <span className="budget-range">$5M - $15M</span>
                  </div>
                  <div className="table-cell">
                    <span className={`status-badge ${script.reward > 85 ? 'greenlit' : 'under-review'}`}>
                      {script.reward > 85 ? 'Green-lit' : 'Under Review'}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}