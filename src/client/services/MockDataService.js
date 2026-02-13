// Mock Data Service - Provides sample cinema data for development and demo

export class MockDataService {
  constructor() {
    this.mockScripts = this.generateMockScripts();
  }

  generateMockScripts() {
    return [
      {
        sys_id: { value: "mock_001", display_value: "mock_001" },
        u_script_title: { value: "Neon Dreams", display_value: "Neon Dreams" },
        u_genre: { value: "sci-fi", display_value: "Sci-Fi" },
        u_synopsis: { value: "In 2087, a cyberpunk detective discovers a conspiracy that could reshape humanity's future in the neon-lit streets of Neo Tokyo.", display_value: "In 2087, a cyberpunk detective discovers a conspiracy that could reshape humanity's future in the neon-lit streets of Neo Tokyo." },
        u_writer_name: { value: "Alex Chen", display_value: "Alex Chen" },
        u_writer_email: { value: "alex.chen@example.com", display_value: "alex.chen@example.com" },
        sys_created_on: { value: "2024-02-01", display_value: "2024-02-01" },
        ai: {
          u_audience_interest_score: { value: "92", display_value: "92" },
          u_risk_score: { value: "35", display_value: "35" },
          u_budget_estimated_min: { value: "25000000", display_value: "25000000" },
          u_budget_estimated_max: { value: "45000000", display_value: "45000000" },
          u_summary: { value: "A visually stunning cyberpunk thriller with strong character development and innovative world-building.", display_value: "A visually stunning cyberpunk thriller with strong character development and innovative world-building." },
          u_target_audience: { value: "18-34 Tech-savvy Action enthusiasts", display_value: "18-34 Tech-savvy Action enthusiasts" }
        },
        poster: "cyberpunk"
      },
      {
        sys_id: { value: "mock_002", display_value: "mock_002" },
        u_script_title: { value: "The Last Garden", display_value: "The Last Garden" },
        u_genre: { value: "drama", display_value: "Drama" },
        u_synopsis: { value: "An elderly botanist fights to preserve the world's final botanical garden as climate change devastates the planet.", display_value: "An elderly botanist fights to preserve the world's final botanical garden as climate change devastates the planet." },
        u_writer_name: { value: "Maya Rodriguez", display_value: "Maya Rodriguez" },
        u_writer_email: { value: "maya.r@example.com", display_value: "maya.r@example.com" },
        sys_created_on: { value: "2024-01-28", display_value: "2024-01-28" },
        ai: {
          u_audience_interest_score: { value: "88", display_value: "88" },
          u_risk_score: { value: "55", display_value: "55" },
          u_budget_estimated_min: { value: "8000000", display_value: "8000000" },
          u_budget_estimated_max: { value: "15000000", display_value: "15000000" },
          u_summary: { value: "A deeply moving environmental drama with award-worthy potential and strong emotional resonance.", display_value: "A deeply moving environmental drama with award-worthy potential and strong emotional resonance." },
          u_target_audience: { value: "35-65 Environmentally conscious viewers", display_value: "35-65 Environmentally conscious viewers" }
        },
        poster: "nature"
      },
      {
        sys_id: { value: "mock_003", display_value: "mock_003" },
        u_script_title: { value: "Midnight Heist", display_value: "Midnight Heist" },
        u_genre: { value: "action", display_value: "Action" },
        u_synopsis: { value: "A team of master thieves attempts the impossible: stealing from a casino that's never been robbed.", display_value: "A team of master thieves attempts the impossible: stealing from a casino that's never been robbed." },
        u_writer_name: { value: "Jordan Blake", display_value: "Jordan Blake" },
        u_writer_email: { value: "j.blake@example.com", display_value: "j.blake@example.com" },
        sys_created_on: { value: "2024-02-05", display_value: "2024-02-05" },
        ai: {
          u_audience_interest_score: { value: "85", display_value: "85" },
          u_risk_score: { value: "28", display_value: "28" },
          u_budget_estimated_min: { value: "35000000", display_value: "35000000" },
          u_budget_estimated_max: { value: "55000000", display_value: "55000000" },
          u_summary: { value: "High-octane heist thriller with clever twists and excellent pacing. Strong commercial appeal.", display_value: "High-octane heist thriller with clever twists and excellent pacing. Strong commercial appeal." },
          u_target_audience: { value: "18-45 Action movie enthusiasts", display_value: "18-45 Action movie enthusiasts" }
        },
        poster: "heist"
      },
      {
        sys_id: { value: "mock_004", display_value: "mock_004" },
        u_script_title: { value: "Love in Transit", display_value: "Love in Transit" },
        u_genre: { value: "romance", display_value: "Romance" },
        u_synopsis: { value: "Two strangers meet on a cross-country train journey and discover that love can bloom in the most unexpected places.", display_value: "Two strangers meet on a cross-country train journey and discover that love can bloom in the most unexpected places." },
        u_writer_name: { value: "Emma Thompson", display_value: "Emma Thompson" },
        u_writer_email: { value: "emma.t@example.com", display_value: "emma.t@example.com" },
        sys_created_on: { value: "2024-01-30", display_value: "2024-01-30" },
        ai: {
          u_audience_interest_score: { value: "79", display_value: "79" },
          u_risk_score: { value: "45", display_value: "45" },
          u_budget_estimated_min: { value: "12000000", display_value: "12000000" },
          u_budget_estimated_max: { value: "20000000", display_value: "20000000" },
          u_summary: { value: "Charming romantic comedy with genuine heart and beautiful cinematography potential.", display_value: "Charming romantic comedy with genuine heart and beautiful cinematography potential." },
          u_target_audience: { value: "25-55 Romance genre fans", display_value: "25-55 Romance genre fans" }
        },
        poster: "romance"
      },
      {
        sys_id: { value: "mock_005", display_value: "mock_005" },
        u_script_title: { value: "The Haunting of Maple Street", display_value: "The Haunting of Maple Street" },
        u_genre: { value: "horror", display_value: "Horror" },
        u_synopsis: { value: "A family moves into their dream home, only to discover it harbors dark secrets that refuse to stay buried.", display_value: "A family moves into their dream home, only to discover it harbors dark secrets that refuse to stay buried." },
        u_writer_name: { value: "Michael Graves", display_value: "Michael Graves" },
        u_writer_email: { value: "m.graves@example.com", display_value: "m.graves@example.com" },
        sys_created_on: { value: "2024-02-03", display_value: "2024-02-03" },
        ai: {
          u_audience_interest_score: { value: "82", display_value: "82" },
          u_risk_score: { value: "65", display_value: "65" },
          u_budget_estimated_min: { value: "5000000", display_value: "5000000" },
          u_budget_estimated_max: { value: "12000000", display_value: "12000000" },
          u_summary: { value: "Effective psychological horror with strong atmosphere and well-crafted scares. Potential cult following.", display_value: "Effective psychological horror with strong atmosphere and well-crafted scares. Potential cult following." },
          u_target_audience: { value: "18-35 Horror enthusiasts", display_value: "18-35 Horror enthusiasts" }
        },
        poster: "horror"
      },
      {
        sys_id: { value: "mock_006", display_value: "mock_006" },
        u_script_title: { value: "Quantum Paradox", display_value: "Quantum Paradox" },
        u_genre: { value: "sci-fi", display_value: "Sci-Fi" },
        u_synopsis: { value: "A quantum physicist accidentally creates parallel realities and must navigate multiple versions of herself to save all worlds.", display_value: "A quantum physicist accidentally creates parallel realities and must navigate multiple versions of herself to save all worlds." },
        u_writer_name: { value: "Dr. Sarah Kim", display_value: "Dr. Sarah Kim" },
        u_writer_email: { value: "s.kim@example.com", display_value: "s.kim@example.com" },
        sys_created_on: { value: "2024-01-25", display_value: "2024-01-25" },
        ai: {
          u_audience_interest_score: { value: "91", display_value: "91" },
          u_risk_score: { value: "72", display_value: "72" },
          u_budget_estimated_min: { value: "40000000", display_value: "40000000" },
          u_budget_estimated_max: { value: "80000000", display_value: "80000000" },
          u_summary: { value: "Ambitious high-concept sci-fi with complex narrative structure. Requires skilled direction but huge potential.", display_value: "Ambitious high-concept sci-fi with complex narrative structure. Requires skilled direction but huge potential." },
          u_target_audience: { value: "16-40 Sci-fi and thriller fans", display_value: "16-40 Sci-fi and thriller fans" }
        },
        poster: "quantum"
      },
      {
        sys_id: { value: "mock_007", display_value: "mock_007" },
        u_script_title: { value: "The Comedy Store", display_value: "The Comedy Store" },
        u_genre: { value: "comedy", display_value: "Comedy" },
        u_synopsis: { value: "An aspiring comedian's journey from open mic nights to the big stage, filled with hilarious mishaps and heartfelt moments.", display_value: "An aspiring comedian's journey from open mic nights to the big stage, filled with hilarious mishaps and heartfelt moments." },
        u_writer_name: { value: "Tommy Martinez", display_value: "Tommy Martinez" },
        u_writer_email: { value: "tommy.m@example.com", display_value: "tommy.m@example.com" },
        sys_created_on: { value: "2024-02-07", display_value: "2024-02-07" },
        ai: {
          u_audience_interest_score: { value: "77", display_value: "77" },
          u_risk_score: { value: "38", display_value: "38" },
          u_budget_estimated_min: { value: "15000000", display_value: "15000000" },
          u_budget_estimated_max: { value: "25000000", display_value: "25000000" },
          u_summary: { value: "Genuine laughs with authentic character growth. Perfect vehicle for rising comedy star.", display_value: "Genuine laughs with authentic character growth. Perfect vehicle for rising comedy star." },
          u_target_audience: { value: "18-50 Comedy lovers", display_value: "18-50 Comedy lovers" }
        },
        poster: "comedy"
      },
      {
        sys_id: { value: "mock_008", display_value: "mock_008" },
        u_script_title: { value: "Dragons of Eldaria", display_value: "Dragons of Eldaria" },
        u_genre: { value: "fantasy", display_value: "Fantasy" },
        u_synopsis: { value: "A young dragon rider must unite warring kingdoms to face an ancient evil that threatens to destroy the magical realm of Eldaria.", display_value: "A young dragon rider must unite warring kingdoms to face an ancient evil that threatens to destroy the magical realm of Eldaria." },
        u_writer_name: { value: "Rebecca Storm", display_value: "Rebecca Storm" },
        u_writer_email: { value: "r.storm@example.com", display_value: "r.storm@example.com" },
        sys_created_on: { value: "2024-01-20", display_value: "2024-01-20" },
        ai: {
          u_audience_interest_score: { value: "94", display_value: "94" },
          u_risk_score: { value: "78", display_value: "78" },
          u_budget_estimated_min: { value: "60000000", display_value: "60000000" },
          u_budget_estimated_max: { value: "120000000", display_value: "120000000" },
          u_summary: { value: "Epic fantasy adventure with rich world-building and compelling characters. Franchise potential but requires significant investment.", display_value: "Epic fantasy adventure with rich world-building and compelling characters. Franchise potential but requires significant investment." },
          u_target_audience: { value: "13-40 Fantasy and adventure fans", display_value: "13-40 Fantasy and adventure fans" }
        },
        poster: "fantasy"
      }
    ];
  }

