import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaDatabase, FaTshirt, FaChartBar, FaCog, FaQuestionCircle, FaSignOutAlt } from 'react-icons/fa';

const Topbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  return (
    <div className="topbar">
      <div className="logo d-flex align-items-center">
        {/* Placeholder for Genuine Lodge Logo */}
        <div style={{ backgroundColor: '#fff', color: '#1A5276', padding: '5px 10px', fontWeight: 'bold', borderRadius: '4px', marginRight: '10px' }}>
          Hotel & Resort Management
        </div>
        <h4 className="m-0 text-white" style={{fontSize: '1rem'}}>Lodge Management System</h4>
      </div>
      <div className="nav-icons">
        <Link to="/" className="nav-icon"><FaHome /> Home</Link>
        <Link to="/master" className="nav-icon"><FaDatabase /> Master</Link>
        <Link to="/laundry" className="nav-icon"><FaTshirt /> Laundry</Link>
        <Link to="/reports" className="nav-icon"><FaChartBar /> Report</Link>
        <Link to="/settings" className="nav-icon"><FaCog /> Settings</Link>
        <Link to="/help" className="nav-icon"><FaQuestionCircle /> Help</Link>
        <div className="nav-icon" onClick={handleLogout} style={{cursor: 'pointer'}}><FaSignOutAlt /> Logout</div>
      </div>
    </div>
  );
};

export default Topbar;
