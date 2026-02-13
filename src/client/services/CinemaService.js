// CinemaService - API layer for GreenLight Cinema data
import { MockDataService } from './MockDataService.js';
import { FilmIndustryMockService } from './FilmIndustryMockService.js';

export class CinemaService {
  constructor() {
    this.baseHeaders = {
      'Accept': 'application/json',
      'X-UserToken': window.g_ck  // ServiceNow authentication
    };
    this.mockService = new MockDataService();
    this.filmService = new FilmIndustryMockService();
    this.useMockData = true; // Set to false to use real API data
  }

  // Generic API call wrapper with error handling
  async apiCall(url, options = {}) {
    try {
      const response = await fetch(url, {
        headers: { ...this.baseHeaders, ...options.headers },
        ...options
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API call failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('CinemaService API Error:', error);
      throw error;
    }
  }

  // Script Submissions (Movies)
  async getScriptSubmissions(filters = {}) {
    let query = 'sysparm_display_value=all&sysparm_limit=50';
    
    if (filters.limit) {
      query += `&sysparm_limit=${filters.limit}`;
    }
    
    if (filters.orderBy) {
      query += `&sysparm_query=ORDERBY${filters.orderBy}`;
    } else {
      query += '&sysparm_query=ORDERBYDESCsys_created_on';
    }
    
    if (filters.genre) {
      query += `^u_genreLIKE${filters.genre}`;
    }
    
    if (filters.status) {
      query += `^u_status=${filters.status}`;
    }

    const { result } = await this.apiCall(`/api/now/table/u_script_submission?${query}`);
    return result || [];
  }

  async getScriptById(sysId) {
    const { result } = await this.apiCall(`/api/now/table/u_script_submission/${sysId}?sysparm_display_value=all`);
    return result;
  }

  async createScriptSubmission(data) {
    const { result } = await this.apiCall('/api/now/table/u_script_submission?sysparm_display_value=all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return result;
  }

  // AI Analysis Data
  async getAIAnalysisForScript(scriptSysId) {
    const query = `sysparm_display_value=all&sysparm_query=u_script_submission=${scriptSysId}`;
    const { result } = await this.apiCall(`/api/now/table/u_ai_answers?${query}`);
    return result?.[0] || null; // Return first match or null
  }

  async getTopRatedScripts(limit = 10) {
    if (this.useMockData) {
      return await this.filmService.getTopRatedScripts(limit);
    }
    
    // Get scripts with highest audience interest scores
    const query = `sysparm_display_value=all&sysparm_limit=${limit}&sysparm_query=u_audience_interest_scoreISNOTEMPTY^ORDERBYDESCu_audience_interest_score`;
    const { result } = await this.apiCall(`/api/now/table/u_ai_answers?${query}`);
    
    // Fetch the related script submissions
    const scriptIds = result?.map(ai => ai.u_script_submission?.value).filter(Boolean) || [];
    if (scriptIds.length === 0) return [];
    
    const scriptQuery = `sysparm_display_value=all&sysparm_query=sys_idIN${scriptIds.join(',')}`;
    const scriptData = await this.apiCall(`/api/now/table/u_script_submission?${scriptQuery}`);
    
    // Combine AI data with script data
    return this.combineScriptAndAIData(scriptData.result || [], result || []);
  }

  async getHighRiskScripts(limit = 10) {
    if (this.useMockData) {
      return await this.filmService.getHighRiskScripts(limit);
    }
    
    const query = `sysparm_display_value=all&sysparm_limit=${limit}&sysparm_query=u_risk_scoreISNOTEMPTY^ORDERBYDESCu_risk_score`;
    const { result } = await this.apiCall(`/api/now/table/u_ai_answers?${query}`);
    
    const scriptIds = result?.map(ai => ai.u_script_submission?.value).filter(Boolean) || [];
    if (scriptIds.length === 0) return [];
    
    const scriptQuery = `sysparm_display_value=all&sysparm_query=sys_idIN${scriptIds.join(',')}`;
    const scriptData = await this.apiCall(`/api/now/table/u_script_submission?${scriptQuery}`);
    
    return this.combineScriptAndAIData(scriptData.result || [], result || []);
  }

  async getRecentScripts(limit = 10) {
    if (this.useMockData) {
      return await this.filmService.getRecentScripts(limit);
    }
    
    const scripts = await this.getScriptSubmissions({ 
      limit,
      orderBy: 'DESCsys_created_on'
    });

    // Get AI data for these scripts
    const scriptIds = scripts.map(script => script.sys_id?.value).filter(Boolean);
    if (scriptIds.length === 0) return scripts.map(script => ({ ...script, ai: null }));

    const aiQuery = `sysparm_display_value=all&sysparm_query=u_script_submissionIN${scriptIds.join(',')}`;
    const aiData = await this.apiCall(`/api/now/table/u_ai_answers?${aiQuery}`);
    
    return this.combineScriptAndAIData(scripts, aiData.result || []);
  }

  // Green-light Decisions
  async getGreenLightDecision(scriptSysId) {
    const query = `sysparm_display_value=all&sysparm_query=u_script_submission=${scriptSysId}`;
    const { result } = await this.apiCall(`/api/now/table/u_greenlight_decision?${query}`);
    return result?.[0] || null;
  }

  async createGreenLightDecision(data) {
    const { result } = await this.apiCall('/api/now/table/u_greenlight_decision?sysparm_display_value=all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return result;
  }

  async updateGreenLightDecision(sysId, data) {
    const { result } = await this.apiCall(`/api/now/table/u_greenlight_decision/${sysId}?sysparm_display_value=all`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return result;
  }

  // Utility Methods
  combineScriptAndAIData(scripts, aiData) {
    return scripts.map(script => {
      const scriptId = script.sys_id?.value;
      const aiAnalysis = aiData.find(ai => ai.u_script_submission?.value === scriptId);
      return {
        ...script,
        ai: aiAnalysis || null
      };
    });
  }

  // Generate placeholder background for cards based on genre
  generateCardBackground(genre) {
    const genreColors = {
      'action': 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
      'drama': 'linear-gradient(135deg, #4834d4, #686de0)',
      'comedy': 'linear-gradient(135deg, #f9ca24, #f0932b)',
      'horror': 'linear-gradient(135deg, #2d3436, #636e72)',
      'romance': 'linear-gradient(135deg, #fd79a8, #e84393)',
      'thriller': 'linear-gradient(135deg, #2d3436, #636e72)',
      'sci-fi': 'linear-gradient(135deg, #00b894, #00cec9)',
      'fantasy': 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
      'default': 'linear-gradient(135deg, #636e72, #2d3436)'
    };
    
    const genreKey = genre?.toLowerCase() || 'default';
    return genreColors[genreKey] || genreColors.default;
  }

  // Format score as percentage for display
  formatScore(score) {
    if (!score || score === 'N/A') return 'N/A';
    const numScore = typeof score === 'number' ? score : parseInt(score, 10);
    return isNaN(numScore) ? 'N/A' : `${numScore}%`;
  }

  // Get score color class for badges
  getScoreColorClass(score) {
    if (!score || score === 'N/A') return 'cinema-score-low';
    const numScore = typeof score === 'number' ? score : parseInt(score, 10);
    if (isNaN(numScore)) return 'cinema-score-low';
    
    if (numScore >= 70) return 'cinema-score-high';
    if (numScore >= 40) return 'cinema-score-medium';
    return 'cinema-score-low';
  }
}