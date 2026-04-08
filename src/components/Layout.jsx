import React from 'react';
import Topbar from './Topbar';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="d-flex flex-column vh-100">
      <Topbar />
      <div className="d-flex flex-fill">
        <Sidebar />
        <div className="main-content flex-fill bg-white">
          {children}
        </div>
      </div>
      <div className="bg-light p-1 text-center" style={{fontSize: '0.8rem', borderTop: '1px solid #ddd'}}>
        Welcome: ADMIN | Version: 31.08.2017
      </div>
    </div>
  );
};

export default Layout;
