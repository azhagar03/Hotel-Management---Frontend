import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Pages
import RoomStatus from './pages/RoomStatus';
import CustomerMaster from './pages/CustomerMaster';
import CheckIn from './pages/CheckIn';
import CheckOut from './pages/CheckOut';
import AdvanceCollection from './pages/AdvanceCollection';
import RoomTransfer from './pages/RoomTransfer';
import RoomTransaction from './pages/RoomTransaction';
import AdvanceBooking from './pages/AdvanceBooking';
import DailyExpense from './pages/DailyExpense';
import DailyIncome from './pages/DailyIncome';
import AutoCommission from './pages/AutoCommission';
import PendingCollection from './pages/PendingCollection';
import BillNo from './pages/BillNo';
import RCNo from './pages/RCNo';
import Master from './pages/Master';
import Laundry from './pages/Laundry';
import Report from './pages/Report';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Login from './pages/Login';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedLayout = () => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/login" replace />;
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<RoomStatus />} />
          <Route path="/master" element={<Master />} />
          <Route path="/laundry" element={<Laundry />} />
          <Route path="/reports" element={<Report />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
          <Route path="/customer" element={<CustomerMaster />} />
          <Route path="/check-in" element={<CheckIn />} />
          <Route path="/check-out" element={<CheckOut />} />
          <Route path="/advance-collection" element={<AdvanceCollection />} />
          <Route path="/room-transfer" element={<RoomTransfer />} />
          <Route path="/room-transaction" element={<RoomTransaction />} />
          <Route path="/advance-booking" element={<AdvanceBooking />} />
          <Route path="/daily-expense" element={<DailyExpense />} />
          <Route path="/daily-income" element={<DailyIncome />} />
          <Route path="/auto-commission" element={<AutoCommission />} />
          <Route path="/pending-collection" element={<PendingCollection />} />
          <Route path="/bill-no" element={<BillNo />} />
          <Route path="/rc-no" element={<RCNo />} />
          
          <Route path="*" element={<div className="d-flex align-items-center justify-content-center h-100 text-muted"><h4>Page Not Found</h4></div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
