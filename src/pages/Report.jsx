import React, { useState } from 'react';

const styles = `
.report-page { padding:1.5rem; font-family:'Segoe UI',sans-serif; }
.report-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; padding-bottom:.75rem; border-bottom:1px solid #eee; }
.report-title { font-size:18px; font-weight:600; color:#c0392b; margin:0; }
.report-tabs { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:1.25rem; }
.report-tab { padding:7px 16px; border-radius:6px; font-size:13px; font-weight:500; cursor:pointer; border:1px solid #ddd; background:#fff; color:#555; transition:all .15s; }
.report-tab.active { background:#c0392b; color:#fff; border-color:#c0392b; }
.report-tab:hover:not(.active) { background:#fdecea; border-color:#c0392b; color:#c0392b; }
.report-filter { display:flex; gap:10px; align-items:center; margin-bottom:1rem; flex-wrap:wrap; }
.report-filter input, .report-filter select { padding:7px 10px; border:0.5px solid #ccc; border-radius:5px; font-size:13px; outline:none; }
.report-filter input:focus, .report-filter select:focus { border-color:#c0392b; }
.report-filter-btn { background:#c0392b; color:#fff; border:none; border-radius:5px; padding:7px 14px; font-size:13px; cursor:pointer; }
.report-filter-btn:hover { background:#e74c3c; }
.report-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-bottom:1.25rem; }
.report-stat { background:#fff; border:0.5px solid #ddd; border-radius:8px; padding:14px 16px; box-shadow:0 1px 3px rgba(0,0,0,.05); }
.report-stat-label { font-size:11px; color:#888; margin-bottom:6px; text-transform:uppercase; letter-spacing:.4px; }
.report-stat-val { font-size:22px; font-weight:700; }
.report-card { background:#fff; border:0.5px solid #ddd; border-radius:10px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,.05); }
.report-card-head { background:#c0392b; color:#fff; font-size:13px; font-weight:600; padding:10px 14px; display:flex; justify-content:space-between; align-items:center; }
.report-export { background:#fff; color:#c0392b; border:none; border-radius:5px; padding:4px 12px; font-size:12px; font-weight:600; cursor:pointer; }
.report-table { width:100%; border-collapse:collapse; font-size:13px; }
.report-table th { background:#fafafa; padding:9px 12px; text-align:left; font-weight:600; color:#666; border-bottom:1px solid #eee; font-size:11px; text-transform:uppercase; letter-spacing:.4px; }
.report-table td { padding:9px 12px; border-bottom:0.5px solid #f5f5f5; color:#333; }
.report-table tr:last-child td { border-bottom:none; }
.report-table tr:hover td { background:#fafafa; }
.r-badge { display:inline-block; padding:2px 9px; border-radius:4px; font-size:11px; font-weight:500; }
.r-checkin  { background:#d4edda; color:#155724; }
.r-checkout { background:#f8d7da; color:#721c24; }
.r-advance  { background:#e8d5f5; color:#4a1f7a; }
.report-bar-wrap { padding:14px; }
.report-bar-row { display:flex; align-items:center; gap:10px; margin-bottom:10px; font-size:13px; }
.report-bar-label { width:80px; color:#555; flex-shrink:0; }
.report-bar-track { flex:1; background:#f0f0f0; border-radius:4px; height:16px; overflow:hidden; }
.report-bar-fill { height:100%; border-radius:4px; background:#c0392b; transition:width .3s; display:flex; align-items:center; justify-content:flex-end; padding-right:6px; font-size:10px; color:#fff; font-weight:600; }
.report-bar-val { width:60px; text-align:right; font-weight:600; color:#333; font-size:13px; }
`;

const TABS = ['Daily Report', 'Monthly Report', 'Occupancy', 'Revenue'];

const DAILY = [
  { bill:'B001', room:'101', guest:'Arun Kumar', checkIn:'06-Apr', checkOut:'08-Apr', nights:2, amount:'₹3,200', type:'Check-Out' },
  { bill:'B002', room:'202', guest:'Priya M', checkIn:'08-Apr', checkOut:'10-Apr', nights:2, amount:'₹5,000', type:'Check-In' },
  { bill:'B003', room:'305', guest:'Raj S', checkIn:'08-Apr', checkOut:'09-Apr', nights:1, amount:'₹1,800', type:'Check-In' },
  { bill:'B004', room:'103', guest:'Kumar T', checkIn:'07-Apr', checkOut:'08-Apr', nights:1, amount:'₹1,500', type:'Check-Out' },
];

const MONTHLY = [
  { month:'March 2025', checkins:48, checkouts:45, revenue:'₹1,24,500', occupancy:'72%' },
  { month:'February 2025', checkins:41, checkouts:40, revenue:'₹98,200', occupancy:'65%' },
  { month:'January 2025', checkins:55, checkouts:53, revenue:'₹1,42,000', occupancy:'80%' },
];

const OCCUPANCY = [
  { type:'Standard', total:10, occupied:7, pct:70 },
  { type:'Deluxe', total:8, occupied:6, pct:75 },
  { type:'Semi Deluxe', total:6, occupied:3, pct:50 },
  { type:'Suite', total:4, occupied:2, pct:50 },
];

