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

// Day number nikalne ka helper (e.g. "day 7 (afternoon)" -> "7", "Day 06" -> "6")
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
  syncUpperWeeksTable(); // <--- Upar wale Week table me proof & status auto-update
}

// 2. Upar wale Week table (NOTES & PROOF + STATUS) ko Supabase se link karein
function syncUpperWeeksTable() {
  const upperRows = document.querySelectorAll('#weeks-container table tbody tr');
  if (!upperRows.length) return;

  upperRows.forEach(tr => {
    const tds = tr.querySelectorAll('td');
    if (tds.length < 5) return;

    const sessionText = tds[0].textContent.trim();
    // "Day 01-05" jaisi range wali rows ko skip karein
    if (sessionText.includes('-')) return;

    const rowDay = extractDayNum(sessionText);
    if (!rowDay) return;

    // Is day se match hone wale saare Supabase logs dhoondhein
    const matchedLogs = allLogs.filter(log => extractDayNum(log.session) === rowDay);
    if (matchedLogs.length === 0) return;

    // 4th column: NOTES & PROOF me saare proof links / notes dikhayein
    const proofsHtml = matchedLogs.map(log => {
      if (log.photo_url) {
        return `<a href="${log.photo_url}" target="_blank" style="display:inline-block;margin:2px;padding:3px 6px;border:1px solid #00ff88;border-radius:4px;color:#00ff88;text-decoration:none;font-size:12px;">[View Proof 📸]</a>`;
      }
      if (log.notes) {
        return `<span style="display:inline-block;margin:2px;font-size:12px;">[${log.notes}]</span>`;
      }
      return '';
    }).filter(Boolean).join(' ');

    if (proofsHtml) {
      tds[3].innerHTML = proofsHtml;
    }

    // 5th column: STATUS ko latest log ke status se update karein
    if (matchedLogs[0].status) {
      tds[4].innerHTML = matchedLogs[0].status;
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
          <input type="checkbox" ${isDone ? 'checked' : ''} title="Mark Day Done"
            onchange="quickUpdateStatus(${row.id}, this.checked ? 'Done ✅' : 'Pending ⏳')"
            style="width:16px;height:16px;cursor:pointer;accent-color:#00ff88;" />
          <select onchange="quickUpdateStatus(${row.id}, this.value)"
            style="padding:4px;background:#111820;color:#fff;border:1px solid #334;border-radius:4px;font-size:12px;">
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

// 4. Status update (Checkbox ya Dropdown)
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

if (pendingBtn && pendingModal) {
  pendingBtn.addEventListener('click', () => pendingModal.style.display = 'flex');
}
if (closePendingBtn && pendingModal) {
  closePendingBtn.addEventListener('click', () => pendingModal.style.display = 'none');
}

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
      const { error: uploadError } = await supabaseClient
        .storage
        .from('log-photos')
        .upload(fileName, file);

      if (uploadError) {
        if (statusMsg) statusMsg.textContent = '';
        alert('Photo upload failed: ' + uploadError.message);
        return;
      }

      const { data: publicUrlData } = supabaseClient
        .storage
        .from('log-photos')
        .getPublicUrl(fileName);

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

    const { error } = await supabaseClient
      .from('daily_logs')
      .insert([newLog]);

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