  // Generate poster styles based on genre
  getPosterStyle(posterType) {
    const posterStyles = {
      cyberpunk: {
        background: 'linear-gradient(135deg, #ff00ff, #00ffff, #ff0080)',
        overlay: 'linear-gradient(45deg, rgba(0,0,0,0.7), rgba(255,0,128,0.3))'
      },
      nature: {
        background: 'linear-gradient(135deg, #2d5a27, #4a7c59, #76b039)',
        overlay: 'linear-gradient(45deg, rgba(0,0,0,0.5), rgba(118,176,57,0.3))'
      },
      heist: {
        background: 'linear-gradient(135deg, #1a1a1a, #ff6b35, #f7931e)',
        overlay: 'linear-gradient(45deg, rgba(0,0,0,0.8), rgba(247,147,30,0.4))'
      },
      romance: {
        background: 'linear-gradient(135deg, #ff9a9e, #fecfef, #fecfef)',
        overlay: 'linear-gradient(45deg, rgba(255,154,158,0.3), rgba(254,207,239,0.6))'
      },
      horror: {
        background: 'linear-gradient(135deg, #0c0c0c, #8b0000, #2f1b14)',
        overlay: 'linear-gradient(45deg, rgba(12,12,12,0.9), rgba(139,0,0,0.5))'
      },
      quantum: {
        background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
        overlay: 'linear-gradient(45deg, rgba(102,126,234,0.4), rgba(240,147,251,0.6))'
      },
      comedy: {
        background: 'linear-gradient(135deg, #f093fb, #f5576c, #4facfe)',
        overlay: 'linear-gradient(45deg, rgba(240,147,251,0.3), rgba(79,172,254,0.4))'
      },
      fantasy: {
        background: 'linear-gradient(135deg, #667eea, #764ba2, #667eea)',
        overlay: 'linear-gradient(45deg, rgba(102,126,234,0.5), rgba(118,75,162,0.6))'
      }
    };

    return posterStyles[posterType] || posterStyles.cyberpunk;
  }

