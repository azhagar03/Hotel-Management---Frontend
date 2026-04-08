import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaExchangeAlt, FaSave } from 'react-icons/fa';

const RoomTransfer = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaExchangeAlt className="text-info" /> Room Transfer</h5>
        </div>
        <Form>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Current Room <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Select required>
                      <option value="">Select Occupied Room</option>
                    </Form.Select>
                  </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Transfer To <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Select required>
                      <option value="">Select Available Room</option>
                    </Form.Select>
                  </Col>
              </Form.Group>
            </Col>
            <Col lg={6}>
               <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Transfer Date <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Control type="date" required defaultValue={new Date().toISOString().substring(0, 10)}/>
                  </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Reason</Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" placeholder="Reason for transfer" />
                  </Col>
              </Form.Group>
            </Col>
          </Row>
          <div className="action-panel justify-content-end">
             <Button variant="info" className="text-white d-flex align-items-center gap-2"><FaSave /> Transfer Room</Button>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <div className="admin-card-header">
          <h5 className="admin-card-title">Recent Transfers</h5>
        </div>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Old Room</th>
                <th>New Room</th>
                <th>Customer</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="5" className="text-center text-muted">No recent transfers</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default RoomTransfer;
