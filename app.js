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

// 1. Saare daily logs load aur table me show karein
async function loadLogs() {
  const { data, error } = await supabaseClient
    .from('daily_logs')
    .select('*')
    .order('log_date', { ascending: false });

  if (error) {
    console.error('Error loading logs:', error.message);
    return;
  }

  if (!tbody) return;
  tbody.innerHTML = '';

  data.forEach(row => {
    const tr = document.createElement('tr');
    const proofLink = row.photo_url
      ? `<a href="${row.photo_url}" target="_blank" style="color:#00ff88;text-decoration:none;">[View Proof 📸]</a>`
      : (row.notes ? `<span>[${row.notes}]</span>` : '<span>[Pending]</span>');

    tr.innerHTML = `
      <td><strong>${row.session}</strong></td>
      <td>${row.log_date}</td>
      <td>${row.topic}</td>
      <td>${proofLink}</td>
      <td>${row.status}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 2. Login status check karein
async function checkAuth() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) {
    logForm.style.display = 'flex';
    logoutBtn.style.display = 'inline-block';
    loginBtn.style.display = 'none';
    emailInput.style.display = 'none';
    passInput.style.display = 'none';
  } else {
    logForm.style.display = 'none';
    logoutBtn.style.display = 'none';
    loginBtn.style.display = 'inline-block';
    emailInput.style.display = 'inline-block';
    passInput.style.display = 'inline-block';
  }
}

// 3. Login button
loginBtn.addEventListener('click', async () => {
  const { error } = await supabaseClient.auth.signInWithPassword({
    email: emailInput.value.trim(),
    password: passInput.value
  });
  if (error) alert('Login failed: ' + error.message);
  else checkAuth();
});

// 4. Logout button
logoutBtn.addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  checkAuth();
});

// 5. Daily Log + Photo Upload & Save
logForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusMsg.textContent = 'Saving...';

  const fileInput = document.getElementById('photo-input');
  const file = fileInput.files[0];
  let uploadedPhotoUrl = null;

  if (file) {
    const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
    const { error: uploadError } = await supabaseClient
      .storage
      .from('log-photos')
      .upload(fileName, file);

    if (uploadError) {
      statusMsg.textContent = '';
      alert('Photo upload failed: ' + uploadError.message);
      return;
    }

    const { data: publicUrlData } = supabaseClient
      .storage
      .from('log-photos')
      .getPublicUrl(fileName);

    uploadedPhotoUrl = publicUrlData.publicUrl;
  }

  const newLog = {
    log_date: document.getElementById('log-date').value,
    session: document.getElementById('day-label').value.trim(),
    topic: document.getElementById('topic').value.trim(),
    notes: document.getElementById('notes').value.trim(),
    status: document.getElementById('status').value,
    photo_url: uploadedPhotoUrl
  };

  const { error } = await supabaseClient
    .from('daily_logs')
    .insert([newLog]);

  if (error) {
    statusMsg.textContent = '';
    alert('Save failed: ' + error.message);
  } else {
    statusMsg.textContent = 'Saved ✅';
    logForm.reset();
    loadLogs();
    setTimeout(() => statusMsg.textContent = '', 3000);
  }
});

// Default today's date set karein
const dateInput = document.getElementById('log-date');
if (dateInput) dateInput.valueAsDate = new Date();

loadLogs();
checkAuth();
