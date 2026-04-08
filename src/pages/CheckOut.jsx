import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaFileInvoiceDollar, FaBroom, FaSignOutAlt, FaUser } from 'react-icons/fa';

const CheckOut = () => {
  const [formData, setFormData] = useState({
    customerId: '',
    roomNumber: '',
    checkOutDate: new Date().toISOString().substring(0, 10),
    checkOutTime: new Date().toTimeString().substring(0, 5),
    extraCharges: 0,
    discount: 0
  });

  const [customers, setCustomers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const custRes = await api.get('/customers');
      setCustomers(custRes.data);
      const roomRes = await api.get('/rooms');
      setRooms(roomRes.data);
      const bookingRes = await api.get('/bookings');
      setBookings(bookingRes.data);
    } catch(err) { console.error('Error fetching data', err); }
  }

  const occupiedRooms = rooms.filter(r => r.status === 'Occupied');

  const handleClear = () => setFormData({
    customerId: '', roomNumber: '', 
    checkOutDate: new Date().toISOString().substring(0, 10), 
    checkOutTime: new Date().toTimeString().substring(0, 5), 
    extraCharges: 0, discount: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.roomNumber) return alert('Select Room Number');
    
    // Find active booking for this room
    const activeBooking = bookings.find(b => b.room && b.room.roomNumber === formData.roomNumber && !b.checkOutDate);
    if (!activeBooking) return alert('No active booking found for this room!');

    try {
      // 1. Update Booking with Check-Out Date
      await api.put(`/bookings/${activeBooking._id}`, { 
        checkOutDate: new Date(`${formData.checkOutDate}T${formData.checkOutTime}`) 
      });

      // 2. Clear room status
      await api.put(`/rooms/${activeBooking.room._id}`, { status: 'Unclean' });

      alert('Check-Out Processed Successfully!');
      fetchData();
      handleClear();
    } catch (err) {
      console.error(err);
      alert('Failed to Check-out process');
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaSignOutAlt className="text-danger" /> Room Check-Out</h5>
        </div>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-4">
            <Col lg={6}>
               <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label"><FaUser className="me-2 text-muted"/>Customer <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Select name="customerId" value={formData.customerId} onChange={handleChange} required>
                    <option value="">Select Existing Customer</option>
                    {customers.map(c => (
                      <option key={c._id} value={c._id}>{c.name} - {c.phone}</option>
                    ))}
                  </Form.Select>
                </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Room Number <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Select name="roomNumber" value={formData.roomNumber} onChange={handleChange} required>
                    <option value="">Select Occupied Room</option>
                    {occupiedRooms.map(r => (
                      <option key={r._id} value={r.roomNumber}>{r.roomNumber}</option>
                    ))}
                  </Form.Select>
                </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Check-Out Date/Time</Form.Label>
                <Col sm={4}>
                  <Form.Control type="date" name="checkOutDate" value={formData.checkOutDate} onChange={handleChange} required />
                </Col>
                 <Col sm={4}>
                  <Form.Control type="time" name="checkOutTime" value={formData.checkOutTime} onChange={handleChange} required />
                </Col>
              </Form.Group>
            </Col>

            <Col lg={6}>
               <div className="p-3 bg-light border rounded">
                 <h6 className="mb-3 fw-bold">Billing Summary</h6>
                 <div className="d-flex justify-content-between mb-2"><span className="text-muted">Total Room Rent:</span> <span>₹0.00</span></div>
                 <div className="d-flex justify-content-between mb-2"><span className="text-muted">Advance Paid:</span> <span className="text-success">- ₹0.00</span></div>
                 <div className="d-flex justify-content-between mb-2">
                   <span className="text-muted">Extra Charges:</span> 
                   <Form.Control size="sm" type="number" style={{width: 100}} name="extraCharges" value={formData.extraCharges} onChange={handleChange} />
                 </div>
                 <div className="d-flex justify-content-between mb-2">
                   <span className="text-muted">Discount:</span> 
                   <Form.Control size="sm" type="number" style={{width: 100}} name="discount" value={formData.discount} onChange={handleChange} />
                 </div>
                 <hr/>
                 <div className="d-flex justify-content-between fw-bold fs-5"><span className="text-primary">Net Payable:</span> <span>₹0.00</span></div>
               </div>
            </Col>
          </Row>

          <div className="action-panel justify-content-end">
            <div className="d-flex gap-2">
              <Button type="submit" variant="danger" className="d-flex align-items-center gap-2"><FaSignOutAlt /> Process Check-Out</Button>
              <Button variant="outline-primary" className="d-flex align-items-center gap-2"><FaFileInvoiceDollar /> Generate Bill</Button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default CheckOut;
