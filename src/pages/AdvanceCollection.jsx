import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaMoneyBillWave, FaSave } from 'react-icons/fa';

const AdvanceCollection = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaMoneyBillWave className="text-success" /> Advance Collection</h5>
        </div>
        <Form>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Booking / Room <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Select required>
                      <option value="">Select Room / Customer</option>
                    </Form.Select>
                  </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Advance Amount <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Control type="number" placeholder="Enter amount" required />
                  </Col>
              </Form.Group>
            </Col>
            <Col lg={6}>
               <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Date <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Control type="date" required defaultValue={new Date().toISOString().substring(0, 10)}/>
                  </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Payment Mode</Form.Label>
                  <Col sm={8}>
                    <Form.Select required>
                      <option value="Cash">Cash</option>
                      <option value="Card">Card</option>
                      <option value="UPI">UPI</option>
                    </Form.Select>
                  </Col>
              </Form.Group>
            </Col>
          </Row>
          <div className="action-panel justify-content-end">
             <Button variant="success" className="d-flex align-items-center gap-2"><FaSave /> Collect Advance</Button>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <div className="admin-card-header">
          <h5 className="admin-card-title">Recent Advance Collections</h5>
        </div>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Room No</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Mode</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="5" className="text-center text-muted">No data available</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default AdvanceCollection;
