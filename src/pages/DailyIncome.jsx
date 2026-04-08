import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaMoneyBillAlt, FaSave } from 'react-icons/fa';

const DailyIncome = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaMoneyBillAlt className="text-success" /> Daily Income Entry</h5>
        </div>
        <Form>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Income Source <span className="text-danger">*</span></Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" required placeholder="e.g. Restaurant, Laundry" />
                  </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                  <Form.Label column sm={4} className="form-label">Amount <span className="text-danger">*</span></Form.Label>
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
                  <Form.Label column sm={4} className="form-label">Remarks</Form.Label>
                  <Col sm={8}>
                    <Form.Control as="textarea" rows={2} />
                  </Col>
              </Form.Group>
            </Col>
          </Row>
          <div className="action-panel justify-content-end">
             <Button variant="success" className="d-flex align-items-center gap-2"><FaSave /> Save Income</Button>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <div className="admin-card-header">
          <h5 className="admin-card-title">Recent Incomes</h5>
        </div>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Income Source</th>
                <th>Amount</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="4" className="text-center text-muted">No external incomes recorded today</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default DailyIncome;
