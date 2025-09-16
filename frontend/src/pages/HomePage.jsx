import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

const HomePage = () => {
  return (
    <Container className="py-5">
      <Row className="text-center mb-5">
        <Col>
          <h1 className="display-4 mb-3">Loan Origination System</h1>
          <p className="lead text-muted">
            Streamlined loan application processing with role-based workflow management
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={4} className="mb-4">
          <Card className="h-100 card-hover">
            <Card.Body className="text-center">
              <i className="bi bi-person-plus display-4 text-primary mb-3"></i>
              <Card.Title>Apply for Loan</Card.Title>
              <Card.Text>
                Submit your loan application with all required documents and track its progress in real-time.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 card-hover">
            <Card.Body className="text-center">
              <i className="bi bi-check-circle display-4 text-success mb-3"></i>
              <Card.Title>Maker Verification</Card.Title>
              <Card.Text>
                First-level verification of loan applications with document validation and data review.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 card-hover">
            <Card.Body className="text-center">
              <i className="bi bi-award display-4 text-warning mb-3"></i>
              <Card.Title>Checker Approval</Card.Title>
              <Card.Text>
                Final approval process with comprehensive review and decision-making authority.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="text-center">
        <Col>
          {!isAuthenticated() ? (
            <div>
              <Link to="/register">
                <Button variant="primary" size="lg" className="me-3">
                  Get Started
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline-primary" size="lg">
                  Login
                </Button>
              </Link>
            </div>
          ) : (
            <Link to="/dashboard">
              <Button variant="primary" size="lg">
                Go to Dashboard
              </Button>
            </Link>
          )}
        </Col>
      </Row>

      <Row className="mt-5 pt-5 border-top">
        <Col md={6}>
          <h4>Features</h4>
          <ul className="list-unstyled">
            <li><i className="bi bi-check text-success me-2"></i>Multi-step loan application form</li>
            <li><i className="bi bi-check text-success me-2"></i>Document upload and verification</li>
            <li><i className="bi bi-check text-success me-2"></i>Role-based access control</li>
            <li><i className="bi bi-check text-success me-2"></i>Real-time status tracking</li>
            <li><i className="bi bi-check text-success me-2"></i>Audit trail and history</li>
          </ul>
        </Col>
        <Col md={6}>
          <h4>Workflow</h4>
          <ol className="list-unstyled">
            <li><span className="badge bg-primary me-2">1</span>Applicant submits loan application</li>
            <li><span className="badge bg-info me-2">2</span>Maker verifies documents and data</li>
            <li><span className="badge bg-warning me-2">3</span>Checker makes final approval decision</li>
            <li><span className="badge bg-success me-2">4</span>Application approved or rejected</li>
          </ol>
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage;
