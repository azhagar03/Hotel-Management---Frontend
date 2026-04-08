import React, { useState } from 'react';

const styles = `
.settings-page { padding:1.5rem; font-family:'Segoe UI',sans-serif; }
.settings-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; padding-bottom:.75rem; border-bottom:1px solid #eee; }
.settings-title { font-size:18px; font-weight:600; color:#c0392b; margin:0; }
.settings-layout { display:grid; grid-template-columns:220px 1fr; gap:1rem; }
.settings-menu { background:#fff; border:0.5px solid #ddd; border-radius:10px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,.05); height:fit-content; }
.settings-menu-head { background:#c0392b; color:#fff; font-size:12px; font-weight:600; padding:10px 14px; letter-spacing:.3px; }
.settings-menu-item { padding:11px 14px; font-size:13px; cursor:pointer; border-bottom:0.5px solid #f5f5f5; display:flex; align-items:center; gap:8px; color:#444; transition:background .12s; }
.settings-menu-item:last-child { border-bottom:none; }
.settings-menu-item:hover { background:#fdecea; color:#c0392b; }
.settings-menu-item.active { background:#fdecea; color:#c0392b; font-weight:600; border-left:3px solid #c0392b; }
.settings-content { background:#fff; border:0.5px solid #ddd; border-radius:10px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,.05); }
.settings-content-head { background:#c0392b; color:#fff; font-size:13px; font-weight:600; padding:10px 14px; }
.settings-content-body { padding:20px; }
.settings-section { margin-bottom:1.5rem; }
.settings-section-title { font-size:13px; font-weight:600; color:#555; margin-bottom:12px; padding-bottom:6px; border-bottom:1px solid #eee; text-transform:uppercase; letter-spacing:.4px; }
.settings-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.sf-group label { font-size:12px; color:#777; display:block; margin-bottom:4px; }
.sf-group input, .sf-group select, .sf-group textarea { width:100%; padding:8px 10px; border:0.5px solid #ccc; border-radius:6px; font-size:13px; outline:none; color:#222; background:#fff; }
.sf-group input:focus, .sf-group select:focus, .sf-group textarea:focus { border-color:#c0392b; }
.sf-group textarea { resize:vertical; min-height:80px; }
.sf-group.full { grid-column:1/-1; }
.settings-toggle-row { display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:0.5px solid #f5f5f5; }
.settings-toggle-row:last-child { border-bottom:none; }
.settings-toggle-label { font-size:13px; color:#333; }
.settings-toggle-sub { font-size:11px; color:#999; margin-top:2px; }
.toggle-switch { position:relative; width:40px; height:22px; flex-shrink:0; }
.toggle-switch input { opacity:0; width:0; height:0; }
.toggle-slider { position:absolute; cursor:pointer; inset:0; background:#ccc; border-radius:22px; transition:.3s; }
.toggle-slider:before { position:absolute; content:''; height:16px; width:16px; left:3px; bottom:3px; background:#fff; border-radius:50%; transition:.3s; }
.toggle-switch input:checked + .toggle-slider { background:#c0392b; }
.toggle-switch input:checked + .toggle-slider:before { transform:translateX(18px); }
.settings-save-bar { display:flex; gap:8px; margin-top:1.5rem; padding-top:1rem; border-top:1px solid #eee; }
.settings-save { background:#c0392b; color:#fff; border:none; border-radius:6px; padding:8px 20px; font-size:13px; font-weight:500; cursor:pointer; }
.settings-save:hover { background:#e74c3c; }
.settings-reset { background:#fff; color:#555; border:1px solid #ccc; border-radius:6px; padding:8px 16px; font-size:13px; cursor:pointer; }
`;

const MENU = [
  { icon:'🏨', label:'Hotel Info' },
  { icon:'🔒', label:'User & Access' },
  { icon:'💳', label:'Payment' },
  { icon:'🖨', label:'Bill Print' },
  { icon:'🔔', label:'Notifications' },
  { icon:'💾', label:'Backup' },
];

const Toggle = ({ label, sub, defaultChecked }) => {
  const [on, setOn] = useState(defaultChecked || false);
  return (
    <div className="settings-toggle-row">
      <div>
        <div className="settings-toggle-label">{label}</div>
        {sub && <div className="settings-toggle-sub">{sub}</div>}
      </div>
      <label className="toggle-switch">
        <input type="checkbox" checked={on} onChange={() => setOn(v => !v)} />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );
};

