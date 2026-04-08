import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Modal, Form } from 'react-bootstrap';

const styles = `
  .rs-page { padding: 1.25rem; font-family: 'Segoe UI', sans-serif; }

  .rs-topbar {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 1rem; padding-bottom: .75rem;
    border-bottom: 1px solid #e5e5e5;
  }
  .rs-title { font-size: 18px; font-weight: 600; color: #c0392b; margin: 0; }

  .rs-btn-add {
    background: #c0392b; color: #fff; border: none;
    border-radius: 6px; padding: 7px 16px; font-size: 13px;
    font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 6px;
    transition: background .15s;
  }
  .rs-btn-add:hover { background: #e74c3c; }

  .rs-legend {
    display: flex; flex-wrap: wrap; gap: 10px;
    margin-bottom: 1rem;
  }
  .rs-leg-item { display: flex; align-items: center; gap: 5px; font-size: 12px; color: #555; }
  .rs-leg-dot { width: 12px; height: 12px; border-radius: 3px; }

  .rs-layout { display: grid; grid-template-columns: 1fr 260px; gap: 1rem; }
  @media (max-width: 768px) { .rs-layout { grid-template-columns: 1fr; } }

  .rs-floor-section { margin-bottom: 1rem; }
  .rs-floor-label {
    font-size: 11px; font-weight: 600; color: #c0392b;
    text-transform: uppercase; letter-spacing: 1px;
    text-align: center; margin-bottom: 8px; padding-bottom: 6px;
    border-bottom: 1px dashed #f0c0bc;
  }
  .rs-room-grid { display: flex; flex-wrap: wrap; gap: 8px; padding: 4px 0 8px; }

  .rs-room-box {
    width: 58px; height: 48px; border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 500; cursor: pointer;
    border: 1.5px solid transparent;
    transition: transform .12s, box-shadow .12s;
    user-select: none;
  }
  .rs-room-box:hover { transform: translateY(-2px); box-shadow: 0 4px 10px rgba(0,0,0,.12); }
  .rs-room-box.rs-selected { outline: 2.5px solid #222; outline-offset: 2px; }

  .rs-room-available  { background: #d4edda; color: #155724; border-color: #b8dfc5; }
  .rs-room-occupied   { background: #f8d7da; color: #721c24; border-color: #f5c6cb; }
  .rs-room-unclean    { background: #fff3cd; color: #856404; border-color: #ffeeba; }
  .rs-room-advance    { background: #e8d5f5; color: #4a1f7a; border-color: #d6aef0; }

  .rs-panel {
    background: #fff; border: 0.5px solid #ddd;
    border-radius: 10px; overflow: hidden; margin-bottom: .75rem;
    box-shadow: 0 1px 4px rgba(0,0,0,.05);
  }
  .rs-panel-head {
    background: #c0392b; color: #fff; font-size: 12px;
    font-weight: 600; padding: 8px 12px; letter-spacing: .3px;
  }
  .rs-panel-body { padding: 12px; }

  .rs-stat-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 5px 0; font-size: 13px;
    border-bottom: 0.5px solid #f0f0f0;
  }
  .rs-stat-row:last-child { border-bottom: none; }
  .rs-stat-val { font-weight: 600; font-size: 14px; }

  .rs-room-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .rs-detail-item span:first-child {
    display: block; font-size: 11px; color: #888; margin-bottom: 2px;
  }
  .rs-detail-item span:last-child { font-size: 13px; font-weight: 500; color: #222; }

  .rs-status-badge {
    display: inline-block; padding: 3px 10px;
    border-radius: 5px; font-size: 12px; font-weight: 500;
  }

  .rs-checkin-row {
    display: flex; justify-content: space-between;
    font-size: 13px; padding: 4px 0;
  }
  .rs-checkin-sub {
    padding-left: 12px; color: #777; font-size: 12px;
  }

  .rs-no-rooms {
    text-align: center; color: #999; font-size: 13px;
    padding: 2rem; border: 1px dashed #ddd;
    border-radius: 8px; margin-bottom: 1rem;
  }

  .rs-form-label { font-size: 12px; color: #666; margin-bottom: 4px; display: block; }
  .rs-form-control {
    width: 100%; padding: 8px 10px;
    border: 0.5px solid #ccc; border-radius: 6px;
    font-size: 13px; color: #222; background: #fff;
    outline: none;
  }
  .rs-form-control:focus { border-color: #c0392b; }

  .rs-modal-head {
    background: #c0392b; color: #fff;
    padding: 12px 16px; display: flex;
    justify-content: space-between; align-items: center;
    border-radius: 10px 10px 0 0;
  }
  .rs-modal-head span { font-size: 15px; font-weight: 600; }
  .rs-modal-close {
    background: none; border: none; color: #fff;
    font-size: 18px; cursor: pointer; line-height: 1;
  }
  .rs-modal-body { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
  .rs-modal-foot {
    padding: 12px 16px; display: flex; gap: 8px;
    justify-content: flex-end; border-top: 0.5px solid #eee;
  }
  .rs-btn-cancel {
    background: none; border: 1px solid #ccc;
    border-radius: 6px; padding: 7px 14px;
    font-size: 13px; cursor: pointer; color: #444;
  }
  .rs-btn-save {
    background: #c0392b; color: #fff; border: none;
    border-radius: 6px; padding: 7px 16px;
    font-size: 13px; font-weight: 500; cursor: pointer;
  }
  .rs-btn-save:hover { background: #e74c3c; }
`;

