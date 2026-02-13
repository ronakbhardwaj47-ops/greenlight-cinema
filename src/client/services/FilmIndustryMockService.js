// Enhanced Mock Data Service - Real Film Industry Scenarios
// Simulates the complete GreenLight Cinema decision intelligence workflow

export class FilmIndustryMockService {
  constructor() {
    this.mockScripts = this.generateRealisticFilmScripts();
    this.executiveProfiles = this.generateExecutiveProfiles();
    this.industryTrends = this.generateIndustryTrends();
  }

  generateRealisticFilmScripts() {
    return [
      {
        // High-Budget Franchise Potential - GREEN LIGHT
        sys_id: { value: "script_001", display_value: "script_001" },
        u_script_title: { value: "Quantum Runners", display_value: "Quantum Runners" },
        u_genre: { value: "sci-fi", display_value: "Sci-Fi" },
        u_synopsis: { value: "In 2055, time-traveling agents race through parallel dimensions to prevent a catastrophic timeline collapse that threatens all reality.", display_value: "In 2055, time-traveling agents race through parallel dimensions to prevent a catastrophic timeline collapse that threatens all reality." },
        u_writer_name: { value: "Marcus Chen", display_value: "Marcus Chen" },
        u_writer_email: { value: "m.chen@creativeagents.com", display_value: "m.chen@creativeagents.com" },
        u_status: { value: "greenlit", display_value: "Green-lit" },
        u_ai_status: { value: "completed", display_value: "Analysis Complete" },
        sys_created_on: { value: "2024-02-01", display_value: "2024-02-01" },
        u_submitted_on: { value: "2024-02-01T09:00:00Z", display_value: "2024-02-01 09:00:00" },
        ai: {
          u_audience_interest_score: { value: "89", display_value: "89" },
          u_risk_score: { value: "35", display_value: "35" },
          u_similarity_risk: { value: "25", display_value: "25" },
          u_budget_risk_score: { value: "65", display_value: "65" },
          u_budget_estimated_min: { value: "45000000", display_value: "45000000" },
          u_budget_estimated_max: { value: "85000000", display_value: "85000000" },
          u_ai_confidence: { value: "92", display_value: "92" },
          u_summary: { value: "High-concept sci-fi with strong franchise potential. Complex VFX requirements but proven market appeal for time-travel narratives.", display_value: "High-concept sci-fi with strong franchise potential. Complex VFX requirements but proven market appeal for time-travel narratives." },
          u_target_audience: { value: "16-34 Males, Sci-fi enthusiasts, International markets", display_value: "16-34 Males, Sci-fi enthusiasts, International markets" },
          u_similar_titles: { value: "Inception, Tenet, Doctor Strange", display_value: "Inception, Tenet, Doctor Strange" },
          u_similarity_score: { value: "35", display_value: "35" },
          u_similarity_reasoning: { value: "Shares time-manipulation themes with recent blockbusters but offers unique parallel dimension angle", display_value: "Shares time-manipulation themes with recent blockbusters but offers unique parallel dimension angle" }
        },
        decision: {
          u_decision: { value: "approved", display_value: "Approved" },
          u_greenlight_score: { value: "78", display_value: "78" },
          u_decided_by: { value: "exec_001", display_value: "Sarah Mitchell" },
          u_decided_on: { value: "2024-02-03T14:30:00Z", display_value: "2024-02-03 14:30:00" },
          u_decision_reasoning: { value: "Strong franchise potential. AI analysis confirms market appetite for high-concept sci-fi. Budget justified by international appeal.", display_value: "Strong franchise potential. AI analysis confirms market appetite for high-concept sci-fi. Budget justified by international appeal." },
          u_decision_source: { value: "ai_assisted", display_value: "AI-Assisted" }
        },
        poster: "quantum"
      },
      {
        // Mid-Budget Drama - EXECUTIVE OVERRIDE
        sys_id: { value: "script_002", display_value: "script_002" },
        u_script_title: { value: "The Last Teacher", display_value: "The Last Teacher" },
        u_genre: { value: "drama", display_value: "Drama" },
        u_synopsis: { value: "In a post-pandemic world where AI has replaced human education, one veteran teacher fights to preserve human connection in learning.", display_value: "In a post-pandemic world where AI has replaced human education, one veteran teacher fights to preserve human connection in learning." },
        u_writer_name: { value: "Elena Rodriguez", display_value: "Elena Rodriguez" },
        u_writer_email: { value: "elena.rodriguez@writersguild.org", display_value: "elena.rodriguez@writersguild.org" },
        u_status: { value: "greenlit", display_value: "Green-lit" },
        u_ai_status: { value: "completed", display_value: "Analysis Complete" },
        sys_created_on: { value: "2024-01-28", display_value: "2024-01-28" },
        u_submitted_on: { value: "2024-01-28T11:15:00Z", display_value: "2024-01-28 11:15:00" },
        ai: {
          u_audience_interest_score: { value: "68", display_value: "68" },
          u_risk_score: { value: "55", display_value: "55" },
          u_similarity_risk: { value: "45", display_value: "45" },
          u_budget_risk_score: { value: "25", display_value: "25" },
          u_budget_estimated_min: { value: "8000000", display_value: "8000000" },
          u_budget_estimated_max: { value: "15000000", display_value: "15000000" },
          u_ai_confidence: { value: "85", display_value: "85" },
          u_summary: { value: "Timely social drama with educational themes. Limited commercial appeal but strong critical potential.", display_value: "Timely social drama with educational themes. Limited commercial appeal but strong critical potential." },
          u_target_audience: { value: "35-65 Adults, Educators, Social issue advocates", display_value: "35-65 Adults, Educators, Social issue advocates" },
          u_similar_titles: { value: "Dead Poets Society, The Ron Clark Story, Freedom Writers", display_value: "Dead Poets Society, The Ron Clark Story, Freedom Writers" },
          u_similarity_score: { value: "65", display_value: "65" },
          u_similarity_reasoning: { value: "Teacher-as-hero narrative is well-established but pandemic angle provides contemporary relevance", display_value: "Teacher-as-hero narrative is well-established but pandemic angle provides contemporary relevance" }
        },
        decision: {
          u_decision: { value: "approved", display_value: "Approved" },
          u_greenlight_score: { value: "72", display_value: "72" },
          u_decided_by: { value: "exec_002", display_value: "James Park" },
          u_decided_on: { value: "2024-01-30T16:45:00Z", display_value: "2024-01-30 16:45:00" },
          u_decision_reasoning: { value: "Executive override: Despite moderate AI score, this aligns with studio's commitment to socially relevant content. Awards potential justifies investment.", display_value: "Executive override: Despite moderate AI score, this aligns with studio's commitment to socially relevant content. Awards potential justifies investment." },
          u_decision_source: { value: "executive_override", display_value: "Executive Override" },
          u_override_reason: { value: "Strategic alignment with studio's social impact initiative and awards season positioning", display_value: "Strategic alignment with studio's social impact initiative and awards season positioning" }
        },
        poster: "drama"
      },
      {
        // High-Risk Horror - REJECTED
        sys_id: { value: "script_003", display_value: "script_003" },
        u_script_title: { value: "Blood Ritual", display_value: "Blood Ritual" },
        u_genre: { value: "horror", display_value: "Horror" },
        u_synopsis: { value: "A group of college students accidentally unleash an ancient demon during a seemingly harmless occult ritual.", display_value: "A group of college students accidentally unleash an ancient demon during a seemingly harmless occult ritual." },
        u_writer_name: { value: "Derek Thompson", display_value: "Derek Thompson" },
        u_writer_email: { value: "dthompson.writer@gmail.com", display_value: "dthompson.writer@gmail.com" },
        u_status: { value: "rejected", display_value: "Rejected" },
        u_ai_status: { value: "completed", display_value: "Analysis Complete" },
        sys_created_on: { value: "2024-02-03", display_value: "2024-02-03" },
        u_submitted_on: { value: "2024-02-03T13:20:00Z", display_value: "2024-02-03 13:20:00" },
        ai: {
          u_audience_interest_score: { value: "45", display_value: "45" },
          u_risk_score: { value: "85", display_value: "85" },
          u_similarity_risk: { value: "92", display_value: "92" },
          u_budget_risk_score: { value: "40", display_value: "40" },
          u_budget_estimated_min: { value: "3000000", display_value: "3000000" },
          u_budget_estimated_max: { value: "8000000", display_value: "8000000" },
          u_ai_confidence: { value: "88", display_value: "88" },
          u_summary: { value: "Generic horror concept with extremely high similarity to existing films. Limited differentiation and oversaturated market segment.", display_value: "Generic horror concept with extremely high similarity to existing films. Limited differentiation and oversaturated market segment." },
          u_target_audience: { value: "18-25 Horror fans, Limited theatrical appeal", display_value: "18-25 Horror fans, Limited theatrical appeal" },
          u_similar_titles: { value: "The Conjuring, Evil Dead, Cabin in the Woods", display_value: "The Conjuring, Evil Dead, Cabin in the Woods" },
          u_similarity_score: { value: "92", display_value: "92" },
          u_similarity_reasoning: { value: "Nearly identical premise to multiple successful horror franchises. No unique selling proposition identified.", display_value: "Nearly identical premise to multiple successful horror franchises. No unique selling proposition identified." }
        },
        decision: {
          u_decision: { value: "rejected", display_value: "Rejected" },
          u_greenlight_score: { value: "28", display_value: "28" },
          u_decided_by: { value: "ai_system", display_value: "AI System" },
          u_decided_on: { value: "2024-02-04T09:15:00Z", display_value: "2024-02-04 09:15:00" },
          u_decision_reasoning: { value: "Automatic rejection due to high similarity score and low differentiation. Oversaturated horror market presents significant commercial risk.", display_value: "Automatic rejection due to high similarity score and low differentiation. Oversaturated horror market presents significant commercial risk." },
          u_decision_source: { value: "ai_automatic", display_value: "AI Automatic" }
        },
        poster: "horror"
      },
      {
        // Comedy Franchise - HOLD FOR REVIEW
        sys_id: { value: "script_004", display_value: "script_004" },
        u_script_title: { value: "Space Academy", display_value: "Space Academy" },
        u_genre: { value: "comedy", display_value: "Comedy" },
        u_synopsis: { value: "A misfit group of space cadets must save the galaxy when their incompetent academy becomes Earth's last line of defense.", display_value: "A misfit group of space cadets must save the galaxy when their incompetent academy becomes Earth's last line of defense." },
        u_writer_name: { value: "Amy Foster", display_value: "Amy Foster" },
        u_writer_email: { value: "amy.foster@comedycentral.com", display_value: "amy.foster@comedycentral.com" },
        u_status: { value: "under_review", display_value: "Under Review" },
        u_ai_status: { value: "completed", display_value: "Analysis Complete" },
        sys_created_on: { value: "2024-02-07", display_value: "2024-02-07" },
        u_submitted_on: { value: "2024-02-07T15:30:00Z", display_value: "2024-02-07 15:30:00" },
        ai: {
          u_audience_interest_score: { value: "74", display_value: "74" },
          u_risk_score: { value: "48", display_value: "48" },
          u_similarity_risk: { value: "55", display_value: "55" },
          u_budget_risk_score: { value: "60", display_value: "60" },
          u_budget_estimated_min: { value: "25000000", display_value: "25000000" },
          u_budget_estimated_max: { value: "45000000", display_value: "45000000" },
          u_ai_confidence: { value: "79", display_value: "79" },
          u_summary: { value: "Comedy-adventure hybrid with franchise potential. Similar to Galaxy Quest but targets younger demographic with higher VFX requirements.", display_value: "Comedy-adventure hybrid with franchise potential. Similar to Galaxy Quest but targets younger demographic with higher VFX requirements." },
          u_target_audience: { value: "13-25 Comedy fans, Sci-fi parody audience, Family viewers", display_value: "13-25 Comedy fans, Sci-fi parody audience, Family viewers" },
          u_similar_titles: { value: "Galaxy Quest, Spaceballs, Guardians of the Galaxy", display_value: "Galaxy Quest, Spaceballs, Guardians of the Galaxy" },
          u_similarity_score: { value: "55", display_value: "55" },
          u_similarity_reasoning: { value: "Space comedy genre has proven appeal but requires strong execution. Modern VFX could differentiate from classic parodies.", display_value: "Space comedy genre has proven appeal but requires strong execution. Modern VFX could differentiate from classic parodies." }
        },
        decision: {
          u_decision: { value: "hold", display_value: "Hold for Review" },
          u_greenlight_score: { value: "64", display_value: "64" },
          u_decided_by: { value: "ai_system", display_value: "AI System" },
          u_decided_on: { value: "2024-02-08T10:00:00Z", display_value: "2024-02-08 10:00:00" },
          u_decision_reasoning: { value: "Moderate score requires executive review. Comedy franchises are high-risk but potentially high-reward. Budget concerns need stakeholder input.", display_value: "Moderate score requires executive review. Comedy franchises are high-risk but potentially high-reward. Budget concerns need stakeholder input." },
          u_decision_source: { value: "ai_hold", display_value: "AI Hold" }
        },
        poster: "comedy"
      },
      {
        // Arthouse Drama - PENDING AI ANALYSIS
        sys_id: { value: "script_005", display_value: "script_005" },
        u_script_title: { value: "Echoes of Memory", display_value: "Echoes of Memory" },
        u_genre: { value: "drama", display_value: "Drama" },
        u_synopsis: { value: "An elderly woman with Alzheimer's discovers hidden letters that reveal her late husband's secret life during World War II.", display_value: "An elderly woman with Alzheimer's discovers hidden letters that reveal her late husband's secret life during World War II." },
        u_writer_name: { value: "Maria Santos", display_value: "Maria Santos" },
        u_writer_email: { value: "maria.santos@independentfilms.org", display_value: "maria.santos@independentfilms.org" },
        u_status: { value: "submitted", display_value: "Submitted" },
        u_ai_status: { value: "processing", display_value: "AI Analysis In Progress" },
        sys_created_on: { value: "2024-02-10", display_value: "2024-02-10" },
        u_submitted_on: { value: "2024-02-10T08:45:00Z", display_value: "2024-02-10 08:45:00" },
        ai: null, // Still being analyzed
        decision: null, // No decision yet
        poster: "drama"
      },
      {
        // Action Blockbuster - GREEN LIGHT
        sys_id: { value: "script_006", display_value: "script_006" },
        u_script_title: { value: "Neon Strike", display_value: "Neon Strike" },
        u_genre: { value: "action", display_value: "Action" },
        u_synopsis: { value: "A cyberpunk heist crew must infiltrate a mega-corporation's floating city to steal the code that could free humanity from digital enslavement.", display_value: "A cyberpunk heist crew must infiltrate a mega-corporation's floating city to steal the code that could free humanity from digital enslavement." },
        u_writer_name: { value: "Alex Nakamura", display_value: "Alex Nakamura" },
        u_writer_email: { value: "alex.nakamura@actionscripts.com", display_value: "alex.nakamura@actionscripts.com" },
        u_status: { value: "greenlit", display_value: "Green-lit" },
        u_ai_status: { value: "completed", display_value: "Analysis Complete" },
        sys_created_on: { value: "2024-01-25", display_value: "2024-01-25" },
        u_submitted_on: { value: "2024-01-25T14:00:00Z", display_value: "2024-01-25 14:00:00" },
        ai: {
          u_audience_interest_score: { value: "91", display_value: "91" },
          u_risk_score: { value: "42", display_value: "42" },
          u_similarity_risk: { value: "38", display_value: "38" },
          u_budget_risk_score: { value: "75", display_value: "75" },
          u_budget_estimated_min: { value: "60000000", display_value: "60000000" },
          u_budget_estimated_max: { value: "120000000", display_value: "120000000" },
          u_ai_confidence: { value: "94", display_value: "94" },
          u_summary: { value: "High-concept cyberpunk action with strong visual appeal. Combines proven heist formula with trending cyberpunk aesthetics. International market potential is exceptional.", display_value: "High-concept cyberpunk action with strong visual appeal. Combines proven heist formula with trending cyberpunk aesthetics. International market potential is exceptional." },
          u_target_audience: { value: "16-35 Action fans, Cyberpunk enthusiasts, International markets, Gaming crossover audience", display_value: "16-35 Action fans, Cyberpunk enthusiasts, International markets, Gaming crossover audience" },
          u_similar_titles: { value: "Blade Runner 2049, Ghost in the Shell, The Matrix", display_value: "Blade Runner 2049, Ghost in the Shell, The Matrix" },
          u_similarity_score: { value: "38", display_value: "38" },
          u_similarity_reasoning: { value: "Draws from cyberpunk tradition but offers unique heist angle and floating city setting. Strong differentiation from recent releases.", display_value: "Draws from cyberpunk tradition but offers unique heist angle and floating city setting. Strong differentiation from recent releases." }
        },
        decision: {
          u_decision: { value: "approved", display_value: "Approved" },
          u_greenlight_score: { value: "85", display_value: "85" },
          u_decided_by: { value: "exec_001", display_value: "Sarah Mitchell" },
          u_decided_on: { value: "2024-01-27T11:30:00Z", display_value: "2024-01-27 11:30:00" },
          u_decision_reasoning: { value: "Exceptional AI analysis confirms strong market position. Cyberpunk trend alignment with gaming crossover potential justifies premium budget.", display_value: "Exceptional AI analysis confirms strong market position. Cyberpunk trend alignment with gaming crossover potential justifies premium budget." },
          u_decision_source: { value: "ai_assisted", display_value: "AI-Assisted" }
        },
        poster: "cyberpunk"
      }
    ];
  }