const Settings = () => {
  const [activeMenu, setActiveMenu] = useState('Hotel Info');

  return (
    <>
      <style>{styles}</style>
      <div className="settings-page">
        <div className="settings-topbar">
          <h5 className="settings-title">Settings</h5>
        </div>

        <div className="settings-layout">
          <div className="settings-menu">
            <div className="settings-menu-head">Settings Menu</div>
            {MENU.map(m => (
              <div key={m.label} className={`settings-menu-item${activeMenu === m.label ? ' active' : ''}`} onClick={() => setActiveMenu(m.label)}>
                <span>{m.icon}</span>{m.label}
              </div>
            ))}
          </div>

          <div className="settings-content">
            <div className="settings-content-head">{activeMenu}</div>
            <div className="settings-content-body">

              {activeMenu === 'Hotel Info' && (
                <>
                  <div className="settings-section">
                    <div className="settings-section-title">Basic Information</div>
                    <div className="settings-form-grid">
                      <div className="sf-group"><label>Hotel Name</label><input defaultValue="Grand Palace Hotel" /></div>
                      <div className="sf-group"><label>Registration No</label><input defaultValue="REG-2024-001" /></div>
                      <div className="sf-group"><label>Phone</label><input defaultValue="+91 9876543210" /></div>
                      <div className="sf-group"><label>Email</label><input defaultValue="info@grandpalace.com" /></div>
                      <div className="sf-group"><label>GST Number</label><input defaultValue="33AABCU9603R1ZX" /></div>
                      <div className="sf-group"><label>Check-Out Time</label><input defaultValue="12:00 PM" /></div>
                      <div className="sf-group full"><label>Address</label><textarea defaultValue="123, Anna Salai, Madurai, Tamil Nadu - 625001" /></div>
                    </div>
                  </div>
                  <div className="settings-save-bar">
                    <button className="settings-save">Save Changes</button>
                    <button className="settings-reset">Reset</button>
                  </div>
                </>
              )}

              {activeMenu === 'User & Access' && (
                <>
                  <div className="settings-section">
                    <div className="settings-section-title">Change Password</div>
                    <div className="settings-form-grid">
                      <div className="sf-group"><label>Current Password</label><input type="password" placeholder="••••••••" /></div>
                      <div className="sf-group"><label>New Password</label><input type="password" placeholder="••••••••" /></div>
                      <div className="sf-group"><label>Confirm Password</label><input type="password" placeholder="••••••••" /></div>
                    </div>
                  </div>
                  <div className="settings-section">
                    <div className="settings-section-title">Access Control</div>
                    <Toggle label="Allow Staff Login" sub="Let staff members login to the system" defaultChecked={true} />
                    <Toggle label="Require OTP on Login" sub="Send OTP to registered mobile" />
                    <Toggle label="Auto Logout" sub="Logout after 30 minutes of inactivity" defaultChecked={true} />
                  </div>
                  <div className="settings-save-bar">
                    <button className="settings-save">Save Changes</button>
                  </div>
                </>
              )}

              {activeMenu === 'Payment' && (
                <>
                  <div className="settings-section">
                    <div className="settings-section-title">Payment Methods</div>
                    <Toggle label="Cash" defaultChecked={true} />
                    <Toggle label="UPI / QR Code" defaultChecked={true} />
                    <Toggle label="Credit / Debit Card" defaultChecked={true} />
                    <Toggle label="Net Banking" />
                    <Toggle label="Online Booking (Razorpay)" />
                  </div>
                  <div className="settings-section">
                    <div className="settings-section-title">UPI Details</div>
                    <div className="settings-form-grid">
                      <div className="sf-group"><label>UPI ID</label><input defaultValue="grandpalace@upi" /></div>
                      <div className="sf-group"><label>Account Name</label><input defaultValue="Grand Palace Hotel" /></div>
                    </div>
                  </div>
                  <div className="settings-save-bar">
                    <button className="settings-save">Save Changes</button>
                  </div>
                </>
              )}

              {activeMenu === 'Bill Print' && (
                <>
                  <div className="settings-section">
                    <div className="settings-section-title">Print Settings</div>
                    <div className="settings-form-grid">
                      <div className="sf-group"><label>Paper Size</label>
                        <select defaultValue="A4"><option>A4</option><option>A5</option><option>80mm (Thermal)</option></select>
                      </div>
                      <div className="sf-group"><label>Copies per Bill</label>
                        <select><option>1</option><option>2</option><option>3</option></select>
                      </div>
                    </div>
                  </div>
                  <div className="settings-section">
                    <div className="settings-section-title">Bill Options</div>
                    <Toggle label="Show Hotel Logo on Bill" defaultChecked={true} />
                    <Toggle label="Show GST Breakup" defaultChecked={true} />
                    <Toggle label="Show Room Service Details" defaultChecked={true} />
                    <Toggle label="Print Thank You Message" defaultChecked={true} />
                  </div>
                  <div className="settings-save-bar">
                    <button className="settings-save">Save Changes</button>
                  </div>
                </>
              )}

              {activeMenu === 'Notifications' && (
                <div className="settings-section">
                  <div className="settings-section-title">Notification Preferences</div>
                  <Toggle label="Check-In Alerts" sub="Get notified when a guest checks in" defaultChecked={true} />
                  <Toggle label="Check-Out Alerts" sub="Get notified when a guest checks out" defaultChecked={true} />
                  <Toggle label="Advance Booking Alerts" sub="Alert on new advance bookings" defaultChecked={true} />
                  <Toggle label="Laundry Ready Alert" sub="Notify when laundry is ready" />
                  <Toggle label="Daily Revenue Summary" sub="Send daily revenue report at midnight" defaultChecked={true} />
                  <Toggle label="Low Inventory Alert" sub="Alert when stock runs low" />
                  <div className="settings-save-bar">
                    <button className="settings-save">Save Changes</button>
                  </div>
                </div>
              )}

              {activeMenu === 'Backup' && (
                <>
                  <div className="settings-section">
                    <div className="settings-section-title">Data Backup</div>
                    <Toggle label="Auto Backup" sub="Automatically backup data every day" defaultChecked={true} />
                    <Toggle label="Cloud Backup" sub="Store backup in cloud storage" />
                    <div style={{marginTop:14}}>
                      <div className="sf-group" style={{maxWidth:240}}>
                        <label>Backup Time</label>
                        <input type="time" defaultValue="02:00" />
                      </div>
                    </div>
                  </div>
                  <div className="settings-section">
                    <div className="settings-section-title">Manual Backup</div>
                    <p style={{fontSize:13,color:'#666',marginBottom:12}}>Last backup: 07-Apr-2025 at 02:00 AM</p>
                    <button className="settings-save" style={{marginRight:8}}>⬇ Download Backup</button>
                    <button className="settings-reset">↑ Restore Backup</button>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;