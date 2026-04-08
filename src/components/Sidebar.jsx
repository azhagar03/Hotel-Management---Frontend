import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaUserAlt, FaSignOutAlt, FaMoneyBillWave, FaExchangeAlt, 
  FaBook, FaMoneyCheckAlt, FaChartLine, FaCar, FaClock, FaFileInvoice
} from 'react-icons/fa';
import { FaSignInAlt } from 'react-icons/fa'; // Changed this one since FaSignIn is not in fa

const Sidebar = () => {
  return (
    <div className="sidebar">
      <NavLink to="/customer" className={({isActive}) => isActive ? "sidebar-item active" : "sidebar-item"}>
        <FaUserAlt /> Customer
      </NavLink>
      <NavLink to="/check-in" className="sidebar-item"><FaSignInAlt /> Check-In</NavLink>
      <NavLink to="/check-out" className="sidebar-item"><FaSignOutAlt /> Check-Out</NavLink>
      <NavLink to="/advance-collection" className="sidebar-item"><FaMoneyBillWave /> Advance Collection</NavLink>
      <NavLink to="/room-transfer" className="sidebar-item"><FaExchangeAlt /> Room Transfer</NavLink>
      <NavLink to="/room-transaction" className="sidebar-item"><FaBook /> Room Transaction</NavLink>
      <NavLink to="/advance-booking" className="sidebar-item"><FaBook /> Advance-Booking</NavLink>
      <NavLink to="/daily-expense" className="sidebar-item"><FaMoneyCheckAlt /> Daily Expense</NavLink>
      <NavLink to="/daily-income" className="sidebar-item"><FaChartLine /> Daily Income</NavLink>
      <NavLink to="/auto-commission" className="sidebar-item"><FaCar /> Auto Commission</NavLink>
      <NavLink to="/pending-collection" className="sidebar-item"><FaClock /> Pending Collection</NavLink>
      <NavLink to="/bill-no" className="sidebar-item"><FaFileInvoice /> Bill No</NavLink>
      <NavLink to="/rc-no" className="sidebar-item"><FaFileInvoice /> R. C No</NavLink>
    </div>
  );
};

export default Sidebar;