  generateExecutiveProfiles() {
    return [
      {
        sys_id: "exec_001",
        name: "Sarah Mitchell",
        title: "VP of Production",
        specialization: "High-concept genre films",
        decisionStyle: "Data-driven with creative instincts",
        riskTolerance: "Moderate-High",
        overrideRate: "15%",
        successRate: "78%"
      },
      {
        sys_id: "exec_002",
        name: "James Park",
        title: "Head of Development",
        specialization: "Drama and prestige projects",
        decisionStyle: "Awards-focused strategic",
        riskTolerance: "Conservative",
        overrideRate: "8%",
        successRate: "85%"
      },
      {
        sys_id: "exec_003",
        name: "Lisa Zhang",
        title: "Commercial Strategy Director",
        specialization: "International market analysis",
        decisionStyle: "ROI-focused analytical",
        riskTolerance: "Low",
        overrideRate: "3%",
        successRate: "92%"
      }
    ];
  }

  generateIndustryTrends() {
    return {
      genrePerformance: [
        { genre: "Action", roi: 2.8, riskLevel: "Medium", marketShare: 22 },
        { genre: "Comedy", roi: 2.2, riskLevel: "High", marketShare: 15 },
        { genre: "Drama", roi: 1.9, riskLevel: "Low", marketShare: 18 },
        { genre: "Horror", roi: 4.1, riskLevel: "Medium", marketShare: 8 },
        { genre: "Sci-Fi", roi: 2.5, riskLevel: "High", marketShare: 12 },
        { genre: "Thriller", roi: 2.1, riskLevel: "Medium", marketShare: 10 },
        { genre: "Fantasy", roi: 3.2, riskLevel: "High", marketShare: 9 },
        { genre: "Romance", roi: 1.8, riskLevel: "Low", marketShare: 6 }
      ],
      budgetBrackets: {
        "Ultra-Low": { min: 1000000, max: 5000000, successRate: 45, avgROI: 1.8 },
        "Low": { min: 5000000, max: 15000000, successRate: 65, avgROI: 2.1 },
        "Mid": { min: 15000000, max: 50000000, successRate: 72, avgROI: 2.3 },
        "High": { min: 50000000, max: 100000000, successRate: 68, avgROI: 2.8 },
        "Blockbuster": { min: 100000000, max: 300000000, successRate: 58, avgROI: 3.1 }
      },
      marketTrends: {
        international: { share: 68, growth: 12 },
        streaming: { share: 45, growth: 28 },
        theatrical: { share: 55, growth: -8 },
        franchises: { share: 35, growth: 15 }
      }
    };
  }

