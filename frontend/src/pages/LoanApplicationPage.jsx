import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { loanAPI } from '../services/api';
import PersonalInfoStep from '../components/LoanApplicationForm/PersonalInfoStep';
import ContactInfoStep from '../components/LoanApplicationForm/ContactInfoStep';
import EmploymentStep from '../components/LoanApplicationForm/EmploymentStep';
import FinancialStep from '../components/LoanApplicationForm/FinancialStep';
import LoanDetailsStep from '../components/LoanApplicationForm/LoanDetailsStep';
import DocumentUploadStep from '../components/LoanApplicationForm/DocumentUploadStep';
import ReviewStep from '../components/LoanApplicationForm/ReviewStep';

const LoanApplicationPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    nationality: '',
    currentAddress: '',
    permanentAddress: '',
    
    // Contact Information
    mobileNumber: '',
    emailAddress: '',
    
    // Employment Details
    employmentStatus: '',
    companyName: '',
    occupation: '',
    dateOfJoining: '',
    workAddress: '',
    
    // Financial Details
    monthlyIncome: '',
    otherIncome: '',
    existingEmis: '',
    bankAccountDetails: '',
    
    // Loan Details
    loanType: '',
    desiredLoanAmount: '',
    loanTenureMonths: '',
    loanPurpose: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [applicationId, setApplicationId] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  const steps = [
    { number: 1, title: 'Personal Info', component: PersonalInfoStep },
    { number: 2, title: 'Contact Info', component: ContactInfoStep },
    { number: 3, title: 'Employment', component: EmploymentStep },
    { number: 4, title: 'Financial', component: FinancialStep },
    { number: 5, title: 'Loan Details', component: LoanDetailsStep },
    { number: 6, title: 'Documents', component: DocumentUploadStep },
    { number: 7, title: 'Review', component: ReviewStep }
  ];

  useEffect(() => {
    if (id) {
      loadApplication(id);
    }
  }, [id]);

  const loadApplication = async (applicationId) => {
    try {
      const response = await loanAPI.getApplication(applicationId);
      setFormData(response.data);
      setApplicationId(applicationId);
    } catch (error) {
      setError('Failed to load application');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = async () => {
    if (currentStep < steps.length) {
      // Save progress before moving to next step
      await saveProgress();
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const saveProgress = async () => {
    setLoading(true);
    setError('');
    
    try {
      if (applicationId) {
        await loanAPI.updateApplication(applicationId, formData);
      } else {
        const response = await loanAPI.createApplication(formData);
        setApplicationId(response.data.applicationId);
      }
    } catch (error) {
      setError('Failed to save progress');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    
    try {
      if (!applicationId) {
        const response = await loanAPI.createApplication(formData);
        setApplicationId(response.data.applicationId);
      } else {
        await loanAPI.updateApplication(applicationId, formData);
      }
      
      await loanAPI.submitApplication(applicationId);
      setSuccess('Application submitted successfully!');
      
      setTimeout(() => {
        navigate('/applicant/dashboard');
      }, 2000);
    } catch (error) {
      setError('Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  const CurrentStepComponent = steps[currentStep - 1].component;
  const progress = (currentStep / steps.length) * 100;

  return (
    <Container className="py-4">
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h4 className="mb-0">Loan Application</h4>
              <ProgressBar now={progress} className="mt-2" />
            </Card.Header>
            <Card.Body>
              {/* Step Indicator */}
              <div className="step-indicator mb-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className={`step ${
                      step.number === currentStep
                        ? 'active'
                        : step.number < currentStep
                        ? 'completed'
                        : ''
                    }`}
                  >
                    <div className="step-number">
                      {step.number < currentStep ? (
                        <i className="bi bi-check"></i>
                      ) : (
                        step.number
                      )}
                    </div>
                    <div className="step-title">{step.title}</div>
                  </div>
                ))}
              </div>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              {/* Current Step Content */}
              <CurrentStepComponent
                formData={formData}
                onInputChange={handleInputChange}
                applicationId={applicationId}
              />

              {/* Navigation Buttons */}
              <div className="d-flex justify-content-between mt-4">
                <Button
                  variant="outline-secondary"
                  onClick={handlePrevious}
                  disabled={currentStep === 1 || loading}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Previous
                </Button>

                <div>
                  <Button
                    variant="outline-primary"
                    onClick={saveProgress}
                    disabled={loading}
                    className="me-2"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Saving...
                      </>
                    ) : (
                      'Save Draft'
                    )}
                  </Button>

                  {currentStep < steps.length ? (
                    <Button
                      variant="primary"
                      onClick={handleNext}
                      disabled={loading}
                    >
                      Next
                      <i className="bi bi-arrow-right ms-2"></i>
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      onClick={handleSubmit}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Submitting...
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoanApplicationPage;
