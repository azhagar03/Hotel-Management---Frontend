import React, { useState } from 'react';

const styles = `
.master-page { padding: 1.5rem; font-family: 'Segoe UI', sans-serif; }
.master-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; padding-bottom:.75rem; border-bottom:1px solid #eee; }
.master-title { font-size:18px; font-weight:600; color:#c0392b; margin:0; }
.master-tabs { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:1.25rem; }
.master-tab { padding:7px 16px; border-radius:6px; font-size:13px; font-weight:500; cursor:pointer; border:1px solid #ddd; background:#fff; color:#555; transition:all .15s; }
.master-tab.active { background:#c0392b; color:#fff; border-color:#c0392b; }
.master-tab:hover:not(.active) { background:#fdecea; border-color:#c0392b; color:#c0392b; }
.master-card { background:#fff; border:0.5px solid #ddd; border-radius:10px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,.05); }
.master-card-head { background:#c0392b; color:#fff; font-size:13px; font-weight:600; padding:10px 14px; display:flex; justify-content:space-between; align-items:center; }
.master-btn { background:#fff; color:#c0392b; border:none; border-radius:5px; padding:5px 12px; font-size:12px; font-weight:600; cursor:pointer; }
.master-btn:hover { background:#fdecea; }
.master-table { width:100%; border-collapse:collapse; font-size:13px; }
.master-table th { background:#fafafa; padding:10px 12px; text-align:left; font-weight:600; color:#555; border-bottom:1px solid #eee; font-size:12px; text-transform:uppercase; letter-spacing:.4px; }
.master-table td { padding:10px 12px; border-bottom:0.5px solid #f5f5f5; color:#333; }
.master-table tr:last-child td { border-bottom:none; }
.master-table tr:hover td { background:#fafafa; }
.master-badge { display:inline-block; padding:2px 9px; border-radius:4px; font-size:11px; font-weight:500; }
.badge-active { background:#d4edda; color:#155724; }
.badge-inactive { background:#f8d7da; color:#721c24; }
.master-action-btn { background:none; border:none; cursor:pointer; font-size:13px; padding:3px 8px; border-radius:4px; }
.master-action-edit { color:#1a73e8; }
.master-action-edit:hover { background:#e8f0fe; }
.master-action-del { color:#c0392b; }
.master-action-del:hover { background:#fdecea; }
.master-form-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; padding:14px; border-top:1px solid #eee; background:#fafafa; }
.master-form-group label { font-size:11px; color:#888; display:block; margin-bottom:4px; }
.master-form-group input, .master-form-group select { width:100%; padding:7px 10px; border:0.5px solid #ccc; border-radius:5px; font-size:13px; outline:none; }
.master-form-group input:focus, .master-form-group select:focus { border-color:#c0392b; }
.master-form-actions { display:flex; gap:8px; padding:0 14px 14px; background:#fafafa; }
.mf-save { background:#c0392b; color:#fff; border:none; border-radius:5px; padding:7px 18px; font-size:13px; font-weight:500; cursor:pointer; }
.mf-cancel { background:#fff; color:#555; border:1px solid #ccc; border-radius:5px; padding:7px 14px; font-size:13px; cursor:pointer; }
`;

const TABS = ['Room Type', 'Floor', 'Tax', 'Amenities', 'Staff', 'Supplier'];

