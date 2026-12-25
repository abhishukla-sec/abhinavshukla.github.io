const roadmapData = [
    {
        week: "WEEK 01",
        title: "Linux Internals & Text Processing (OverTheWire: Bandit)",
        progress: 100,
        status: "completed",
        logs: [
            {
                id: "Log #01",
                date: "Dec 20, 2026",
                topic: "Linux Permissions (SUID/SGID, Sticky Bit) & File System",
                deliverable: "Bandit Levels 0-12 Notes",
                status: "Done",
                githubUrl: "https://github.com",
                notes: "Mastered SUID binary discovery using:\nfind / -perm -u=s -type f 2>/dev/null\n\nCompleted OverTheWire Bandit levels 0 to 12."
            },
            {
                id: "Log #02",
                date: "Dec 21, 2026",
                topic: "Text Manipulation (grep, awk, sed, cut) & Bandit 13-34",
                deliverable: "Full Bandit Playbook",
                status: "Done",
                githubUrl: "https://github.com",
                notes: "Extracted hidden SSH keys and decoded base64/hex payloads:\ngrep -v 'millionth' data.txt | awk '{print $2}'"
            }
        ]
    },
    {
        week: "WEEK 02",
        title: "OSI/TCP-IP Models, Subnetting, ARP, DHCP & DNS",
        progress: 100,
        status: "completed",
        logs: [
            {
                id: "Log #03",
                date: "Dec 22, 2026",
                topic: "CIDR Subnetting, ARP Cache & DNS Resolution Flow",
                deliverable: "Networking Cheatsheet",
                status: "Done",
                githubUrl: "https://github.com",
                notes: "Traced DNS resolution and ARP tables:\nip a && arp -n && dig +trace example.com"
            }
        ]
    },
    {
        week: "WEEK 03",
        title: "TCP/UDP Transport, Common Ports & Wireshark Packet Inspection",
        progress: 85,
        status: "active",
        logs: [
            {
                id: "Day 01-05",
                date: "Dec 23-24, 2026",
                topic: "Live Packet Capture, TCP 3-Way Handshake & Display Filters",
                deliverable: "Wireshark Filter Guide",
                status: "Done",
                githubUrl: "https://github.com",
                notes: "Filtered SYN/ACK flags:\ntcp.flags.syn == 1 && tcp.flags.ack == 0"
            },
            {
                id: "Day 06 (Current)",
                date: "Dec 25, 2026",
                topic: "ICMP Tunneling Detection, DNS Exfiltration & PCAP Forensics",
                deliverable: "Wireshark PCAP Report",
                status: "Active",
                githubUrl: "https://github.com",
                notes: "Analyzing anomalous DNS query lengths and ICMP payload sizes in Wireshark on Kali Linux VM."
            },
            {
                id: "Day 07",
                date: "Dec 26, 2026",
                topic: "Week 3 Wrap-Up: Full Network Traffic Analysis Challenge",
                deliverable: "Pending Lab",
                status: "Upcoming",
                githubUrl: "#",
                notes: "Scheduled next: Complete full PCAP investigation challenge before moving to Nmap."
            }
        ]
    },
    {
        week: "WEEK 04",
        title: "Active Reconnaissance & Nmap Scanning Mastery",
        progress: 0,
        status: "upcoming",
        logs: [
            {
                id: "Day 01",
                date: "Upcoming",
                topic: "SYN vs Connect Scans, NSE Scripts & Firewall Evasion",
                deliverable: "Nmap Scan Report",
                status: "Upcoming",
                githubUrl: "#",
                notes: "Will scan local Metasploitable 2 VM and verify packet behavior in Wireshark."
            }
        ]
    },
    {
        week: "WEEK 05-08",
        title: "Month 2: Bash Automation, Python Socket Tools & Cryptography",
        progress: 0,
        status: "upcoming",
        logs: [
            {
                id: "Milestone",
                date: "Month 2",
                topic: "Build Custom Multi-Threaded Python Port Scanner & Subdomain Enumerator",
                deliverable: "GitHub Tools Repo",
                status: "Upcoming",
                githubUrl: "#",
                notes: "Building custom recon tools from scratch using Python socket, threading, and requests."
            }
        ]
    },
    {
        week: "WEEK 09-12",
        title: "Month 3: Web Exploitation (Burp Suite, SQLi, XSS) & TryHackMe Capstone",
        progress: 0,
        status: "upcoming",
        logs: [
            {
                id: "Milestone",
                date: "Month 3",
                topic: "PortSwigger Web Security Academy + Simple CTF, RootMe & Mr. Robot",
                deliverable: "4 Full Chain Writeups",
                status: "Upcoming",
                githubUrl: "#",
                notes: "Full kill-chain execution: Recon -> Exploitation -> Privilege Escalation -> Remediation."
            }
        ]
    }
];

