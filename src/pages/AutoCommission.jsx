import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaCar, FaSave } from 'react-icons/fa';

const AutoCommission = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaCar className="text-primary" /> Auto / Agent Commission</h5>
        </div>
        <Form>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Agent Name <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" required placeholder="Agent/Driver name" />
                  </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Vehicle Number</Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" placeholder="Optional" />
                  </Col>
              </Form.Group>
            </Col>
            <Col lg={6}>
               <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Commission Amt <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Control type="number" required placeholder="₹ 0.00" />
                  </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Date</Form.Label>
                  <Col sm={8}>
                    <Form.Control type="date" defaultValue={new Date().toISOString().substring(0, 10)} />
                  </Col>
              </Form.Group>
            </Col>
          </Row>
          <div className="action-panel justify-content-end">
             <Button variant="primary" className="d-flex align-items-center gap-2"><FaSave /> Record Commission</Button>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <div className="admin-card-header">
          <h5 className="admin-card-title">Recent Commissions</h5>
        </div>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Agent Name</th>
                <th>Vehicle No</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="5" className="text-center text-muted">No commissions today</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default AutoCommission;
