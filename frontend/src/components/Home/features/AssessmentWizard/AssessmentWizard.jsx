import { useState } from 'react';
import { X, CheckCircle, ArrowRight, Layers } from 'lucide-react';
import './AssessmentWizard.css';
import { API_BASE_URL } from '../../../../config/api';

export default function AssessmentWizard({ isOpen, onClose, token, onAssessmentCreated, onNavigate }) {
  const [wizardStep, setWizardStep] = useState(1);
  const [createdAssessment, setCreatedAssessment] = useState(null);
  const [formData, setFormData] = useState({
    assessmentName: '',
    region: 'South America',
    mineType: 'Open Pit',
    oreType: 'Copper',
    annualTonnage: '1200000',
  });
  const [initializing, setInitializing] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInitializeModel = (e) => {
    e.preventDefault();
    setInitializing(true);

    fetch(`${API_BASE_URL}/api/assessments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        assessmentName: formData.assessmentName,
        region: formData.region,
        mineType: formData.mineType,
        oreType: formData.oreType,
        annualTonnage: formData.annualTonnage
      })
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to initialize assessment model.');
      }
      return data;
    })
    .then((data) => {
      setInitializing(false);
      setCreatedAssessment(data);
      setWizardStep(2);
      if (onAssessmentCreated) {
        onAssessmentCreated(data);
      }
    })
    .catch((err) => {
      setInitializing(false);
      alert(err.message || 'An error occurred while creating the assessment. Please try again.');
    });
  };

  const handleViewDashboard = () => {
    handleClose();
    if (onNavigate) {
      onNavigate('Assessments', '/assessments');
    }
  };

  const handleClose = () => {
    // Reset states when closing
    setWizardStep(1);
    setInitializing(false);
    setCreatedAssessment(null);
    setFormData({
      assessmentName: '',
      region: 'South America',
      mineType: 'Open Pit',
      oreType: 'Copper',
      annualTonnage: '1200000',
    });
    onClose();
  };

  return (
    <div id="assessment-wizard-modal" className="wizard-modal-overlay">
      <div className="glass-panel wizard-modal-panel">
        
        {/* Modal Header */}
        <div className="wizard-header">
          <div className="wizard-header-title-group">
            <Layers size={18} className="wizard-header-icon" />
            <h3 className="wizard-header-title">
              New Lifecycle Assessment
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="wizard-close-btn"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="wizard-body">
          
          {/* STEP 1: Parameter Setup Form */}
          {wizardStep === 1 && (
            <form onSubmit={handleInitializeModel} className="wizard-form">
              
              <div className="form-group">
                <label className="form-label" htmlFor="assessmentName">Assessment Identifier</label>
                <input
                  type="text"
                  id="assessmentName"
                  name="assessmentName"
                  required
                  placeholder="e.g. Copper Alloy Smelter Expansion 2026"
                  value={formData.assessmentName}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="wizard-form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="region">Operation Region</label>
                  <select
                    id="region"
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="South America">South America</option>
                    <option value="North America">North America</option>
                    <option value="Australia & Pacific">Australia & Pacific</option>
                    <option value="Africa">Africa</option>
                    <option value="Europe">Europe</option>
                    <option value="Asia">Asia</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="mineType">Extraction Style</label>
                  <select
                    id="mineType"
                    name="mineType"
                    value={formData.mineType}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="Open Pit">Open Pit Mining</option>
                    <option value="Underground">Underground Mining</option>
                    <option value="Tailings Retreatment">Tailings Recovery</option>
                    <option value="Dredging / Placer">Dredging / Placer</option>
                  </select>
                </div>
              </div>

              <div className="wizard-form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="oreType">Primary Target Ore</label>
                  <select
                    id="oreType"
                    name="oreType"
                    value={formData.oreType}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="Copper">Copper (Cu)</option>
                    <option value="Iron">Iron / Steel (Fe)</option>
                    <option value="Gold">Gold (Au)</option>
                    <option value="Aluminum">Aluminum (Al)</option>
                    <option value="Nickel">Nickel (Ni)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="annualTonnage">Annual Throughput (Tons)</label>
                  <input
                    type="number"
                    id="annualTonnage"
                    name="annualTonnage"
                    required
                    value={formData.annualTonnage}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
              </div>

              {initializing ? (
                <div className="wizard-loading-panel">
                  <span className="wizard-loading-text">
                    Creating assessment workspace...
                  </span>
                  <div className="wizard-loading-track">
                    <div className="wizard-loading-progress" />
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  id="btn-initialize-wizard"
                  className="btn btn-primary wizard-btn-submit"
                >
                  Initialize Assessment Model
                </button>
              )}
            </form>
          )}

          {/* STEP 2: Initialization Success */}
          {wizardStep === 2 && (
            <div className="wizard-success-wrapper">
              <div className="wizard-success-icon-wrapper">
                <CheckCircle size={36} />
              </div>

              <div>
                <h3 className="wizard-success-title">
                  Assessment Model Initialized!
                </h3>
                <p className="wizard-success-desc">
                  LCA Analysis Model successfully generated for <strong>{createdAssessment?.name || formData.assessmentName || 'New Mining Operation'}</strong>.
                </p>
              </div>

              <div className="wizard-summary-card">
                <div className="wizard-summary-row">
                  <span className="wizard-summary-label">Target Ore:</span>
                  <span className="wizard-summary-val">{createdAssessment?.oreType || formData.oreType}</span>
                </div>
                <div className="wizard-summary-row">
                  <span className="wizard-summary-label">Extraction Style:</span>
                  <span className="wizard-summary-val">{createdAssessment?.mineType || formData.mineType}</span>
                </div>
                <div className="wizard-summary-row">
                  <span className="wizard-summary-label">Region & Location:</span>
                  <span className="wizard-summary-val">{createdAssessment?.location || formData.region}</span>
                </div>
                <div className="wizard-summary-row">
                  <span className="wizard-summary-label">Annual Throughput:</span>
                  <span className="wizard-summary-val">{Number(createdAssessment?.annualTonnage || formData.annualTonnage).toLocaleString()} Tons/yr</span>
                </div>
                {createdAssessment?.score && (
                  <div className="wizard-summary-row highlight">
                    <span className="wizard-summary-label">Sustainability Score:</span>
                    <span className="wizard-summary-grade">{createdAssessment.score}</span>
                  </div>
                )}
              </div>

              <div className="wizard-actions-group">
                <button
                  onClick={handleViewDashboard}
                  id="btn-view-dashboard-wizard"
                  className="btn btn-primary wizard-btn-main"
                >
                  View Assessment in Dashboard <ArrowRight size={16} />
                </button>
                <button
                  onClick={handleClose}
                  id="btn-close-wizard"
                  className="btn btn-light-outline wizard-btn-sub"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
