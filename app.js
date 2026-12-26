const SUPABASE_URL = 'https://xlollkulkptpdighzgfn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_C8AT8eRCrcdXdH2mTTMcrg_Wr5cqSez';
const roadmapData = [
  { week: "WEEK 01", title: "Linux Internals & OverTheWire Bandit (0-34)", progress: 100, status: "completed", logs: [
    { id: "Day 01-07", date: "Dec 20-21", topic: "SUID/SGID, grep, awk, sed & Bandit 0-34", deliverable: "Bandit Playbook", status: "Done", notes: "find / -perm -u=s -type f 2>/dev/null\nCompleted all 34 Bandit levels." }
  ]},
  { week: "WEEK 02", title: "OSI/TCP-IP Models, Subnetting, ARP & DNS", progress: 100, status: "completed", logs: [
    { id: "Day 01-07", date: "Dec 22", topic: "CIDR Subnetting, ARP Cache & DNS Resolution", deliverable: "Network Notes", status: "Done", notes: "ip a && arp -n && dig +trace example.com" }
  ]},
  { week: "WEEK 03", title: "TCP/UDP Transport & Wireshark Packet Inspection", progress: 85, status: "active", logs: [
    { id: "Day 01-05", date: "Dec 23-24", topic: "TCP 3-Way Handshake & Display Filters", deliverable: "Wireshark Filters", status: "Done", notes: "tcp.flags.syn == 1 && tcp.flags.ack == 0" },
    { id: "Day 06", date: "Dec 25", topic: "ICMP Tunneling & DNS Exfiltration Forensics", deliverable: "PCAP Report", status: "Active", notes: "Analyzing anomalous DNS queries and ICMP payloads in Wireshark." },
    { id: "Day 07", date: "Dec 26", topic: "Full Network Traffic Analysis Challenge", deliverable: "Pending", status: "Upcoming", notes: "Scheduled next." }
  ]},
  { week: "WEEK 04", title: "Active Reconnaissance & Nmap Scanning Mastery", progress: 0, status: "upcoming", logs: [
    { id: "Day 01", date: "Upcoming", topic: "SYN/Connect Scans & NSE Scripts", deliverable: "Nmap Report", status: "Upcoming", notes: "Scanning local Metasploitable 2 VM." }
  ]},
  { week: "WEEK 05-08", title: "Month 2: Bash Automation & Python Socket Tools", progress: 0, status: "upcoming", logs: [
    { id: "Milestone", date: "Month 2", topic: "Custom Multi-Threaded Python Port Scanner", deliverable: "GitHub Repo", status: "Upcoming", notes: "Python socket & threading." }
  ]},
  { week: "WEEK 09-12", title: "Month 3: Burp Suite, SQLi, XSS & TryHackMe Rooms", progress: 0, status: "upcoming", logs: [
    { id: "Milestone", date: "Month 3", topic: "PortSwigger Academy + Simple CTF, RootMe, Mr. Robot", deliverable: "4 Writeups", status: "Upcoming", notes: "Full kill-chain execution." }
  ]}
];

let filterMode = 'all';

function showToast(msg) {
  const t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#0f141b;border:1px solid #00ff41;border-left:4px solid #00ff41;color:#e2e8f0;padding:12px 16px;border-radius:6px;z-index:9999;font-size:0.85rem;box-shadow:0 4px 20px rgba(0,255,65,0.2);';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 6000);
}

function renderWeeks() {
  const box = document.getElementById('weeks-container');
  box.innerHTML = '';
  roadmapData.forEach(w => {
    if (filterMode !== 'all' && w.status !== filterMode) return;
    const card = document.createElement('div');
    card.className = 'week-card' + (w.status === 'active' ? ' open' : '');

    const head = document.createElement('div');
    head.className = 'week-header';
    head.innerHTML = '<div class="week-title-area"><span class="week-badge">' + w.week + '</span><span class="week-name">' + w.title + '</span></div><div class="week-meta"><div class="progress-container"><div class="progress-fill" style="width:' + w.progress + '%"></div></div><span>' + w.progress + '%</span><span class="status-pill status-' + w.status + '">' + w.status.toUpperCase() + '</span></div>';
    head.onclick = () => card.classList.toggle('open');

    const body = document.createElement('div');
    body.className = 'week-body';
    const tbl = document.createElement('table');
    tbl.innerHTML = '<thead><tr><th>Session</th><th>Date</th><th>Topic</th><th>Notes</th><th>Status</th></tr></thead>';
    const tb = document.createElement('tbody');

    w.logs.forEach(l => {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td><b>' + l.id + '</b></td><td>' + l.date + '</td><td>' + l.topic + '</td><td><button class="proof-btn">[' + l.deliverable + ']</button></td><td>' + l.status + '</td>';
      tr.querySelector('button').onclick = () => {
        document.getElementById('modal-title').textContent = l.id + ': ' + l.topic;
        document.getElementById('modal-date').textContent = 'Date: ' + l.date;
        document.getElementById('modal-body').innerHTML = '<pre>' + l.notes + '</pre>';
        document.getElementById('note-modal').style.display = 'flex';
      };
      tb.appendChild(tr);
    });

    tbl.appendChild(tb);
    body.appendChild(tbl);
    card.append(head, body);
    box.appendChild(card);
  });
}

document.getElementById('close-modal-btn').onclick = () => document.getElementById('note-modal').style.display = 'none';
document.getElementById('toggle-term-btn').onclick = () => {
  const tb = document.getElementById('terminal-box');
  tb.style.display = tb.style.display === 'none' ? 'block' : 'none';
};

document.querySelectorAll('.filter-btn').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    filterMode = b.dataset.filter;
    renderWeeks();
  };
});

const cmds = {
  help: "Commands: whoami, status, skills, flag, clear",
  whoami: "Abhinav Shukla | Class 11 PCM | Target: IIT Kanpur B.Cyber",
  status: "Active: Week 03 Day 06 (Wireshark PCAP Forensics)",
  skills: "Kali Linux, Wireshark, Nmap, Python, Bash, Git",
  flag: "CTF_FLAG{ABHINAV_HACKS_FROM_FIRST_PRINCIPLES_2026}"
};

const inp = document.getElementById('terminal-input');
const out = document.getElementById('terminal-output');
inp.onkeydown = (e) => {
  if (e.key === 'Enter') {
    const c = inp.value.trim().toLowerCase();
    if (c === 'clear') out.textContent = '';
    else if (cmds[c]) out.textContent += '\nabhinav@kali:~$ ' + c + '\n' + cmds[c] + '\n';
    else if (c) out.textContent += '\nabhinav@kali:~$ ' + c + '\nCommand not found. Type help\n';
    inp.value = '';
    out.scrollTop = out.scrollHeight;
  }
};

renderWeeks();
showToast('⚡ LATEST UPDATE: Week 03 - Day 06 (Wireshark Forensics Active)');
