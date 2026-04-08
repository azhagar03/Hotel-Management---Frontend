import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Row, Col, Form, Button, Table } from 'react-bootstrap';
import { FaSave, FaBroom, FaDoorOpen } from 'react-icons/fa';

const CheckIn = () => {
  const [formData, setFormData] = useState({
    customerId: '',
    roomType: '',
    roomNumber: '',
    checkInDate: new Date().toISOString().substring(0, 10),
    checkInTime: new Date().toTimeString().substring(0, 5),
    purposeOfStay: '',
    extraPerson: 0,
    advancePaid: 0,
    totalRent: 0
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

  const uniqueRoomTypes = [...new Set(rooms.map(r => r.type))];
  const availableRooms = rooms.filter(r => r.status === 'Available' && r.type === formData.roomType);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleClear = () => setFormData({
    customerId: '', roomType: '', roomNumber: '', 
    checkInDate: new Date().toISOString().substring(0, 10), 
    checkInTime: new Date().toTimeString().substring(0, 5),
    purposeOfStay: '', extraPerson: 0, advancePaid: 0, totalRent: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.customerId || !formData.roomNumber) return alert('Select customer and room');
    
    // find room ID
    const room = availableRooms.find(r => r.roomNumber === formData.roomNumber);
    if(!room) return alert('Invalid room mapped');
    
    try {
      // 1. Create booking
      const bookingPayload = {
        customer: formData.customerId,
        room: room._id,
        checkInDate: new Date(`${formData.checkInDate}T${formData.checkInTime}`),
        purposeOfStay: formData.purposeOfStay,
        extraPerson: formData.extraPerson,
        advancePaid: formData.advancePaid,
        totalRent: formData.totalRent
      };
      await api.post('/bookings', bookingPayload);

      // 2. Update room status to Occupied
      await api.put(`/rooms/${room._id}`, { status: 'Occupied' });

      alert('Check-In Successful!');
      fetchData();
      handleClear();
    } catch (err) {
      console.error(err);
      alert('Failed to Check-in process');
    }
  };

  return (
    <div className="d-flex flex-column h-100">
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title"><FaDoorOpen className="text-primary" /> Room Check-In</h5>
        </div>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Customer <span className="text-danger">*</span></Form.Label>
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
                <Form.Label column sm={4} className="form-label">Room Type <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Select name="roomType" value={formData.roomType} onChange={handleChange} required>
                    <option value="">Select Room Type</option>
                    {uniqueRoomTypes.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </Form.Select>
                </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Room Number <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Select name="roomNumber" value={formData.roomNumber} onChange={handleChange} required>
                    <option value="">Select Available Room</option>
                    {availableRooms.map(r => (
                      <option key={r._id} value={r.roomNumber}>{r.roomNumber}</option>
                    ))}
                  </Form.Select>
                </Col>
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Check-In Date/Time</Form.Label>
                <Col sm={4}>
                  <Form.Control type="date" name="checkInDate" value={formData.checkInDate} onChange={handleChange} required />
                </Col>
                <Col sm={4}>
                  <Form.Control type="time" name="checkInTime" value={formData.checkInTime} onChange={handleChange} required />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Purpose of Stay</Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" name="purposeOfStay" value={formData.purposeOfStay} onChange={handleChange} placeholder="e.g. Business, Tourism" />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Total Rent / Advance</Form.Label>
                <Col sm={4}>
                  <Form.Control type="number" name="totalRent" value={formData.totalRent} onChange={handleChange} required placeholder="Total Rent" />
                </Col>
                <Col sm={4}>
                  <Form.Control type="number" name="advancePaid" value={formData.advancePaid} onChange={handleChange} required placeholder="Advance Paid" />
                </Col>
              </Form.Group>
            </Col>
          </Row>

          <div className="action-panel justify-content-end">
            <div className="d-flex gap-2">
              <Button type="submit" variant="primary" className="d-flex align-items-center gap-2"><FaSave /> Confirm Check-In</Button>
              <Button variant="outline-warning" className="d-flex align-items-center gap-2" onClick={handleClear}><FaBroom /> Clear</Button>
            </div>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0}}>
        <div className="admin-card-header mb-0 border-bottom-0 pb-3">
          <h5 className="admin-card-title">Recent Check-Ins</h5>
        </div>
        <div className="table-responsive">
          <Table hover className="table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Room No</th>
                <th>Check-In Date</th>
                <th>Advance Paid</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.filter(b => !b.checkOutDate).slice(0, 5).map(b => (
                <tr key={b._id}>
                  <td>{b._id.substring(b._id.length - 6).toUpperCase()}</td>
                  <td>{b.customer?.name || 'Unknown'}</td>
                  <td>{b.room?.roomNumber || 'Unknown'}</td>
                  <td>{new Date(b.checkInDate).toLocaleString()}</td>
                  <td>₹{b.advancePaid}</td>
                  <td><span className="badge bg-success">Checked In</span></td>
                </tr>
              ))}
              {bookings.filter(b => !b.checkOutDate).length === 0 && (
                <tr><td colSpan="6" className="text-center text-muted">No recent check-ins</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default CheckIn;