const STATUS_CLASSES = {
  'Available':      'rs-room-available',
  'Occupied':       'rs-room-occupied',
  'Unclean':        'rs-room-unclean',
  'Advance Booked': 'rs-room-advance',
};

const STATUS_BADGE_STYLES = {
  'Available':      { background: '#d4edda', color: '#155724' },
  'Occupied':       { background: '#f8d7da', color: '#721c24' },
  'Unclean':        { background: '#fff3cd', color: '#856404' },
  'Advance Booked': { background: '#e8d5f5', color: '#4a1f7a' },
};

const LEGEND = [
  { label: 'Available',      bg: '#d4edda', border: '#b8dfc5' },
  { label: 'Occupied',       bg: '#f8d7da', border: '#f5c6cb' },
  { label: 'Unclean',        bg: '#fff3cd', border: '#ffeeba' },
  { label: 'Advance Booked', bg: '#e8d5f5', border: '#d6aef0' },
];

const EMPTY_FORM = { roomNumber: '', floor: '', type: 'Standard', status: 'Available', price: 1500 };

const RoomStatus = () => {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => { fetchRooms(); }, []);

  const fetchRooms = async () => {
    try {
      const res = await api.get('/rooms');
      setRooms(res.data);
    } catch (err) {
      console.error('Failed to fetch rooms', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/rooms', formData);
      setShowAddModal(false);
      setFormData(EMPTY_FORM);
      fetchRooms();
    } catch (err) {
      console.error(err);
      alert('Failed to add room. Room number must be unique.');
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const uniqueFloors = [...new Set(rooms.map(r => r.floor))].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  );

  const stats = {
    total:    rooms.length,
    occupied: rooms.filter(r => r.status === 'Occupied').length,
    unclean:  rooms.filter(r => r.status === 'Unclean').length,
    available:rooms.filter(r => r.status === 'Available').length,
    advance:  rooms.filter(r => r.status === 'Advance Booked').length,
  };

  const badgeStyle = selectedRoom ? STATUS_BADGE_STYLES[selectedRoom.status] || {} : {};

  return (
    <>
      <style>{styles}</style>
      <div className="rs-page">

        {/* Top Bar */}
        <div className="rs-topbar">
          <h5 className="rs-title">Room Status</h5>
          <button className="rs-btn-add" onClick={() => setShowAddModal(true)}>
            + Add Room
          </button>
        </div>

        {/* Legend */}
        <div className="rs-legend">
          {LEGEND.map(l => (
            <div className="rs-leg-item" key={l.label}>
              <div className="rs-leg-dot" style={{ background: l.bg, border: `1px solid ${l.border}` }} />
              {l.label}
            </div>
          ))}
        </div>

        <div className="rs-layout">

          {/* Left — Floors + Detail */}
          <div>
            {uniqueFloors.length === 0 ? (
              <div className="rs-no-rooms">
                No rooms yet. Click "+ Add Room" to get started.
              </div>
            ) : (
              uniqueFloors.map(floor => {
                const floorRooms = rooms
                  .filter(r => r.floor === floor)
                  .sort((a, b) => parseInt(a.roomNumber) - parseInt(b.roomNumber));
                return (
                  <div className="rs-floor-section" key={floor}>
                    <div className="rs-floor-label">Floor {floor}</div>
                    <div className="rs-room-grid">
                      {floorRooms.map(room => (
                        <div
                          key={room._id}
                          className={`rs-room-box ${STATUS_CLASSES[room.status] || ''} ${selectedRoom?._id === room._id ? 'rs-selected' : ''}`}
                          onClick={() => setSelectedRoom(selectedRoom?._id === room._id ? null : room)}
                        >
                          {room.roomNumber}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}

            {/* Room Detail Panel */}
            <div className="rs-panel" style={{ marginTop: '1rem' }}>
              <div className="rs-panel-head">Room Details</div>
              <div className="rs-panel-body" style={{ minHeight: 110 }}>
                {selectedRoom ? (
                  <>
                    <div className="rs-room-detail-grid" style={{ marginBottom: 10 }}>
                      <div className="rs-detail-item">
                        <span>Room No</span>
                        <span>{selectedRoom.roomNumber}</span>
                      </div>
                      <div className="rs-detail-item">
                        <span>Floor</span>
                        <span>{selectedRoom.floor}</span>
                      </div>
                      <div className="rs-detail-item">
                        <span>Type</span>
                        <span>{selectedRoom.type}</span>
                      </div>
                      <div className="rs-detail-item">
                        <span>Price</span>
                        <span>₹{Number(selectedRoom.price).toLocaleString()}</span>
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: 11, color: '#888', display: 'block', marginBottom: 4 }}>Status</span>
                      <span className="rs-status-badge" style={badgeStyle}>
                        {selectedRoom.status}
                      </span>
                    </div>
                  </>
                ) : (
                  <p style={{ color: '#999', fontSize: 13 }}>Select a room to view details</p>
                )}
              </div>
            </div>
          </div>

          {/* Right — Stats + Check In/Out + Notice */}
          <div>
            {/* Stats Panel */}
            <div className="rs-panel">
              <div className="rs-panel-head">Total Rooms</div>
              <div className="rs-panel-body">
                <div className="rs-stat-row">
                  <span>Total Rooms</span>
                  <span className="rs-stat-val">{stats.total}</span>
                </div>
                <div className="rs-stat-row">
                  <span style={{ color: '#721c24' }}>Occupied</span>
                  <span className="rs-stat-val" style={{ color: '#721c24' }}>{stats.occupied}</span>
                </div>
                <div className="rs-stat-row">
                  <span style={{ color: '#856404' }}>Unclean</span>
                  <span className="rs-stat-val" style={{ color: '#856404' }}>{stats.unclean}</span>
                </div>
                <div className="rs-stat-row">
                  <span style={{ color: '#155724' }}>Available</span>
                  <span className="rs-stat-val" style={{ color: '#155724' }}>{stats.available}</span>
                </div>
                <div className="rs-stat-row">
                  <span style={{ color: '#4a1f7a' }}>Advance Booked</span>
                  <span className="rs-stat-val" style={{ color: '#4a1f7a' }}>{stats.advance}</span>
                </div>
              </div>
            </div>

            {/* Check In/Out Panel */}
            <div className="rs-panel">
              <div className="rs-panel-head">Check In / Out Details</div>
              <div className="rs-panel-body">
                <div className="rs-checkin-row" style={{ fontWeight: 600, marginBottom: 4 }}>
                  <span>Check In</span>
                </div>
                <div className="rs-checkin-row rs-checkin-sub"><span>1. Walk in</span><span>0</span></div>
                <div className="rs-checkin-row rs-checkin-sub" style={{ color: '#c0392b' }}><span>2. Online</span><span>0</span></div>
                <div className="rs-checkin-row rs-checkin-sub"><span>3. Others</span><span>0</span></div>
                <div className="rs-checkin-row" style={{ fontWeight: 600, borderTop: '0.5px solid #eee', marginTop: 6, paddingTop: 8 }}>
                  <span>Check Out</span>
                  <span style={{ color: '#c0392b' }}>0</span>
                </div>
              </div>
            </div>

            {/* Notice Board Panel */}
            <div className="rs-panel">
              <div className="rs-panel-head">Notice Board</div>
              <div className="rs-panel-body" style={{ minHeight: 80 }}>
                <p style={{ fontSize: 13, color: '#555' }}>BANK-590</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Room Modal */}
        <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered>
          <div style={{ borderRadius: 10, overflow: 'hidden', border: '0.5px solid #ddd' }}>
            <div className="rs-modal-head">
              <span>Add New Room</span>
              <button className="rs-modal-close" onClick={() => setShowAddModal(false)}>&#x2715;</button>
            </div>
            <Form onSubmit={handleSubmit}>
              <div className="rs-modal-body">
                <div>
                  <label className="rs-form-label">Room Number</label>
                  <input className="rs-form-control" type="text" name="roomNumber" value={formData.roomNumber} onChange={handleChange} required placeholder="e.g. 101" />
                </div>
                <div>
                  <label className="rs-form-label">Floor</label>
                  <input className="rs-form-control" type="text" name="floor" value={formData.floor} onChange={handleChange} required placeholder="e.g. 1, 2, Ground" />
                </div>
                <div>
                  <label className="rs-form-label">Room Type</label>
                  <select className="rs-form-control" name="type" value={formData.type} onChange={handleChange} required>
                    <option>Standard</option>
                    <option>Deluxe</option>
                    <option>Semi Deluxe</option>
                    <option>Suite</option>
                  </select>
                </div>
                <div>
                  <label className="rs-form-label">Status</label>
                  <select className="rs-form-control" name="status" value={formData.status} onChange={handleChange} required>
                    <option>Available</option>
                    <option>Occupied</option>
                    <option>Unclean</option>
                    <option>Advance Booked</option>
                  </select>
                </div>
                <div>
                  <label className="rs-form-label">Base Price (₹)</label>
                  <input className="rs-form-control" type="number" name="price" value={formData.price} onChange={handleChange} required />
                </div>
              </div>
              <div className="rs-modal-foot">
                <button type="button" className="rs-btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="rs-btn-save">Save Room</button>
              </div>
            </Form>
          </div>
        </Modal>

      </div>
    </>
  );
};

export default RoomStatus;