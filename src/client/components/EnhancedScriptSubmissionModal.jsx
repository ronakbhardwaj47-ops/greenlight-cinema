import React, { useState } from 'react';
import { CinemaService } from '../services/CinemaService.js';

export default function EnhancedScriptSubmissionModal({ isOpen, onSubmit, onCancel }) {
  const [cinemaService] = useState(() => new CinemaService());
  const [formData, setFormData] = useState({
    u_script_title: '',
    u_genre: '',
    u_synopsis: '',
    u_script_text: '',
    u_writer_name: '',
    u_writer_email: '',
    u_language: 'english'
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const genres = [
    'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime', 
    'Documentary', 'Drama', 'Fantasy', 'Horror', 'Musical', 'Mystery', 
    'Romance', 'Sci-Fi', 'Thriller', 'War', 'Western'
  ];

  const languages = [
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
    { value: 'german', label: 'German' },
    { value: 'italian', label: 'Italian' },
    { value: 'other', label: 'Other' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.u_script_title.trim() && formData.u_genre;
      case 2:
        return formData.u_synopsis.trim();
      case 3:
        return formData.u_script_text.trim();
      case 4:
        return formData.u_writer_name.trim() && formData.u_writer_email.trim();
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    } else {
      setError('Please fill in all required fields');
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
    setError(null);
  };

  const resetForm = () => {
    setFormData({
      u_script_title: '',
      u_genre: '',
      u_synopsis: '',
      u_script_text: '',
      u_writer_name: '',
      u_writer_email: '',
      u_language: 'english'
    });
    setCurrentStep(1);
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onCancel();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(4)) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const submissionData = {
        ...formData,
        u_status: 'submitted',
        u_ai_status: 'pending',
        u_submitted_on: new Date().toISOString()
      };

      // Simulate submission since we're using mock data
      if (cinemaService.useMockData) {
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
        resetForm();
        onSubmit({ message: 'Script submitted successfully!' });
      } else {
        const result = await cinemaService.createScriptSubmission(submissionData);
        if (result) {
          resetForm();
          onSubmit(result);
        } else {
          throw new Error('Failed to create submission');
        }
      }
    } catch (err) {
      console.error('Submission error:', err);
      setError(err.message || 'Failed to submit script. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepIcon = (step) => {
    const icons = {
      1: '📝',
      2: '📖',
      3: '🎬',
      4: '👤'
    };
    return icons[step] || '📝';
  };

  const getStepTitle = (step) => {
    const titles = {
      1: 'Script Details',
      2: 'Synopsis',
      3: 'Screenplay',
      4: 'Writer Info'
    };
    return titles[step] || 'Step';
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="enhanced-step">
            <div className="step-header">
              <div className="step-icon">{getStepIcon(1)}</div>
              <h3 className="step-title">{getStepTitle(1)}</h3>
              <p className="step-description">Tell us about your screenplay</p>
            </div>
            
            <div className="form-fields">
              <div className="form-group">
                <label htmlFor="u_script_title" className="enhanced-label">
                  Script Title *
                  <span className="label-hint">The title of your screenplay</span>
                </label>
                <input
                  type="text"
                  id="u_script_title"
                  name="u_script_title"
                  value={formData.u_script_title}
                  onChange={handleChange}
                  placeholder="Enter your script title"
                  className="enhanced-input"
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="u_genre" className="enhanced-label">
                    Genre *
                    <span className="label-hint">Primary genre classification</span>
                  </label>
                  <select
                    id="u_genre"
                    name="u_genre"
                    value={formData.u_genre}
                    onChange={handleChange}
                    className="enhanced-select"
                    required
                  >
                    <option value="">Select a genre</option>
                    {genres.map(genre => (
                      <option key={genre} value={genre.toLowerCase()}>{genre}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="u_language" className="enhanced-label">
                    Language
                    <span className="label-hint">Primary language of script</span>
                  </label>
                  <select
                    id="u_language"
                    name="u_language"
                    value={formData.u_language}
                    onChange={handleChange}
                    className="enhanced-select"
                  >
                    {languages.map(lang => (
                      <option key={lang.value} value={lang.value}>{lang.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="enhanced-step">
            <div className="step-header">
              <div className="step-icon">{getStepIcon(2)}</div>
              <h3 className="step-title">{getStepTitle(2)}</h3>
              <p className="step-description">Provide a compelling summary of your story</p>
            </div>
            
            <div className="form-fields">
              <div className="form-group">
                <label htmlFor="u_synopsis" className="enhanced-label">
                  Synopsis / Logline *
                  <span className="label-hint">A compelling summary that captures the essence of your story</span>
                </label>
                <textarea
                  id="u_synopsis"
                  name="u_synopsis"
                  value={formData.u_synopsis}
                  onChange={handleChange}
                  placeholder="Write a compelling synopsis or logline that captures the essence of your story..."
                  className="enhanced-textarea synopsis-textarea"
                  rows={6}
                  maxLength={1000}
                  required
                />
                <div className="character-count">
                  <span className={formData.u_synopsis.length > 800 ? 'count-warning' : 'count-normal'}>
                    {formData.u_synopsis.length} / 1000 characters
                  </span>
                </div>
              </div>
              
              <div className="writing-tip">
                <div className="tip-icon">💡</div>
                <div className="tip-content">
                  <strong>Pro Tip:</strong> A great logline includes the protagonist, the conflict, and the stakes. Keep it under 50 words for maximum impact.
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="enhanced-step">
            <div className="step-header">
              <div className="step-icon">{getStepIcon(3)}</div>
              <h3 className="step-title">{getStepTitle(3)}</h3>
              <p className="step-description">Upload or paste your complete screenplay</p>
            </div>
            
            <div className="form-fields">
              <div className="form-group">
                <label htmlFor="u_script_text" className="enhanced-label">
                  Screenplay Content *
                  <span className="label-hint">Your complete screenplay in standard format</span>
                </label>
                <textarea
                  id="u_script_text"
                  name="u_script_text"
                  value={formData.u_script_text}
                  onChange={handleChange}
                  placeholder="Paste your screenplay content here..."
                  className="enhanced-textarea script-textarea"
                  rows={15}
                  required
                />
              </div>
              
              <div className="script-guidelines">
                <h4>Formatting Guidelines</h4>
                <ul>
                  <li>✓ Use standard screenplay format (Courier 12pt font equivalent)</li>
                  <li>✓ Include scene headings (INT./EXT. LOCATION - TIME)</li>
                  <li>✓ Proper character names and dialogue formatting</li>
                  <li>✓ Include action lines and transitions</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="enhanced-step">
            <div className="step-header">
              <div className="step-icon">{getStepIcon(4)}</div>
              <h3 className="step-title">{getStepTitle(4)}</h3>
              <p className="step-description">Tell us about yourself</p>
            </div>
            
            <div className="form-fields">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="u_writer_name" className="enhanced-label">
                    Writer Name *
                    <span className="label-hint">Your full legal name</span>
                  </label>
                  <input
                    type="text"
                    id="u_writer_name"
                    name="u_writer_name"
                    value={formData.u_writer_name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="enhanced-input"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="u_writer_email" className="enhanced-label">
                    Email Address *
                    <span className="label-hint">For correspondence about your submission</span>
                  </label>
                  <input
                    type="email"
                    id="u_writer_email"
                    name="u_writer_email"
                    value={formData.u_writer_email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="enhanced-input"
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              <div className="submission-preview">
                <h4>Submission Preview</h4>
                <div className="preview-card">
                  <div className="preview-header">
                    <div className="preview-title">{formData.u_script_title || 'Untitled Script'}</div>
                    <div className="preview-genre">{formData.u_genre || 'No genre'}</div>
                  </div>
                  <div className="preview-synopsis">
                    {formData.u_synopsis || 'No synopsis provided'}
                  </div>
                  <div className="preview-stats">
                    <div className="stat">
                      <span className="stat-label">Language:</span>
                      <span className="stat-value">{formData.u_language}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Script Length:</span>
                      <span className="stat-value">{formData.u_script_text.length} characters</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Writer:</span>
                      <span className="stat-value">{formData.u_writer_name || 'Not provided'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="enhanced-modal-overlay">
      <div className="enhanced-modal">
        <div className="enhanced-modal-header">
          <h2 className="modal-title">Submit Your Screenplay</h2>
          <button type="button" className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>

        {/* Enhanced Progress Indicator */}
        <div className="enhanced-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
          <div className="progress-steps">
            {[1, 2, 3, 4].map(step => (
              <div 
                key={step}
                className={`progress-step ${
                  currentStep > step ? 'completed' : 
                  currentStep === step ? 'active' : 'pending'
                }`}
              >
                <div className="step-number">{step}</div>
                <div className="step-label">{getStepTitle(step)}</div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="enhanced-form">
          {error && (
            <div className="enhanced-error">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <div className="modal-content">
            {renderStep()}
          </div>

          {/* Enhanced Navigation */}
          <div className="enhanced-actions">
            {currentStep > 1 && (
              <button 
                type="button" 
                className="action-btn secondary"
                onClick={prevStep}
                disabled={isSubmitting}
              >
                ← Previous
              </button>
            )}
            
            <button 
              type="button" 
              className="action-btn ghost"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            
            {currentStep < 4 ? (
              <button 
                type="button" 
                className="action-btn primary"
                onClick={nextStep}
                disabled={!validateStep(currentStep)}
              >
                Next →
              </button>
            ) : (
              <button 
                type="submit" 
                className="action-btn primary submit-btn"
                disabled={isSubmitting || !validateStep(4)}
              >
                {isSubmitting ? (
                  <>
                    <span className="loading-spinner"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    🚀 Submit Script
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}