  // Enhanced Analytics Methods
  getExecutiveDecisionAnalytics() {
    const scripts = this.mockScripts.filter(s => s.decision);
    
    return {
      totalDecisions: scripts.length,
      aiAccepted: scripts.filter(s => s.decision.u_decision_source.value === 'ai_assisted').length,
      executiveOverrides: scripts.filter(s => s.decision.u_decision_source.value === 'executive_override').length,
      automaticRejections: scripts.filter(s => s.decision.u_decision_source.value === 'ai_automatic').length,
      averageDecisionTime: "2.3 days",
      overrideSuccessRate: "73%"
    };
  }

  getRiskReturnAnalysis() {
    return this.mockScripts
      .filter(s => s.ai && s.decision)
      .map(script => ({
        title: script.u_script_title.display_value,
        risk: parseInt(script.ai.u_risk_score.value),
        audienceScore: parseInt(script.ai.u_audience_interest_score.value),
        budgetMin: parseInt(script.ai.u_budget_estimated_min.value),
        budgetMax: parseInt(script.ai.u_budget_estimated_max.value),
        decision: script.decision.u_decision.display_value,
        genre: script.u_genre.display_value,
        confidence: parseInt(script.ai.u_ai_confidence.value),
        similarity: parseInt(script.ai.u_similarity_score.value)
      }));
  }

