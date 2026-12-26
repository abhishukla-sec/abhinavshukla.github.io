const SUPABASE_URL = 'https://xlollkulkptpdighzgfn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_C8AT8eRCrcdXdH2mTTMcrg_Wr5cqSez';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const logForm = document.getElementById('log-form');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');
const tbody = document.getElementById('logs-tbody');
const statusMsg = document.getElementById('save-status');
const pendingBtn = document.getElementById('open-pending-btn');
const pendingModal = document.getElementById('pending-modal');
const pendingList = document.getElementById('pending-list');
const closePendingBtn = document.getElementById('close-pending-btn');
const pendingCount = document.getElementById('pending-count');

let isAdmin = false;
let allLogs = [];

const STATUS_OPTIONS = ['Done ✅', 'Pending ⏳', 'Just Missed ⚠️', 'Day Missed ❌'];

// A. UI Polish: "Week 03 • Day 06" hatana + "Work Hard" Background lagana
(function applyCustomTheme() {
  // 1. Background image ("work hard" dark aesthetic with overlay so text stays readable)
  document.body.style.backgroundImage =
    "linear-gradient(rgba(6, 10, 14, 0.86), rgba(6, 10, 14, 0.90)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80')";
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundPosition = 'center';
  document.body.style.backgroundAttachment = 'fixed';
  document.body.style.backgroundRepeat = 'no-repeat';

  // 2. Top header se hardcoded "Status: Week 03 • Day 06" hatayein
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue && node.nodeValue.includes('Week 03 • Day 06')) {
      node.nodeValue = node.nodeValue.replace(/\s*\|\s*Status:\s*Week 03\s*•\s*Day 06/i, '');
      node.nodeValue = node.nodeValue.replace(/Status:\s*Week 03\s*•\s*Day 06/i, '');
    }
  }
})();

// Helper: "day 7 (afternoon)" -> "7"
function extractDayNum(text) {
  if (!text) return null;
  const match = text.toLowerCase().match(/day\s*0*(\d+)/);
  return match ? match[1] : null;
}

// 1. Saare logs fetch karein
async function loadLogs() {
  const { data, error } = await supabaseClient
    .from('daily_logs')
    .select('*')
    .order('log_date', { ascending: false });

  if (error) {
    console.error('Error loading logs:', error.message);
    return;
  }

  allLogs = data || [];
  renderTable();
  renderPendingPanel();
  syncWeekHeaderProgress();
  syncUpperWeeksTable();
}

// 2. Upar wale Week table me Proofs & Status dropdown auto-link karein
function syncUpperWeeksTable() {
  const upperRows = document.querySelectorAll('#weeks-container table tbody tr');
  if (!upperRows.length) return;

  upperRows.forEach(tr => {
    const tds = tr.querySelectorAll('td');
    if (tds.length < 5) return;

    const sessionText = tds[0].textContent.trim();
    if (sessionText.includes('-')) return; // "Day 01-05" skip karein

    const rowDay = extractDayNum(sessionText);
    if (!rowDay) return;

    const matchedLogs = allLogs.filter(log => extractDayNum(log.session) === rowDay);
    if (matchedLogs.length === 0) return;

    // 4th column: NOTES & PROOF auto-link
    const proofsHtml = matchedLogs.map(log => {
      if (log.photo_url) {
        return `<a href="${log.photo_url}" target="_blank" style="display:inline-block;margin:2px;padding:3px 7px;border:1px solid #00ff88;border-radius:4px;color:#00ff88;text-decoration:none;font-size:12px;">[View Proof 📸]</a>`;
      }
      if (log.notes) {
        return `<span style="display:inline-block;margin:2px;font-size:12px;">[${log.notes}]</span>`;
      }
      return '';
    }).filter(Boolean).join(' ');

    if (proofsHtml) tds[3].innerHTML = proofsHtml;

    // 5th column: STATUS dropdown (admin ke liye) ya plain status
    const latest = matchedLogs[0];
    if (isAdmin) {
      tds[4].innerHTML = `
        <select onchange="quickUpdateStatus(${latest.id}, this.value)"
          style="padding:4px 6px;background:#111820;color:#fff;border:1px solid #00ff88;border-radius:4px;font-size:12px;cursor:pointer;">
          ${STATUS_OPTIONS.map(opt => `<option value="${opt}" ${latest.status === opt ? 'selected' : ''}>${opt}</option>`).join('')}
        </select>
      `;
    } else if (latest.status) {
      tds[4].innerHTML = latest.status;
    }
  });
}

