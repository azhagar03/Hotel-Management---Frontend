import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaClock, FaMoneyCheckAlt } from 'react-icons/fa';

const PendingCollection = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaClock className="text-warning" /> Pending Collections</h5>
        </div>
        <Form>
          <Row className="mb-3">
            <Col lg={4}>
              <Form.Group>
                <Form.Label className="form-label">Search Customer / Bill</Form.Label>
                <Form.Control type="text" placeholder="Enter name or bil number" />
              </Form.Group>
            </Col>
             <Col lg={4} className="d-flex align-items-end">
               <Button variant="warning" className="text-white w-100 fw-bold">Search Pending</Button>
            </Col>
          </Row>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Bill No</th>
                <th>Customer</th>
                <th>Room No</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Balance Due</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="7" className="text-center text-muted">No pending amounts found</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default PendingCollection;