  getPipelineAnalytics() {
    return {
      submitted: this.mockScripts.filter(s => s.u_status.value === 'submitted').length,
      processing: this.mockScripts.filter(s => s.u_ai_status.value === 'processing').length,
      underReview: this.mockScripts.filter(s => s.u_status.value === 'under_review').length,
      greenlit: this.mockScripts.filter(s => s.u_status.value === 'greenlit').length,
      rejected: this.mockScripts.filter(s => s.u_status.value === 'rejected').length,
      totalPipeline: this.mockScripts.length,
      avgProcessingTime: "48 hours",
      aiAccuracyRate: "84%"
    };
  }

  getBudgetAnalytics() {
    const greenlitScripts = this.mockScripts.filter(s => s.u_status.value === 'greenlit' && s.ai);
    
    return {
      totalCommitted: greenlitScripts.reduce((sum, s) => sum + parseInt(s.ai.u_budget_estimated_max.value), 0),
      averageBudget: Math.round(greenlitScripts.reduce((sum, s) => sum + parseInt(s.ai.u_budget_estimated_max.value), 0) / greenlitScripts.length),
      budgetsByGenre: this.industryTrends.genrePerformance,
      riskAdjustedROI: "2.4x projected",
      capitalEfficiency: "92%"
    };
  }

