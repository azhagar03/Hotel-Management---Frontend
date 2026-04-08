import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Row, Col, Form, Button, Table, Modal } from 'react-bootstrap';
import { FaSave, FaEdit, FaTrash, FaBroom, FaCamera, FaFolderOpen } from 'react-icons/fa';
import Webcam from 'react-webcam';

const CustomerMaster = () => {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    nationality: 'Indian',
    phone: '',
    identityProofType: '',
    identityNumber: ''
  });
  const [photoBase64, setPhotoBase64] = useState(null);
  const [addressProofBase64, setAddressProofBase64] = useState(null);
  
  const [showWebcamModal, setShowWebcamModal] = useState(false);
  const [currentCaptureField, setCurrentCaptureField] = useState(null);
  
  const webcamRef = React.useRef(null);
  const photoFileInputRef = React.useRef(null);
  const addressFileInputRef = React.useRef(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (field === 'photo') setPhotoBase64(reader.result);
        else setAddressProofBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerBrowse = (field) => {
    if (field === 'photo') photoFileInputRef.current.click();
    else addressFileInputRef.current.click();
  };

  const capturePhoto = React.useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (currentCaptureField === 'photo') setPhotoBase64(imageSrc);
    else setAddressProofBase64(imageSrc);
    setShowWebcamModal(false);
  }, [webcamRef, currentCaptureField]);

  const openWebcam = (field) => {
    setCurrentCaptureField(field);
    setShowWebcamModal(true);
  };

  const validateId = (type, number) => {
    if (!type || !number) return false;
    const num = number.trim();
    if (type === 'Aadhaar') return /^\d{12}$/.test(num);
    if (type === 'PAN') return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(num);
    return num.length >= 4;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!photoBase64) {
      alert('Customer Photo is required!');
      return;
    }
    if (!addressProofBase64) {
      alert('Address/ID Proof image is required!');
      return;
    }
    if (!validateId(formData.identityProofType, formData.identityNumber)) {
      alert(`Invalid Identity Number format for ${formData.identityProofType}. Aadhaar expects 12 digits, PAN expects 10 characters.`);
      return;
    }

    try {
      const payload = { ...formData, photoUrl: photoBase64, addressProofUrl: addressProofBase64 };
      await api.post('/customers', payload);
      fetchCustomers();
      handleClear();
    } catch (err) {
      console.error(err);
      alert('Failed to save customer');
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await api.delete(`/customers/${id}`);
        fetchCustomers();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleClear = () => {
      setFormData({
        name: '', address: '', nationality: 'Indian', phone: '', identityProofType: '', identityNumber: ''
      });
     setPhotoBase64(null);
     setAddressProofBase64(null);
  }

  return (
    <div className="d-flex flex-column h-100">
      
      <div className="admin-card">
        <div className="admin-card-header">
          <h5 className="admin-card-title">Customer Master Registration</h5>
        </div>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Customer Name <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter full name" />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={4} className="form-label">Address <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Control as="textarea" rows={3} name="address" value={formData.address} onChange={handleChange} required placeholder="Enter full address" />
                </Col>
              </Form.Group>
               <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Nationality</Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" name="nationality" value={formData.nationality} onChange={handleChange} />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Phone No <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Enter phone number" />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Identity Proof <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Select name="identityProofType" value={formData.identityProofType} onChange={handleChange} required>
                    <option value="">Select Document</option>
                    <option value="Aadhaar">Aadhaar Card</option>
                    <option value="PAN">PAN Card</option>
                    <option value="Passport">Passport</option>
                    <option value="Voter ID">Voter ID</option>
                  </Form.Select>
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column sm={4} className="form-label">Identity Number <span className="text-danger">*</span></Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" name="identityNumber" value={formData.identityNumber} onChange={handleChange} required placeholder="Enter document number" />
                </Col>
              </Form.Group>
            </Col>

            <Col lg={3} md={6} className="mb-3">
              <div className="text-center form-label mb-2">Customer Photo <span className="text-danger">*</span></div>
              <div className="border rounded bg-light d-flex align-items-center justify-content-center mx-auto mb-3 overflow-hidden" style={{height: '160px', width: '100%', maxWidth: '220px'}}>
                {photoBase64 ? <img src={photoBase64} alt="Customer" style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <FaCamera className="text-muted" size={40} opacity={0.3} />}
              </div>
              <input type="file" accept="image/*" ref={photoFileInputRef} style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'photo')} />
              <div className="d-flex justify-content-center gap-2">
                <Button size="sm" variant="outline-secondary" className="d-flex align-items-center gap-1" onClick={() => triggerBrowse('photo')}><FaFolderOpen /> Browse</Button>
                <Button size="sm" variant="outline-primary" className="d-flex align-items-center gap-1" onClick={() => openWebcam('photo')}><FaCamera /> Webcam</Button>
              </div>
            </Col>

            <Col lg={3} md={6} className="mb-3">
              <div className="text-center form-label mb-2">Address Proof <span className="text-danger">*</span></div>
              <div className="border rounded bg-light d-flex align-items-center justify-content-center mx-auto mb-3 overflow-hidden" style={{height: '160px', width: '100%', maxWidth: '220px'}}>
                {addressProofBase64 ? <img src={addressProofBase64} alt="Proof" style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <FaCamera className="text-muted" size={40} opacity={0.3} />}
              </div>
              <input type="file" accept="image/*" ref={addressFileInputRef} style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'address')} />
              <div className="d-flex justify-content-center gap-2">
                <Button size="sm" variant="outline-secondary" className="d-flex align-items-center gap-1" onClick={() => triggerBrowse('address')}><FaFolderOpen /> Browse</Button>
                <Button size="sm" variant="outline-primary" className="d-flex align-items-center gap-1" onClick={() => openWebcam('address')}><FaCamera /> Webcam</Button>
              </div>
            </Col>
          </Row>

          <div className="action-panel justify-content-between">
            <div className="d-flex align-items-center gap-2">
               <span className="form-label mb-0">Search Customer:</span>
               <Form.Control size="sm" placeholder="Search by name or phone..." style={{width: '250px'}} />
            </div>
            <div className="d-flex gap-2">
              <Button type="submit" variant="primary" className="d-flex align-items-center gap-2"><FaSave /> Save</Button>
              <Button variant="secondary" className="d-flex align-items-center gap-2" disabled><FaEdit /> Edit</Button>
              <Button variant="outline-danger" className="d-flex align-items-center gap-2" disabled><FaTrash /> Delete</Button>
              <Button variant="outline-warning" className="d-flex align-items-center gap-2" onClick={handleClear}><FaBroom /> Clear</Button>
            </div>
          </div>
        </Form>
      </div>

      <div className="admin-card flex-fill" style={{marginBottom: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
        <div className="admin-card-header mb-0 border-bottom-0 pb-3">
          <h5 className="admin-card-title">Registered Customers</h5>
        </div>
        <div className="table-responsive flex-fill">
          <Table hover className="table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Address</th>
                <th>Nationality</th>
                <th>Phone No</th>
                <th>ID Proof</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? customers.map(c => (
                <tr key={c._id}>
                  <td className="fw-medium">{c.name}</td>
                  <td>{c.address}</td>
                  <td>{c.nationality}</td>
                  <td>{c.phone}</td>
                  <td>{c.identityProofType} - {c.identityNumber}</td>
                  <td>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(c._id)} className="d-flex align-items-center gap-1">
                      <FaTrash size={12} /> Delete
                    </Button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colspan="6" className="text-center text-muted py-4">No customers registered yet.</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </div>
      <Modal show={showWebcamModal} onHide={() => setShowWebcamModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Capture {currentCaptureField === 'photo' ? 'Photo' : 'ID Proof'}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="d-flex justify-content-center">
          {showWebcamModal && <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: "user" }}
            style={{ width: '100%', maxWidth: '400px' }}
          />}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowWebcamModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={capturePhoto}><FaCamera /> Capture</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CustomerMaster;
