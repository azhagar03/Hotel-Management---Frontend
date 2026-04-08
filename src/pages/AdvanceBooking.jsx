import React, { useState } from 'react';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaCalendarAlt, FaSave, FaBroom } from 'react-icons/fa';

const AdvanceBooking = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaCalendarAlt className="text-primary" /> Advance Booking</h5>
        </div>

        <Form>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Customer Name <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" required placeholder="Enter name" />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Phone No <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" required placeholder="Enter phone" />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Room Type <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                   <Form.Select required>
                    <option value="">Select Room Type</option>
                    <option value="Standard">Standard</option>
                    <option value="Deluxe">Deluxe</option>
                  </Form.Select>
                </Col>
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Booking Date</Form.Label>
                <Col sm={8}>
                  <Form.Control type="date" required />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Expected Check-In</Form.Label>
                <Col sm={8}>
                  <Form.Control type="date" required />
                </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Advance Paid</Form.Label>
                <Col sm={8}>
                  <Form.Control type="number" placeholder="Enter amount" />
                </Col>
              </Form.Group>
            </Col>
          </Row>

          <div className="action-panel justify-content-end">
            <div className="d-flex gap-2">
              <Button variant="primary" className="d-flex align-items-center gap-2"><FaSave /> Book Room</Button>
              <Button variant="outline-warning" className="d-flex align-items-center gap-2"><FaBroom /> Clear</Button>
            </div>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <div className="admin-card-header mb-0 border-bottom-0 pb-3">
          <h5 className="admin-card-title">Advance Bookings</h5>
        </div>
        <div className="table-responsive">
          <Table hover className="table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Phone</th>
                <th>Room Type</th>
                <th>Booking Date</th>
                <th>Expected Check-In</th>
                <th>Advance Paid</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="6" className="text-center text-muted">No advance bookings</td></tr>
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AdvanceBooking;
