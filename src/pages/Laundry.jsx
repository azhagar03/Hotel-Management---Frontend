import React, { useState } from 'react';

const styles = `
.laundry-page { padding:1.5rem; font-family:'Segoe UI',sans-serif; }
.laundry-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; padding-bottom:.75rem; border-bottom:1px solid #eee; }
.laundry-title { font-size:18px; font-weight:600; color:#c0392b; margin:0; }
.laundry-btn { background:#c0392b; color:#fff; border:none; border-radius:6px; padding:7px 16px; font-size:13px; font-weight:500; cursor:pointer; }
.laundry-btn:hover { background:#e74c3c; }
.laundry-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-bottom:1.25rem; }
.laundry-stat { background:#fff; border:0.5px solid #ddd; border-radius:8px; padding:14px; text-align:center; box-shadow:0 1px 3px rgba(0,0,0,.05); }
.laundry-stat-val { font-size:24px; font-weight:700; margin-bottom:4px; }
.laundry-stat-label { font-size:12px; color:#888; }
.laundry-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.laundry-card { background:#fff; border:0.5px solid #ddd; border-radius:10px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,.05); }
.laundry-card-head { background:#c0392b; color:#fff; font-size:13px; font-weight:600; padding:10px 14px; }
.laundry-table { width:100%; border-collapse:collapse; font-size:13px; }
.laundry-table th { background:#fafafa; padding:9px 12px; text-align:left; font-weight:600; color:#666; border-bottom:1px solid #eee; font-size:11px; text-transform:uppercase; letter-spacing:.4px; }
.laundry-table td { padding:9px 12px; border-bottom:0.5px solid #f5f5f5; color:#333; }
.laundry-table tr:last-child td { border-bottom:none; }
.laundry-table tr:hover td { background:#fafafa; }
.l-badge { display:inline-block; padding:2px 9px; border-radius:4px; font-size:11px; font-weight:500; }
.l-pending   { background:#fff3cd; color:#856404; }
.l-washing   { background:#cce5ff; color:#004085; }
.l-ready     { background:#d4edda; color:#155724; }
.l-delivered { background:#e2e3e5; color:#383d41; }
.laundry-form { padding:14px; display:grid; grid-template-columns:1fr 1fr; gap:10px; border-bottom:1px solid #eee; background:#fafafa; }
.lf-group label { font-size:11px; color:#888; display:block; margin-bottom:3px; }
.lf-group input, .lf-group select { width:100%; padding:7px 10px; border:0.5px solid #ccc; border-radius:5px; font-size:13px; outline:none; }
.lf-group input:focus, .lf-group select:focus { border-color:#c0392b; }
.lf-actions { grid-column:1/-1; display:flex; gap:8px; }
.lf-save { background:#c0392b; color:#fff; border:none; border-radius:5px; padding:7px 18px; font-size:13px; font-weight:500; cursor:pointer; }
.lf-cancel { background:#fff; color:#555; border:1px solid #ccc; border-radius:5px; padding:7px 14px; font-size:13px; cursor:pointer; }
`;

const PENDING = [
  { id:'L001', room:'101', guest:'Arun Kumar', items:'3 Shirts, 1 Pant', date:'08-Apr', status:'Pending' },
  { id:'L002', room:'202', guest:'Priya M', items:'2 Sarees', date:'08-Apr', status:'Washing' },
  { id:'L003', room:'105', guest:'Raj S', items:'1 Suit', date:'07-Apr', status:'Ready' },
];

const HISTORY = [
  { id:'L000', room:'301', guest:'Kumar T', items:'4 items', amount:'₹240', date:'07-Apr', status:'Delivered' },
  { id:'L00B', room:'201', guest:'Meena R', items:'2 items', amount:'₹120', date:'06-Apr', status:'Delivered' },
  { id:'L00A', room:'102', guest:'Suresh P', items:'3 items', amount:'₹180', date:'05-Apr', status:'Delivered' },
];

const STATUS_MAP = { Pending:'l-pending', Washing:'l-washing', Ready:'l-ready', Delivered:'l-delivered' };

const Laundry = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <style>{styles}</style>
      <div className="laundry-page">
        <div className="laundry-topbar">
          <h5 className="laundry-title">Laundry Management</h5>
          <button className="laundry-btn" onClick={() => setShowForm(v => !v)}>+ New Request</button>
        </div>

        <div className="laundry-stats">
          <div className="laundry-stat">
            <div className="laundry-stat-val" style={{color:'#856404'}}>2</div>
            <div className="laundry-stat-label">Pending</div>
          </div>
          <div className="laundry-stat">
            <div className="laundry-stat-val" style={{color:'#004085'}}>1</div>
            <div className="laundry-stat-label">Washing</div>
          </div>
          <div className="laundry-stat">
            <div className="laundry-stat-val" style={{color:'#155724'}}>1</div>
            <div className="laundry-stat-label">Ready</div>
          </div>
          <div className="laundry-stat">
            <div className="laundry-stat-val" style={{color:'#c0392b'}}>₹540</div>
            <div className="laundry-stat-label">Today's Revenue</div>
          </div>
        </div>

        <div className="laundry-grid">
          <div className="laundry-card">
            <div className="laundry-card-head">Active Requests</div>
            {showForm && (
              <div className="laundry-form">
                <div className="lf-group"><label>Room No</label><input placeholder="e.g. 101" /></div>
                <div className="lf-group"><label>Guest Name</label><input placeholder="Guest name" /></div>
                <div className="lf-group"><label>Items</label><input placeholder="e.g. 2 Shirts" /></div>
                <div className="lf-group"><label>Status</label>
                  <select><option>Pending</option><option>Washing</option><option>Ready</option></select>
                </div>
                <div className="lf-actions">
                  <button className="lf-save">Save</button>
                  <button className="lf-cancel" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </div>
            )}
            <table className="laundry-table">
              <thead>
                <tr><th>ID</th><th>Room</th><th>Guest</th><th>Items</th><th>Status</th></tr>
              </thead>
              <tbody>
                {PENDING.map(r => (
                  <tr key={r.id}>
                    <td style={{color:'#c0392b',fontWeight:500}}>{r.id}</td>
                    <td>{r.room}</td>
                    <td>{r.guest}</td>
                    <td style={{color:'#888'}}>{r.items}</td>
                    <td><span className={`l-badge ${STATUS_MAP[r.status]}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="laundry-card">
            <div className="laundry-card-head">Delivery History</div>
            <table className="laundry-table">
              <thead>
                <tr><th>ID</th><th>Room</th><th>Guest</th><th>Amount</th><th>Date</th></tr>
              </thead>
              <tbody>
                {HISTORY.map(r => (
                  <tr key={r.id}>
                    <td style={{color:'#c0392b',fontWeight:500}}>{r.id}</td>
                    <td>{r.room}</td>
                    <td>{r.guest}</td>
                    <td style={{fontWeight:500}}>{r.amount}</td>
                    <td style={{color:'#888'}}>{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Laundry;