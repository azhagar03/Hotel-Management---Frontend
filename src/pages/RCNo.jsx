import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaReceipt, FaPrint } from 'react-icons/fa';

const RCNo = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaReceipt className="text-info" /> Receipt Details (R. C No)</h5>
        </div>
        <Form>
          <Row className="mb-3">
            <Col lg={3}>
              <Form.Group>
                <Form.Label className="form-label">From Date</Form.Label>
                <Form.Control type="date" />
              </Form.Group>
            </Col>
            <Col lg={3}>
               <Form.Group>
                <Form.Label className="form-label">To Date</Form.Label>
                <Form.Control type="date" />
              </Form.Group>
            </Col>
            <Col lg={3}>
               <Form.Group>
                <Form.Label className="form-label">RC No</Form.Label>
                <Form.Control type="text" placeholder="Search by RC No" />
              </Form.Group>
            </Col>
             <Col lg={3} className="d-flex align-items-end">
               <Button variant="info" className="w-100 text-white">Search Receipts</Button>
            </Col>
          </Row>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>RC No</th>
                <th>Customer Name</th>
                <th>Payment Mode</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="6" className="text-center text-muted">No receipts found</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default RCNo;