  // Get mock data based on filters
  async getTopRatedScripts(limit = 10) {
    await this.simulateDelay();
    return this.mockScripts
      .sort((a, b) => parseInt(b.ai.u_audience_interest_score.value) - parseInt(a.ai.u_audience_interest_score.value))
      .slice(0, limit);
  }

  async getHighRiskScripts(limit = 10) {
    await this.simulateDelay();
    return this.mockScripts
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

  // Simulate network delay
  async simulateDelay() {
    return new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
  }

  // Generate analytics data
  getAnalyticsData() {
    return {
      totalScripts: this.mockScripts.length,
      averageAudienceScore: Math.round(
        this.mockScripts.reduce((sum, script) => sum + parseInt(script.ai.u_audience_interest_score.value), 0) / this.mockScripts.length
      ),
      averageRiskScore: Math.round(
        this.mockScripts.reduce((sum, script) => sum + parseInt(script.ai.u_risk_score.value), 0) / this.mockScripts.length
      ),
      totalBudgetRange: {
        min: Math.min(...this.mockScripts.map(s => parseInt(s.ai.u_budget_estimated_min.value))),
        max: Math.max(...this.mockScripts.map(s => parseInt(s.ai.u_budget_estimated_max.value)))
      },
      genreDistribution: this.getGenreDistribution(),
      monthlySubmissions: this.getMonthlySubmissions(),
      riskVsRewardData: this.getRiskVsRewardData()
    };
  }

  getGenreDistribution() {
    const genres = {};
    this.mockScripts.forEach(script => {
      const genre = script.u_genre.display_value;
      genres[genre] = (genres[genre] || 0) + 1;
    });
    return Object.entries(genres).map(([genre, count]) => ({ genre, count }));
  }

  getMonthlySubmissions() {
    return [
      { month: 'Jan', submissions: 15, greenlit: 3 },
      { month: 'Feb', submissions: 22, greenlit: 5 },
      { month: 'Mar', submissions: 18, greenlit: 4 },
      { month: 'Apr', submissions: 25, greenlit: 7 },
      { month: 'May', submissions: 28, greenlit: 6 },
      { month: 'Jun', submissions: 31, greenlit: 8 }
    ];
  }

  getRiskVsRewardData() {
    return this.mockScripts.map(script => ({
      title: script.u_script_title.display_value,
      risk: parseInt(script.ai.u_risk_score.value),
      reward: parseInt(script.ai.u_audience_interest_score.value),
      genre: script.u_genre.display_value
    }));
  }
}