  // Simulate API methods matching the real system
  async getTopRatedScripts(limit = 10) {
    await this.simulateDelay();
    return this.mockScripts
      .filter(s => s.ai)
      .sort((a, b) => parseInt(b.ai.u_audience_interest_score.value) - parseInt(a.ai.u_audience_interest_score.value))
      .slice(0, limit);
  }

  async getHighRiskScripts(limit = 10) {
    await this.simulateDelay();
    return this.mockScripts
      .filter(s => s.ai)
      .sort((a, b) => parseInt(b.ai.u_risk_score.value) - parseInt(a.ai.u_risk_score.value))
      .slice(0, limit);
  }

  async getRecentScripts(limit = 10) {
    await this.simulateDelay();
    return this.mockScripts
      .sort((a, b) => new Date(b.sys_created_on.value) - new Date(a.sys_created_on.value))
      .slice(0, limit);
  }

  async getScriptById(sysId) {
    await this.simulateDelay();
    return this.mockScripts.find(script => script.sys_id.value === sysId);
  }

  async getPendingDecisions() {
    await this.simulateDelay();
    return this.mockScripts.filter(s => s.u_status.value === 'under_review');
  }

  async getExecutiveOverrides() {
    await this.simulateDelay();
    return this.mockScripts.filter(s => 
      s.decision && s.decision.u_decision_source.value === 'executive_override'
    );
  }

  async simulateDelay() {
    return new Promise(resolve => setTimeout(resolve, Math.random() * 800 + 200));
  }

  // Scoring algorithm simulation
  calculateGreenlightScore(aiData) {
    const audienceScore = parseInt(aiData.u_audience_interest_score.value);
    const riskScore = parseInt(aiData.u_risk_score.value);
    const similarityRisk = parseInt(aiData.u_similarity_risk.value);
    const confidence = parseInt(aiData.u_ai_confidence.value);
    
    // Weighted scoring formula
    const score = Math.round(
      (audienceScore * 0.4) +
      ((100 - riskScore) * 0.3) +
      ((100 - similarityRisk) * 0.2) +
      (confidence * 0.1)
    );
    
    return Math.min(100, Math.max(0, score));
  }

  getDecisionThresholds() {
    return {
      greenLight: 70,
      hold: 50,
      reject: 49
    };
  }
}