const SAMPLE_DATA = {
  'Room Type': [
    { id:1, name:'Standard', price:'₹1,500', beds:1, status:'Active' },
    { id:2, name:'Deluxe', price:'₹2,500', beds:2, status:'Active' },
    { id:3, name:'Semi Deluxe', price:'₹2,000', beds:2, status:'Active' },
    { id:4, name:'Suite', price:'₹5,000', beds:3, status:'Inactive' },
  ],
  'Floor': [
    { id:1, name:'Ground Floor', code:'G', rooms:10, status:'Active' },
    { id:2, name:'First Floor', code:'1', rooms:12, status:'Active' },
    { id:3, name:'Second Floor', code:'2', rooms:12, status:'Active' },
    { id:4, name:'Third Floor', code:'3', rooms:8, status:'Inactive' },
  ],
  'Tax': [
    { id:1, name:'GST 5%', percent:'5%', type:'Percentage', status:'Active' },
    { id:2, name:'GST 12%', percent:'12%', type:'Percentage', status:'Active' },
    { id:3, name:'Service Tax', percent:'10%', type:'Percentage', status:'Inactive' },
  ],
  'Amenities': [
    { id:1, name:'WiFi', charge:'Free', status:'Active' },
    { id:2, name:'AC', charge:'₹200/day', status:'Active' },
    { id:3, name:'Breakfast', charge:'₹300/person', status:'Active' },
    { id:4, name:'Swimming Pool', charge:'₹500/day', status:'Inactive' },
  ],
  'Staff': [
    { id:1, name:'Ravi Kumar', role:'Receptionist', phone:'9876543210', status:'Active' },
    { id:2, name:'Priya S', role:'Housekeeping', phone:'9876543211', status:'Active' },
    { id:3, name:'Murugan T', role:'Manager', phone:'9876543212', status:'Active' },
    { id:4, name:'Kavitha R', role:'Cook', phone:'9876543213', status:'Inactive' },
  ],
  'Supplier': [
    { id:1, name:'Sri Supplies', contact:'Raj', phone:'9876543200', status:'Active' },
    { id:2, name:'City Laundry', contact:'Anbu', phone:'9876543201', status:'Active' },
    { id:3, name:'Fresh Veggies', contact:'Kumar', phone:'9876543202', status:'Inactive' },
  ],
};

const COLUMNS = {
  'Room Type':  ['#', 'Name', 'Base Price', 'Beds', 'Status', 'Actions'],
  'Floor':      ['#', 'Name', 'Code', 'Rooms', 'Status', 'Actions'],
  'Tax':        ['#', 'Name', 'Rate', 'Type', 'Status', 'Actions'],
  'Amenities':  ['#', 'Name', 'Charge', 'Status', 'Actions'],
  'Staff':      ['#', 'Name', 'Role', 'Phone', 'Status', 'Actions'],
  'Supplier':   ['#', 'Name', 'Contact', 'Phone', 'Status', 'Actions'],
};

const Master = () => {
  const [activeTab, setActiveTab] = useState('Room Type');
  const [showForm, setShowForm] = useState(false);

  const data = SAMPLE_DATA[activeTab] || [];
  const cols = COLUMNS[activeTab] || [];
  const keys = data.length > 0 ? Object.keys(data[0]).filter(k => k !== 'id') : [];

  return (
    <>
      <style>{styles}</style>
      <div className="master-page">
        <div className="master-topbar">
          <h5 className="master-title">Master Settings</h5>
        </div>

        <div className="master-tabs">
          {TABS.map(t => (
            <div
              key={t}
              className={`master-tab${activeTab === t ? ' active' : ''}`}
              onClick={() => { setActiveTab(t); setShowForm(false); }}
            >{t}</div>
          ))}
        </div>

        <div className="master-card">
          <div className="master-card-head">
            <span>{activeTab} List</span>
            <button className="master-btn" onClick={() => setShowForm(v => !v)}>
              {showForm ? '✕ Close' : '+ Add New'}
            </button>
          </div>

          {showForm && (
            <>
              <div className="master-form-row">
                {keys.filter(k => k !== 'status').map(k => (
                  <div className="master-form-group" key={k}>
                    <label>{k.charAt(0).toUpperCase() + k.slice(1)}</label>
                    <input type="text" placeholder={`Enter ${k}`} />
                  </div>
                ))}
                <div className="master-form-group">
                  <label>Status</label>
                  <select><option>Active</option><option>Inactive</option></select>
                </div>
              </div>
              <div className="master-form-actions">
                <button className="mf-save">Save</button>
                <button className="mf-cancel" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </>
          )}

          <table className="master-table">
            <thead>
              <tr>{cols.map(c => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={row.id}>
                  <td>{i + 1}</td>
                  {keys.map(k => (
                    <td key={k}>
                      {k === 'status'
                        ? <span className={`master-badge ${row[k] === 'Active' ? 'badge-active' : 'badge-inactive'}`}>{row[k]}</span>
                        : row[k]}
                    </td>
                  ))}
                  <td>
                    <button className="master-action-btn master-action-edit">✏ Edit</button>
                    <button className="master-action-btn master-action-del">🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Master;