// 3. Neeche wali Live Daily Logs Table Render
function renderTable() {
  if (!tbody) return;
  tbody.innerHTML = '';

  allLogs.forEach(row => {
    const tr = document.createElement('tr');
    const proofLink = row.photo_url
      ? `<a href="${row.photo_url}" target="_blank" style="color:#00ff88;text-decoration:none;">[View Proof 📸]</a>`
      : (row.notes ? `<span>[${row.notes}]</span>` : '<span>[Pending]</span>');

    const missedTag = row.missed_work
      ? `<div style="color:#ff9f43;font-size:12px;margin-top:4px;">⚠ Missed: ${row.missed_work}</div>`
      : '';

    const isDone = row.status && row.status.includes('Done');

    const statusCell = isAdmin
      ? `
        <div style="display:flex;align-items:center;gap:6px;">
          <input type="checkbox" ${isDone ? 'checked' : ''} title="Mark Done"
            onchange="quickUpdateStatus(${row.id}, this.checked ? 'Done ✅' : 'Pending ⏳')"
            style="width:16px;height:16px;cursor:pointer;accent-color:#00ff88;" />
          <select onchange="quickUpdateStatus(${row.id}, this.value)"
            style="padding:4px 6px;background:#111820;color:#fff;border:1px solid #334;border-radius:4px;font-size:12px;cursor:pointer;">
            ${STATUS_OPTIONS.map(opt => `<option value="${opt}" ${row.status === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </div>
      `
      : `<span>${row.status || 'Pending ⏳'}</span>`;

    tr.innerHTML = `
      <td><strong>${row.session}</strong><div style="font-size:11px;color:#00d2ff;">${row.week_label || 'WEEK 03'}</div></td>
      <td>${row.log_date}</td>
      <td>${row.topic}${missedTag}</td>
      <td>${proofLink}</td>
      <td>${statusCell}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 4. Status update
window.quickUpdateStatus = async function(id, newStatus) {
  const { error } = await supabaseClient
    .from('daily_logs')
    .update({ status: newStatus })
    .eq('id', id);

  if (error) alert('Update failed: ' + error.message);
  else loadLogs();
};

// 5. Pending / Missed Work Panel
function renderPendingPanel() {
  if (!pendingList) return;
  const pendingItems = allLogs.filter(row => {
    const s = (row.status || '').toLowerCase();
    return s.includes('pending') || s.includes('missed') || (row.missed_work && row.missed_work.trim() !== '');
  });
  if (pendingCount) pendingCount.textContent = pendingItems.length;
  if (pendingItems.length === 0) {
    pendingList.innerHTML = `<p style="color:#00ff88;">All clear! Koi pending ya missed kaam nahi hai. 🔥</p>`;
    return;
  }
  pendingList.innerHTML = pendingItems.map(item => `
    <div style="padding:10px;margin-bottom:8px;border:1px solid #ff9f43;border-radius:6px;background:#111820;">
      <div style="display:flex;justify-content:space-between;color:#00d2ff;font-size:12px;">
        <strong>${item.log_date} • ${item.session} (${item.week_label || 'WEEK 03'})</strong>
        <span>${item.status}</span>
      </div>
      <div style="margin-top:4px;color:#fff;"><strong>Task:</strong> ${item.topic}</div>
      ${item.missed_work ? `<div style="margin-top:3px;color:#ff9f43;"><strong>Reh gaya:</strong> ${item.missed_work}</div>` : ''}
    </div>
  `).join('');
}

function syncWeekHeaderProgress() {
  const summaryEl = document.getElementById('live-week-summary');
  if (summaryEl) {
    const doneCount = allLogs.filter(r => (r.status || '').includes('Done')).length;
    summaryEl.textContent = `Live Done: ${doneCount} / ${allLogs.length}`;
  }
}

if (pendingBtn && pendingModal) pendingBtn.addEventListener('click', () => pendingModal.style.display = 'flex');
if (closePendingBtn && pendingModal) closePendingBtn.addEventListener('click', () => pendingModal.style.display = 'none');

async function checkAuth() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  isAdmin = !!session;
  if (session) {
    if (logForm) logForm.style.display = 'flex';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    if (loginBtn) loginBtn.style.display = 'none';
    if (emailInput) emailInput.style.display = 'none';
    if (passInput) passInput.style.display = 'none';
  } else {
    if (logForm) logForm.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (loginBtn) loginBtn.style.display = 'inline-block';
    if (emailInput) emailInput.style.display = 'inline-block';
    if (passInput) passInput.style.display = 'inline-block';
  }
  renderTable();
  syncUpperWeeksTable();
}

if (loginBtn) {
  loginBtn.addEventListener('click', async () => {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: emailInput.value.trim(),
      password: passInput.value
    });
    if (error) alert('Login failed: ' + error.message);
    else checkAuth();
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await supabaseClient.auth.signOut();
    checkAuth();
  });
}

if (logForm) {
  logForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (statusMsg) statusMsg.textContent = 'Saving...';

    const fileInput = document.getElementById('photo-input');
    const file = fileInput ? fileInput.files[0] : null;
    let uploadedPhotoUrl = null;

    if (file) {
      const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
      const { error: uploadError } = await supabaseClient.storage.from('log-photos').upload(fileName, file);
      if (uploadError) {
        if (statusMsg) statusMsg.textContent = '';
        alert('Photo upload failed: ' + uploadError.message);
        return;
      }
      const { data: publicUrlData } = supabaseClient.storage.from('log-photos').getPublicUrl(fileName);
      uploadedPhotoUrl = publicUrlData.publicUrl;
    }

    const weekEl = document.getElementById('week-label');
    const missedEl = document.getElementById('missed-work');

    const newLog = {
      log_date: document.getElementById('log-date').value,
      week_label: weekEl ? weekEl.value : 'WEEK 03',
      session: document.getElementById('day-label').value.trim(),
      topic: document.getElementById('topic').value.trim(),
      notes: document.getElementById('notes').value.trim(),
      missed_work: missedEl ? missedEl.value.trim() : '',
      status: document.getElementById('status').value,
      photo_url: uploadedPhotoUrl
    };

    const { error } = await supabaseClient.from('daily_logs').insert([newLog]);
    if (error) {
      if (statusMsg) statusMsg.textContent = '';
      alert('Save failed: ' + error.message);
    } else {
      if (statusMsg) statusMsg.textContent = 'Saved ✅';
      logForm.reset();
      const dateInput = document.getElementById('log-date');
      if (dateInput) dateInput.valueAsDate = new Date();
      loadLogs();
      setTimeout(() => { if (statusMsg) statusMsg.textContent = ''; }, 3000);
    }
  });
}

const dateInput = document.getElementById('log-date');
if (dateInput) dateInput.valueAsDate = new Date();

loadLogs();
checkAuth();
