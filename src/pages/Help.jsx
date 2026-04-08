import React, { useState } from 'react';

const styles = `
.help-page { padding:1.5rem; font-family:'Segoe UI',sans-serif; }
.help-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; padding-bottom:.75rem; border-bottom:1px solid #eee; }
.help-title { font-size:18px; font-weight:600; color:#c0392b; margin:0; }
.help-search { display:flex; gap:8px; margin-bottom:1.25rem; }
.help-search input { flex:1; padding:9px 14px; border:0.5px solid #ccc; border-radius:6px; font-size:13px; outline:none; }
.help-search input:focus { border-color:#c0392b; }
.help-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:1.5rem; }
.help-quick-card { background:#fff; border:0.5px solid #ddd; border-radius:10px; padding:16px; text-align:center; cursor:pointer; transition:all .15s; box-shadow:0 1px 3px rgba(0,0,0,.05); }
.help-quick-card:hover { border-color:#c0392b; background:#fdecea; transform:translateY(-2px); }
.help-quick-icon { font-size:28px; margin-bottom:8px; }
.help-quick-label { font-size:13px; font-weight:500; color:#333; }
.help-layout { display:grid; grid-template-columns:240px 1fr; gap:1rem; }
.help-toc { background:#fff; border:0.5px solid #ddd; border-radius:10px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,.05); height:fit-content; }
.help-toc-head { background:#c0392b; color:#fff; font-size:12px; font-weight:600; padding:10px 14px; }
.help-toc-item { padding:10px 14px; font-size:13px; cursor:pointer; border-bottom:0.5px solid #f5f5f5; color:#444; transition:background .12s; display:flex; gap:8px; align-items:center; }
.help-toc-item:last-child { border-bottom:none; }
.help-toc-item:hover { background:#fdecea; color:#c0392b; }
.help-toc-item.active { background:#fdecea; color:#c0392b; font-weight:600; border-left:3px solid #c0392b; }
.help-content { background:#fff; border:0.5px solid #ddd; border-radius:10px; box-shadow:0 1px 4px rgba(0,0,0,.05); overflow:hidden; }
.help-content-head { background:#c0392b; color:#fff; font-size:13px; font-weight:600; padding:10px 14px; }
.help-content-body { padding:20px; }
.faq-item { margin-bottom:10px; border:0.5px solid #eee; border-radius:8px; overflow:hidden; }
.faq-q { padding:12px 14px; font-size:13px; font-weight:500; cursor:pointer; display:flex; justify-content:space-between; align-items:center; color:#333; background:#fafafa; }
.faq-q:hover { background:#fdecea; color:#c0392b; }
.faq-q span { color:#c0392b; font-weight:700; }
.faq-a { padding:12px 14px; font-size:13px; color:#555; line-height:1.7; border-top:0.5px solid #eee; background:#fff; }
.help-step { display:flex; gap:12px; margin-bottom:16px; align-items:flex-start; }
.help-step-num { width:26px; height:26px; border-radius:50%; background:#c0392b; color:#fff; font-size:12px; font-weight:700; display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px; }
.help-step-content { font-size:13px; color:#444; line-height:1.6; }
.help-step-content strong { color:#222; display:block; margin-bottom:2px; }
.help-contact-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.help-contact-card { border:0.5px solid #eee; border-radius:8px; padding:16px; text-align:center; }
.help-contact-icon { font-size:24px; margin-bottom:8px; }
.help-contact-label { font-size:12px; color:#888; margin-bottom:4px; }
.help-contact-val { font-size:14px; font-weight:600; color:#c0392b; }
`;

const TOPICS = [
  { icon:'🏠', label:'Getting Started' },
  { icon:'🔑', label:'Check-In / Out' },
  { icon:'🛏', label:'Room Management' },
  { icon:'📊', label:'Reports' },
  { icon:'🧺', label:'Laundry' },
  { icon:'📞', label:'Contact Support' },
];