const TYPE_BADGE = { 'Check-In':'r-checkin', 'Check-Out':'r-checkout', 'Advance':'r-advance' };

const Report = () => {
  const [activeTab, setActiveTab] = useState('Daily Report');

  return (
    <>
      <style>{styles}</style>
      <div className="report-page">
        <div className="report-topbar">
          <h5 className="report-title">Reports</h5>
        </div>

        <div className="report-tabs">
          {TABS.map(t => (
            <div key={t} className={`report-tab${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>{t}</div>
          ))}
        </div>

        {(activeTab === 'Daily Report') && (
          <>
            <div className="report-filter">
              <input type="date" defaultValue="2025-04-08" />
              <select><option>All Types</option><option>Check-In</option><option>Check-Out</option></select>
              <button className="report-filter-btn">Filter</button>
            </div>
            <div className="report-stats">
              <div className="report-stat"><div className="report-stat-label">Check In</div><div className="report-stat-val" style={{color:'#155724'}}>2</div></div>
              <div className="report-stat"><div className="report-stat-label">Check Out</div><div className="report-stat-val" style={{color:'#721c24'}}>2</div></div>
              <div className="report-stat"><div className="report-stat-label">Today Revenue</div><div className="report-stat-val" style={{color:'#c0392b'}}>₹6,700</div></div>
              <div className="report-stat"><div className="report-stat-label">Occupancy</div><div className="report-stat-val" style={{color:'#004085'}}>68%</div></div>
            </div>
            <div className="report-card">
              <div className="report-card-head">
                <span>Today's Transactions</span>
                <button className="report-export">⬇ Export</button>
              </div>
              <table className="report-table">
                <thead><tr><th>Bill No</th><th>Room</th><th>Guest</th><th>Check-In</th><th>Check-Out</th><th>Nights</th><th>Amount</th><th>Type</th></tr></thead>
                <tbody>
                  {DAILY.map(r => (
                    <tr key={r.bill}>
                      <td style={{color:'#c0392b',fontWeight:500}}>{r.bill}</td>
                      <td>{r.room}</td><td>{r.guest}</td><td>{r.checkIn}</td><td>{r.checkOut}</td>
                      <td>{r.nights}</td>
                      <td style={{fontWeight:500}}>{r.amount}</td>
                      <td><span className={`r-badge ${TYPE_BADGE[r.type]}`}>{r.type}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'Monthly Report' && (
          <>
            <div className="report-filter">
              <select><option>2025</option><option>2024</option></select>
              <button className="report-filter-btn">Filter</button>
            </div>
            <div className="report-card">
              <div className="report-card-head">
                <span>Monthly Summary</span>
                <button className="report-export">⬇ Export</button>
              </div>
              <table className="report-table">
                <thead><tr><th>Month</th><th>Check-Ins</th><th>Check-Outs</th><th>Revenue</th><th>Occupancy</th></tr></thead>
                <tbody>
                  {MONTHLY.map(r => (
                    <tr key={r.month}>
                      <td style={{fontWeight:500}}>{r.month}</td>
                      <td style={{color:'#155724'}}>{r.checkins}</td>
                      <td style={{color:'#721c24'}}>{r.checkouts}</td>
                      <td style={{fontWeight:600,color:'#c0392b'}}>{r.revenue}</td>
                      <td>{r.occupancy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'Occupancy' && (
          <div className="report-card">
            <div className="report-card-head"><span>Room Occupancy by Type</span></div>
            <div className="report-bar-wrap">
              {OCCUPANCY.map(o => (
                <div className="report-bar-row" key={o.type}>
                  <div className="report-bar-label">{o.type}</div>
                  <div className="report-bar-track">
                    <div className="report-bar-fill" style={{width:`${o.pct}%`}}>{o.pct}%</div>
                  </div>
                  <div className="report-bar-val">{o.occupied}/{o.total}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Revenue' && (
          <>
            <div className="report-stats">
              <div className="report-stat"><div className="report-stat-label">Today</div><div className="report-stat-val" style={{color:'#c0392b'}}>₹6,700</div></div>
              <div className="report-stat"><div className="report-stat-label">This Week</div><div className="report-stat-val" style={{color:'#c0392b'}}>₹42,300</div></div>
              <div className="report-stat"><div className="report-stat-label">This Month</div><div className="report-stat-val" style={{color:'#c0392b'}}>₹1,24,500</div></div>
              <div className="report-stat"><div className="report-stat-label">This Year</div><div className="report-stat-val" style={{color:'#c0392b'}}>₹3,64,700</div></div>
            </div>
            <div className="report-card">
              <div className="report-card-head"><span>Revenue Breakdown</span></div>
              <div className="report-bar-wrap">
                {[{label:'Room Rent',val:'₹98,200',pct:79},{label:'Laundry',val:'₹12,400',pct:10},{label:'Food',val:'₹8,900',pct:7},{label:'Others',val:'₹5,000',pct:4}].map(r => (
                  <div className="report-bar-row" key={r.label}>
                    <div className="report-bar-label">{r.label}</div>
                    <div className="report-bar-track">
                      <div className="report-bar-fill" style={{width:`${r.pct}%`}}>{r.pct}%</div>
                    </div>
                    <div className="report-bar-val">{r.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Report;