function showSlideNotification(title, message) {
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:24px;right:-420px;max-width:360px;background:#0f141b;border:1px solid #00ff41;border-left:4px solid #00ff41;color:#e2e8f0;padding:14px 18px;border-radius:6px;box-shadow:0 8px 25px rgba(0,255,65,0.2);z-index:9999;transition:right 0.5s ease;font-family:Courier New,monospace;';

    const header = document.createElement('div');
    header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;color:#00ff41;font-weight:bold;font-size:0.85rem;';

    const titleSpan = document.createElement('span');
    titleSpan.textContent = title;

    const closeBtn = document.createElement('span');
    closeBtn.textContent = '×';
    closeBtn.style.cssText = 'cursor:pointer;color:#8b949e;font-size:1.2rem;';

    header.append(titleSpan, closeBtn);

    const body = document.createElement('div');
    body.style.cssText = 'font-size:0.82rem;color:#cbd5e1;line-height:1.4;';
    body.textContent = message;

    toast.append(header, body);
    document.body.appendChild(toast);

    setTimeout(() => { toast.style.right = '24px'; }, 300);

    const hideToast = () => {
        toast.style.right = '-420px';
        setTimeout(() => toast.remove(), 500);
    };

    closeBtn.addEventListener('click', hideToast);
    setTimeout(hideToast, 7000);
}

function initMatrixBackground() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;opacity:0.07;pointer-events:none;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01010101ABCDEF#%&@';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(1);

    setInterval(() => {
        ctx.fillStyle = 'rgba(9, 12, 16, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }, 45);
}

function scrambleText(element, finalText) {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
    let iterations = 0;
    const interval = setInterval(() => {
        element.textContent = finalText.split('').map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iterations) return finalText[index];
            return letters[Math.floor(Math.random() * letters.length)];
        }).join('');
        if (iterations >= finalText.length) clearInterval(interval);
        iterations += 0.5;
    }, 30);
}

let currentFilter = 'all';
let searchQuery = '';

function injectSearchAndStats() {
    const controlsBar = document.querySelector('.controls-bar');
    if (!controlsBar) return;

    let totalLogs = 0;
    let doneLogs = 0;
    roadmapData.forEach(w => {
        w.logs.forEach(l => {
            totalLogs++;
            if (l.status === 'Done' || l.status === 'Active') doneLogs++;
        });
    });

    const statsBadge = document.createElement('div');
    statsBadge.style.cssText = 'width:100%;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:#0f141b;border:1px solid #212b38;padding:12px 16px;border-radius:6px;margin-bottom:15px;';

    const leftText = document.createElement('div');
    leftText.style.cssText = 'font-size:0.88rem;color:#8b949e;';
    leftText.textContent = 'SYSTEM TELEMETRY: Week 03 - Day 06 | LOGGED: ' + doneLogs + '/' + totalLogs + ' Modules';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search logs (e.g. Wireshark, SUID)...';
    searchInput.style.cssText = 'background:#050709;border:1px solid #212b38;color:#e2e8f0;padding:6px 12px;border-radius:4px;font-size:0.85rem;min-width:250px;outline:none;';

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderWeeks();
    });

    statsBadge.append(leftText, searchInput);
    controlsBar.parentNode.insertBefore(statsBadge, controlsBar);
}

const weeksContainer = document.getElementById('weeks-container');

