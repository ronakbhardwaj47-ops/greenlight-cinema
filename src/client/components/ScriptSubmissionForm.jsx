import React, { useState } from 'react';
import { CinemaService } from '../services/CinemaService.js';

export default function ScriptSubmissionForm({ onSubmit, onCancel }) {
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

      const result = await cinemaService.createScriptSubmission(submissionData);
      
      if (result) {
        onSubmit(result);
      } else {
        throw new Error('Failed to create submission');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setError(err.message || 'Failed to submit script. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="script-form-step">
            <h3 className="step-title">Script Details</h3>
            <p className="step-description">Tell us about your screenplay</p>
            
            <div className="form-group">
              <label htmlFor="u_script_title">Script Title *</label>
              <input
                type="text"
                id="u_script_title"
                name="u_script_title"
                value={formData.u_script_title}
                onChange={handleChange}
                placeholder="Enter your script title"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="u_genre">Genre *</label>
              <select
                id="u_genre"
                name="u_genre"
                value={formData.u_genre}
                onChange={handleChange}
                required
              >
                <option value="">Select a genre</option>
                {genres.map(genre => (
                  <option key={genre} value={genre.toLowerCase()}>{genre}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="u_language">Language</label>
              <select
                id="u_language"
                name="u_language"
                value={formData.u_language}
                onChange={handleChange}
              >
                {languages.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="script-form-step">
            <h3 className="step-title">Synopsis</h3>
            <p className="step-description">Provide a compelling summary of your story</p>
            
            <div className="form-group">
              <label htmlFor="u_synopsis">Synopsis / Logline *</label>
              <textarea
                id="u_synopsis"
                name="u_synopsis"
                value={formData.u_synopsis}
                onChange={handleChange}
                placeholder="Write a compelling synopsis or logline that captures the essence of your story..."
                rows={6}
                maxLength={1000}
                required
              />
              <div className="character-count">
                {formData.u_synopsis.length} / 1000 characters
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="script-form-step">
            <h3 className="step-title">Your Screenplay</h3>
            <p className="step-description">Upload or paste your complete script</p>
            
            <div className="form-group">
              <label htmlFor="u_script_text">Script Content *</label>
              <textarea
                id="u_script_text"
                name="u_script_text"
                value={formData.u_script_text}
                onChange={handleChange}
                placeholder="Paste your screenplay content here..."
                rows={15}
                required
                className="script-text-area"
              />
              <div className="script-help">
                <p>💡 <strong>Tip:</strong> Format your script in standard screenplay format for best AI analysis results.</p>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="script-form-step">
            <h3 className="step-title">Writer Information</h3>
            <p className="step-description">Tell us about yourself</p>
            
            <div className="form-group">
              <label htmlFor="u_writer_name">Writer Name *</label>
              <input
                type="text"
                id="u_writer_name"
                name="u_writer_name"
                value={formData.u_writer_name}
                onChange={handleChange}
                placeholder="Your full name"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="u_writer_email">Email Address *</label>
              <input
                type="email"
                id="u_writer_email"
                name="u_writer_email"
                value={formData.u_writer_email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                maxLength={100}
                required
              />
            </div>

            <div className="submission-summary">
              <h4>Submission Summary</h4>
              <div className="summary-item">
                <strong>Title:</strong> {formData.u_script_title}
              </div>
              <div className="summary-item">
                <strong>Genre:</strong> {formData.u_genre}
              </div>
              <div className="summary-item">
                <strong>Language:</strong> {formData.u_language}
              </div>
              <div className="summary-item">
                <strong>Synopsis Length:</strong> {formData.u_synopsis.length} characters
              </div>
              <div className="summary-item">
                <strong>Script Length:</strong> {formData.u_script_text.length} characters
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="form-overlay script-submission-overlay">
      <div className="form-container script-form-container">
        <div className="form-header">
          <h2>Submit Your Screenplay</h2>
          <button type="button" className="close-button" onClick={onCancel}>
            ×
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="form-progress">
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
                className={`progress-step ${currentStep >= step ? 'completed' : ''} ${currentStep === step ? 'active' : ''}`}
              >
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="script-submission-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {renderStep()}

          {/* Navigation Buttons */}
          <div className="form-actions">
            {currentStep > 1 && (
              <button 
                type="button" 
                className="cinema-btn cinema-btn-secondary"
                onClick={prevStep}
                disabled={isSubmitting}
              >
                Previous
              </button>
            )}
            
            <button type="button" className="cancel-button" onClick={onCancel}>
              Cancel
            </button>
            
            {currentStep < 4 ? (
              <button 
                type="button" 
                className="cinema-btn cinema-btn-primary"
                onClick={nextStep}
              >
                Next
              </button>
            ) : (
              <button 
                type="submit" 
                className="cinema-btn cinema-btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Script'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}