const FAQS = {
  'Getting Started': [
    { q:'How do I add a new room?', a:'Go to Room Status page → Click "+ Add Room" button → Fill in Room Number, Floor, Type, Status, and Base Price → Click Save Room.' },
    { q:'How do I create a new staff user?', a:'Go to Master → Staff tab → Click "+ Add New" → Fill in staff details and set status as Active.' },
    { q:'How do I change the hotel name?', a:'Go to Settings → Hotel Info → Update the Hotel Name field → Click Save Changes.' },
  ],
  'Check-In / Out': [
    { q:'How do I do a walk-in check-in?', a:'Go to Check-In from the sidebar → Select Room → Enter guest details → Choose payment method → Click Confirm Check-In.' },
    { q:'Can I do an advance booking?', a:'Yes! Go to Advance-Booking from the sidebar → Enter guest details and expected arrival date → Save. The room will show as "Advance Booked" in Room Status.' },
    { q:'How do I transfer a guest to another room?', a:'Go to Room Transfer in the sidebar → Select the current room → Choose the new room → Confirm transfer.' },
  ],
  'Room Management': [
    { q:'How do I mark a room as Unclean after checkout?', a:'After checkout, the room status will automatically change to Unclean. Housekeeping can update it to Available once cleaned.' },
    { q:'Can I add more room types?', a:'Yes! Go to Master → Room Type tab → Click "+ Add New" → Enter the room type name and base price.' },
    { q:'How do I add more floors?', a:'Go to Master → Floor tab → Click "+ Add New" → Enter floor name and code.' },
  ],
  'Reports': [
    { q:'How do I generate a daily report?', a:'Go to Report (top menu) → Daily Report tab → Select the date → Click Filter. You can export the report using the Export button.' },
    { q:'Can I see monthly revenue?', a:'Yes! Go to Report → Monthly Report tab → Select the year → All months will be listed with their revenue and occupancy.' },
  ],
  'Laundry': [
    { q:'How do I add a laundry request?', a:'Go to Laundry (top menu) → Click "+ New Request" → Enter Room No, Guest Name, Items → Click Save.' },
    { q:'How do I mark laundry as delivered?', a:'In the Active Requests list, click on the laundry entry and update the status to Delivered.' },
  ],
  'Contact Support': null,
};

const Faq = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <div className="faq-q" onClick={() => setOpen(v => !v)}>
        {q} <span>{open ? '▲' : '▼'}</span>
      </div>
      {open && <div className="faq-a">{a}</div>}
    </div>
  );
};

const Help = () => {
  const [activeTopic, setActiveTopic] = useState('Getting Started');

  return (
    <>
      <style>{styles}</style>
      <div className="help-page">
        <div className="help-topbar">
          <h5 className="help-title">Help & Support</h5>
        </div>

        <div className="help-search">
          <input placeholder="Search for help topics, e.g. 'how to check in a guest'..." />
        </div>

        <div className="help-grid">
          {TOPICS.map(t => (
            <div key={t.label} className="help-quick-card" onClick={() => setActiveTopic(t.label)}>
              <div className="help-quick-icon">{t.icon}</div>
              <div className="help-quick-label">{t.label}</div>
            </div>
          ))}
        </div>

        <div className="help-layout">
          <div className="help-toc">
            <div className="help-toc-head">Topics</div>
            {TOPICS.map(t => (
              <div key={t.label} className={`help-toc-item${activeTopic === t.label ? ' active' : ''}`} onClick={() => setActiveTopic(t.label)}>
                <span>{t.icon}</span>{t.label}
              </div>
            ))}
          </div>

          <div className="help-content">
            <div className="help-content-head">{activeTopic}</div>
            <div className="help-content-body">

              {activeTopic === 'Getting Started' && (
                <>
                  <p style={{fontSize:13,color:'#666',marginBottom:16}}>Welcome to Hotel Management System! Here's how to get started quickly.</p>
                  {[
                    { title:'Setup Master Data', desc:'Go to Master (top menu) and set up Room Types, Floors, Tax, and Staff before starting operations.' },
                    { title:'Add Rooms', desc:'Go to Room Status → "+ Add Room" to add all your hotel rooms with floor, type, and base price.' },
                    { title:'Configure Settings', desc:'Go to Settings to update hotel name, address, GST number, bill print options, and payment methods.' },
                    { title:'Start Check-In', desc:'Once rooms are set up, use the Check-In option in the sidebar to check in your first guest.' },
                  ].map((s, i) => (
                    <div className="help-step" key={i}>
                      <div className="help-step-num">{i + 1}</div>
                      <div className="help-step-content"><strong>{s.title}</strong>{s.desc}</div>
                    </div>
                  ))}
                </>
              )}

              {activeTopic === 'Contact Support' && (
                <div>
                  <p style={{fontSize:13,color:'#666',marginBottom:16}}>Need help? Reach us through any of the channels below.</p>
                  <div className="help-contact-grid">
                    <div className="help-contact-card">
                      <div className="help-contact-icon">📞</div>
                      <div className="help-contact-label">Phone Support</div>
                      <div className="help-contact-val">+91 98765 43210</div>
                    </div>
                    <div className="help-contact-card">
                      <div className="help-contact-icon">📧</div>
                      <div className="help-contact-label">Email Support</div>
                      <div className="help-contact-val">support@hms.in</div>
                    </div>
                    <div className="help-contact-card">
                      <div className="help-contact-icon">💬</div>
                      <div className="help-contact-label">WhatsApp</div>
                      <div className="help-contact-val">+91 98765 43210</div>
                    </div>
                    <div className="help-contact-card">
                      <div className="help-contact-icon">🕐</div>
                      <div className="help-contact-label">Support Hours</div>
                      <div className="help-contact-val">9AM – 6PM (Mon–Sat)</div>
                    </div>
                  </div>
                </div>
              )}

              {FAQS[activeTopic] && FAQS[activeTopic] !== null && (
                FAQS[activeTopic].map((f, i) => <Faq key={i} q={f.q} a={f.a} />)
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Help;