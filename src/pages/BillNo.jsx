import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaFileInvoice, FaPrint } from 'react-icons/fa';

const BillNo = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaFileInvoice className="text-primary" /> Generated Bills (Tax Invoice)</h5>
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
                <Form.Label className="form-label">Bill No</Form.Label>
                <Form.Control type="text" placeholder="Search by Bill No" />
              </Form.Group>
            </Col>
             <Col lg={3} className="d-flex align-items-end">
               <Button variant="primary" className="w-100">Search Bills</Button>
            </Col>
          </Row>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <Table hover className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Bill No</th>
                <th>Customer Name</th>
                <th>Room No</th>
                <th>Total Amout</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="7" className="text-center text-muted">No bills generated recently</td></tr>
            </tbody>
        </Table>
      </div>
    </div>
  );
};
export default BillNo;