function renderWeeks() {
    if (!weeksContainer) return;
    weeksContainer.innerHTML = '';

    roadmapData.forEach((item) => {
        if (currentFilter !== 'all' && item.status !== currentFilter) return;
        const filteredLogs = item.logs.filter(log => {
if (!searchQuery) return true;
return log.topic.toLowerCase().includes(searchQuery) ||
log.notes.toLowerCase().includes(searchQuery) ||
log.deliverable.toLowerCase().includes(searchQuery) ||
item.title.toLowerCase().includes(searchQuery);
});
if (searchQuery && filteredLogs.length === 0) return;
const card = document.createElement('div');
const shouldOpen = item.status === 'active' || searchQuery.length > 0;
card.className = 'week-card' + (shouldOpen ? ' open' : '');
const header = document.createElement('div');
header.className = 'week-header';
const titleArea = document.createElement('div');
titleArea.className = 'week-title-area';
const badge = document.createElement('span');
badge.className = 'week-badge';
badge.textContent = (shouldOpen ? '▼ ' : '▶ ') + item.week;
const name = document.createElement('span');
name.className = 'week-name';
name.textContent = item.title;
titleArea.append(badge, name);
const metaArea = document.createElement('div');
metaArea.className = 'week-meta';
const progCont = document.createElement('div');
progCont.className = 'progress-container';
const progFill = document.createElement('div');
progFill.className = 'progress-fill';
progFill.style.width = item.progress + '%';
progCont.appendChild(progFill);
const pct = document.createElement('span');
pct.style.cssText = 'font-size:0.85rem;color:#8b949e;';
pct.textContent = item.progress + '%';
const pill = document.createElement('span');
pill.className = 'status-pill status-' + item.status;
pill.textContent = item.status.toUpperCase();
metaArea.append(progCont, pct, pill);
header.append(titleArea, metaArea);
header.addEventListener('click', () => {
card.classList.toggle('open');
badge.textContent = (card.classList.contains('open') ? '▼ ' : '▶ ') + item.week;
});
const body = document.createElement('div');
body.className = 'week-body';
const table = document.createElement('table');
const thead = document.createElement('thead');
const headRow = document.createElement('tr');
['Session', 'Date', 'Topic & Lab Focus', 'Proof / Notes', 'Status'].forEach(col => {
const th = document.createElement('th');
th.textContent = col;
headRow.appendChild(th);
});
thead.appendChild(headRow);
table.appendChild(thead);
const tbody = document.createElement('tbody');
filteredLogs.forEach(log => {
const tr = document.createElement('tr');
const tdId = document.createElement('td');
const strong = document.createElement('strong');
strong.textContent = log.id;
tdId.appendChild(strong);
const tdDate = document.createElement('td');
tdDate.textContent = log.date;
const tdTopic = document.createElement('td');
tdTopic.textContent = log.topic;
const tdProof = document.createElement('td');
const btn = document.createElement('button');
btn.className = 'proof-btn';
btn.textContent = '[ ' + log.deliverable + ' ]';
btn.addEventListener('click', () => openNoteModal(log));
tdProof.appendChild(btn);
const tdStatus = document.createElement('td');
tdStatus.textContent = log.status;
tr.append(tdId, tdDate, tdTopic, tdProof, tdStatus);
tbody.appendChild(tr);
});
table.appendChild(tbody);
body.appendChild(table);
card.append(header, body);
weeksContainer.appendChild(card);
});
}
function openNoteModal(log) {
document.getElementById('modal-title').textContent = log.id + ': ' + log.topic;
document.getElementById('modal-date').textContent = 'Date: ' + log.date + ' | Deliverable: ' + log.deliverable;
const modalBody = document.getElementById('modal-body');
modalBody.innerHTML = '';
const pre = document.createElement('pre');
pre.textContent = log.notes;
const btnRow = document.createElement('div');
btnRow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;';
const copyBtn = document.createElement('button');
copyBtn.className = 'proof-btn';
copyBtn.textContent = 'Copy Commands';
copyBtn.addEventListener('click', () => {
navigator.clipboard.writeText(log.notes);
copyBtn.textContent = 'Copied!';
setTimeout(() => { copyBtn.textContent = 'Copy Commands'; }, 1500);
});
const link = document.createElement('a');
link.href = log.githubUrl;
link.target = '_blank';
link.className = 'proof-btn';
link.textContent = 'Open GitHub Profile ↗';
btnRow.append(copyBtn, link);
modalBody.append(pre, btnRow);
document.getElementById('note-modal').style.display = 'flex';
}
const closeModalBtn = document.getElementById('close-modal-btn');
if (closeModalBtn) {
closeModalBtn.addEventListener('click', () => {
document.getElementById('note-modal').style.display = 'none';
});
}
const noteModal = document.getElementById('note-modal');
if (noteModal) {
noteModal.addEventListener('click', (e) => {
if (e.target.id === 'note-modal') {
noteModal.style.display = 'none';
}
});
}
document.querySelectorAll('.filter-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
currentFilter = btn.dataset.filter;
renderWeeks();
});
});
const toggleTermBtn = document.getElementById('toggle-term-btn');
if (toggleTermBtn) {
toggleTermBtn.addEventListener('click', () => {
const box = document.getElementById('terminal-box');
box.style.display = box.style.display === 'none' ? 'block' : 'none';
});
}
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');
const cmdHistory = [];
let historyIndex = -1;
const commands = {
help: "Available commands:\n  whoami   - Operator profile & IIT Kanpur B.Cyber mission\n  status   - Current 90-Day Blueprint progress\n  skills   - Core tools & technical stack\n  logs     - Show quick summary of completed logs\n  flag     - Hidden recruiter CTF challenge\n  clear    - Clear terminal screen",
whoami: "Abhinav Shukla | Class 11 PCM + Discrete Math | Aspiring Cybersecurity Researcher targeting IIT Kanpur B.Cyber.",
status: "Current Focus: Week 03, Day 06 (Wireshark PCAP Forensics & DNS Exfiltration).\nCompleted: OverTheWire Bandit (0-34) & Networking Fundamentals.",
skills: "[] OS: Kali Linux, Bash Scripting\n[] Network: Wireshark, Nmap, TCP/IP, Subnetting\n[*] Code: Python (Sockets, Requests), Git/GitHub",
logs: "[+] Week 01: OverTheWire Bandit (Levels 0-34) Completed\n[+] Week 02: Subnetting, ARP & DNS Resolution\n[+] Week 03 (Day 06): Wireshark Packet Capture & Forensics",
flag: "CTF_FLAG{ABHINAV_HACKS_FROM_FIRST_PRINCIPLES_2026} - Mention this flag if you are a recruiter!"
};
function typeTerminalResponse(text) {
let i = 0;
const span = document.createElement('span');
terminalOutput.appendChild(span);
function typeChar() {
if (i < text.length) {
span.textContent += text.charAt(i);
i++;
terminalOutput.scrollTop = terminalOutput.scrollHeight;
setTimeout(typeChar, 10);
} else {
terminalOutput.appendChild(document.createTextNode('\n'));
}
}
typeChar();
}
if (terminalInput) {
terminalInput.addEventListener('keydown', (e) => {
if (e.key === 'ArrowUp') {
if (historyIndex > 0) {
historyIndex--;
terminalInput.value = cmdHistory[historyIndex];
}
e.preventDefault();
} else if (e.key === 'ArrowDown') {
if (historyIndex < cmdHistory.length - 1) {
historyIndex++;
terminalInput.value = cmdHistory[historyIndex];
} else {
historyIndex = cmdHistory.length;
terminalInput.value = '';
}
e.preventDefault();
} else if (e.key === 'Enter') {
const rawCmd = terminalInput.value.trim();
const cmd = rawCmd.toLowerCase();
if (rawCmd !== '') {
cmdHistory.push(rawCmd);
historyIndex = cmdHistory.length;
}
if (cmd === 'clear') {
terminalOutput.textContent = '';
} else if (commands[cmd]) {
terminalOutput.appendChild(document.createTextNode('\nabhinav@kali:~$ ' + rawCmd + '\n'));
typeTerminalResponse(commands[cmd]);
} else if (cmd !== '') {
terminalOutput.appendChild(document.createTextNode('\nabhinav@kali:~$ ' + rawCmd + '\n'));
typeTerminalResponse("bash: " + cmd + ": command not found. Type 'help'.");
}
terminalInput.value = '';
terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
});
}
initMatrixBackground();
injectSearchAndStats();
renderWeeks();
const headerTitle = document.querySelector('.operator-info h1');
if (headerTitle) {
scrambleText(headerTitle, '> ABHINAV_SHUKLA // CYBER_LOG');
}
showSlideNotification(
'LIVE UPDATE: WEEK 03 - DAY 06',
'Currently documenting: Wireshark PCAP Forensics & DNS Exfiltration on Kali Linux.'
);









        
