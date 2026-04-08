import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
import { FaLock, FaUser } from 'react-icons/fa';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', credentials);
      if (res.data.success && res.data.token) {
        localStorage.setItem('adminToken', res.data.token);
        navigate('/'); // Redirect to dashboard
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    }
  };

  return (
    <div className="login-wrapper vh-100 d-flex align-items-center justify-content-center bg-light">
      <Container>
        <Card className="shadow-lg border-0 rounded-4 mx-auto" style={{ maxWidth: '400px' }}>
          <Card.Body className="p-5">
            <div className="text-center mb-4">
              <div className=" text-muted d-inline-block px-3 py-2 fw-bold rounded  mb-3">
                Hotel & Resort Management
              </div>
              <h3 className="fw-bold text-dark mb-1">Admin Login</h3>
              <p className="text-muted ">Enter the admin's credentials to access the system</p>
            </div>
            
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3 position-relative">
                <Form.Label className="fw-semibold">Username</Form.Label>
                <div className="d-flex align-items-center border rounded px-3 py-2 bg-light">
                  <FaUser className="text-muted me-2" />
                  <Form.Control 
                    type="text" 
                    name="username" 
                    placeholder="Enter username" 
                    value={credentials.username}
                    onChange={handleChange}
                    className="border-0 bg-transparent shadow-none p-0"
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-4 position-relative">
                <Form.Label className="fw-semibold">Password</Form.Label>
                <div className="d-flex align-items-center border rounded px-3 py-2 bg-light">
                  <FaLock className="text-muted me-2" />
                  <Form.Control 
                    type="password" 
                    name="password" 
                    placeholder="Enter password" 
                    value={credentials.password}
                    onChange={handleChange}
                    className="border-0 bg-transparent shadow-none p-0"
                    required
                  />
                </div>
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100 fw-bold py-2 shadow-sm rounded-3">
                LOGIN TO DASHBOARD
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default Login;
