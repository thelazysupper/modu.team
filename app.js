// =========================================================================
// SVG WIREFRAME ILLUSTRATIONS (Matching the screenshot aesthetic)
// =========================================================================
const illustrations = {
  channels: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <circle cx="72" cy="60" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M72 32A28 28 0 0198 50L72 60V32z" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
      <path d="M98 50A28 28 0 0182 86L72 60L98 50z" fill="#d1fae5" stroke="#10b981" stroke-width="1.4"/>
      <circle cx="72" cy="60" r="11" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="118" y="36" width="84" height="10" rx="4" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="124" y="39.5" width="38" height="3" rx="1.5" fill="#7c3aed"/>
      <rect x="118" y="55" width="84" height="10" rx="4" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="124" y="58.5" width="52" height="3" rx="1.5" fill="#10b981"/>
      <rect x="118" y="74" width="84" height="10" rx="4" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="124" y="77.5" width="26" height="3" rx="1.5" fill="#0ea5e9"/>
    </svg>
  `,
  reports: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <line x1="24" y1="30" x2="216" y2="30" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="24" y1="62" x2="216" y2="62" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
      <rect x="44" y="64" width="18" height="30" rx="2.5" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.2"/>
      <rect x="76" y="76" width="18" height="18" rx="2.5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
      <rect x="108" y="52" width="18" height="42" rx="2.5" fill="#d1fae5" stroke="#10b981" stroke-width="1.2"/>
      <rect x="140" y="68" width="18" height="26" rx="2.5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
      <rect x="172" y="42" width="18" height="52" rx="2.5" fill="#e0e7ff" stroke="#6366f1" stroke-width="1.2"/>
      <polyline points="53,54 85,66 117,42 149,56 181,32" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="53" cy="54" r="2.5" fill="#10b981"/>
      <circle cx="117" cy="42" r="2.5" fill="#10b981"/>
      <circle cx="181" cy="32" r="2.5" fill="#10b981"/>
      <line x1="20" y1="94" x2="220" y2="94" stroke="#cbd5e1" stroke-width="1.5"/>
    </svg>
  `,
  aeoSeo: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="28" y="14" width="52" height="92" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="34" y="24" width="40" height="20" rx="3" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="1"/>
      <rect x="38" y="30" width="22" height="2.5" rx="1" fill="#7c3aed"/>
      <rect x="38" y="35" width="14" height="2.5" rx="1" fill="#c4b5fd"/>
      <rect x="34" y="72" width="40" height="20" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      <rect x="38" y="78" width="20" height="2.5" rx="1" fill="#94a3b8"/>
      <rect x="38" y="83" width="12" height="2.5" rx="1" fill="#cbd5e1"/>
      <rect x="94" y="14" width="52" height="92" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <circle cx="102" cy="21" r="2" fill="#0ea5e9"/>
      <rect x="100" y="28" width="40" height="20" rx="3" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1"/>
      <rect x="104" y="34" width="24" height="2.5" rx="1" fill="#0ea5e9"/>
      <rect x="104" y="39" width="14" height="2.5" rx="1" fill="#7dd3fc"/>
      <rect x="160" y="14" width="52" height="92" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <circle cx="204" cy="21" r="2.2" fill="#10b981"/>
      <rect x="166" y="28" width="40" height="20" rx="3" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
      <rect x="170" y="34" width="24" height="2.5" rx="1" fill="#10b981"/>
      <rect x="170" y="39" width="14" height="2.5" rx="1" fill="#6ee7b7"/>
      <rect x="58" y="48" width="46" height="22" rx="4" fill="#ffffff" stroke="#6366f1" stroke-width="1.6"/>
      <rect x="64" y="55" width="24" height="3" rx="1" fill="#6366f1"/>
      <rect x="64" y="61" width="14" height="2.5" rx="1" fill="#a5b4fc"/>
    </svg>
  `,
  competitors: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="28" y="14" width="52" height="92" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="34" y="24" width="40" height="20" rx="3" fill="#fffbeb" stroke="#fde68a" stroke-width="1"/>
      <rect x="38" y="30" width="22" height="2.5" rx="1" fill="#f59e0b"/>
      <rect x="38" y="35" width="14" height="2.5" rx="1" fill="#fcd34d"/>
      <rect x="34" y="72" width="40" height="20" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      <rect x="38" y="78" width="20" height="2.5" rx="1" fill="#94a3b8"/>
      <rect x="94" y="14" width="52" height="92" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="100" y="28" width="40" height="20" rx="3" fill="#fff1f2" stroke="#fecdd3" stroke-width="1"/>
      <rect x="104" y="34" width="24" height="2.5" rx="1" fill="#f43f5e"/>
      <rect x="160" y="14" width="52" height="92" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <circle cx="204" cy="21" r="2.2" fill="#0ea5e9"/>
      <rect x="166" y="28" width="40" height="20" rx="3" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1"/>
      <rect x="170" y="34" width="24" height="2.5" rx="1" fill="#0ea5e9"/>
      <rect x="66" y="54" width="48" height="22" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
      <rect x="72" y="61" width="26" height="3.5" rx="1" fill="#7c3aed"/>
      <rect x="72" y="67" width="14" height="2.5" rx="1" fill="#c4b5fd"/>
    </svg>
  `,
  assistant: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="34" y="14" width="172" height="92" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <rect x="122" y="22" width="74" height="14" rx="7" fill="#7c3aed"/>
      <rect x="132" y="28" width="44" height="2.5" rx="1.25" fill="#ffffff"/>
      <rect x="44" y="44" width="104" height="20" rx="7" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
      <circle cx="55" cy="54" r="3" fill="#10b981"/>
      <rect x="63" y="50" width="68" height="3" rx="1.5" fill="#059669"/>
      <rect x="63" y="56" width="44" height="2.5" rx="1.25" fill="#6ee7b7"/>
      <rect x="44" y="76" width="152" height="18" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      <rect x="52" y="83.5" width="72" height="3" rx="1.5" fill="#cbd5e1"/>
      <circle cx="184" cy="85" r="5" fill="#0ea5e9"/>
    </svg>
  `,
  budget: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <line x1="28" y1="92" x2="212" y2="92" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="44" y="48" width="14" height="44" rx="2.5" fill="#6366f1"/>
      <rect x="61" y="60" width="14" height="32" rx="2.5" fill="#e0e7ff" stroke="#a5b4fc" stroke-width="1"/>
      <rect x="92" y="34" width="14" height="58" rx="2.5" fill="#7c3aed"/>
      <rect x="109" y="42" width="14" height="50" rx="2.5" fill="#ede9fe" stroke="#c4b5fd" stroke-width="1"/>
      <rect x="140" y="54" width="14" height="38" rx="2.5" fill="#10b981"/>
      <rect x="157" y="46" width="14" height="46" rx="2.5" fill="#d1fae5" stroke="#6ee7b7" stroke-width="1"/>
      <rect x="188" y="38" width="14" height="54" rx="2.5" fill="#0ea5e9"/>
    </svg>
  `,
  contacts: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="40" y="20" width="160" height="80" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <circle cx="64" cy="44" r="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
      <circle cx="71" cy="50" r="2.5" fill="#10b981"/>
      <rect x="82" y="39" width="64" height="4" rx="2" fill="#0f172a"/>
      <rect x="82" y="47" width="42" height="3" rx="1.5" fill="#a78bfa"/>
      <line x1="54" y1="64" x2="186" y2="64" stroke="#f1f5f9" stroke-width="1.2"/>
      <circle cx="64" cy="80" r="9" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.4"/>
      <rect x="82" y="75" width="54" height="4" rx="2" fill="#475569"/>
      <rect x="82" y="83" width="38" height="3" rx="1.5" fill="#7dd3fc"/>
    </svg>
  `,
  leads: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="28" y="18" width="56" height="84" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="35" y="26" width="28" height="4" rx="2" fill="#0ea5e9"/>
      <rect x="35" y="36" width="42" height="22" rx="3" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1"/>
      <rect x="35" y="64" width="42" height="22" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      <rect x="92" y="18" width="56" height="84" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="99" y="26" width="28" height="4" rx="2" fill="#7c3aed"/>
      <rect x="99" y="36" width="42" height="26" rx="3" fill="#7c3aed"/>
      <rect x="104" y="43" width="24" height="3" rx="1.5" fill="#ffffff"/>
      <rect x="104" y="50" width="16" height="2.5" rx="1.25" fill="#ddd6fe"/>
      <rect x="156" y="18" width="56" height="84" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="163" y="26" width="28" height="4" rx="2" fill="#10b981"/>
      <rect x="163" y="36" width="42" height="20" rx="3" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    </svg>
  `,
  seoAudit: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="42" y="14" width="140" height="92" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="42" y1="26" x2="182" y2="26" stroke="#e2e8f0" stroke-width="1"/>
      <circle cx="50" cy="20" r="1.8" fill="#f43f5e"/>
      <circle cx="56" cy="20" r="1.8" fill="#f59e0b"/>
      <circle cx="62" cy="20" r="1.8" fill="#10b981"/>
      <rect x="52" y="36" width="86" height="5" rx="2" fill="#e0f2fe"/>
      <rect x="52" y="52" width="110" height="5" rx="2" fill="#d1fae5"/>
      <rect x="52" y="66" width="84" height="5" rx="2" fill="#ede9fe"/>
      <rect x="52" y="80" width="96" height="5" rx="2" fill="#fef3c7"/>
      <line x1="43" y1="47" x2="181" y2="47" stroke="#6366f1" stroke-width="1.8"/>
      <circle cx="201" cy="35" r="9" fill="#d1fae5"/>
      <path d="M196 35l3 3 6-6" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  traffic: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <rect x="28" y="16" width="184" height="88" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <line x1="40" y1="86" x2="146" y2="86" stroke="#f1f5f9" stroke-width="1.2"/>
      <line x1="40" y1="64" x2="146" y2="64" stroke="#f1f5f9" stroke-width="1.2"/>
      <line x1="40" y1="42" x2="146" y2="42" stroke="#f1f5f9" stroke-width="1.2"/>
      <path d="M40 42 C66 38, 92 28, 118 32 C130 34, 138 28, 146 27" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M40 62 C66 64, 92 50, 118 51 C130 52, 138 44, 146 42" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M40 76 C66 72, 92 78, 118 74 C130 72, 138 76, 146 76" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
      <line x1="158" y1="26" x2="158" y2="94" stroke="#e2e8f0" stroke-width="1"/>
      <rect x="168" y="30" width="24" height="6" rx="3" fill="#0f172a"/>
      <rect x="168" y="46" width="32" height="4" rx="2" fill="#f1f5f9"/>
      <rect x="168" y="46" width="18" height="4" rx="2" fill="#ef4444"/>
      <rect x="168" y="58" width="32" height="4" rx="2" fill="#f1f5f9"/>
      <rect x="168" y="58" width="12" height="4" rx="2" fill="#2563eb"/>
      <rect x="168" y="70" width="32" height="4" rx="2" fill="#f1f5f9"/>
      <rect x="168" y="70" width="7" height="4" rx="2" fill="#22c55e"/>
    </svg>
  `,
  integrations: `
    <svg class="w-56 h-32" viewBox="0 0 240 120" fill="none">
      <line x1="88" y1="60" x2="112" y2="40" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="3 3"/>
      <line x1="88" y1="60" x2="112" y2="80" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="3 3"/>
      <line x1="152" y1="40" x2="174" y2="60" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="3 3"/>
      <line x1="152" y1="80" x2="174" y2="60" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="3 3"/>
      <rect x="44" y="42" width="44" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
      <rect x="54" y="56" width="24" height="4" rx="2" fill="#7c3aed"/>
      <rect x="54" y="63" width="16" height="3" rx="1.5" fill="#c4b5fd"/>
      <rect x="108" y="24" width="44" height="30" rx="7" fill="#d1fae5" stroke="#10b981" stroke-width="1.5"/>
      <rect x="117" y="37" width="26" height="4" rx="2" fill="#10b981"/>
      <rect x="108" y="66" width="44" height="30" rx="7" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.5"/>
      <rect x="117" y="79" width="26" height="4" rx="2" fill="#0ea5e9"/>
      <circle cx="182" cy="60" r="14" fill="#ffffff" stroke="#6366f1" stroke-width="1.6"/>
      <circle cx="182" cy="60" r="5" fill="#6366f1"/>
    </svg>
  `
};

const apps = [
  {
    id: 'channels',
    groupId: 1,
    title: 'Channels',
    status: 'Active',
    description: 'Manage marketing channels, share of spend, and per-channel performance.',
    illustration: illustrations.channels,
    actionType: 'open'
  },
  {
    id: 'budget',
    groupId: 1,
    title: 'Budget Planner',
    status: 'Active',
    description: 'Set monthly and channel budgets and track planned vs actual spend.',
    illustration: illustrations.channels,
    actionType: 'open'
  },
  {
    id: 'marketing-reports',
    groupId: 1,
    title: 'Marketing Reports',
    status: 'Active',
    description: 'Connected KPIs, conversion metrics, and channel-level performance reports.',
    illustration: illustrations.channels,
    actionType: 'open'
  },
  {
    id: 'contacts',
    groupId: 2,
    title: 'Contacts',
    status: 'Active',
    description: 'Organize contact groups, partners, working countries, and contact persons.',
    illustration: illustrations.contacts,
    actionType: 'open'
  },
  {
    id: 'leads',
    groupId: 2,
    title: 'Leads',
    status: 'Active',
    description: 'Kanban pipeline with custom stages, ERP systems, integrations, and channels.',
    illustration: illustrations.leads,
    actionType: 'open'
  },
  {
    id: 'intent',
    groupId: 2,
    title: 'Buyer Intent',
    status: 'Active',
    description: 'Identify high-intent companies, score page visits, and push warm accounts straight to Leads.',
    illustration: illustrations.leads,
    actionType: 'open'
  },
  {
    id: 'integrations',
    groupId: 2,
    title: 'Integrations',
    status: 'Active',
    description: 'Manage ERP, TA, and other integrations and track their distribution across leads.',
    illustration: illustrations.integrations,
    actionType: 'open'
  },
  {
    id: 'traffic',
    groupId: 3,
    title: 'Traffic, SEO & AEO',
    status: 'Active',
    description: 'Unified website traffic, technical SEO readiness, and AI Answer Engine visibility.',
    illustration: illustrations.traffic,
    actionType: 'open'
  },
  {
    id: 'competitors',
    groupId: 1,
    title: 'Competitors',
    status: 'Active',
    description: 'Track competitors with Gemini enrichment, threat scores (0–100), country, positioning, and SWOT.',
    illustration: illustrations.competitors,
    actionType: 'open'
  },
  {
    id: 'clarity',
    groupId: 3,
    title: 'Clarity & Heatmaps',
    status: 'Active',
    description: 'Click heatmaps, scroll depth funnels, rage/dead clicks, and page friction insights.',
    illustration: illustrations.traffic,
    actionType: 'open'
  },
  {
    id: 'campaigns',
    groupId: 1,
    title: 'Campaigns',
    status: 'Active',
    description: 'Create campaigns, upload ad creatives, preview Meta & social formats, and toggle ad safe guards.',
    illustration: illustrations.channels,
    actionType: 'open'
  }
];

let statusFilter = 'All';
let totalBudget = 0;
let currency = 'kr';
let sidebarCollapsed = false;
let currentNavId = 'nav-hub';

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  const aside = document.getElementById('app-sidebar');
  const mainEl = document.getElementById('app-main');
  const header = document.getElementById('sidebar-brand-header');
  const brandBtn = document.getElementById('sidebar-brand-btn');
  const navWrap = document.getElementById('sidebar-nav-wrap');
  const footerRow = document.getElementById('sidebar-footer-row');
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  const toggleIcon = document.getElementById('sidebar-toggle-icon');

  if (sidebarCollapsed) {
    aside.classList.remove('md:w-60');
    aside.classList.add('md:w-14');
    mainEl?.classList.remove('md:ml-60');
    mainEl?.classList.add('md:ml-14');
    header.classList.remove('px-4', 'justify-between');
    header.classList.add('px-2', 'justify-center');
    brandBtn.classList.add('hidden');
    navWrap.classList.remove('p-3');
    navWrap.classList.add('p-2');
    footerRow.classList.remove('px-2.5', 'justify-between');
    footerRow.classList.add('px-0', 'justify-center');
    toggleBtn.title = 'Expand sidebar';
    toggleIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 5l7 7-7 7M5 5l7 7-7 7"/>';
  } else {
    aside.classList.remove('md:w-14');
    aside.classList.add('md:w-60');
    mainEl?.classList.remove('md:ml-14');
    mainEl?.classList.add('md:ml-60');
    header.classList.remove('px-2', 'justify-center');
    header.classList.add('px-4', 'justify-between');
    brandBtn.classList.remove('hidden');
    navWrap.classList.remove('p-2');
    navWrap.classList.add('p-3');
    footerRow.classList.remove('px-0', 'justify-center');
    footerRow.classList.add('px-2.5', 'justify-between');
    toggleBtn.title = 'Collapse sidebar';
    toggleIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>';
  }

  document.querySelectorAll('#app-sidebar .sidebar-label').forEach(el => {
    el.classList.toggle('hidden', sidebarCollapsed);
  });

  renderSidebarApps();
  setActiveNavHighlight(currentNavId);
  setTimeout(() => window.dispatchEvent(new Event('resize')), 210);
}

let appGroups = [
  { id: 1, name: 'Marketing', collapsed: false },
  { id: 2, name: 'Pipeline & CRM', collapsed: false },
  { id: 3, name: 'Web & Behavior', collapsed: false }
];
let appGroupsMigratedV2 = false;
let selectedAppGroupAppsTemp = [];

function renderAppGroupAppsPicker() {
  const wrap = document.getElementById('ag-apps-picker');
  if (!wrap) return;
  wrap.innerHTML = apps.map(app => {
    const active = selectedAppGroupAppsTemp.includes(app.id);
    return `
      <button
        type="button"
        onclick="toggleAppGroupAppTemp('${app.id}')"
        class="px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors inline-flex items-center gap-1.5 ${
          active
            ? 'bg-[#0f172a] text-white border-[#0f172a]'
            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
        }"
      >
        ${app.status === 'Active' ? `<span class="w-1.5 h-1.5 rounded-full ${active ? 'bg-emerald-400' : 'bg-emerald-500'}"></span>` : ''}
        <span>${app.title}</span>
      </button>
    `;
  }).join('');
}

function toggleAppGroupAppTemp(appId) {
  if (selectedAppGroupAppsTemp.includes(appId)) {
    selectedAppGroupAppsTemp = selectedAppGroupAppsTemp.filter(id => id !== appId);
  } else {
    selectedAppGroupAppsTemp.push(appId);
  }
  renderAppGroupAppsPicker();
}

function toggleAppGroupForm(show, editId = null) {
  const panel = document.getElementById('app-group-form');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');

  if (editId) {
    const grp = appGroups.find(g => g.id === editId);
    if (!grp) return;
    document.getElementById('app-group-form-title').textContent = 'Edit App Group';
    document.getElementById('ag-edit-id').value = String(grp.id);
    document.getElementById('ag-name').value = grp.name;
    selectedAppGroupAppsTemp = apps.filter(a => a.groupId === grp.id).map(a => a.id);
  } else {
    document.getElementById('app-group-form-title').textContent = 'New App Group';
    document.getElementById('ag-edit-id').value = '';
    document.getElementById('ag-name').value = '';
    selectedAppGroupAppsTemp = [];
  }
  renderAppGroupAppsPicker();
  document.getElementById('ag-name').focus();
}

function saveAppGroup() {
  const editId = document.getElementById('ag-edit-id').value;
  const name = (document.getElementById('ag-name').value || '').trim();
  if (!name) {
    document.getElementById('ag-name').focus();
    return;
  }

  let grpId;
  if (editId) {
    grpId = Number(editId);
    const idx = appGroups.findIndex(g => g.id === grpId);
    if (idx !== -1) appGroups[idx].name = name;
  } else {
    grpId = Date.now();
    appGroups.push({ id: grpId, name, collapsed: false });
  }

  apps.forEach(app => {
    if (selectedAppGroupAppsTemp.includes(app.id)) {
      app.groupId = grpId;
    } else if (app.groupId === grpId) {
      app.groupId = null;
    }
  });

  toggleAppGroupForm(false);
  renderSidebarApps();
  renderCards();
  if (activeGroupViewId && !document.getElementById('view-app-group')?.classList.contains('hidden')) {
    renderAppGroupView();
  }
}

function deleteAppGroup(groupId) {
  const grp = appGroups.find(g => g.id === groupId);
  confirmDeleteAction(`Delete group "${grp?.name || 'this group'}"? Apps inside will become ungrouped.`, () => {
    appGroups = appGroups.filter(g => g.id !== groupId);
    apps.forEach(app => {
      if (app.groupId === groupId) app.groupId = null;
    });
    renderSidebarApps();
    renderCards();
    if (activeGroupViewId === groupId) {
      openHub();
    }
  });
}

function toggleAppGroupCollapse(groupId) {
  const grp = appGroups.find(g => g.id === groupId);
  if (!grp) return;
  grp.collapsed = !grp.collapsed;
  renderSidebarApps();
}

function assignAppGroup(appId, groupIdVal) {
  const app = apps.find(a => a.id === appId);
  if (!app) return;
  app.groupId = groupIdVal ? Number(groupIdVal) : null;
  renderSidebarApps();
  renderCards();
  if (activeGroupViewId && !document.getElementById('view-app-group')?.classList.contains('hidden')) {
    renderAppGroupView();
  }
}

let activeGroupViewId = null;

function openAppGroup(groupId) {
  const grp = appGroups.find(g => g.id === groupId);
  if (!grp) return;
  activeGroupViewId = groupId;
  hideAllViews();
  document.getElementById('view-app-group').classList.remove('hidden');
  renderAppGroupView();
  setActiveNavHighlight(groupId === 1 ? 'nav-marketing' : 'nav-hub');
  syncRouteUrl(groupId === 1 ? '/marketing' : `/groups/${slugifyRouteSegment(grp.name)}`);
}

function renderAppGroupView() {
  const grp = appGroups.find(g => g.id === activeGroupViewId);
  if (!grp) {
    openHub();
    return;
  }
  const grpApps = apps.filter(a => a.groupId === grp.id);
  document.getElementById('group-view-breadcrumb').textContent = grp.name;
  document.getElementById('group-view-title').textContent = grp.name;
  document.getElementById('group-view-subtitle').textContent = grp.id === 1
    ? `${grpApps.length} marketing apps — open any app below to manage it in its own workspace`
    : `${grpApps.length} app${grpApps.length === 1 ? '' : 's'} in this group`;

  document.getElementById('group-view-edit-btn').onclick = () => {
    openHub();
    toggleAppGroupForm(true, grp.id);
  };
  document.getElementById('group-view-delete-btn').onclick = () => {
    deleteAppGroup(grp.id);
  };

  const emptyEl = document.getElementById('group-apps-empty');
  const gridEl = document.getElementById('group-apps-grid');
  if (grpApps.length === 0) {
    emptyEl.classList.remove('hidden');
    gridEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  gridEl.classList.remove('hidden');
  gridEl.innerHTML = grpApps.map(renderAppCardHtml).join('');
}

function renderSidebarAppItem(app) {
  const initial = app.title.charAt(0).toUpperCase();
  if (sidebarCollapsed) {
    return `
      <button
        onclick="openApp('${app.id}')"
        id="side-app-${app.id}"
        title="${app.title}"
        class="side-app-btn w-full flex items-center justify-center py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition-colors"
      >
        <span class="w-6 h-6 rounded-md border border-slate-200/80 bg-white flex items-center justify-center text-[11px] font-semibold text-slate-700">${initial}</span>
      </button>
    `;
  }
  return `
    <button
      onclick="openApp('${app.id}')"
      id="side-app-${app.id}"
      title="${app.title}"
      class="side-app-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition-colors text-left"
    >
      <span class="truncate">${app.title}</span>
      ${app.status === 'Active' ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>' : ''}
    </button>
  `;
}

function renderSidebarApps() {
  const container = document.getElementById('sidebar-apps-list');
  if (!container) return;

  if (appGroups.length === 0) {
    container.innerHTML = apps.map(renderSidebarAppItem).join('');
    setActiveNavHighlight(currentNavId);
    return;
  }

  const groupBlocks = appGroups.map(grp => {
    const grpApps = apps.filter(a => a.groupId === grp.id);
    if (sidebarCollapsed) {
      if (grpApps.length === 0) return '';
      return `
        <div class="pt-1.5 mt-1.5 border-t border-slate-200/60 first:border-t-0 first:pt-0 first:mt-0 space-y-0.5">
          ${grpApps.map(renderSidebarAppItem).join('')}
        </div>
      `;
    }
    return `
      <div class="space-y-0.5 pt-1.5">
        <div class="w-full flex items-center justify-between px-2.5 py-1 rounded-md text-[11px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100/60 transition-colors">
          <button onclick="openAppGroup(${grp.id})" class="truncate text-left flex-1">${grp.name}</button>
          <button onclick="toggleAppGroupCollapse(${grp.id})" class="inline-flex items-center gap-1 text-[10px] text-slate-400 shrink-0 pl-1">
            <span class="tabular-nums">${grpApps.length}</span>
            <svg class="w-3 h-3 transition-transform ${grp.collapsed ? '-rotate-90' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
        </div>
        ${grp.collapsed ? '' : `<div class="pl-2 space-y-0.5">${grpApps.length > 0 ? grpApps.map(renderSidebarAppItem).join('') : `<div class="px-2.5 py-1 text-[11px] text-slate-400">Empty</div>`}</div>`}
      </div>
    `;
  }).join('');

  const ungroupedApps = apps.filter(a => !a.groupId || !appGroups.some(g => g.id === a.groupId));
  const ungroupedBlock = ungroupedApps.length > 0
    ? (sidebarCollapsed
        ? `<div class="pt-1.5 mt-1.5 border-t border-slate-200/60 space-y-0.5">${ungroupedApps.map(renderSidebarAppItem).join('')}</div>`
        : `<div class="space-y-0.5 pt-2">
             <div class="px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">Other</div>
             ${ungroupedApps.map(renderSidebarAppItem).join('')}
           </div>`)
    : '';

  container.innerHTML = groupBlocks + ungroupedBlock;
  setActiveNavHighlight(currentNavId);
}

function renderGroupCardHtml(grp, grpApps) {
  const previewTiles = grpApps.slice(0, 4).map(a => `
    <div class="px-2.5 py-2 rounded-lg bg-white border border-slate-200/80 flex items-center justify-between gap-2 shadow-2xs">
      <span class="text-[11px] font-medium text-slate-700 truncate">${a.title}</span>
      ${a.status === 'Active' ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>' : '<span class="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0"></span>'}
    </div>
  `).join('');

  const illustrationHtml = grpApps.length > 0
    ? `<div class="w-full grid grid-cols-2 gap-2">${previewTiles}</div>`
    : `<div class="text-xs text-slate-400">Empty group</div>`;

  const desc = grpApps.length > 0
    ? `Includes ${grpApps.map(a => a.title).join(', ')}.`
    : 'No apps assigned yet. Click Edit to add apps to this group.';

  return `
    <article class="rounded-2xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between card-shadow transition-all">
      <div>
        <div onclick="openAppGroup(${grp.id})" class="h-44 bg-[#f5f7fa] border-b border-slate-200/60 flex items-center justify-center p-5 cursor-pointer">
          ${illustrationHtml}
        </div>

        <div class="p-5 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <h2 onclick="openAppGroup(${grp.id})" class="text-[15px] font-bold text-slate-900 cursor-pointer hover:underline underline-offset-2">
              ${grp.name}
            </h2>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 tabular-nums">
                ${grpApps.length} app${grpApps.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-500 leading-relaxed line-clamp-2">
            ${desc}
          </p>
        </div>
      </div>

      <div class="px-5 pb-4 pt-2 flex items-center justify-between gap-2">
        ${renderActionMenuHtml(`toggleAppGroupForm(true, ${grp.id})`, `deleteAppGroup(${grp.id})`)}
        <button onclick="openAppGroup(${grp.id})" class="h-8 px-3.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0">
          <span>Open</span>
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M7 17L17 7M9 7h8v8"/>
          </svg>
        </button>
      </div>
    </article>
  `;
}

function renderAppCardHtml(app) {
  const badgeStyle = app.status === 'Active'
    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
    : 'bg-slate-100 text-slate-700';

  const groupSelectHtml = appGroups.length > 0
    ? `<select
         onchange="assignAppGroup('${app.id}', this.value)"
         title="Assign group"
         class="h-7 max-w-[130px] px-2 rounded-md border border-slate-200/80 bg-[#fbfcfd] text-[11px] text-slate-600 focus:outline-none focus:border-slate-400"
       >
         <option value="" ${!app.groupId ? 'selected' : ''}>Ungrouped</option>
         ${appGroups.map(g => `<option value="${g.id}" ${app.groupId === g.id ? 'selected' : ''}>${g.name}</option>`).join('')}
       </select>`
    : `<span class="text-[11px] text-slate-400 font-medium">App module</span>`;

  return `
    <article class="rounded-2xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between card-shadow transition-all">
      <div>
        <div onclick="openApp('${app.id}')" class="h-44 bg-[#f5f7fa] border-b border-slate-200/60 flex items-center justify-center p-4 cursor-pointer">
          ${app.illustration}
        </div>

        <div class="p-5 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <h2 onclick="openApp('${app.id}')" class="text-[15px] font-bold text-slate-900 cursor-pointer hover:underline underline-offset-2">
              ${app.title}
            </h2>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium ${badgeStyle}">
                ${app.status}
              </span>
              <button onclick="openApp('${app.id}')" title="More options" class="w-7 h-7 rounded-full border border-slate-200/80 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-500">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="5" cy="12" r="1.6"/>
                  <circle cx="12" cy="12" r="1.6"/>
                  <circle cx="19" cy="12" r="1.6"/>
                </svg>
              </button>
            </div>
          </div>

          <p class="text-xs text-slate-500 leading-relaxed">
            ${app.description}
          </p>
        </div>
      </div>

      <div class="px-5 pb-4 pt-2 flex items-center justify-between gap-2">
        ${groupSelectHtml}
        <button onclick="openApp('${app.id}')" class="h-8 px-3.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0">
          <span>Open</span>
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M7 17L17 7M9 7h8v8"/>
          </svg>
        </button>
      </div>
    </article>
  `;
}

function renderCards() {
  const grid = document.getElementById('apps-grid');
  const query = (document.getElementById('search-input')?.value || '').toLowerCase();

  const filtered = apps.filter(app => {
    if (statusFilter !== 'All' && app.status !== statusFilter) return false;
    if (query && !app.title.toLowerCase().includes(query) && !app.description.toLowerCase().includes(query)) return false;
    return true;
  });

  const groupCardsHtml = appGroups.map(grp => {
    const grpAppsAll = apps.filter(a => a.groupId === grp.id);
    const grpAppsFiltered = filtered.filter(a => a.groupId === grp.id);
    const nameMatch = query && grp.name.toLowerCase().includes(query);
    if ((query || statusFilter !== 'All') && !nameMatch && grpAppsFiltered.length === 0) return '';
    return renderGroupCardHtml(grp, grpAppsAll);
  }).join('');

  const ungrouped = filtered.filter(a => !a.groupId || !appGroups.some(g => g.id === a.groupId));
  grid.innerHTML = groupCardsHtml + ungrouped.map(renderAppCardHtml).join('');
}

function cycleStatusFilter() {
  const states = ['All', 'Active', 'In progress', 'Planned'];
  const nextIdx = (states.indexOf(statusFilter) + 1) % states.length;
  statusFilter = states[nextIdx];
  document.getElementById('filter-label').textContent = statusFilter;
  renderCards();
}

function setActiveNavHighlight(activeId) {
  currentNavId = activeId;
  const navAlign = sidebarCollapsed ? 'justify-center px-0' : 'justify-between px-2.5';
  ['nav-home', 'nav-hub', 'nav-marketing', 'nav-wishlist', 'nav-settings'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const isMatch = id === activeId;
    el.className = isMatch
      ? `w-full flex items-center ${navAlign} py-2 rounded-lg text-xs font-medium bg-slate-100 text-slate-900 transition-colors`
      : `w-full flex items-center ${navAlign} py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 transition-colors`;
  });
  const appAlign = sidebarCollapsed ? 'justify-center px-0' : 'justify-between px-2.5 text-left';
  document.querySelectorAll('.side-app-btn').forEach(btn => {
    const isMatch = btn.id === activeId;
    btn.className = isMatch
      ? `side-app-btn w-full flex items-center ${appAlign} py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-900 transition-colors`
      : `side-app-btn w-full flex items-center ${appAlign} py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition-colors`;
  });
}

function hideAllViews() {
  ['view-home', 'view-hub', 'view-app-group', 'view-channels', 'view-budget', 'view-contacts', 'view-leads', 'view-intent', 'view-integrations', 'view-competitors', 'view-aeo-seo', 'view-seo-audit', 'view-traffic', 'view-clarity', 'view-campaigns', 'view-marketing-reports', 'view-app-detail', 'view-wishlist', 'view-settings', 'view-generic-section', 'channels-hub-bar', 'search-hub-bar'].forEach(id => {
    document.getElementById(id)?.classList.add('hidden');
  });
}

let isRestoringRoute = false;
const WORKSPACE_YEAR_STORAGE_KEY = 'modu_workspace_year';
let pendingYearConfirm = null;

function slugifyRouteSegment(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function syncRouteUrl(path, { replace = false } = {}) {
  if (isRestoringRoute) return;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  try {
    if (window.location.protocol === 'file:') {
      const targetHash = `#${normalized}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      return;
    }
    if (window.location.pathname !== normalized) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', normalized);
    }
  } catch {
    // Ignore history errors in restricted frames
  }
}

function getCurrentRoutePath() {
  try {
    if (window.location.protocol === 'file:') {
      return (window.location.hash || '').replace(/^#/, '') || '/';
    }
    return window.location.pathname || '/';
  } catch {
    return '/';
  }
}

function readSavedWorkspaceYear() {
  try {
    const saved = window.localStorage.getItem(WORKSPACE_YEAR_STORAGE_KEY);
    if (saved && ['2025', '2026', '2027'].includes(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return null;
}

function writeSavedWorkspaceYear(yr) {
  try {
    window.localStorage.setItem(WORKSPACE_YEAR_STORAGE_KEY, String(yr));
  } catch {
    // Ignore storage errors
  }
}

function syncAllYearSelects(yr = budgetYear) {
  const yearStr = String(yr || '2026');
  budgetYear = yearStr;
  reportsYear = yearStr;
  ['home-year-select', 'channels-year', 'budget-year-select', 'reports-year-select'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = yearStr;
  });
}

function closeYearConfirmModal() {
  pendingYearConfirm = null;
  document.getElementById('modu-year-confirm-modal')?.classList.add('hidden');
}

function applyConfirmedWorkspaceYear(nextYear) {
  syncAllYearSelects(nextYear);
  writeSavedWorkspaceYear(nextYear);
  const annualInput = document.getElementById('budget-annual-total');
  if (annualInput) {
    const saved = budgetTotalByYear[budgetYear];
    annualInput.value = saved > 0 ? saved : '';
  }
  if (!document.getElementById('view-home')?.classList.contains('hidden')) renderHomeView();
  if (!document.getElementById('view-channels')?.classList.contains('hidden')) renderChannelsView();
  if (!document.getElementById('view-budget')?.classList.contains('hidden')) renderBudgetView();
  if (!document.getElementById('view-marketing-reports')?.classList.contains('hidden')) renderMarketingReportsView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function requestYearChange(nextYear, sourceSelectEl) {
  const targetYear = String(nextYear || '');
  if (!targetYear || targetYear === String(budgetYear)) return;
  if (sourceSelectEl) sourceSelectEl.value = budgetYear;

  pendingYearConfirm = targetYear;
  let modal = document.getElementById('modu-year-confirm-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modu-year-confirm-modal';
    modal.className = 'hidden fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-[1px] flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="w-full max-w-xs rounded-2xl border border-slate-200 bg-white card-shadow p-5 space-y-4 animate-fade" onclick="event.stopPropagation()">
        <div class="space-y-1">
          <h3 id="modu-year-confirm-title" class="text-sm font-bold text-slate-900">Change workspace year?</h3>
          <p id="modu-year-confirm-msg" class="text-xs text-slate-500 leading-relaxed"></p>
        </div>
        <div class="flex items-center justify-end gap-2 pt-1">
          <button type="button" onclick="closeYearConfirmModal()" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-600">Cancel</button>
          <button type="button" id="modu-year-confirm-yes" class="h-8 px-3.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium transition-colors">Switch year</button>
        </div>
      </div>
    `;
    modal.addEventListener('click', closeYearConfirmModal);
    document.body.appendChild(modal);
    document.getElementById('modu-year-confirm-yes').addEventListener('click', () => {
      const yr = pendingYearConfirm;
      closeYearConfirmModal();
      if (yr) applyConfirmedWorkspaceYear(yr);
    });
  }
  document.getElementById('modu-year-confirm-title').textContent = `Switch year to ${targetYear}?`;
  document.getElementById('modu-year-confirm-msg').textContent = `You are currently in ${budgetYear}. Switching to ${targetYear} updates Channels, Budget, and Marketing Reports.`;
  document.getElementById('modu-year-confirm-yes').textContent = `Switch to ${targetYear}`;
  modal.classList.remove('hidden');
}

function navigateToRoute(rawPath, { push = false } = {}) {
  const clean = String(rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const parts = clean.slice(1).split('/').filter(Boolean).map(p => decodeURIComponent(p));
  isRestoringRoute = true;
  try {
    if (parts.length === 0 || (parts.length === 1 && parts[0] === 'home')) {
      openHome();
      return;
    }
    if (parts.length === 1 && parts[0] === 'apps') {
      openHub();
      return;
    }
    const [head, sub] = parts;
    if (head === 'marketing') {
      openAppGroup(1);
      return;
    }
    if (head === 'groups' && sub) {
      const grp = appGroups.find(g => String(g.id) === sub || slugifyRouteSegment(g.name) === sub);
      if (grp) openAppGroup(grp.id);
      else openHub();
      return;
    }
    if (head === 'channels') {
      openApp('channels');
      if (sub) {
        const ch = channelsList.find(c => slugifyRouteSegment(c.name) === sub || c.name.toLowerCase() === sub.toLowerCase());
        if (ch) openChannelDetail(ch.name);
      }
      return;
    }
    if (head === 'budget') {
      openApp('budget');
      if (sub && ['summary', 'total', 'allocated', 'actual', 'variance'].includes(sub)) {
        setBudgetSubView(sub);
      }
      return;
    }
    if (head === 'marketing-reports') {
      openApp('marketing-reports');
      if (sub) {
        const ch = channelsList.find(c => slugifyRouteSegment(c.name) === sub || c.name.toLowerCase() === sub.toLowerCase());
        if (ch) openReportChannelDetail(ch.name);
      }
      return;
    }
    if (head === 'competitors') {
      openApp('competitors');
      if (sub) {
        const comp = (competitorsList || []).find(c => String(c.id) === sub || slugifyRouteSegment(c.name) === sub || String(c.name || '').toLowerCase() === sub.toLowerCase());
        if (comp && typeof openCompetitorDetail === 'function') openCompetitorDetail(comp.id);
      }
      return;
    }
    if (head === 'campaigns') {
      openApp('campaigns');
      if (sub) {
        const camp = (campaignsList || []).find(c => String(c.id) === sub || slugifyRouteSegment(c.name) === sub || String(c.name || '').toLowerCase() === sub.toLowerCase());
        if (camp && typeof openCampaignDetail === 'function') openCampaignDetail(camp.id);
      }
      return;
    }
    if (['contacts', 'leads', 'intent', 'clarity', 'integrations', 'aeo-seo', 'seo-audit', 'traffic'].includes(head)) {
      openApp(head);
      return;
    }
    if (head === 'seo') {
      openApp('seo-audit');
      return;
    }
    if (head === 'aeo') {
      openApp('aeo-seo');
      return;
    }
    if (head === 'apps' && sub) {
      openApp(sub);
      return;
    }
    if (head === 'home') {
      openHome();
      return;
    }
    if (head === 'wishlist' || head === 'settings') {
      openSection(head, sub || null);
      return;
    }
    openHub();
  } finally {
    isRestoringRoute = false;
    if (push) syncRouteUrl(clean);
  }
}

window.addEventListener('popstate', () => {
  navigateToRoute(getCurrentRoutePath(), { push: false });
});

window.addEventListener('hashchange', () => {
  if (window.location.protocol === 'file:') {
    navigateToRoute(getCurrentRoutePath(), { push: false });
  }
});

let homeEditMode = false;
let homeDraggedWidgetId = null;

function createDefaultHomeDashboardLayout() {
  return {
    cols: 3,
    widgets: [
      { id: 'hw_kpis', type: 'workspace-kpis', span: 3 },
      { id: 'hw_pipeline_pie', type: 'leads-pipeline-pie', span: 1 },
      { id: 'hw_channel_share', type: 'channels-budget-donut', span: 1 },
      { id: 'hw_budget_pie', type: 'budget-channel-pie', span: 1 },
      { id: 'hw_channels_tbl', type: 'channels-table', span: 3 }
    ]
  };
}

let homeDashboardLayout = createDefaultHomeDashboardLayout();

const HOME_WIDGET_CATALOG = [
  { type: 'workspace-kpis', group: 'KPIs', title: 'Workspace KPIs', desc: 'Total budget, actual spend, leads, and pipeline value', defaultSpan: 3 },
  { type: 'budget-monthly-bar', group: 'Charts', title: 'Budget: Planned vs Actual', desc: 'Monthly planned vs actual spend bar chart', defaultSpan: 2 },
  { type: 'budget-channel-pie', group: 'Charts', title: 'Budget by Channel', desc: 'Pie breakdown of planned budget by channel', defaultSpan: 1 },
  { type: 'channels-budget-donut', group: 'Charts', title: 'Channel Share (Budget)', desc: 'Donut chart of budget allocation per channel', defaultSpan: 1 },
  { type: 'channels-leads-donut', group: 'Charts', title: 'Channel Lead Share', desc: 'Donut chart of inbound leads per channel', defaultSpan: 1 },
  { type: 'leads-pipeline-pie', group: 'Charts', title: 'Pipeline Distribution', desc: 'Pie chart of deals and kr value by Kanban stage', defaultSpan: 1 },
  { type: 'integrations-dist-pie', group: 'Charts', title: 'Integration Distribution', desc: 'Pie chart by ERP, TA, and Other Integration', defaultSpan: 1 },
  { type: 'integrations-lead-pie', group: 'Charts', title: 'Lead Share per Integration', desc: 'Pie chart of leads connected to each integration', defaultSpan: 1 },
  { type: 'channels-table', group: 'Tables', title: 'Channels Performance Table', desc: 'Budget, spend, % of budget, and leads per channel', defaultSpan: 3 },
  { type: 'budget-planned-table', group: 'Tables', title: 'Allocated Budget by Channel', desc: 'Annual planned budget and % of total per channel', defaultSpan: 2 },
  { type: 'budget-actual-table', group: 'Tables', title: 'Actual Spend by Channel', desc: 'Annual spend and % of budget per channel', defaultSpan: 2 },
  { type: 'integrations-table', group: 'Tables', title: 'Integrations Table', desc: 'Configured integrations and connected lead counts', defaultSpan: 2 },
  { type: 'wishlist-table', group: 'Tables', title: 'Wishlist Requests', desc: 'Top requested apps and features sorted by votes', defaultSpan: 2 }
];

function openHome() {
  activeGroupViewId = null;
  hideAllViews();
  document.getElementById('view-home').classList.remove('hidden');
  setActiveNavHighlight('nav-home');
  syncRouteUrl('/');
  renderHomeView();
}

function toggleHomeEditMode(force) {
  homeEditMode = typeof force === 'boolean' ? force : !homeEditMode;
  const btn = document.getElementById('home-edit-toggle-btn');
  const editBar = document.getElementById('home-edit-bar');
  const resetBtn = document.getElementById('home-reset-btn');
  if (btn) {
    btn.title = homeEditMode ? 'Done Editing' : 'Edit Layout';
    btn.setAttribute('aria-label', btn.title);
    btn.className = homeEditMode
      ? 'h-8 w-8 rounded-lg bg-slate-900 text-white inline-flex items-center justify-center transition-colors'
      : 'h-8 w-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 inline-flex items-center justify-center transition-colors';
  }
  if (editBar) editBar.classList.toggle('hidden', !homeEditMode);
  if (resetBtn) resetBtn.classList.toggle('hidden', !homeEditMode);
  renderHomeView();
}

function toggleHomeWidgetPicker(force) {
  const panel = document.getElementById('home-widget-picker');
  if (!panel) return;
  const show = typeof force === 'boolean' ? force : panel.classList.contains('hidden');
  if (show) {
    renderHomeWidgetCatalog();
    panel.classList.remove('hidden');
  } else {
    panel.classList.add('hidden');
  }
}

function renderHomeWidgetCatalog() {
  const el = document.getElementById('home-widget-catalog');
  if (!el) return;
  const badgeCls = {
    KPIs: 'bg-[#ede9fe] text-[#6d28d9]',
    Charts: 'bg-[#eff6ff] text-[#1d4ed8]',
    Tables: 'bg-[#ecfdf5] text-[#047857]'
  };
  el.innerHTML = HOME_WIDGET_CATALOG.map(item => {
    const isAdded = homeDashboardLayout.widgets.some(w => w.type === item.type);
    return `
      <div class="rounded-xl border border-slate-200/80 bg-white p-3.5 flex items-start justify-between gap-3">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${badgeCls[item.group] || 'bg-slate-100 text-slate-700'}">${item.group}</span>
            <span class="text-xs font-semibold text-slate-900 truncate">${item.title}</span>
          </div>
          <p class="text-[11px] text-slate-500 mt-1">${item.desc}</p>
        </div>
        <button
          type="button"
          onclick="addHomeWidget('${item.type}')"
          class="h-7 px-2.5 rounded-lg text-[11px] font-medium shrink-0 transition-colors ${isAdded ? 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100' : 'bg-[#0f172a] hover:bg-slate-800 text-white'}"
        >
          ${isAdded ? '+ Add Again' : '+ Add'}
        </button>
      </div>
    `;
  }).join('');
}

function setHomeGridCols(cols) {
  homeDashboardLayout.cols = Number(cols) === 2 ? 2 : 3;
  homeDashboardLayout.widgets.forEach(w => {
    if (w.span > homeDashboardLayout.cols) w.span = homeDashboardLayout.cols;
  });
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function addHomeWidget(type) {
  const def = HOME_WIDGET_CATALOG.find(c => c.type === type);
  if (!def) return;
  const span = Math.min(homeDashboardLayout.cols || 3, def.defaultSpan || 1);
  homeDashboardLayout.widgets.push({
    id: `hw_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    type,
    span
  });
  renderHomeWidgetCatalog();
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function removeHomeWidget(widgetId) {
  homeDashboardLayout.widgets = homeDashboardLayout.widgets.filter(w => w.id !== widgetId);
  renderHomeWidgetCatalog();
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

let homeDraggedDockType = null;

function setHomeWidgetSpan(widgetId, span) {
  const w = homeDashboardLayout.widgets.find(x => x.id === widgetId);
  if (!w) return;
  w.span = Math.min(homeDashboardLayout.cols || 3, Math.max(1, Number(span) || 1));
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function duplicateHomeWidget(widgetId) {
  const idx = homeDashboardLayout.widgets.findIndex(x => x.id === widgetId);
  if (idx === -1) return;
  const orig = homeDashboardLayout.widgets[idx];
  const copy = {
    ...orig,
    id: `hw_${Date.now()}_${Math.floor(Math.random() * 1000)}`
  };
  homeDashboardLayout.widgets.splice(idx + 1, 0, copy);
  renderHomeWidgetCatalog();
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function renameHomeWidget(widgetId) {
  const w = homeDashboardLayout.widgets.find(x => x.id === widgetId);
  if (!w) return;
  const def = HOME_WIDGET_CATALOG.find(c => c.type === w.type) || { title: w.type };
  const next = window.prompt('Widget title:', w.customTitle || def.title);
  if (next === null) return;
  const trimmed = next.trim();
  if (trimmed) w.customTitle = trimmed;
  else delete w.customTitle;
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function startHomeWidgetResize(e, widgetId) {
  e.preventDefault();
  e.stopPropagation();
  const w = homeDashboardLayout.widgets.find(x => x.id === widgetId);
  const gridEl = document.getElementById('home-widgets-grid');
  const cardEl = document.querySelector(`[data-home-widget="${widgetId}"]`);
  if (!w || !gridEl || !cardEl) return;

  const cols = Number(homeDashboardLayout.cols) === 2 ? 2 : 3;
  const gridRect = gridEl.getBoundingClientRect();
  const colW = Math.max(160, gridRect.width / cols);
  const startX = e.clientX;
  const startY = e.clientY;
  const startSpan = Math.min(cols, Math.max(1, w.span || 1));
  const startRect = cardEl.getBoundingClientRect();

  const badge = document.createElement('div');
  badge.className = 'fixed z-50 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold shadow-lg pointer-events-none tabular-nums';
  document.body.appendChild(badge);

  let nextSpan = startSpan;
  let nextHeight = w.height || 'auto';

  const updateBadge = (cx, cy) => {
    const hLabel = nextHeight === 'tall' ? 'Tall' : nextHeight === 'medium' ? 'Med' : nextHeight === 'compact' ? 'Compact' : 'Auto';
    badge.textContent = `${nextSpan} col${nextSpan === 1 ? '' : 's'} · ${hLabel}`;
    badge.style.left = `${cx + 12}px`;
    badge.style.top = `${cy + 12}px`;
  };
  updateBadge(startX, startY);

  const onMove = ev => {
    const dx = ev.clientX - startX;
    const dy = ev.clientY - startY;
    const targetW = startRect.width + dx;
    nextSpan = Math.min(cols, Math.max(1, Math.round(targetW / colW)));

    const targetH = startRect.height + dy;
    if (Math.abs(dy) > 18) {
      nextHeight = targetH >= 380 ? 'tall' : targetH >= 270 ? 'medium' : 'compact';
    }
    updateBadge(ev.clientX, ev.clientY);
  };

  const onUp = () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    badge.remove();
    w.span = nextSpan;
    if (nextHeight !== 'auto') w.height = nextHeight;
    renderHomeView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  };

  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
}

function moveHomeWidget(widgetId, dir) {
  const idx = homeDashboardLayout.widgets.findIndex(w => w.id === widgetId);
  if (idx === -1) return;
  const targetIdx = idx + dir;
  if (targetIdx < 0 || targetIdx >= homeDashboardLayout.widgets.length) return;
  const arr = homeDashboardLayout.widgets;
  [arr[idx], arr[targetIdx]] = [arr[targetIdx], arr[idx]];
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function onHomeDockDragStart(e, type) {
  homeDraggedDockType = type;
  homeDraggedWidgetId = null;
  if (e?.dataTransfer) {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', type);
  }
}

function onHomeWidgetDragStart(e, widgetId) {
  homeDraggedWidgetId = widgetId;
  homeDraggedDockType = null;
  if (e?.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', widgetId);
  }
}

function onHomeWidgetDragOver(e, targetWidgetId) {
  e?.preventDefault();
  document.querySelectorAll('.home-widget-card.home-drop-target').forEach(el => el.classList.remove('home-drop-target'));
  if (homeDraggedWidgetId !== targetWidgetId) {
    document.querySelector(`[data-home-widget="${targetWidgetId}"]`)?.classList.add('home-drop-target');
  }
}

function onHomeWidgetDragLeave(e, targetWidgetId) {
  document.querySelector(`[data-home-widget="${targetWidgetId}"]`)?.classList.remove('home-drop-target');
}

function onHomeWidgetDrop(e, targetWidgetId) {
  e?.preventDefault();
  e?.stopPropagation();
  document.querySelectorAll('.home-widget-card.home-drop-target').forEach(el => el.classList.remove('home-drop-target'));

  if (homeDraggedDockType) {
    const def = HOME_WIDGET_CATALOG.find(c => c.type === homeDraggedDockType);
    homeDraggedDockType = null;
    if (!def) return;
    const span = Math.min(homeDashboardLayout.cols || 3, def.defaultSpan || 1);
    const newW = { id: `hw_${Date.now()}_${Math.floor(Math.random() * 1000)}`, type: def.type, span };
    const toIdx = homeDashboardLayout.widgets.findIndex(w => w.id === targetWidgetId);
    if (toIdx === -1) homeDashboardLayout.widgets.push(newW);
    else homeDashboardLayout.widgets.splice(toIdx, 0, newW);
    renderHomeWidgetCatalog();
    renderHomeView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    return;
  }

  if (!homeDraggedWidgetId || homeDraggedWidgetId === targetWidgetId) return;
  const arr = homeDashboardLayout.widgets;
  const fromIdx = arr.findIndex(w => w.id === homeDraggedWidgetId);
  const toIdx = arr.findIndex(w => w.id === targetWidgetId);
  if (fromIdx === -1 || toIdx === -1) return;
  const [moved] = arr.splice(fromIdx, 1);
  arr.splice(toIdx, 0, moved);
  homeDraggedWidgetId = null;
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function onHomeCanvasDragOver(e) {
  if (homeDraggedDockType || homeDraggedWidgetId) e.preventDefault();
}

function onHomeCanvasDrop(e) {
  if (!homeDraggedDockType) return;
  e.preventDefault();
  const type = homeDraggedDockType;
  homeDraggedDockType = null;
  addHomeWidget(type);
}

function renderHomeCanvasDock() {
  const dockEl = document.getElementById('home-canvas-dock');
  const itemsEl = document.getElementById('home-dock-items');
  if (!dockEl || !itemsEl) return;
  dockEl.classList.toggle('hidden', !homeEditMode);
  if (!homeEditMode) return;

  const shortLabels = {
    'workspace-kpis': 'KPIs',
    'budget-monthly-bar': 'Budget Bar',
    'channels-budget-donut': 'Channel Share',
    'channels-leads-donut': 'Lead Share',
    'leads-pipeline-pie': 'Pipeline Pie',
    'integrations-dist-pie': 'Integrations Pie',
    'integrations-lead-pie': 'Integration Leads',
    'channels-table': 'Channels Table',
    'budget-planned-table': 'Planned Table',
    'budget-actual-table': 'Actual Table',
    'integrations-table': 'Integrations Table',
    'wishlist-table': 'Wishlist'
  };

  itemsEl.innerHTML = HOME_WIDGET_CATALOG.slice(0, 7).map(item => `
    <button
      type="button"
      draggable="true"
      ondragstart="onHomeDockDragStart(event, '${item.type}')"
      onclick="addHomeWidget('${item.type}')"
      title="Drag onto canvas or click to add ${item.title}"
      class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-[11px] font-medium text-slate-700 cursor-grab active:cursor-grabbing shrink-0 transition-colors"
    >+ ${shortLabels[item.type] || item.title}</button>
  `).join('');
}

function resetHomeDashboard() {
  homeDashboardLayout = createDefaultHomeDashboardLayout();
  renderHomeView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

let homeBudgetChartOpts = {
  mode: 'bars', // 'bars' | 'line' | 'combo' | 'cumulative'
  granularity: 'monthly', // 'monthly' | 'quarterly'
  showLeads: false,
  showTarget: false
};

function setHomeBudgetChartOpt(key, val) {
  homeBudgetChartOpts[key] = val;
  renderHomeView();
}

function toggleHomeChartOptsPopover(popId) {
  const el = document.getElementById(popId);
  if (el) el.classList.toggle('hidden');
}

const universalChartConfigs = {
  'channels-left': { metric: 'budget', view: 'donut' },
  'channels-right': { metric: 'leads', view: 'donut' },
  'budget-compare': { period: 'full', view: 'bars' },
  'budget-channel': { metric: 'planned' },
  'leads-pie': { metric: 'count' },
  'competitors-bar': { metric: 'both' },
  'traffic-trend': { period: '30d', view: 'line' },
  'channel-detail': { metric: 'spend_budget', period: '12m', view: 'area' }
};

const UNIVERSAL_CHART_SCHEMAS = {
  'channels-left': [
    { key: 'metric', label: 'Metric', options: [['budget', 'Budget Share'], ['actual', 'Actual Spend'], ['cpc', 'CPC per Channel']] },
    { key: 'view', label: 'Chart Type', options: [['donut', 'Donut'], ['bar', 'Bar']] }
  ],
  'channels-right': [
    { key: 'metric', label: 'Metric', options: [['leads', 'Lead Share'], ['value', 'Pipeline Value'], ['cpl', 'Cost per Lead']] },
    { key: 'view', label: 'Chart Type', options: [['donut', 'Donut'], ['bar', 'Bar']] }
  ],
  'budget-compare': [
    { key: 'period', label: 'Shown Period', options: [['full', 'Full Year'], ['h1', 'H1 (Jan–Jun)'], ['h2', 'H2 (Jul–Dec)'], ['quarterly', 'Quarterly']] },
    { key: 'view', label: 'Chart Type', options: [['bars', 'Bars'], ['line', 'Line'], ['cumulative', 'Cumulative']] }
  ],
  'budget-channel': [
    { key: 'metric', label: 'Metric', options: [['planned', 'Planned Budget'], ['actual', 'Actual Spend']] }
  ],
  'leads-pie': [
    { key: 'metric', label: 'Metric', options: [['count', 'Deal Count'], ['value', 'Pipeline Value (kr)']] }
  ],
  'competitors-bar': [
    { key: 'metric', label: 'Metrics', options: [['both', 'Strength & Overlap'], ['strength', 'Strength Only'], ['overlap', 'Overlap Only']] }
  ],
  'traffic-trend': [
    { key: 'period', label: 'Shown Period', options: [['7d', '7 days'], ['30d', '30 days'], ['90d', '90 days'], ['12m', '12 months']] },
    { key: 'view', label: 'Chart Type', options: [['line', 'Line'], ['bar', 'Stacked Bar']] }
  ],
  'channel-detail': [
    { key: 'metric', label: 'Metric', options: [['spend_budget', 'Spend vs Budget'], ['leads', 'Leads'], ['impressions', 'Impressions'], ['clicks', 'Clicks'], ['ctr', 'CTR (%)'], ['cpc', 'CPC'], ['cpl', 'CPL'], ['conversions', 'Conversions'], ['roas', 'ROAS (x)']] },
    { key: 'period', label: 'Shown Period', options: [['12m', 'Full Year'], ['h1', 'H1'], ['h2', 'H2'], ['q1', 'Q1'], ['q2', 'Q2'], ['q3', 'Q3'], ['q4', 'Q4']] },
    { key: 'view', label: 'Chart Type', options: [['area', 'Area'], ['line', 'Line'], ['bar', 'Bar']] }
  ]
};

let activeUniversalChartPopoverId = null;

function closeUniversalChartPopover() {
  activeUniversalChartPopoverId = null;
  document.getElementById('universal-chart-popover')?.classList.add('hidden');
}

function setUniversalChartOpt(chartId, key, val) {
  if (!universalChartConfigs[chartId]) universalChartConfigs[chartId] = {};
  universalChartConfigs[chartId][key] = val;

  if (chartId === 'channels-left' || chartId === 'channels-right') {
    if (chartId === 'channels-left' && key === 'metric') channelsLeftChartMode = val;
    if (chartId === 'channels-right' && key === 'metric') channelsRightChartMode = val;
    renderChannelsView();
  } else if (chartId === 'budget-compare' || chartId === 'budget-channel') {
    if (typeof renderBudgetView === 'function') renderBudgetView();
  } else if (chartId === 'leads-pie') {
    if (typeof renderLeadsView === 'function') renderLeadsView();
  } else if (chartId === 'competitors-bar') {
    if (typeof renderCompetitorsView === 'function') renderCompetitorsView();
  } else if (chartId === 'traffic-trend') {
    if (key === 'period' && typeof setTrafficRange === 'function') {
      setTrafficRange(val);
    } else if (typeof renderTrafficView === 'function') {
      renderTrafficView({ skipFetch: true });
    }
  } else if (chartId === 'channel-detail') {
    if (key === 'metric') chDetailChartMetric = val;
    if (key === 'period') chDetailChartPeriod = val;
    if (key === 'view') chDetailChartType = val;
    if (typeof renderChannelDetailView === 'function') renderChannelDetailView();
  }
  const pop = document.getElementById('universal-chart-popover');
  if (pop && !pop.classList.contains('hidden')) {
    renderUniversalChartPopoverContent(chartId);
  }
}

function renderUniversalChartPopoverContent(chartId) {
  const pop = document.getElementById('universal-chart-popover');
  if (!pop) return;
  const schema = UNIVERSAL_CHART_SCHEMAS[chartId] || [];
  const cfg = universalChartConfigs[chartId] || {};
  pop.innerHTML = `
    <div class="flex items-center justify-between pb-1.5 border-b border-slate-100">
      <span class="text-[11px] font-semibold text-slate-900">Chart Options</span>
      <button type="button" onclick="closeUniversalChartPopover()" class="text-[11px] text-slate-400 hover:text-slate-700">✕</button>
    </div>
    ${schema.map(group => `
      <div class="space-y-1">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">${group.label}</div>
        <div class="grid grid-cols-2 gap-1">
          ${group.options.map(([val, lbl]) => `
            <button type="button" onclick="setUniversalChartOpt('${chartId}','${group.key}','${val}')" class="px-2 py-1 rounded-md text-left text-[11px] font-medium ${cfg[group.key] === val ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}">${lbl}</button>
          `).join('')}
        </div>
      </div>
    `).join('')}
  `;
}

function openUniversalChartPopover(btnEl, chartId) {
  let pop = document.getElementById('universal-chart-popover');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'universal-chart-popover';
    pop.className = 'hidden fixed z-50 w-60 rounded-xl border border-slate-200 bg-white p-3 shadow-xl space-y-2.5 text-xs';
    pop.addEventListener('click', e => e.stopPropagation());
    document.body.appendChild(pop);
    document.addEventListener('click', () => closeUniversalChartPopover());
  }
  if (event) event.stopPropagation();
  if (activeUniversalChartPopoverId === chartId && !pop.classList.contains('hidden')) {
    closeUniversalChartPopover();
    return;
  }
  activeUniversalChartPopoverId = chartId;
  if (chartId === 'traffic-trend' && typeof activeTrafficRange !== 'undefined') {
    universalChartConfigs['traffic-trend'].period = activeTrafficRange;
  }
  renderUniversalChartPopoverContent(chartId);
  pop.classList.remove('hidden');
  const rect = btnEl.getBoundingClientRect();
  const top = Math.min(window.innerHeight - 220, rect.bottom + 6);
  const left = Math.min(window.innerWidth - 252, Math.max(12, rect.right - 240));
  pop.style.top = `${top}px`;
  pop.style.left = `${left}px`;
}

function drawHorizontalBarChart(canvasId, segments, valFormatter) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = 180;
  const height = 180;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const dark = typeof isDarkTheme === 'function' && isDarkTheme();
  const items = (segments || []).slice(0, 6);
  if (!items.length) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No data', width / 2, height / 2);
    return;
  }
  const maxVal = Math.max(1, ...items.map(s => s.value));
  const rowH = Math.min(26, (height - 16) / items.length);
  items.forEach((s, i) => {
    const y = 10 + i * rowH;
    const barW = Math.max(4, ((s.value / maxVal) * (width - 20)));
    ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(String(s.label || '').slice(0, 14), 8, y + 8);
    ctx.fillStyle = dark ? 'rgba(30,41,59,0.6)' : '#f1f5f9';
    ctx.fillRect(8, y + 11, width - 16, 7);
    ctx.fillStyle = s.color || '#0f172a';
    ctx.fillRect(8, y + 11, barW, 7);
  });
}

function drawHomeBarChart(canvasId, labels, plannedArr, actualArr, opts = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(300, Math.floor(rect.width || 560));
  const height = 210;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const mode = opts.mode || homeBudgetChartOpts.mode || 'bars';
  const gran = opts.granularity || homeBudgetChartOpts.granularity || 'monthly';
  const showLeads = opts.showLeads ?? homeBudgetChartOpts.showLeads;
  const showTarget = opts.showTarget ?? homeBudgetChartOpts.showTarget;
  const leadsArrRaw = Array.isArray(opts.leadsArr) ? opts.leadsArr : Array(labels.length).fill(0);
  const annualBudgetVal = Number(opts.annualBudget) || plannedArr.reduce((a, b) => a + b, 0);

  let xLabels = labels.slice();
  let pData = plannedArr.slice();
  let aData = actualArr.slice();
  let lData = leadsArrRaw.slice();

  if (gran === 'quarterly' && labels.length === 12) {
    xLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
    pData = [0, 1, 2, 3].map(q => plannedArr.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0));
    aData = [0, 1, 2, 3].map(q => actualArr.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0));
    lData = [0, 1, 2, 3].map(q => leadsArrRaw.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0));
  }

  if (mode === 'cumulative') {
    let cp = 0, ca = 0, cl = 0;
    pData = pData.map(v => (cp += v));
    aData = aData.map(v => (ca += v));
    lData = lData.map(v => (cl += v));
  }

  const dark = typeof isDarkTheme === 'function' && isDarkTheme();
  const padL = 48, padR = (mode === 'combo' || showLeads) ? 36 : 12, padT = 14, padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const targetPerSlot = mode === 'cumulative' ? annualBudgetVal : (annualBudgetVal / Math.max(1, xLabels.length));
  const maxVal = Math.max(1000, ...pData, ...aData, showTarget ? targetPerSlot : 0);
  const maxLeads = Math.max(1, ...lData);

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.font = '10px Inter, system-ui, sans-serif';
  ctx.fillStyle = dark ? '#94a3b8' : '#94a3b8';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const val = maxVal * (1 - i / 4);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    const lbl = val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : val >= 1000 ? `${Math.round(val / 1000)}k` : String(Math.round(val));
    ctx.fillText(lbl, padL - 6, y);
  }
  ctx.setLineDash([]);

  const n = xLabels.length;
  const slotW = plotW / Math.max(1, n);
  const barW = Math.max(5, Math.min(16, slotW * 0.28));
  const pillR = Math.min(5, barW / 2);

  if (mode === 'line' || mode === 'cumulative') {
    const drawSeriesLine = (arr, color, fillAlpha) => {
      const pts = arr.map((v, i) => ({
        x: padL + i * slotW + slotW / 2,
        y: padT + plotH - (v / maxVal) * plotH
      }));
      ctx.beginPath();
      pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      if (fillAlpha) {
        ctx.lineTo(pts[pts.length - 1].x, padT + plotH);
        ctx.lineTo(pts[0].x, padT + plotH);
        ctx.closePath();
        ctx.fillStyle = fillAlpha;
        ctx.fill();
      }
      pts.forEach(pt => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    drawSeriesLine(pData, dark ? '#64748b' : '#cbd5e1', null);
    drawSeriesLine(aData, dark ? '#60a5fa' : '#0f172a', dark ? 'rgba(96,165,250,0.12)' : 'rgba(15,23,42,0.06)');
  } else {
    for (let i = 0; i < n; i++) {
      const cx = padL + i * slotW + slotW / 2;
      const pH = (pData[i] / maxVal) * plotH;
      const aH = (aData[i] / maxVal) * plotH;

      ctx.fillStyle = dark ? 'rgba(30,41,59,0.55)' : '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(cx - barW - 2, padT, barW * 2 + 4, plotH, 6);
      ctx.fill();

      if (pH > 0) {
        ctx.fillStyle = dark ? '#475569' : '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(cx - barW - 1, padT + plotH - pH, barW, pH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      if (aH > 0) {
        ctx.fillStyle = dark ? '#60a5fa' : '#0f172a';
        ctx.beginPath();
        ctx.roundRect(cx + 1, padT + plotH - aH, barW, aH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
    }
  }

  if (showTarget && targetPerSlot > 0) {
    const ty = padT + plotH - Math.min(1, targetPerSlot / maxVal) * plotH;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(padL, ty);
    ctx.lineTo(width - padR, ty);
    ctx.stroke();
    ctx.restore();
  }

  if (mode === 'combo' || showLeads) {
    const lPts = lData.map((v, i) => ({
      x: padL + i * slotW + slotW / 2,
      y: padT + plotH - (v / maxLeads) * plotH
    }));
    ctx.beginPath();
    lPts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 2;
    ctx.stroke();
    lPts.forEach(pt => {
      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#7c3aed';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(maxLeads), width - padR + 6, padT + 4);
    ctx.fillText('0', width - padR + 6, padT + plotH);
  }

  for (let i = 0; i < n; i++) {
    const cx = padL + i * slotW + slotW / 2;
    ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(xLabels[i], cx, padT + plotH + 6);
  }

  // Interactive hover tooltip
  let tip = canvas.parentElement?.querySelector('.home-chart-tip');
  if (!tip && canvas.parentElement) {
    canvas.parentElement.style.position = 'relative';
    tip = document.createElement('div');
    tip.className = 'home-chart-tip hidden pointer-events-none absolute z-20 px-2.5 py-1.5 rounded-lg bg-slate-900/95 text-white text-[11px] shadow-lg tabular-nums';
    canvas.parentElement.appendChild(tip);
  }
  canvas.onmousemove = (ev) => {
    if (!tip) return;
    const r = canvas.getBoundingClientRect();
    const mx = ev.clientX - r.left;
    const idx = Math.floor((mx - padL) / slotW);
    if (idx < 0 || idx >= n) {
      tip.classList.add('hidden');
      return;
    }
    const pv = Math.round(pData[idx] || 0);
    const av = Math.round(aData[idx] || 0);
    const lv = lData[idx] || 0;
    tip.classList.remove('hidden');
    tip.style.left = `${Math.min(width - 150, Math.max(8, mx + 10))}px`;
    tip.style.top = '36px';
    tip.innerHTML = `<div class="font-semibold mb-0.5">${xLabels[idx]}</div><div>Planned: ${pv.toLocaleString('en-US')} kr</div><div>Actual: ${av.toLocaleString('en-US')} kr</div>${(mode === 'combo' || showLeads) ? `<div class="text-violet-300">Leads: ${lv}</div>` : ''}`;
  };
  canvas.onmouseleave = () => tip?.classList.add('hidden');
}

let homeAiBriefCache = null;
let homeAiBriefBusy = false;

function escHomeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getHome14dSnapshot() {
  const now = Date.now();
  const cutoff = now - 14 * 86400000;
  const leads = Array.isArray(leadEntries) ? leadEntries.filter(l => !l.spam) : [];
  const leads14d = leads.filter(l => {
    const t = l.createdAt ? new Date(l.createdAt).getTime() : 0;
    return t >= cutoff;
  });
  const leads14dValue = leads14d.reduce((a, l) => a + (Number(l.value) || 0), 0);
  const totalPipelineVal = leads.reduce((a, l) => a + (Number(l.value) || 0), 0);
  const highQuality14d = leads14d.filter(l => String(l.quality || '').toLowerCase() === 'high').length;
  const unenrichedLeads = leads.filter(l => !l.summary || !l.country || !l.quality);

  const domainKey = activeTrafficDomain || (Array.isArray(trafficDomains) && trafficDomains[0]) || Object.keys(trafficDataByDomain || {})[0] || Object.keys(trafficLiveCache || {})[0] || '';
  const activeTraffic = (domainKey && (trafficLiveCache?.[domainKey] || trafficDataByDomain?.[domainKey])) || null;
  const trafficVisits = Number(activeTraffic?.totalVisits) || 0;
  const trafficUnique = Number(activeTraffic?.uniqueVisitors) || 0;
  const trafficBounce = Number(activeTraffic?.bounceRate) || 0;
  const rageClicks = Number(activeTraffic?.behavior?.rageClicks) || 0;
  const deadClicks = Number(activeTraffic?.behavior?.deadClicks) || 0;
  const avgScroll = Number(activeTraffic?.behavior?.avgScrollDepth) || 0;

  const intentList = Array.isArray(buyerIntentAccounts) ? buyerIntentAccounts : [];
  const intent14d = intentList.filter(a => {
    const t = new Date(a.lastSeenAt || a.updatedAt || a.createdAt || 0).getTime();
    return !t || t >= cutoff;
  });
  const highIntent14d = intent14d.filter(a => Number(a.score) >= 70 || String(a.intent || '').toLowerCase() === 'high');
  const topIntent = [...intent14d].sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0))[0] || null;

  const yearObj = budgetData[budgetYear] || {};
  const metricsObj = (typeof reportsMetricsByYear === 'object' && reportsMetricsByYear[budgetYear]) ? reportsMetricsByYear[budgetYear] : {};
  let totalPlanned = 0;
  let totalActual = 0;
  let totalClicks = 0;
  let totalImpressions = 0;
  let totalConversions = 0;
  const manualCtrs = [];
  const manualCpcs = [];
  const channelStats = [];

  (channelsList || []).forEach(ch => {
    const bRow = yearObj[ch.name];
    const mRow = metricsObj[ch.name];
    const planned = bRow ? bRow.planned.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
    const actual = bRow ? bRow.actual.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
    const clicks = mRow && Array.isArray(mRow.clicks) ? mRow.clicks.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
    const impressions = mRow && Array.isArray(mRow.impressions) ? mRow.impressions.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
    const conversions = mRow && Array.isArray(mRow.conversions) ? mRow.conversions.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
    const chLeads = Math.max(
      leads.filter(l => String(l.channel || '').toLowerCase() === ch.name.toLowerCase()).length,
      mRow && Array.isArray(mRow.leads) ? mRow.leads.reduce((a, b) => a + (Number(b) || 0), 0) : 0
    );
    if (mRow && Array.isArray(mRow.ctr)) mRow.ctr.forEach(v => { if (Number(v) > 0) manualCtrs.push(Number(v)); });
    if (mRow && Array.isArray(mRow.cpc)) mRow.cpc.forEach(v => { if (Number(v) > 0) manualCpcs.push(Number(v)); });
    totalPlanned += planned;
    totalActual += actual;
    totalClicks += clicks;
    totalImpressions += impressions;
    totalConversions += conversions;
    channelStats.push({
      name: ch.name,
      actual,
      planned,
      clicks,
      impressions,
      conversions,
      leads: chLeads,
      cpl: chLeads > 0 && actual > 0 ? Math.round(actual / chLeads) : 0
    });
  });

  const avgCtr = totalImpressions > 0
    ? Number(((totalClicks / totalImpressions) * 100).toFixed(2))
    : (manualCtrs.length ? Number((manualCtrs.reduce((a, b) => a + b, 0) / manualCtrs.length).toFixed(2)) : 0);
  const avgCpc = totalClicks > 0 && totalActual > 0
    ? Number((totalActual / totalClicks).toFixed(2))
    : (manualCpcs.length ? Number((manualCpcs.reduce((a, b) => a + b, 0) / manualCpcs.length).toFixed(2)) : 0);

  let seoSnapshot = null;
  try {
    const rawAudit = localStorage.getItem('modu_seo_audit_latest') || localStorage.getItem('modu_last_seo_audit');
    if (rawAudit) seoSnapshot = JSON.parse(rawAudit);
  } catch {}

  const comps = Array.isArray(competitorsList) ? competitorsList : [];
  const aeoRecs = Array.isArray(aeoRecommendations) ? aeoRecommendations : [];
  const aeoEntries = Array.isArray(aeoSeoEntries) ? aeoSeoEntries : [];

  return {
    leads14d,
    leads14dValue,
    totalLeads: leads.length,
    totalPipelineVal,
    highQuality14d,
    unenrichedLeads,
    domainKey,
    activeTraffic,
    trafficVisits,
    trafficUnique,
    trafficBounce,
    rageClicks,
    deadClicks,
    avgScroll,
    intent14d,
    highIntent14d,
    topIntent,
    totalPlanned,
    totalActual,
    totalClicks,
    totalImpressions,
    totalConversions,
    avgCtr,
    avgCpc,
    channelStats,
    seoSnapshot,
    comps,
    aeoRecs,
    aeoEntries
  };
}

async function generateHomeAiBrief() {
  if (homeAiBriefBusy) return;
  homeAiBriefBusy = true;
  const btn = document.getElementById('home-ai-brief-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span class="animate-spin inline-block">✦</span><span>Generating...</span>';
  }
  const snap = getHome14dSnapshot();
  const context = {
    workspace: workspaceSettings?.name || 'Workspace',
    website: workspaceSettings?.website || snap.domainKey || '',
    past14Days: {
      newLeads: snap.leads14d.length,
      pipelineAdded: snap.leads14dValue,
      trafficVisits: snap.trafficVisits,
      uniqueVisitors: snap.trafficUnique,
      bounceRate: snap.trafficBounce,
      buyerIntentBusinesses: snap.intent14d.length,
      highIntentBusinesses: snap.highIntent14d.length,
      topIntentCompany: snap.topIntent?.name || snap.topIntent?.company || '',
      channelSpend: snap.totalActual,
      clicks: snap.totalClicks,
      avgCtr: snap.avgCtr,
      avgCpc: snap.avgCpc
    },
    competitors: snap.comps.slice(0, 8).map(c => ({
      name: c.name,
      website: c.website || c.url || '',
      summary: c.summary || c.description || ''
    })),
    topChannels: snap.channelStats.slice(0, 6),
    aeoRecommendations: snap.aeoRecs.slice(0, 5),
    uxErrors: { rageClicks: snap.rageClicks, deadClicks: snap.deadClicks },
    unenrichedLeadsCount: snap.unenrichedLeads.length
  };

  try {
    const r = await fetch('/api/gemini-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'home_brief',
        context,
        geminiApiKey: typeof getGeminiChatApiKey === 'function' ? getGeminiChatApiKey() : ''
      })
    });
    const data = await r.json();
    if (!r.ok || !data.ok) {
      if (typeof showToast === 'function') showToast(data?.error || 'Add your Gemini API key in Settings → APIs & Keys', 'error');
    } else {
      homeAiBriefCache = {
        contentSuggestions: Array.isArray(data.contentSuggestions) ? data.contentSuggestions : [],
        insights: Array.isArray(data.insights) ? data.insights : [],
        generatedAt: new Date().toISOString()
      };
      renderHome14DayBrief();
      if (typeof showToast === 'function') showToast('AI brief updated from workspace data', 'success');
    }
  } catch (err) {
    if (typeof showToast === 'function') showToast(err?.message || 'Failed to generate AI brief', 'error');
  } finally {
    homeAiBriefBusy = false;
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<span class="text-indigo-600">✦</span><span>Refresh with Gemini</span>';
    }
  }
}

function renderHome14DayBrief() {
  const el = document.getElementById('home-14d-brief');
  if (!el) return;
  const s = getHome14dSnapshot();

  // Build deterministic content suggestions from competitors & market if no AI brief cached yet
  const autoContent = [];
  const brand = workspaceSettings?.name || 'Your product';
  s.comps.slice(0, 2).forEach(c => {
    autoContent.push({
      title: `${brand} vs ${c.name}: 2026 Feature & Pricing Comparison`,
      format: 'Comparison',
      angle: `Competitor gap · ${c.name}`,
      reason: c.summary
        ? `Target buyers researching ${c.name} (${String(c.summary).slice(0, 80)}...) with a clear side-by-side breakdown.`
        : `Capture high-intent searchers comparing ${c.name} alternatives.`
    });
  });
  if (s.topIntent) {
    const pages = Array.isArray(s.topIntent.topPages) && s.topIntent.topPages.length ? s.topIntent.topPages[0] : '/pricing';
    autoContent.push({
      title: `ROI Case Study & Buyer Guide for ${s.topIntent.industry || s.topIntent.country || 'High-Intent'} Teams`,
      format: 'Case Study',
      angle: `Market intent · ${s.topIntent.name || s.topIntent.company || 'Active visitor'}`,
      reason: `Businesses are actively visiting ${pages}; publish proof and ROI benchmarks to convert them.`
    });
  }
  if (s.aeoRecs.length) {
    autoContent.push({
      title: String(s.aeoRecs[0].title || s.aeoRecs[0].topic || 'Answer-Engine Optimization FAQ Hub'),
      format: 'Guide',
      angle: 'AEO & AI Search Visibility',
      reason: 'Structured Q&A content increases brand citations in ChatGPT, Perplexity, and Gemini.'
    });
  }
  if (autoContent.length < 3) {
    autoContent.push({
      title: `How ${brand} Solves Top Workflow Bottlenecks in 2026`,
      format: 'LinkedIn Post',
      angle: 'Market demand & organic reach',
      reason: s.comps.length
        ? `Stand out from ${s.comps.map(c => c.name).slice(0, 2).join(' & ')} with concrete customer outcomes.`
        : 'Add competitors in Competitors to unlock tailored comparison & differentiation ideas.'
    });
  }
  const contentList = (homeAiBriefCache?.contentSuggestions?.length ? homeAiBriefCache.contentSuggestions : autoContent).slice(0, 4);

  // Build Errors to Fix list
  const errors = [];
  if (s.rageClicks > 0 || s.deadClicks > 0) {
    errors.push({
      severity: 'critical',
      title: `${s.rageClicks} rage click${s.rageClicks === 1 ? '' : 's'} & ${s.deadClicks} dead click${s.deadClicks === 1 ? '' : 's'} detected`,
      desc: 'Visitors are clicking unresponsive UI elements on your site.',
      actionLabel: 'Inspect Clarity',
      onclick: "openApp('clarity')"
    });
  }
  if (s.seoSnapshot?.seo_comparison?.[0]) {
    const prim = s.seoSnapshot.seo_comparison[0];
    if (prim.onPage?.isLikelyCSR) {
      errors.push({
        severity: 'critical',
        title: `Client-side rendering detected on ${prim.domain || 'your site'}`,
        desc: 'AI crawlers and search bots may miss page content without SSR/prerendering.',
        actionLabel: 'Open SEO Audit',
        onclick: "openApp('seo-audit')"
      });
    }
    if (!prim.sitemap?.found) {
      errors.push({
        severity: 'warning',
        title: 'Missing or unreachable XML sitemap',
        desc: 'Add /sitemap.xml so search engines & AI bots index all pages.',
        actionLabel: 'Open SEO Audit',
        onclick: "openApp('seo-audit')"
      });
    }
  } else {
    errors.push({
      severity: 'info',
      title: 'No recent SEO & AEO technical audit',
      desc: 'Run a live audit to catch broken meta tags, CSR issues, and blocked AI bots.',
      actionLabel: 'Run SEO Audit',
      onclick: "openApp('seo-audit')"
    });
  }
  if (s.unenrichedLeads.length > 0) {
    errors.push({
      severity: 'warning',
      title: `${s.unenrichedLeads.length} lead${s.unenrichedLeads.length === 1 ? '' : 's'} missing country, quality, or summary`,
      desc: 'Enrich leads with Gemini so your pipeline scoring stays accurate.',
      actionLabel: 'Open Leads',
      onclick: "openApp('leads')"
    });
  }
  const unsyncedApis = (workspaceApis || []).filter(a => a.enabled !== false && a.key && !a.lastSyncedAt);
  if (unsyncedApis.length > 0) {
    errors.push({
      severity: 'warning',
      title: `${unsyncedApis.length} connected API${unsyncedApis.length === 1 ? '' : 's'} not synced yet`,
      desc: `${unsyncedApis.map(a => a.name).slice(0, 2).join(', ')} waiting for initial sync.`,
      actionLabel: 'Sync in Settings',
      onclick: "openSection('settings')"
    });
  }
  if (s.comps.length === 0) {
    errors.push({
      severity: 'info',
      title: 'No competitors tracked yet',
      desc: 'Add competitors to get market-gap content ideas and positioning alerts.',
      actionLabel: 'Add Competitors',
      onclick: "openApp('competitors')"
    });
  }

  // Other insights
  const topChannel = [...s.channelStats].sort((a, b) => (b.conversions + b.leads) - (a.conversions + a.leads) || b.clicks - a.clicks)[0] || null;
  const topLead = [...(leadEntries || [])].sort((a, b) => (Number(b.value) || 0) - (Number(a.value) || 0))[0] || null;
  const aiTrafficVisits = Number(s.activeTraffic?.channels?.ai) || 0;
  const defaultInsights = [
    topChannel
      ? `${topChannel.name} leads channel volume with ${topChannel.leads} leads and ${topChannel.clicks.toLocaleString()} clicks${topChannel.cpl > 0 ? ` (CPL ${topChannel.cpl.toLocaleString()} ${currency})` : ''}.`
      : 'Connect Meta Ads, Google Ads, or enter monthly metrics to surface top-performing channels.',
    s.topIntent
      ? `High-intent account: ${s.topIntent.name || s.topIntent.company} (score ${s.topIntent.score || '—'}) — prioritize outreach.`
      : (topLead ? `Largest open deal: ${topLead.company} (${Math.round(Number(topLead.value) || 0).toLocaleString()} ${currency}).` : 'Add leads or enable Buyer Intent tracking to surface hot accounts.'),
    aiTrafficVisits > 0
      ? `${aiTrafficVisits.toLocaleString()} visits came from AI search engines — optimize comparison & FAQ pages.`
      : `Budget pacing: ${s.totalPlanned > 0 ? Math.round((s.totalActual / s.totalPlanned) * 100) : 0}% of ${budgetYear} planned spend used (${Math.round(s.totalActual).toLocaleString()} ${currency}).`
  ];
  const insightsList = (homeAiBriefCache?.insights?.length ? homeAiBriefCache.insights : defaultInsights).slice(0, 3);

  const sevBadge = (sev) => {
    if (sev === 'critical') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (sev === 'warning') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-slate-100 text-slate-600 border-slate-200';
  };

  el.innerHTML = `
    <!-- Past 14 Days KPI Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div onclick="openApp('leads')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between text-[11px] font-medium text-slate-500">
          <span>New Leads (14d)</span>
          <span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[10px] font-semibold">${s.highQuality14d} high</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1.5">${s.leads14d.length}</div>
        <div class="text-[11px] text-slate-500 mt-1 tabular-nums">${Math.round(s.leads14dValue).toLocaleString()} ${escHomeHtml(currency)} added · ${s.totalLeads} total</div>
      </div>

      <div onclick="openApp('traffic')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between text-[11px] font-medium text-slate-500">
          <span>Traffic &amp; UX (14d)</span>
          <span class="px-2 py-0.5 rounded-full ${s.trafficBounce >= 70 ? 'bg-rose-50 text-rose-700' : (s.trafficBounce >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700')} text-[10px] font-semibold">${s.trafficBounce ? `${s.trafficBounce}% bounce` : 'Live'}</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1.5">${s.trafficVisits.toLocaleString()}</div>
        <div class="text-[11px] text-slate-500 mt-1 tabular-nums">${s.trafficUnique.toLocaleString()} unique · ${s.avgScroll ? `${s.avgScroll}% scroll` : (s.domainKey || 'Connect site')}</div>
      </div>

      <div onclick="openApp('intent')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between text-[11px] font-medium text-slate-500">
          <span>Buyer Intent (14d)</span>
          <span class="px-2 py-0.5 rounded-full ${s.highIntent14d.length > 0 ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-600'} text-[10px] font-semibold">${s.highIntent14d.length > 0 ? `${s.highIntent14d.length} hot` : '14d'}</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1.5">${s.intent14d.length}</div>
        <div class="text-[11px] text-slate-500 mt-1 truncate">${s.topIntent ? `Top: ${escHomeHtml(s.topIntent.name || s.topIntent.company || '')}` : 'Businesses visiting site'}</div>
      </div>

      <div onclick="openApp('channels')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between text-[11px] font-medium text-slate-500">
          <span>Ad Spend &amp; Efficiency</span>
          <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold">${s.avgCtr}% CTR</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1.5">${Math.round(s.totalActual).toLocaleString()} <span class="text-sm font-semibold text-slate-500">${escHomeHtml(currency)}</span></div>
        <div class="text-[11px] text-slate-500 mt-1 tabular-nums">${s.totalClicks.toLocaleString()} clicks · ${s.avgCpc > 0 ? `CPC ${s.avgCpc} ${escHomeHtml(currency)}` : `${s.totalConversions} conv.`}</div>
      </div>
    </div>

    <!-- Content Suggestions + Errors to Fix -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-sm font-semibold text-slate-900">Content to Make Next</h2>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${homeAiBriefCache ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-600'}">${homeAiBriefCache ? '✦ Gemini Brief' : 'Competitors & Market'}</span>
            </div>
            <p class="text-[11px] text-slate-500 mt-0.5">Topics prioritized from tracked competitors, buyer intent, and AEO gaps.</p>
          </div>
          <button id="home-ai-brief-btn" type="button" onclick="generateHomeAiBrief()" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 inline-flex items-center gap-1 transition-colors"><span class="text-indigo-600">✦</span><span>Refresh with Gemini</span></button>
        </div>
        <div class="space-y-2.5">
          ${contentList.map(item => `
            <div class="rounded-xl border border-slate-200/75 bg-[#fbfcfd] p-3 hover:border-slate-300 transition-colors">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-semibold text-slate-900">${escHomeHtml(item.title)}</span>
                <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-medium text-slate-700 shrink-0">${escHomeHtml(item.format || 'Guide')}</span>
              </div>
              <div class="text-[11px] font-medium text-indigo-600 mt-0.5">${escHomeHtml(item.angle || '')}</div>
              <p class="text-[11px] text-slate-500 mt-1 leading-relaxed">${escHomeHtml(item.reason || '')}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-3.5">
        <div class="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Errors &amp; Fixes</h2>
            <p class="text-[11px] text-slate-500 mt-0.5">UX friction, SEO gaps, and workspace data issues.</p>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${errors.some(e => e.severity === 'critical') ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-600'}">${errors.length} item${errors.length === 1 ? '' : 's'}</span>
        </div>
        ${errors.length ? `
          <div class="space-y-2.5">
            ${errors.slice(0, 5).map(err => `
              <div class="rounded-xl border border-slate-200/75 bg-[#fbfcfd] p-3 flex items-start justify-between gap-3">
                <div class="min-w-0 space-y-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-1.5 py-0.5 rounded border text-[9px] font-semibold uppercase shrink-0 ${sevBadge(err.severity)}">${err.severity}</span>
                    <span class="text-xs font-semibold text-slate-900 leading-snug">${escHomeHtml(err.title)}</span>
                  </div>
                  <p class="text-[11px] text-slate-500 leading-relaxed">${escHomeHtml(err.desc)}</p>
                </div>
                <button type="button" onclick="${err.onclick}" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 shrink-0">${escHomeHtml(err.actionLabel)}</button>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 text-xs text-emerald-800 font-medium">
            ✓ Everything looks healthy — no critical UX, SEO, or data errors detected.
          </div>
        `}
      </div>
    </div>

    <!-- Other Insights -->
    <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-3">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <h2 class="text-sm font-semibold text-slate-900">Other Insights</h2>
        <span class="text-[11px] text-slate-400">Live workspace signals</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        ${insightsList.map((txt, idx) => `
          <div class="rounded-xl border border-slate-200/70 bg-[#fbfcfd] p-3 text-xs text-slate-700 leading-relaxed flex items-start gap-2">
            <span class="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
            <span>${escHomeHtml(txt)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderHomeOverview() {
  const yrSel = document.getElementById('home-year-select');
  if (yrSel) yrSel.value = budgetYear;

  const root = document.getElementById('home-overview-root');
  if (!root) return;

  const dom = (typeof activeTrafficDomain !== 'undefined' && activeTrafficDomain)
    ? activeTrafficDomain
    : (workspaceSettings?.website || 'bxlogistics.no');
  const trafficCacheKey = `${dom}|30d`;
  const trafficRec = (typeof trafficLiveCache === 'object' && trafficLiveCache) ? trafficLiveCache[trafficCacheKey] : null;
  if (!trafficRec && typeof fetchTrafficForActiveDomain === 'function' && !window.__homeTrafficTriggered) {
    window.__homeTrafficTriggered = true;
    setTimeout(() => {
      try { fetchTrafficForActiveDomain(); } catch {}
    }, 50);
  }

  const yearObj = budgetData[budgetYear] || {};
  const chNames = Object.keys(yearObj);
  let totalPlanned = 0;
  let totalActual = 0;
  const channelRows = [];
  chNames.forEach(ch => {
    const row = yearObj[ch];
    let chPlan = 0;
    let chAct = 0;
    for (let m = 0; m < 12; m++) {
      chPlan += Number(row?.planned?.[m]) || 0;
      chAct += Number(row?.actual?.[m]) || 0;
    }
    totalPlanned += chPlan;
    totalActual += chAct;
    const meta = (channelsList || []).find(c => String(c.name || '').toLowerCase() === String(ch).toLowerCase());
    channelRows.push({
      name: ch,
      color: meta?.color || '#64748b',
      planned: chPlan,
      actual: chAct
    });
  });

  const annualBudget = budgetTotalByYear[budgetYear] || totalPlanned || 0;
  const remainingBudget = Math.max(0, Math.round(annualBudget - totalActual));
  const utilPct = annualBudget > 0 ? Math.round((totalActual / annualBudget) * 100) : 0;

  const activeLeads = (leadEntries || []).filter(l => !l.spam);
  const spamLeadsCount = (leadEntries || []).filter(l => l.spam).length;
  const totalPipelineVal = activeLeads.reduce((a, l) => a + (Number(l.value) || 0), 0);
  const wonLeads = activeLeads.filter(l => /won/i.test(String(l.stageId || '') + ' ' + String((leadStages.find(s => s.id === l.stageId)?.name) || '')));

  const kwList = typeof seoKeywordCatcher !== 'undefined' && Array.isArray(seoKeywordCatcher) ? seoKeywordCatcher : [];
  const kwYes = kwList.filter(k => (typeof getKwcStatus === 'function' ? getKwcStatus(k) === 'yes' : k.hasContent)).length;
  const kwUpdate = kwList.filter(k => (typeof getKwcStatus === 'function' ? getKwcStatus(k) === 'needs_update' : false)).length;
  const kwNo = kwList.length - kwYes - kwUpdate;

  const compCount = Array.isArray(competitorsList) ? competitorsList.length : 0;
  const aiPaused = typeof isAiUsagePaused === 'function' ? isAiUsagePaused() : false;
  const aiCalls = typeof getAiUsageLogs === 'function' ? getAiUsageLogs().filter(l => l.status !== 'blocked').length : 0;

  const curLabel = typeof currency !== 'undefined' && currency ? currency : 'NOK';
  const fmtMoney = (n) => `${Math.round(n || 0).toLocaleString('en-US')} ${curLabel}`;
  const visitsVal = trafficRec ? Number(trafficRec.totalVisits || 0).toLocaleString('en-US') : '—';
  const uniqueVal = trafficRec ? `${Number(trafficRec.uniqueVisitors || 0).toLocaleString('en-US')} unique` : `Fetching ${escHomeHtml(dom)}...`;

  root.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div onclick="openApp('traffic')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-500">Traffic (30d)</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${trafficRec?.hasEvents ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">${trafficRec?.hasEvents ? 'Live' : 'Tracker'}</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-2">${visitsVal}</div>
        <div class="text-[11px] text-slate-400 mt-1 truncate">${uniqueVal} · ${escHomeHtml(dom)}</div>
      </div>

      <div onclick="openApp('budget')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-500">Spend (${budgetYear})</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 tabular-nums">${utilPct}% used</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-2">${fmtMoney(totalActual)}</div>
        <div class="text-[11px] text-slate-400 mt-1">${fmtMoney(remainingBudget)} remaining</div>
      </div>

      <div onclick="openApp('leads')" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-500">Active Leads</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 tabular-nums">${wonLeads.length} won</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-2">${activeLeads.length}</div>
        <div class="text-[11px] text-slate-400 mt-1">${fmtMoney(totalPipelineVal)} pipeline</div>
      </div>

      <div onclick="openApp('seo-audit'); if (typeof switchSeoTab === 'function') switchSeoTab('catcher');" class="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow hover:border-slate-300 transition-colors">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-500">Tracked Keywords</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 tabular-nums">${kwYes} covered</span>
        </div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-2">${kwList.length}</div>
        <div class="text-[11px] text-slate-400 mt-1">${kwUpdate} needs update · ${kwNo} missing</div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div class="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white card-shadow overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Channels &amp; Spend (${budgetYear})</h2>
            <p class="text-[11px] text-slate-500 mt-0.5">Planned vs actual spend across active marketing channels</p>
          </div>
          <button type="button" onclick="openApp('channels')" class="text-xs font-medium text-slate-600 hover:text-slate-900">Open Channels →</button>
        </div>
        ${channelRows.length ? `
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-[#fbfcfd] border-b border-slate-200/80 text-[11px] text-slate-500">
                  <th class="py-2.5 px-5 font-medium">Channel</th>
                  <th class="py-2.5 px-4 font-medium text-right">Planned</th>
                  <th class="py-2.5 px-4 font-medium text-right">Actual</th>
                  <th class="py-2.5 px-5 font-medium text-right">Leads</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${channelRows.sort((a, b) => b.actual - a.actual || b.planned - a.planned).slice(0, 8).map(c => {
                  const chLeads = activeLeads.filter(l => String(l.channel || '').toLowerCase() === String(c.name).toLowerCase()).length;
                  return `
                    <tr onclick="openApp('channels')" class="hover:bg-slate-50/80 cursor-pointer transition-colors">
                      <td class="py-3 px-5 font-medium text-slate-900">
                        <span class="inline-flex items-center gap-2">
                          <span class="w-2 h-2 rounded-full shrink-0" style="background:${c.color};"></span>
                          <span>${escHomeHtml(c.name)}</span>
                        </span>
                      </td>
                      <td class="py-3 px-4 text-right text-slate-500 tabular-nums">${fmtMoney(c.planned)}</td>
                      <td class="py-3 px-4 text-right font-semibold text-slate-900 tabular-nums">${fmtMoney(c.actual)}</td>
                      <td class="py-3 px-5 text-right text-slate-600 tabular-nums">${chLeads}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : `<div class="p-8 text-center text-xs text-slate-400">No channel budgets configured for ${budgetYear}.</div>`}
      </div>

      <div class="rounded-2xl border border-slate-200/80 bg-white card-shadow overflow-hidden flex flex-col">
        <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Workspace Pulse</h2>
            <p class="text-[11px] text-slate-500 mt-0.5">Quick jump across modules</p>
          </div>
          <button type="button" onclick="openHub()" class="text-xs font-medium text-slate-600 hover:text-slate-900">All Apps →</button>
        </div>
        <div class="divide-y divide-slate-100 text-xs flex-1">
          <button type="button" onclick="openApp('traffic')" class="w-full px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80 text-left transition-colors">
            <div>
              <div class="font-medium text-slate-900">Website Traffic</div>
              <div class="text-[11px] text-slate-500">${escHomeHtml(dom)}</div>
            </div>
            <span class="font-semibold text-slate-900 tabular-nums">${visitsVal}</span>
          </button>
          <button type="button" onclick="openApp('leads')" class="w-full px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80 text-left transition-colors">
            <div>
              <div class="font-medium text-slate-900">Leads &amp; Pipeline</div>
              <div class="text-[11px] text-slate-500">${spamLeadsCount} filtered as spam</div>
            </div>
            <span class="font-semibold text-slate-900 tabular-nums">${activeLeads.length} active</span>
          </button>
          <button type="button" onclick="openApp('competitors')" class="w-full px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80 text-left transition-colors">
            <div>
              <div class="font-medium text-slate-900">Competitors</div>
              <div class="text-[11px] text-slate-500">Tracked market rivals</div>
            </div>
            <span class="font-semibold text-slate-900 tabular-nums">${compCount}</span>
          </button>
          <button type="button" onclick="openApp('seo-audit'); if (typeof switchSeoTab === 'function') switchSeoTab('catcher');" class="w-full px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80 text-left transition-colors">
            <div>
              <div class="font-medium text-slate-900">Keyword Catcher</div>
              <div class="text-[11px] text-slate-500">${kwNo} missing · ${kwUpdate} needs update</div>
            </div>
            <span class="font-semibold text-slate-900 tabular-nums">${kwList.length}</span>
          </button>
          <button type="button" onclick="openSection('settings', 'ai-usage')" class="w-full px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80 text-left transition-colors">
            <div>
              <div class="font-medium text-slate-900">AI Usage</div>
              <div class="text-[11px] text-slate-500">${aiCalls} recorded request${aiCalls === 1 ? '' : 's'}</div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${aiPaused ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${aiPaused ? 'Paused' : 'Active'}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderHomeView() {
  renderHomeOverview();
  return;
  renderHome14DayBrief();
  const cols = Number(homeDashboardLayout.cols) === 2 ? 2 : 3;
  const colSel = document.getElementById('home-grid-cols');
  if (colSel) colSel.value = String(cols);
  const yrSel = document.getElementById('home-year-select');
  if (yrSel) yrSel.value = budgetYear;

  const gridEl = document.getElementById('home-widgets-grid');
  const emptyEl = document.getElementById('home-empty-state');
  if (!gridEl || !emptyEl) return;

  gridEl.className = `${cols === 2 ? 'grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch' : 'grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch'} ${homeEditMode ? 'home-canvas-grid' : ''}`;
  renderHomeCanvasDock();

  const widgets = homeDashboardLayout.widgets || [];
  if (widgets.length === 0) {
    emptyEl.classList.remove('hidden');
    gridEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  gridEl.classList.remove('hidden');

  const yearObj = budgetData[budgetYear] || {};
  const chNames = Object.keys(yearObj);
  let totalPlanned = 0;
  let totalActual = 0;
  const monthlyPlanned = Array(12).fill(0);
  const monthlyActual = Array(12).fill(0);
  chNames.forEach(ch => {
    const row = yearObj[ch];
    for (let m = 0; m < 12; m++) {
      totalPlanned += row.planned[m] || 0;
      totalActual += row.actual[m] || 0;
      monthlyPlanned[m] += row.planned[m] || 0;
      monthlyActual[m] += row.actual[m] || 0;
    }
  });
  const activeLeadsHome = (leadEntries || []).filter(l => !l.spam);
  const monthlyLeads = Array(12).fill(0);
  activeLeadsHome.forEach(l => {
    const dt = l.createdAt ? new Date(l.createdAt) : null;
    if (dt && !isNaN(dt.getTime()) && String(dt.getFullYear()) === String(budgetYear)) {
      monthlyLeads[dt.getMonth()] += 1;
    }
  });
  const annualBudget = budgetTotalByYear[budgetYear] || totalPlanned || 0;
  const totalLeads = activeLeadsHome.length;
  const totalPipelineVal = activeLeadsHome.reduce((a, l) => a + (l.value || 0), 0);
  const wonLeads = activeLeadsHome.filter(l => /won/i.test(String(l.stageId || '') + ' ' + String((leadStages.find(s => s.id === l.stageId)?.name) || '')));
  const wonVal = wonLeads.reduce((a, l) => a + (l.value || 0), 0);
  const avgCpl = totalLeads > 0 && totalActual > 0 ? Math.round(totalActual / totalLeads) : 0;
  const remainingBudget = Math.max(0, Math.round(annualBudget - totalActual));
  const roiPct = totalActual > 0 ? Math.round(((totalPipelineVal - totalActual) / totalActual) * 100) : 0;

  const spanClsMap = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: cols === 2 ? 'lg:col-span-2' : 'lg:col-span-3' };
  const heightClsMap = { compact: 'min-h-[210px]', medium: 'min-h-[310px]', tall: 'min-h-[430px]' };
  const postRenderTasks = [];

  gridEl.innerHTML = widgets.map((w, idx) => {
    const span = Math.min(cols, Math.max(1, w.span || 1));
    const spanCls = spanClsMap[span] || 'lg:col-span-1';
    const heightCls = heightClsMap[w.height] || '';
    const rawDef = HOME_WIDGET_CATALOG.find(c => c.type === w.type) || { title: w.type, desc: '' };
    const def = { ...rawDef, title: w.customTitle || rawDef.title };
    const canvasId = `home-cv-${w.id}`;

    const editBarHtml = homeEditMode ? `
      <div class="home-floating-toolbar absolute -top-3 right-3 z-30 flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900 text-white shadow-lg text-[10px] opacity-90 group-hover:opacity-100 transition-opacity">
        <span class="cursor-grab px-1 text-slate-300" title="Drag to reorder">⋮⋮</span>
        <span class="px-1 font-semibold tabular-nums text-slate-200">${span}×${w.height === 'tall' ? 'L' : w.height === 'medium' ? 'M' : w.height === 'compact' ? 'S' : 'Auto'}</span>
        <button type="button" onclick="renameHomeWidget('${w.id}')" title="Rename widget" class="w-5 h-5 rounded-full hover:bg-slate-700 flex items-center justify-center">✎</button>
        <button type="button" onclick="duplicateHomeWidget('${w.id}')" title="Duplicate widget" class="w-5 h-5 rounded-full hover:bg-slate-700 flex items-center justify-center">⧉</button>
        <button type="button" onclick="removeHomeWidget('${w.id}')" title="Remove widget" class="w-5 h-5 rounded-full hover:bg-rose-600 flex items-center justify-center">✕</button>
      </div>
      <div onmousedown="startHomeWidgetResize(event, '${w.id}')" title="Drag corner to resize width &amp; height" class="home-resize-handle">
        <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L5 11M11 9L9 11"/></svg>
      </div>
    ` : '';

    let bodyHtml = '';
    if (w.type === 'workspace-kpis') {
      const utilPct = annualBudget > 0 ? Math.round((totalActual / annualBudget) * 100) : 0;
      bodyHtml = `
        <div class="${homeEditMode ? 'p-4' : ''} grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div onclick="openApp('budget')" class="cursor-pointer rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-medium text-slate-500">Total Budget</div>
              <div class="text-2xl font-bold text-slate-900 tabular-nums tracking-tight mt-1.5">${Math.round(annualBudget).toLocaleString('en-US')} kr</div>
              <div class="text-[11px] text-slate-400 mt-2">${remainingBudget.toLocaleString('en-US')} kr left</div>
            </div>
            <svg class="w-16 h-9 shrink-0" viewBox="0 0 64 36" fill="none">
              <path d="M2 28 C14 24, 22 18, 34 15 C44 12, 52 9, 62 7" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div onclick="openApp('channels')" class="cursor-pointer rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-medium text-slate-500">Actual Spend</div>
              <div class="text-2xl font-bold text-slate-900 tabular-nums tracking-tight mt-1.5">${Math.round(totalActual).toLocaleString('en-US')} kr</div>
              <div class="text-[11px] font-medium text-blue-600 tabular-nums mt-2">${utilPct}% used${avgCpl ? ` · ${avgCpl.toLocaleString('en-US')} kr/lead` : ''}</div>
            </div>
            <svg class="w-16 h-9 shrink-0" viewBox="0 0 64 36" fill="none">
              <path d="M2 26 C14 25, 22 18, 34 19 C44 20, 52 11, 62 9" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div onclick="openApp('leads')" class="cursor-pointer rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-medium text-slate-500">Total Leads</div>
              <div class="text-2xl font-bold text-[#7c3aed] tabular-nums tracking-tight mt-1.5">${totalLeads}</div>
              <div class="text-[11px] text-slate-400 mt-2">${channelsList.length} channels${wonLeads.length ? ` · ${wonLeads.length} won` : ''}</div>
            </div>
            <svg class="w-16 h-9 shrink-0" viewBox="0 0 64 36" fill="none">
              <path d="M2 26 C14 20, 22 22, 34 14 C44 8, 52 12, 62 6" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div onclick="openApp('leads')" class="cursor-pointer rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-medium text-slate-500">Pipeline Value</div>
              <div class="text-2xl font-bold text-[#059669] tabular-nums tracking-tight mt-1.5">${Math.round(totalPipelineVal).toLocaleString('en-US')} kr</div>
              <div class="text-[11px] font-medium text-emerald-600 mt-2">${totalActual > 0 ? `${roiPct >= 0 ? '+' : ''}${roiPct}% ROI` : 'Open deals'}${wonVal > 0 ? ` · ${Math.round(wonVal).toLocaleString('en-US')} kr won` : ''}</div>
            </div>
            <svg class="w-16 h-9 shrink-0" viewBox="0 0 64 36" fill="none">
              <path d="M2 28 C12 24, 18 14, 28 18 C38 22, 46 8, 62 6" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      `;
    } else if (w.type === 'budget-monthly-bar') {
      const popId = `home-chart-pop-${w.id}`;
      bodyHtml = `
        <div class="p-5 space-y-3 relative">
          <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
            <h3 class="text-sm font-semibold text-slate-900">${def.title}</h3>
            <div class="flex items-center gap-2.5 text-[11px] text-slate-500">
              <span class="hidden sm:inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#cbd5e1]"></span>Planned</span>
              <span class="hidden sm:inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#0f172a]"></span>Actual</span>
              <button type="button" onclick="toggleHomeChartOptsPopover('${popId}')" title="Chart Options" aria-label="Chart Options" class="h-7 w-7 rounded-lg border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-600 inline-flex items-center justify-center transition-colors">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
              </button>
            </div>
          </div>
          <div id="${popId}" class="hidden absolute right-5 top-14 z-30 w-60 rounded-xl border border-slate-200 bg-white p-3 shadow-xl space-y-2.5 text-xs">
            <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Chart View</div>
            <div class="grid grid-cols-2 gap-1">
              ${[['bars','Bars'],['line','Line'],['combo','Combo'],['cumulative','Cumulative']].map(([m,lbl]) => `
                <button type="button" onclick="setHomeBudgetChartOpt('mode','${m}')" class="px-2 py-1 rounded-md text-left font-medium ${homeBudgetChartOpts.mode === m ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}">${lbl}</button>
              `).join('')}
            </div>
            <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400 pt-1">Period</div>
            <div class="grid grid-cols-2 gap-1">
              ${[['monthly','Monthly'],['quarterly','Quarterly']].map(([g,lbl]) => `
                <button type="button" onclick="setHomeBudgetChartOpt('granularity','${g}')" class="px-2 py-1 rounded-md text-left font-medium ${homeBudgetChartOpts.granularity === g ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}">${lbl}</button>
              `).join('')}
            </div>
            <div class="pt-1 border-t border-slate-100 space-y-1.5">
              <label class="flex items-center justify-between cursor-pointer">
                <span class="text-slate-700">Overlay Leads</span>
                <input type="checkbox" ${homeBudgetChartOpts.showLeads ? 'checked' : ''} onchange="setHomeBudgetChartOpt('showLeads', this.checked)" class="rounded border-slate-300" />
              </label>
              <label class="flex items-center justify-between cursor-pointer">
                <span class="text-slate-700">Budget Target Line</span>
                <input type="checkbox" ${homeBudgetChartOpts.showTarget ? 'checked' : ''} onchange="setHomeBudgetChartOpt('showTarget', this.checked)" class="rounded border-slate-300" />
              </label>
            </div>
          </div>
          <canvas id="${canvasId}" height="210" class="w-full"></canvas>
        </div>
      `;
      postRenderTasks.push(() => drawHomeBarChart(canvasId, monthNames, monthlyPlanned, monthlyActual, { leadsArr: monthlyLeads, annualBudget }));
    } else if (w.type === 'budget-channel-pie' || w.type === 'channels-budget-donut' || w.type === 'channels-leads-donut' || w.type === 'leads-pipeline-pie' || w.type === 'integrations-dist-pie' || w.type === 'integrations-lead-pie') {
      let segments = [];
      let totalLbl = '';
      if (w.type === 'budget-channel-pie' || w.type === 'channels-budget-donut') {
        segments = channelsList.map((ch, i) => {
          const r = yearObj[ch.name];
          const val = r ? r.planned.reduce((a, b) => a + b, 0) : 0;
          return { label: ch.name, value: val, color: ch.color || CHANNEL_PALETTE[i % CHANNEL_PALETTE.length], suffix: ' kr' };
        }).filter(s => s.value > 0);
        totalLbl = `${Math.round(segments.reduce((a, s) => a + s.value, 0)).toLocaleString('en-US')} kr`;
      } else if (w.type === 'channels-leads-donut') {
        segments = channelsList.map((ch, i) => ({
          label: ch.name,
          value: leadEntries.filter(l => l.channel === ch.name).length,
          color: ch.color || CHANNEL_PALETTE[i % CHANNEL_PALETTE.length],
          suffix: ''
        })).filter(s => s.value > 0);
        totalLbl = `${totalLeads} leads`;
      } else if (w.type === 'leads-pipeline-pie') {
        const shadeHex = ['#7c3aed', '#10b981', '#0ea5e9', '#f59e0b', '#f43f5e'];
        segments = leadStages.map((s, i) => ({
          label: s.name,
          value: leadEntries.filter(l => l.stageId === s.id).length,
          color: shadeHex[i % shadeHex.length],
          suffix: ''
        })).filter(s => s.value > 0);
        totalLbl = `${totalLeads} deals`;
      } else if (w.type === 'integrations-dist-pie') {
        segments = ['ERP', 'TA', 'Other Integration'].map(t => ({
          label: t,
          value: integrationsList.filter(i => i.type === t).length,
          color: INTEGRATION_TYPE_COLORS[t] || '#0ea5e9',
          suffix: ''
        })).filter(s => s.value > 0);
        totalLbl = `${integrationsList.length} integrations`;
      } else if (w.type === 'integrations-lead-pie') {
        const pal = ['#6366f1', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6'];
        segments = integrationsList.map((item, i) => ({
          label: item.name,
          value: leadEntries.filter(l => String(l.erp || '').toLowerCase() === item.name.toLowerCase() || String(l.integration || '').toLowerCase() === item.name.toLowerCase()).length,
          color: pal[i % pal.length],
          suffix: ''
        })).filter(s => s.value > 0);
        totalLbl = `${segments.reduce((a, s) => a + s.value, 0)} leads`;
      }
      segments.sort((a, b) => (b.value || 0) - (a.value || 0));
      const segSum = segments.reduce((a, s) => a + s.value, 0);
      const legendHtml = segments.length === 0
        ? `<p class="text-xs text-slate-400">No data yet.</p>`
        : segments.slice(0, 6).map(s => {
            const pct = segSum > 0 ? ((s.value / segSum) * 100).toFixed(1) : '0.0';
            return `
              <div class="flex items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${s.color}"></span>
                  <span class="font-medium text-slate-800 truncate">${s.label}</span>
                </div>
                <span class="tabular-nums text-slate-600 shrink-0">${Math.round(s.value).toLocaleString()}${s.suffix} <span class="text-slate-400">(${pct}%)</span></span>
              </div>
            `;
          }).join('');
      bodyHtml = `
        <div class="p-5 space-y-4">
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
            <h3 class="text-sm font-semibold text-slate-900">${def.title}</h3>
            <span class="text-[11px] tabular-nums text-slate-400 pr-8">${totalLbl}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div class="sm:col-span-5 flex items-center justify-center">
              <canvas id="${canvasId}" width="150" height="150"></canvas>
            </div>
            <div class="sm:col-span-7 space-y-2">${legendHtml}</div>
          </div>
        </div>
      `;
      postRenderTasks.push(() => drawIntegrationsPieChart(segments, canvasId));
    } else if (w.type === 'channels-table') {
      const chRows = channelsList.map(ch => {
        const bRow = yearObj[ch.name];
        const bNok = bRow ? bRow.planned.reduce((a, b) => a + b, 0) : 0;
        const sNok = bRow ? bRow.actual.reduce((a, b) => a + b, 0) : 0;
        const pct = bNok > 0 ? ((sNok / bNok) * 100).toFixed(1) : '0.0';
        const chLeads = leadEntries.filter(l => l.channel === ch.name);
        const lCount = chLeads.length;
        const dealAmount = chLeads.reduce((acc, l) => acc + (Number(l.value) || 0), 0);
        return { ch, bNok, sNok, pct, lCount, dealAmount };
      }).sort((a, b) => (b.bNok - a.bNok) || (b.sNok - a.sNok) || (b.dealAmount - a.dealAmount) || (b.lCount - a.lCount));
      const rowsHtml = chRows.map(({ ch, bNok, sNok, pct, lCount, dealAmount }) => `
          <tr class="hover:bg-slate-50/70">
            <td class="py-2.5 px-4 font-semibold text-slate-900"><div class="flex items-center gap-2">${renderChannelIconHtml(ch.name, 'w-5 h-5', ch.color)}<span>${ch.name}</span></div></td>
            <td class="py-2.5 px-4 text-right tabular-nums text-slate-800">${bNok > 0 ? `${Math.round(bNok).toLocaleString('en-US')} kr` : '—'}</td>
            <td class="py-2.5 px-4 text-right tabular-nums text-slate-800">${sNok > 0 ? `${Math.round(sNok).toLocaleString('en-US')} kr` : '—'}</td>
            <td class="py-2.5 px-4 text-right tabular-nums text-slate-600">${bNok > 0 ? `${pct}%` : '—'}</td>
            <td class="py-2.5 px-4 text-right tabular-nums font-medium text-slate-900">${lCount}</td>
            <td class="py-2.5 px-4 text-right tabular-nums font-semibold text-slate-900">${dealAmount > 0 ? `${Math.round(dealAmount).toLocaleString('en-US')} kr` : '—'}</td>
          </tr>
        `).join('');
      bodyHtml = `
        <div class="p-5 pb-3 border-b border-slate-200/70 flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-900">${def.title}</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead><tr class="border-b border-slate-200/80 bg-[#fbfcfd] text-slate-500"><th class="py-2.5 px-4 font-medium">Channel</th><th class="py-2.5 px-4 font-medium text-right">Budget</th><th class="py-2.5 px-4 font-medium text-right">Spend</th><th class="py-2.5 px-4 font-medium text-right">Spend %</th><th class="py-2.5 px-4 font-medium text-right">Leads</th><th class="py-2.5 px-4 font-medium text-right">Deal Amount</th></tr></thead>
            <tbody class="divide-y divide-slate-200/70">${rowsHtml || '<tr><td colspan="6" class="py-6 text-center text-slate-400">No channels yet</td></tr>'}</tbody>
          </table>
        </div>
      `;
    } else if (w.type === 'budget-planned-table' || w.type === 'budget-actual-table') {
      const isActual = w.type === 'budget-actual-table';
      const sortedBudgetRows = chNames.map(ch => {
        const row = yearObj[ch];
        const planned = row.planned.reduce((a, b) => a + b, 0);
        const actual = row.actual.reduce((a, b) => a + b, 0);
        return { ch, planned, actual, val: isActual ? actual : planned };
      }).sort((a, b) => b.val - a.val || b.planned - a.planned);
      const rowsHtml = sortedBudgetRows.map(({ ch, planned, actual, val }) => {
        const denom = isActual ? Math.max(1, planned) : Math.max(1, annualBudget);
        const pct = (val / denom * 100).toFixed(1);
        return `
          <tr class="hover:bg-slate-50/70">
            <td class="py-2.5 px-4 font-semibold text-slate-900"><div class="flex items-center gap-2">${renderChannelIconHtml(ch, 'w-5 h-5')}<span>${ch}</span></div></td>
            <td class="py-2.5 px-4 text-right tabular-nums text-slate-800">${Math.round(val).toLocaleString('en-US')} kr</td>
            <td class="py-2.5 px-4 text-right tabular-nums text-slate-600">${pct}%</td>
          </tr>
        `;
      }).join('');
      bodyHtml = `
        <div class="p-5 pb-3 border-b border-slate-200/70"><h3 class="text-sm font-semibold text-slate-900">${def.title}</h3></div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead><tr class="border-b border-slate-200/80 bg-[#fbfcfd] text-slate-500"><th class="py-2.5 px-4 font-medium">Channel</th><th class="py-2.5 px-4 font-medium text-right">${isActual ? 'Actual Spend' : 'Planned'}</th><th class="py-2.5 px-4 font-medium text-right">${isActual ? '% of Budget' : '% of Total'}</th></tr></thead>
            <tbody class="divide-y divide-slate-200/70">${rowsHtml || '<tr><td colspan="3" class="py-6 text-center text-slate-400">No budget entries yet</td></tr>'}</tbody>
          </table>
        </div>
      `;
    } else if (w.type === 'integrations-table') {
      const sortedIntegrations = integrationsList.map(it => {
        const cnt = leadEntries.filter(l => String(l.erp || '').toLowerCase() === it.name.toLowerCase() || String(l.integration || '').toLowerCase() === it.name.toLowerCase()).length;
        return { it, cnt };
      }).sort((a, b) => b.cnt - a.cnt);
      const rowsHtml = sortedIntegrations.map(({ it, cnt }) => {
        return `<tr class="hover:bg-slate-50/70"><td class="py-2.5 px-4 font-semibold text-slate-900">${it.name}</td><td class="py-2.5 px-4 text-slate-600">${it.type}</td><td class="py-2.5 px-4 text-right tabular-nums font-medium text-slate-900">${cnt}</td></tr>`;
      }).join('');
      bodyHtml = `
        <div class="p-5 pb-3 border-b border-slate-200/70"><h3 class="text-sm font-semibold text-slate-900">${def.title}</h3></div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead><tr class="border-b border-slate-200/80 bg-[#fbfcfd] text-slate-500"><th class="py-2.5 px-4 font-medium">Name</th><th class="py-2.5 px-4 font-medium">Type</th><th class="py-2.5 px-4 font-medium text-right">Leads</th></tr></thead>
            <tbody class="divide-y divide-slate-200/70">${rowsHtml || '<tr><td colspan="3" class="py-6 text-center text-slate-400">No integrations yet</td></tr>'}</tbody>
          </table>
        </div>
      `;
    } else if (w.type === 'wishlist-table') {
      const top = [...(wishlistItems || [])].sort((a, b) => (b.votes || 0) - (a.votes || 0)).slice(0, 6);
      const rowsHtml = top.map(it => `
        <tr class="hover:bg-slate-50/70"><td class="py-2.5 px-4 font-semibold text-slate-900">${it.title}</td><td class="py-2.5 px-4 text-slate-600">${it.category}</td><td class="py-2.5 px-4 text-slate-600">${it.status}</td><td class="py-2.5 px-4 text-right tabular-nums font-semibold text-slate-900">▲ ${it.votes || 0}</td></tr>
      `).join('');
      bodyHtml = `
        <div class="p-5 pb-3 border-b border-slate-200/70"><h3 class="text-sm font-semibold text-slate-900">${def.title}</h3></div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead><tr class="border-b border-slate-200/80 bg-[#fbfcfd] text-slate-500"><th class="py-2.5 px-4 font-medium">Request</th><th class="py-2.5 px-4 font-medium">Category</th><th class="py-2.5 px-4 font-medium">Status</th><th class="py-2.5 px-4 font-medium text-right">Votes</th></tr></thead>
            <tbody class="divide-y divide-slate-200/70">${rowsHtml || '<tr><td colspan="4" class="py-6 text-center text-slate-400">No wishlist items</td></tr>'}</tbody>
          </table>
        </div>
      `;
    }

    const isTransparentKpiStrip = w.type === 'workspace-kpis' && !homeEditMode;
    return `
      <div
        data-home-widget="${w.id}"
        draggable="${homeEditMode ? 'true' : 'false'}"
        ${homeEditMode ? `ondragstart="onHomeWidgetDragStart(event, '${w.id}')" ondragover="onHomeWidgetDragOver(event, '${w.id}')" ondragleave="onHomeWidgetDragLeave(event, '${w.id}')" ondrop="onHomeWidgetDrop(event, '${w.id}')"` : ''}
        class="group home-widget-card ${spanCls} ${heightCls} ${isTransparentKpiStrip ? 'bg-transparent border-0 shadow-none overflow-visible' : `rounded-2xl border ${homeEditMode ? 'border-slate-300 ring-1 ring-slate-200/80 overflow-visible' : 'border-slate-200/80 overflow-hidden'} bg-white card-shadow`} flex flex-col"
      >
        ${editBarHtml}
        <div class="flex-1 ${isTransparentKpiStrip ? '' : 'rounded-2xl overflow-hidden'}">${bodyHtml}</div>
      </div>
    `;
  }).join('');

  postRenderTasks.forEach(fn => {
    try { fn(); } catch (e) {}
  });
  if (typeof attachExportMenus === 'function') attachExportMenus();
}

function openHub() {
  activeGroupViewId = null;
  hideAllViews();
  document.getElementById('view-hub').classList.remove('hidden');
  setActiveNavHighlight('nav-hub');
  syncRouteUrl('/apps');
}

let activeChannelsHubTab = 'channels';
let activeSearchHubTab = 'aeo-seo';

function switchChannelsHubTab(tab = 'channels') {
  if (tab === 'reports') return openApp('marketing-reports');
  if (tab === 'budget') return openApp('budget');
  return openApp('channels');
}

let activeAeoTab = 'dashboard';
let activeSeoTab = 'overview';

function switchAeoTab(tab = 'dashboard') {
  activeAeoTab = tab;
  ['dashboard', 'prompts', 'citations', 'recommendations'].forEach(t => {
    document.getElementById(`aeo-tab-panel-${t}`)?.classList.toggle('hidden', t !== tab);
    const btn = document.getElementById(`aeo-tab-btn-${t}`);
    if (btn) {
      btn.className = t === tab
        ? 'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors bg-white text-slate-900 shadow-xs'
        : 'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors text-slate-500 hover:text-slate-900';
    }
  });
  if (tab === 'dashboard' && typeof renderAeoDashboard === 'function') renderAeoDashboard();
  if (tab === 'citations' && typeof renderAeoCitationsTab === 'function') renderAeoCitationsTab();
  if (tab === 'recommendations' && typeof renderAeoRecommendationsTab === 'function') renderAeoRecommendationsTab();
}

function switchSeoTab(tab = 'overview') {
  activeSeoTab = tab || 'overview';
  document.getElementById('seo-tab-panel-overview')?.classList.remove('hidden');
  document.getElementById('seo-tab-panel-catcher')?.classList.remove('hidden');
  document.getElementById('seo-audit-input-bar')?.classList.remove('hidden');
  if (typeof renderKeywordCatcher === 'function') renderKeywordCatcher();
  const snap = typeof getLatestSearchSnapshot === 'function' ? getLatestSearchSnapshot() : null;
  if (snap && typeof renderSeoAuditResults === 'function') renderSeoAuditResults(snap);
  if (tab === 'catcher') {
    setTimeout(() => {
      document.getElementById('seo-tab-panel-catcher')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }
}

const KWC_STORAGE_KEY = 'modu_seo_keyword_catcher_v1';
let seoKeywordCatcher = (() => {
  try {
    const raw = window.localStorage.getItem(KWC_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
})();
let kwcActiveCategory = 'All';

function persistKwcLocal() {
  try {
    window.localStorage.setItem(KWC_STORAGE_KEY, JSON.stringify(seoKeywordCatcher));
  } catch {}
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function categorizeKeywordFromAdGroup(adGroup, keyword) {
  const ag = String(adGroup || '').trim();
  if (ag) {
    const cleaned = ag.replace(/^(ad\s*group|ag)\s*[:\-–]\s*/i, '').trim() || ag;
    const existing = (seoKeywordCatcher || []).find(k => String(k.category || '').toLowerCase() === cleaned.toLowerCase());
    return existing ? existing.category : cleaned;
  }
  const kw = String(keyword || '').toLowerCase();
  if (/(pris|price|cost|tilbud|pakke|vs\b|alternativ|sammenlign|beste)/.test(kw)) return 'Pricing & Comparison';
  if (/(hvordan|hva er|hvorfor|faq|spørsmål|how to|what is|guide|tips)/.test(kw)) return 'FAQ & Guides';
  if (/(ordbok|definisjon|betydning|begrep|glossary|forklaring)/.test(kw)) return 'Ordbok / Glossary';
  return 'Core Keywords';
}

function toggleKwcAddForm(force) {
  const el = document.getElementById('kwc-add-form');
  if (!el) return;
  const show = typeof force === 'boolean' ? force : el.classList.contains('hidden');
  el.classList.toggle('hidden', !show);
  if (show) document.getElementById('kwc-input-keyword')?.focus();
}

function saveKwcKeyword() {
  const kwInp = document.getElementById('kwc-input-keyword');
  const agInp = document.getElementById('kwc-input-adgroup');
  const exSel = document.getElementById('kwc-input-exists');
  const tySel = document.getElementById('kwc-input-type');
  const keyword = (kwInp?.value || '').trim();
  if (!keyword) {
    kwInp?.focus();
    return;
  }
  const norm = keyword.toLowerCase();
  if ((seoKeywordCatcher || []).some(k => String(k.keyword || '').trim().toLowerCase() === norm)) {
    if (typeof showToast === 'function') showToast(`"${keyword}" already exists — duplicate skipped`, 'info');
    return;
  }
  const adGroup = (agInp?.value || '').trim();
  const category = categorizeKeywordFromAdGroup(adGroup, keyword);
  const contentStatus = ['yes', 'no', 'needs_update'].includes(exSel?.value) ? exSel.value : 'no';
  const hasContent = contentStatus !== 'no';
  const contentType = ['Ordbok', 'FAQ', 'Artikkel'].includes(tySel?.value) ? tySel.value : 'Artikkel';
  const newId = Date.now() + Math.floor(Math.random() * 1000);
  seoKeywordCatcher.unshift({
    id: newId,
    keyword,
    adGroup,
    category,
    contentStatus,
    hasContent,
    contentType,
    ctrLogs: [],
    createdAt: new Date().toISOString()
  });
  if (kwInp) kwInp.value = '';
  if (agInp) agInp.value = '';
  toggleKwcAddForm(false);
  persistKwcLocal();
  renderKeywordCatcher();
  if (typeof showToast === 'function') showToast(`Saved "${keyword}" — scanning bxlogistics.no...`, 'success');
  scanKwcKeywords([newId]);
}

function parseKwcCsvLine(line, delim) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === delim && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function importKwcCsvText(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '').trim();
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  if (!lines.length) return { added: 0, skipped: 0, addedIds: [] };
  const first = lines[0];
  const delim = (first.split(';').length > first.split(',').length) ? ';' : ',';
  const headers = parseKwcCsvLine(first, delim).map(h => h.toLowerCase().replace(/[\s_-]+/g, ''));

  const findCol = (patterns) => headers.findIndex(h => patterns.some(p => h === p || h.includes(p)));
  let kwIdx = findCol(['keyword', 'searchterm', 'query', 'sokeord', 'søkeord', 'term']);
  const agIdx = findCol(['adgroup', 'annonsegruppe', 'category', 'kategori', 'group']);
  const ctrIdx = findCol(['ctr']);
  const dateIdx = findCol(['date', 'dato']);
  const typeIdx = findCol(['contenttype', 'type']);
  const existsIdx = findCol(['contentexists', 'exists', 'hascontent', 'url', 'landingpage']);

  let startRow = 1;
  if (kwIdx === -1) {
    kwIdx = 0;
    startRow = 0;
  }

  const existingSet = new Set((seoKeywordCatcher || []).map(k => String(k.keyword || '').trim().toLowerCase()));
  let added = 0;
  let skipped = 0;
  const addedIds = [];

  for (let i = startRow; i < lines.length; i++) {
    const cols = parseKwcCsvLine(lines[i], delim);
    const kw = (cols[kwIdx] || '').trim();
    if (!kw) continue;
    const norm = kw.toLowerCase();
    if (existingSet.has(norm)) {
      skipped++;
      continue;
    }
    existingSet.add(norm);
    const adGroup = agIdx >= 0 ? (cols[agIdx] || '').trim() : (startRow === 0 && cols[1] ? cols[1].trim() : '');
    const category = categorizeKeywordFromAdGroup(adGroup, kw);
    const rawExists = existsIdx >= 0 ? (cols[existsIdx] || '').trim().toLowerCase() : '';
    const hasContent = ['yes', 'true', '1', 'ja'].includes(rawExists) || /^https?:\/\//i.test(rawExists);
    const rawType = typeIdx >= 0 ? (cols[typeIdx] || '').trim().toLowerCase() : '';
    const contentType = rawType.includes('ordbok') ? 'Ordbok' : (rawType.includes('faq') ? 'FAQ' : 'Artikkel');
    const ctrLogs = [];
    if (ctrIdx >= 0 && cols[ctrIdx]) {
      const ctrVal = parseFloat(String(cols[ctrIdx]).replace('%', '').replace(',', '.'));
      if (!isNaN(ctrVal)) {
        const dt = (dateIdx >= 0 && cols[dateIdx]) ? cols[dateIdx].slice(0, 10) : new Date().toISOString().slice(0, 10);
        ctrLogs.push({ id: Date.now() + i, date: dt, ctr: Number(ctrVal.toFixed(2)), note: 'Imported from CSV' });
      }
    }
    const newId = Date.now() + i + Math.floor(Math.random() * 1000);
    seoKeywordCatcher.push({
      id: newId,
      keyword: kw,
      adGroup,
      category,
      hasContent: hasContent || ctrLogs.length > 0,
      contentType,
      ctrLogs,
      createdAt: new Date().toISOString()
    });
    addedIds.push(newId);
    added++;
  }

  if (added > 0) persistKwcLocal();
  renderKeywordCatcher();
  if (addedIds.length > 0) scanKwcKeywords(addedIds.slice(0, 20));
  return { added, skipped };
}

let kwcScanBusy = false;
async function scanKwcKeywords(targetIds = null) {
  if (kwcScanBusy) return;
  const targets = Array.isArray(targetIds) && targetIds.length
    ? (seoKeywordCatcher || []).filter(k => targetIds.some(id => String(id) === String(k.id)))
    : (seoKeywordCatcher || []).slice(0, 20);
  if (!targets.length) {
    if (!targetIds && typeof showToast === 'function') showToast('Add or import keywords first', 'info');
    return;
  }

  kwcScanBusy = true;
  const btn = document.getElementById('kwc-scan-btn');
  const prevHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span class="animate-spin inline-block">✦</span><span>Scanning...</span>';
  }

  const domain = (document.getElementById('kwc-domain-input')?.value || 'bxlogistics.no').trim() || 'bxlogistics.no';
  const competitors = (typeof competitorsList !== 'undefined' && Array.isArray(competitorsList) ? competitorsList : [])
    .map(c => typeof getDomainFromUrl === 'function' ? getDomainFromUrl(c.website) : String(c.website || '').replace(/^https?:\/\/(www\.)?/i, '').split('/')[0])
    .filter(Boolean);

  try {
    const r = await fetch('/api/keyword-catcher-scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        domain,
        competitors,
        keywords: targets.map(t => t.keyword),
        geminiApiKey: typeof getSavedGeminiKeyForAssist === 'function' ? getSavedGeminiKeyForAssist() : ''
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data?.ok || !Array.isArray(data.results)) {
      throw new Error(data?.error || 'Scan failed');
    }
    data.results.forEach(res => {
      const item = (seoKeywordCatcher || []).find(k => String(k.keyword || '').trim().toLowerCase() === String(res.keyword || '').trim().toLowerCase());
      if (!item) return;
      const recStatus = ['yes', 'no', 'needs_update'].includes(res.recommendedStatus)
        ? res.recommendedStatus
        : (res.usExists ? 'yes' : 'no');
      item.contentStatus = recStatus;
      item.hasContent = recStatus !== 'no';
      item.usUrl = res.usUrl || '';
      item.usRank = res.usRank || null;
      item.presentationScore = typeof res.presentationScore === 'number' ? res.presentationScore : null;
      item.onPageSignals = res.onPageSignals && typeof res.onPageSignals === 'object' ? res.onPageSignals : null;
      item.competitorHits = Array.isArray(res.competitors) ? res.competitors : [];
      item.usVsThem = res.usVsThem || (item.hasContent ? 'Winning' : 'Untapped');
      if (recStatus === 'no' && ['Ordbok', 'FAQ', 'Artikkel'].includes(res.recommendedType)) {
        item.contentType = res.recommendedType;
      }
      item.nextAction = res.nextAction || '';
      item.scannedAt = new Date().toISOString();
    });
    persistKwcLocal();
    renderKeywordCatcher();
    if (typeof showToast === 'function') showToast(`Scanned ${data.results.length} keyword${data.results.length === 1 ? '' : 's'} on ${domain}`, 'success');
  } catch (err) {
    if (!targetIds && typeof showToast === 'function') showToast(err?.message || 'Scan failed', 'error');
  } finally {
    kwcScanBusy = false;
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = prevHtml || '<span class="text-indigo-600">✦</span><span>Scan Site &amp; Competitors</span>';
    }
  }
}

function handleKwcCsvSelected(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const { added, skipped } = importKwcCsvText(reader.result);
    if (typeof showToast === 'function') {
      showToast(`Imported ${added} keyword${added === 1 ? '' : 's'}${skipped ? ` (${skipped} duplicate${skipped === 1 ? '' : 's'} skipped)` : ''}`, added > 0 ? 'success' : 'info');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function getKwcStatus(k) {
  if (k && ['yes', 'no', 'needs_update'].includes(k.contentStatus)) return k.contentStatus;
  return (k && k.hasContent) ? 'yes' : 'no';
}

function setKwcContentStatus(id, status) {
  const item = (seoKeywordCatcher || []).find(k => String(k.id) === String(id));
  if (!item) return;
  const next = ['yes', 'no', 'needs_update'].includes(status) ? status : 'no';
  item.contentStatus = next;
  item.hasContent = next !== 'no';
  persistKwcLocal();
  renderKeywordCatcher();
}

function closeKwcInsightModal() {
  const modal = document.getElementById('kwc-insight-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}

function openKwcInsightModal(id) {
  const item = (seoKeywordCatcher || []).find(k => String(k.id) === String(id));
  if (!item) return;
  const modal = document.getElementById('kwc-insight-modal');
  const titleEl = document.getElementById('kwc-ins-title');
  const subEl = document.getElementById('kwc-ins-sub');
  const bodyEl = document.getElementById('kwc-ins-body');
  if (!modal || !bodyEl) return;
  modal.classList.remove('hidden');

  const status = getKwcStatus(item);
  const statusLabels = { yes: 'Yes (Covered)', needs_update: 'Needs Update', no: 'No (Missing)' };
  const score = typeof item.presentationScore === 'number' ? item.presentationScore : null;
  const scoreColor = score === null ? '#64748b' : (score >= 70 ? '#059669' : (score >= 40 ? '#d97706' : '#dc2626'));
  const scoreBg = score === null ? '#f8fafc' : (score >= 70 ? '#ecfdf5' : (score >= 40 ? '#fffbeb' : '#fef2f2'));

  if (titleEl) titleEl.textContent = item.keyword || 'Keyword Insight';
  if (subEl) {
    const parts = [item.category || 'Core Keywords', `Status: ${statusLabels[status]}`];
    if (item.scannedAt) parts.push(`Scanned: ${new Date(item.scannedAt).toLocaleString()}`);
    subEl.textContent = parts.join(' · ');
  }

  const sig = item.onPageSignals || {};
  const sigRow = (label, present) => {
    const ok = Boolean(present);
    return `<div class="flex items-center justify-between px-3 py-2 rounded-xl border ${ok ? 'border-emerald-200 bg-emerald-50/60' : 'border-slate-200 bg-slate-50'}">
      <span class="text-xs font-medium text-slate-700">${label}</span>
      <span class="text-[11px] font-semibold ${ok ? 'text-emerald-700' : 'text-slate-400'}">${ok ? '✓ Present' : '✕ Missing'}</span>
    </div>`;
  };

  const comps = Array.isArray(item.competitorHits) ? item.competitorHits : [];
  const compHtml = comps.length
    ? comps.map(c => `<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-slate-900">${escHomeHtml(c.domain || '')}${c.rank ? ` <span class="text-indigo-600">(#${c.rank})</span>` : ''}</div>
          ${c.url ? `<div class="text-[11px] text-slate-500 truncate max-w-[380px]">${escHomeHtml(c.url)}</div>` : ''}
        </div>
        ${c.url ? `<a href="${escHomeHtml(c.url)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-indigo-600 hover:underline shrink-0">Open ↗</a>` : ''}
      </div>`).join('')
    : '<div class="text-xs text-slate-400 py-1">No competitor hits recorded yet.</div>';

  bodyEl.innerHTML = `
    <div class="space-y-4">
      <div class="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 flex-wrap" style="background:${scoreBg};">
        <div class="flex-1 min-w-[200px]">
          <div class="text-[11px] font-bold uppercase tracking-wider text-slate-600">Website Presentation Score</div>
          <div class="text-xs text-slate-600 mt-1">Measures how prominently this keyword is presented on bxlogistics.no (URL, Title, H1, Meta, Body &amp; Rank).</div>
          <div class="mt-2.5 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all" style="width:${score !== null ? Math.max(0, Math.min(100, score)) : 0}%;background:${scoreColor};"></div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-3xl font-extrabold leading-none tabular-nums" style="color:${scoreColor};">${score !== null ? `${score} / 100` : '—'}</div>
          <div class="text-[11px] font-semibold text-slate-500 mt-1">${score === null ? 'Not scanned yet' : (score >= 70 ? 'Strong coverage' : (score >= 40 ? 'Needs optimization' : 'Weak / Missing'))}</div>
        </div>
      </div>

      ${item.usUrl ? `<div class="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
        <div class="text-[11px] font-bold uppercase text-slate-500">Matched Page on bxlogistics.no ${item.usRank ? `(Rank #${item.usRank})` : ''}</div>
        <a href="${escHomeHtml(item.usUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-indigo-600 hover:underline break-all">${escHomeHtml(item.usUrl)}</a>
        ${sig.pageTitle ? `<div class="text-xs text-slate-800 pt-1"><strong>Title:</strong> ${escHomeHtml(sig.pageTitle)}</div>` : ''}
        ${sig.pageH1 ? `<div class="text-xs text-slate-800"><strong>H1:</strong> ${escHomeHtml(sig.pageH1)}</div>` : ''}
      </div>` : ''}

      <div>
        <div class="text-xs font-semibold text-slate-900 mb-2">On-Page Keyword Signals</div>
        ${item.onPageSignals ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
          ${sigRow('In URL Slug', sig.inUrl)}
          ${sigRow('In Title Tag', sig.inTitle)}
          ${sigRow('In H1 Heading', sig.inH1)}
          ${sigRow('In Meta Desc', sig.inMeta)}
          ${sigRow('In Body Copy', sig.inBody)}
        </div>` : '<div class="text-xs text-slate-400">Run "Scan Site &amp; Competitors" to inspect on-page signals.</div>'}
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <div class="text-[11px] font-bold uppercase text-slate-500">Us vs Them</div>
          <div class="text-sm font-bold text-slate-900 mt-1">${escHomeHtml(item.usVsThem || 'Untapped')}</div>
        </div>
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <div class="text-[11px] font-bold uppercase text-slate-500">Recommended Content Type</div>
          <div class="text-sm font-bold text-indigo-600 mt-1">${escHomeHtml(item.contentType || 'Ordbok')}</div>
        </div>
      </div>

      <div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/70">
        <div class="text-[11px] font-bold uppercase text-indigo-700 mb-1">What To Do Next</div>
        <div class="text-xs text-indigo-950 leading-relaxed">${escHomeHtml(item.nextAction || (status === 'yes' ? 'Log CTR % to monitor performance.' : `Create or update ${item.contentType || 'Artikkel'} for "${item.keyword}".`))}</div>
      </div>

      <div>
        <div class="text-xs font-semibold text-slate-900 mb-2">Competitors Ranking (${comps.length})</div>
        <div class="space-y-1.5">${compHtml}</div>
      </div>

      <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
        <button type="button" onclick="closeKwcInsightModal();openKwcHistoryModal(${item.id})" class="h-8 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700">CTR History</button>
        <button type="button" onclick="closeKwcInsightModal();scanKwcKeywords([${item.id}])" class="h-8 px-3.5 rounded-xl bg-[#0f172a] hover:bg-slate-800 text-xs font-semibold text-white">Re-scan Keyword</button>
      </div>
    </div>
  `;
  modal.style.display = 'flex';
}

function setKwcContentType(id, type) {
  const item = (seoKeywordCatcher || []).find(k => String(k.id) === String(id));
  if (!item || !['Ordbok', 'FAQ', 'Artikkel'].includes(type)) return;
  item.contentType = type;
  persistKwcLocal();
  renderKeywordCatcher();
}

function deleteKwcKeyword(id) {
  seoKeywordCatcher = (seoKeywordCatcher || []).filter(k => String(k.id) !== String(id));
  persistKwcLocal();
  renderKeywordCatcher();
}

function openKwcHistoryModal(id) {
  const item = (seoKeywordCatcher || []).find(k => String(k.id) === String(id));
  const modal = document.getElementById('kwc-history-modal');
  if (!item || !modal) return;
  document.getElementById('kwc-hist-id').value = String(item.id);
  const dateInp = document.getElementById('kwc-log-date');
  if (dateInp && !dateInp.value) dateInp.value = new Date().toISOString().slice(0, 10);
  const ctrInp = document.getElementById('kwc-log-ctr');
  if (ctrInp) ctrInp.value = '';
  const noteInp = document.getElementById('kwc-log-note');
  if (noteInp) noteInp.value = '';
  renderKwcHistoryModal(item);
  modal.classList.remove('hidden');
}

function closeKwcHistoryModal() {
  document.getElementById('kwc-history-modal')?.classList.add('hidden');
}

function addKwcCtrLog() {
  const id = document.getElementById('kwc-hist-id')?.value;
  const item = (seoKeywordCatcher || []).find(k => String(k.id) === String(id));
  if (!item) return;
  const date = (document.getElementById('kwc-log-date')?.value || new Date().toISOString().slice(0, 10)).trim();
  const ctr = parseFloat(document.getElementById('kwc-log-ctr')?.value);
  const note = (document.getElementById('kwc-log-note')?.value || '').trim();
  if (isNaN(ctr) || ctr < 0) {
    document.getElementById('kwc-log-ctr')?.focus();
    return;
  }
  if (!Array.isArray(item.ctrLogs)) item.ctrLogs = [];
  item.ctrLogs.push({ id: Date.now(), date, ctr: Number(ctr.toFixed(2)), note });
  item.hasContent = true;
  document.getElementById('kwc-log-ctr').value = '';
  document.getElementById('kwc-log-note').value = '';
  persistKwcLocal();
  renderKwcHistoryModal(item);
  renderKeywordCatcher();
  if (typeof showToast === 'function') showToast(`Logged ${ctr.toFixed(2)}% CTR for ${date}`, 'success');
}

function deleteKwcCtrLog(kwId, logId) {
  const item = (seoKeywordCatcher || []).find(k => String(k.id) === String(kwId));
  if (!item) return;
  item.ctrLogs = (item.ctrLogs || []).filter(l => String(l.id) !== String(logId));
  persistKwcLocal();
  renderKwcHistoryModal(item);
  renderKeywordCatcher();
}

function renderKwcHistoryModal(item) {
  const titleEl = document.getElementById('kwc-hist-title');
  const subEl = document.getElementById('kwc-hist-sub');
  if (titleEl) titleEl.textContent = item.keyword;
  if (subEl) subEl.textContent = `${item.category}${item.adGroup && item.adGroup !== item.category ? ` (${item.adGroup})` : ''} · CTR % History`;

  const logs = [...(item.ctrLogs || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const chartEl = document.getElementById('kwc-hist-chart');
  if (chartEl) {
    if (!logs.length) {
      chartEl.innerHTML = '<div class="text-center text-slate-400 py-6">No CTR % logs yet. Add your first dated entry below.</div>';
    } else {
      const W = 520, H = 130, padL = 34, padR = 16, padT = 16, padB = 22;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const maxVal = Math.max(5, ...logs.map(l => Number(l.ctr) || 0)) * 1.15;
      const pts = logs.map((l, i) => ({
        x: logs.length === 1 ? padL + plotW / 2 : padL + (i / (logs.length - 1)) * plotW,
        y: padT + plotH - ((Number(l.ctr) || 0) / maxVal) * plotH,
        l
      }));
      const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${padT + plotH} L ${pts[0].x.toFixed(1)} ${padT + plotH} Z`;
      chartEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-36 select-none">
          <defs><linearGradient id="kwcGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.22"/><stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/></linearGradient></defs>
          <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-width="1"/>
          <path d="${areaD}" fill="url(#kwcGrad)"/>
          <path d="${lineD}" fill="none" stroke="#0ea5e9" stroke-width="2.2" stroke-linecap="round"/>
          ${pts.map(p => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#0ea5e9" stroke="#fff" stroke-width="1.5"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="600">${p.l.ctr}%</text>
            <text x="${p.x.toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="9" fill="#64748b">${String(p.l.date).slice(5)}</text>
          `).join('')}
        </svg>
      `;
    }
  }

  const tblEl = document.getElementById('kwc-hist-table');
  if (tblEl) {
    const descLogs = [...logs].reverse();
    tblEl.innerHTML = `
      <table class="w-full text-left border-collapse text-xs">
        <thead>
          <tr class="bg-[#fbfcfd] border-b border-slate-200/80 text-[11px] text-slate-500">
            <th class="py-2 px-3 font-medium">Date</th>
            <th class="py-2 px-3 font-medium text-right">CTR %</th>
            <th class="py-2 px-3 font-medium text-right">Change</th>
            <th class="py-2 px-3 font-medium">Note</th>
            <th class="py-2 px-3 font-medium text-right"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${descLogs.length ? descLogs.map((l, idx) => {
            const prev = descLogs[idx + 1];
            const delta = prev ? Number((l.ctr - prev.ctr).toFixed(2)) : null;
            const deltaHtml = delta === null ? '—' : `<span class="font-semibold ${delta >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${delta >= 0 ? '+' : ''}${delta}%</span>`;
            return `
              <tr>
                <td class="py-2 px-3 tabular-nums font-medium text-slate-800">${escHomeHtml(l.date)}</td>
                <td class="py-2 px-3 text-right tabular-nums font-semibold text-slate-900">${l.ctr}%</td>
                <td class="py-2 px-3 text-right tabular-nums">${deltaHtml}</td>
                <td class="py-2 px-3 text-slate-500">${escHomeHtml(l.note || '—')}</td>
                <td class="py-2 px-3 text-right"><button type="button" onclick="deleteKwcCtrLog(${item.id}, ${l.id})" class="text-slate-400 hover:text-rose-600">✕</button></td>
              </tr>
            `;
          }).join('') : '<tr><td colspan="5" class="py-5 text-center text-slate-400">No history logged yet.</td></tr>'}
        </tbody>
      </table>
    `;
  }
}

function renderKeywordCatcher() {
  const list = Array.isArray(seoKeywordCatcher) ? seoKeywordCatcher : [];
  const kpiEl = document.getElementById('kwc-kpis');
  const pillsEl = document.getElementById('kwc-category-pills');
  const tblEl = document.getElementById('kwc-table-wrap');
  if (!tblEl) return;

  const yesCount = list.filter(k => getKwcStatus(k) === 'yes').length;
  const needsUpdateCount = list.filter(k => getKwcStatus(k) === 'needs_update').length;
  const noList = list.filter(k => getKwcStatus(k) === 'no');
  const ctrs = list.map(k => {
    const sorted = [...(k.ctrLogs || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    return sorted[0] ? Number(sorted[0].ctr) : null;
  }).filter(v => v !== null && !isNaN(v));
  const avgCtr = ctrs.length ? (ctrs.reduce((a, b) => a + b, 0) / ctrs.length).toFixed(2) : '—';

  const catTotal = new Set(list.map(k => k.category || 'Core Keywords')).size;
  if (kpiEl) {
    kpiEl.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Saved Keywords</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${list.length}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${catTotal} ${catTotal === 1 ? 'category' : 'categories'}</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Content Exists (Yes)</div>
        <div class="text-2xl font-bold text-emerald-600 tabular-nums mt-1">${yesCount}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${list.length ? Math.round((yesCount / list.length) * 100) : 0}% coverage · ${needsUpdateCount} needs update</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Needs Content (No)</div>
        <div class="text-2xl font-bold text-amber-600 tabular-nums mt-1">${noList.length}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${noList.filter(k => k.contentType === 'Ordbok').length} Ordbok · ${noList.filter(k => k.contentType === 'FAQ').length} FAQ · ${noList.filter(k => k.contentType === 'Artikkel').length} Artikkel</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Avg. Latest CTR</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${avgCtr === '—' ? '—' : `${avgCtr}%`}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${ctrs.length} tracked keyword${ctrs.length === 1 ? '' : 's'}</div>
      </div>
    `;
  }

  const vsBadgeCls = (status) => {
    if (status === 'Winning') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'Contested') return 'bg-sky-50 text-sky-700 border-sky-200';
    if (status === 'Behind') return 'bg-rose-50 text-rose-700 border-rose-200';
    return 'bg-slate-100 text-slate-600 border-slate-200';
  };

  const vsEl = document.getElementById('kwc-vs-summary');
  if (vsEl) {
    const scanned = list.filter(k => k.scannedAt || k.usVsThem);
    if (!scanned.length) {
      vsEl.classList.add('hidden');
    } else {
      vsEl.classList.remove('hidden');
      const winCnt = scanned.filter(k => k.usVsThem === 'Winning').length;
      const conCnt = scanned.filter(k => k.usVsThem === 'Contested').length;
      const behCnt = scanned.filter(k => k.usVsThem === 'Behind').length;
      const untCnt = scanned.filter(k => k.usVsThem === 'Untapped').length;
      const priorityItems = scanned.filter(k => k.usVsThem === 'Behind' || k.usVsThem === 'Contested').slice(0, 3);
      const topNext = priorityItems.length ? priorityItems : scanned.slice(0, 3);
      vsEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-slate-900">Us vs Them</span>
            <span class="text-[11px] text-slate-400">${scanned.length} scanned</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-[11px] font-medium">
            <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Winning: ${winCnt}</span>
            <span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">Contested: ${conCnt}</span>
            <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">Behind: ${behCnt}</span>
            <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">Untapped: ${untCnt}</span>
          </div>
        </div>
        <div class="pt-3 grid grid-cols-1 md:grid-cols-3 gap-2.5">
          ${topNext.map(it => `
            <div onclick="openKwcInsightModal(${it.id})" class="rounded-xl border border-slate-200/75 bg-[#fbfcfd] hover:bg-slate-50 p-3 text-[11px] space-y-1.5 cursor-pointer transition-colors">
              <div class="flex items-center justify-between gap-2">
                <div class="font-semibold text-slate-900 truncate">${escHomeHtml(it.keyword)}</div>
                ${it.usVsThem ? `<span class="px-1.5 py-0.5 rounded-full border text-[10px] font-semibold shrink-0 ${vsBadgeCls(it.usVsThem)}">${escHomeHtml(it.usVsThem)}</span>` : ''}
              </div>
              <div class="text-slate-600 leading-relaxed line-clamp-2">${escHomeHtml(it.nextAction || '')}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  const catCounts = {};
  list.forEach(k => {
    const c = k.category || 'Core Keywords';
    catCounts[c] = (catCounts[c] || 0) + 1;
  });
  const categories = ['All', ...Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a])];
  if (!categories.includes(kwcActiveCategory)) kwcActiveCategory = 'All';

  if (pillsEl) {
    pillsEl.innerHTML = categories.map(c => {
      const active = kwcActiveCategory === c;
      const cnt = c === 'All' ? list.length : catCounts[c];
      const esc = c.replace(/'/g, "\\'");
      return `<button type="button" onclick="kwcActiveCategory='${esc}';renderKeywordCatcher()" class="h-7 px-2.5 rounded-full border text-[11px] font-medium whitespace-nowrap transition-colors ${active ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">${escHomeHtml(c)} (${cnt})</button>`;
    }).join('');
  }

  const query = (document.getElementById('kwc-search-input')?.value || '').trim().toLowerCase();
  const filtered = list.filter(k => {
    if (kwcActiveCategory !== 'All' && k.category !== kwcActiveCategory) return false;
    if (query && !String(k.keyword || '').toLowerCase().includes(query) && !String(k.category || '').toLowerCase().includes(query)) return false;
    return true;
  });

  tblEl.innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-xs">
        <thead>
          <tr class="bg-[#fbfcfd] border-b border-slate-200/80 text-[11px] text-slate-500">
            <th class="py-3 px-4 font-medium">Keyword</th>
            <th class="py-3 px-4 font-medium">Category</th>
            <th class="py-3 px-4 font-medium">Exists?</th>
            <th class="py-3 px-4 font-medium">Us vs Them</th>
            <th class="py-3 px-4 font-medium">Performance / Type</th>
            <th class="py-3 px-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${filtered.length ? filtered.map(k => {
            const status = getKwcStatus(k);
            const logs = [...(k.ctrLogs || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
            const latest = logs[0] || null;
            const prev = logs[1] || null;
            const delta = (latest && prev) ? Number((latest.ctr - prev.ctr).toFixed(2)) : null;
            const perfOrTypeHtml = status !== 'no'
              ? `<div class="flex flex-wrap items-center gap-1.5">
                   ${latest ? `<span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 font-semibold tabular-nums">${latest.ctr}%</span>` : '<span class="text-slate-400">No CTR</span>'}
                   ${delta !== null ? `<span class="text-[11px] font-semibold tabular-nums ${delta >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${delta >= 0 ? '+' : ''}${delta}%</span>` : ''}
                   <button type="button" onclick="event.stopPropagation();openKwcHistoryModal(${k.id})" class="h-6 px-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 whitespace-nowrap">${logs.length ? `History (${logs.length})` : '+ Log CTR'}</button>
                 </div>`
              : `<div class="inline-flex items-center gap-1">
                   ${['Ordbok', 'FAQ', 'Artikkel'].map(t => `
                     <button type="button" onclick="event.stopPropagation();setKwcContentType(${k.id}, '${t}')" class="px-2 py-0.5 rounded-md border text-[11px] font-medium transition-colors ${k.contentType === t ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">${t}</button>
                   `).join('')}
                 </div>`;
            const compHits = Array.isArray(k.competitorHits) ? k.competitorHits : [];
            const usVsThemHtml = k.usVsThem
              ? `<div class="space-y-1">
                   <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold whitespace-nowrap ${vsBadgeCls(k.usVsThem)}">${escHomeHtml(k.usVsThem)}${k.usRank ? ` #${k.usRank}` : ''}</span>
                   ${compHits.length ? `<div class="text-[10px] text-slate-500 truncate max-w-[160px]" title="${compHits.map(c => `${c.domain}${c.rank ? ` #${c.rank}` : ''}`).join(', ')}">vs ${compHits.map(c => `${escHomeHtml(c.domain)}${c.rank ? ` #${c.rank}` : ''}`).join(', ')}</div>` : ''}
                 </div>`
              : `<span class="text-[11px] text-slate-400">Not scanned</span>`;
            const statusSelectCls = status === 'yes'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : (status === 'needs_update' ? 'border-amber-200 bg-amber-50 text-amber-700' : 'border-slate-200 bg-white text-slate-700');
            const score = typeof k.presentationScore === 'number' ? k.presentationScore : null;
            const scorePill = score !== null
              ? `<span class="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold tabular-nums ${score >= 70 ? 'bg-emerald-100 text-emerald-700' : (score >= 40 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700')}">${score}/100</span>`
              : '';
            return `
              <tr onclick="openKwcInsightModal(${k.id})" class="hover:bg-slate-50/70 transition-colors cursor-pointer">
                <td class="py-3 px-4">
                  <div class="font-semibold text-slate-900">${escHomeHtml(k.keyword)}</div>
                  ${k.usUrl ? `<a href="${escHomeHtml(k.usUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-[10px] text-emerald-600 hover:underline truncate block max-w-[200px]">${escHomeHtml(k.usUrl.replace(/^https?:\/\/[^/]+/, '') || '/')} ↗</a>` : ''}
                </td>
                <td class="py-3 px-4 whitespace-nowrap"><span class="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium whitespace-nowrap">${escHomeHtml(k.category || 'Core Keywords')}</span></td>
                <td class="py-3 px-4 whitespace-nowrap" onclick="event.stopPropagation()">
                  <select onchange="setKwcContentStatus(${k.id}, this.value)" class="h-7 min-w-[116px] px-2 rounded-lg border text-[11px] font-semibold outline-none cursor-pointer ${statusSelectCls}">
                    <option value="yes" ${status === 'yes' ? 'selected' : ''}>Yes</option>
                    <option value="needs_update" ${status === 'needs_update' ? 'selected' : ''}>Needs Update</option>
                    <option value="no" ${status === 'no' ? 'selected' : ''}>No</option>
                  </select>
                </td>
                <td class="py-3 px-4">${usVsThemHtml}</td>
                <td class="py-3 px-4">${perfOrTypeHtml}</td>
                <td class="py-3 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
                  <button type="button" onclick="openKwcInsightModal(${k.id})" class="h-7 px-2.5 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-[11px] font-semibold text-indigo-700 mr-1 inline-flex items-center">Insights${scorePill}</button>
                  <button type="button" onclick="deleteKwcKeyword(${k.id})" title="Delete keyword" class="h-7 px-2 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 text-[11px] font-medium text-rose-600">✕</button>
                </td>
              </tr>
            `;
          }).join('') : `<tr><td colspan="6" class="py-10 px-4 text-center text-xs text-slate-400">No saved keywords yet. Click <strong>Import .csv</strong> or <strong>+ Add Keyword</strong> to start.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function syncSearchHubBar(activeTab) {
  const bar = document.getElementById('search-hub-bar');
  if (bar) bar.classList.remove('hidden');
  ['traffic', 'seo-audit', 'aeo-seo'].forEach(t => {
    const btn = document.getElementById(`sh-hub-tab-${t}`);
    if (btn) {
      btn.className = t === activeTab
        ? 'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors bg-white text-slate-900 shadow-xs'
        : 'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors text-slate-500 hover:text-slate-900';
    }
  });
}

function switchSearchHubTab(tab = 'aeo-seo') {
  activeSearchHubTab = tab;
  if (tab === 'traffic') return openApp('traffic');
  if (tab === 'seo-audit') return openApp('seo-audit');
  return openApp('aeo-seo');
}

function openApp(appId) {
  if (appId === 'channels') {
    hideAllViews();
    syncAllYearSelects(budgetYear);
    activeChannelDetailName = null;
    document.getElementById('view-channels')?.classList.remove('hidden');
    renderChannelsView();
    setActiveNavHighlight('side-app-channels');
    syncRouteUrl('/channels');
    return;
  }
  if (appId === 'budget') {
    hideAllViews();
    syncAllYearSelects(budgetYear);
    document.getElementById('view-budget')?.classList.remove('hidden');
    renderBudgetView();
    setActiveNavHighlight('side-app-budget');
    syncRouteUrl(budgetSubView === 'summary' ? '/budget' : `/budget/${budgetSubView}`);
    return;
  }
  if (appId === 'marketing-reports') {
    hideAllViews();
    syncAllYearSelects(budgetYear);
    activeReportChannel = null;
    document.getElementById('view-marketing-reports')?.classList.remove('hidden');
    renderMarketingReportsView();
    setActiveNavHighlight('side-app-marketing-reports');
    syncRouteUrl('/marketing-reports');
    return;
  }

  if (appId === 'aeo-seo') {
    hideAllViews();
    syncSearchHubBar('aeo-seo');
    document.getElementById('view-aeo-seo')?.classList.remove('hidden');
    if (typeof prefillAeoCompetitors === 'function') prefillAeoCompetitors();
    renderAeoSeoView();
    switchAeoTab(activeAeoTab || 'dashboard');
    setActiveNavHighlight('side-app-traffic');
    syncRouteUrl('/aeo');
    return;
  }
  if (appId === 'seo-audit') {
    hideAllViews();
    syncSearchHubBar('seo-audit');
    document.getElementById('view-seo-audit')?.classList.remove('hidden');
    if (typeof prefillAuditCompetitors === 'function') prefillAuditCompetitors();
    const latestSnap = typeof getLatestSearchSnapshot === 'function' ? getLatestSearchSnapshot() : null;
    if (latestSnap && typeof renderSeoAuditResults === 'function') renderSeoAuditResults(latestSnap);
    const primDom = (document.getElementById('audit-primary-domain')?.value || '').trim();
    if (primDom && (!latestSnap || latestSnap.dateKey !== getTodayDateKey()) && typeof runTechnicalSeoAudit === 'function') {
      runTechnicalSeoAudit({ autoDaily: true });
    }
    switchSeoTab(activeSeoTab || 'overview');
    setActiveNavHighlight('side-app-traffic');
    syncRouteUrl('/seo');
    return;
  }
  if (appId === 'traffic') {
    hideAllViews();
    syncSearchHubBar('traffic');
    document.getElementById('view-traffic')?.classList.remove('hidden');
    if (typeof renderTrafficView === 'function') renderTrafficView();
    setActiveNavHighlight('side-app-traffic');
    syncRouteUrl('/traffic');
    return;
  }

  const app = apps.find(a => a.id === appId);
  if (!app) return;
  hideAllViews();
  syncAllYearSelects(budgetYear);

  if (appId === 'contacts') {
    document.getElementById('view-contacts').classList.remove('hidden');
    renderContactsView();
    syncRouteUrl('/contacts');
  } else if (appId === 'leads') {
    document.getElementById('view-leads').classList.remove('hidden');
    renderLeadsView();
    syncRouteUrl('/leads');
  } else if (appId === 'integrations') {
    document.getElementById('view-integrations').classList.remove('hidden');
    renderIntegrationsView();
    syncRouteUrl('/integrations');
  } else if (appId === 'competitors') {
    document.getElementById('view-competitors').classList.remove('hidden');
    if (typeof closeCompetitorDetail === 'function') closeCompetitorDetail(true);
    renderCompetitorsView();
    syncRouteUrl('/competitors');
  } else if (appId === 'clarity') {
    document.getElementById('view-clarity')?.classList.remove('hidden');
    if (typeof renderClarityView === 'function') renderClarityView();
    syncRouteUrl('/clarity');
  } else if (appId === 'intent') {
    document.getElementById('view-intent')?.classList.remove('hidden');
    if (typeof renderIntentView === 'function') renderIntentView();
    syncRouteUrl('/intent');
  } else if (appId === 'campaigns') {
    document.getElementById('view-campaigns')?.classList.remove('hidden');
    if (typeof closeCampaignDetail === 'function') closeCampaignDetail(true);
    else if (typeof renderCampaignsView === 'function') renderCampaignsView();
    syncRouteUrl('/campaigns');
  } else {
    document.getElementById('view-app-detail').classList.remove('hidden');
    document.getElementById('active-app-breadcrumb').textContent = app.title;
    document.getElementById('active-app-title').textContent = app.title;
    document.getElementById('active-app-desc').textContent = app.description || '';
    document.getElementById('active-app-status').textContent = app.status || 'Active';
    const customWrap = document.getElementById('custom-app-workspace');
    const emptyWrap = document.getElementById('app-detail-empty-fallback');
    if (app.isCustom && customWrap) {
      if (emptyWrap) emptyWrap.classList.add('hidden');
      customWrap.classList.remove('hidden');
      renderCustomAppView(app);
    } else {
      if (customWrap) customWrap.classList.add('hidden');
      if (emptyWrap) emptyWrap.classList.remove('hidden');
      document.getElementById('active-app-empty-title').textContent = `${app.title} Workspace`;
    }
    syncRouteUrl(`/apps/${app.id}`);
  }

  setActiveNavHighlight(`side-app-${app.id}`);
}

const CUSTOM_APPS_STORAGE_KEY = 'modu_custom_apps_v1';

function getCustomAppsList() {
  return apps.filter(a => a.isCustom);
}

function persistCustomAppsLocal() {
  try {
    window.localStorage.setItem(CUSTOM_APPS_STORAGE_KEY, JSON.stringify(getCustomAppsList()));
  } catch {}
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function loadCustomAppsFromStorage() {
  try {
    const raw = window.localStorage.getItem(CUSTOM_APPS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (Array.isArray(list)) {
      list.forEach(ca => {
        if (ca && ca.id && !apps.some(a => a.id === ca.id)) {
          apps.push({
            ...ca,
            isCustom: true,
            illustration: ca.illustration || illustrations.channels,
            actionType: 'open'
          });
        }
      });
    }
  } catch {}
}
loadCustomAppsFromStorage();

function openCreateAppModal(editAppId = null) {
  const modal = document.getElementById('create-app-modal');
  const titleEl = document.getElementById('create-app-modal-title');
  const btnEl = document.getElementById('create-app-submit-btn');
  const editEl = document.getElementById('new-app-edit-id');
  const nameEl = document.getElementById('new-app-name');
  const descEl = document.getElementById('new-app-desc');
  const grpEl = document.getElementById('new-app-group');
  if (!modal) return;

  if (grpEl) {
    grpEl.innerHTML = `<option value="">Ungrouped</option>` + (appGroups || []).map(g => `<option value="${g.id}">${escHomeHtml(g.name)}</option>`).join('');
  }

  const editing = editAppId ? apps.find(a => a.id === editAppId && a.isCustom) : null;
  if (editEl) editEl.value = editing ? editing.id : '';
  if (titleEl) titleEl.textContent = editing ? `Edit ${editing.title}` : 'Create New App';
  if (btnEl) btnEl.textContent = editing ? 'Save Changes' : 'Create App';
  if (nameEl) nameEl.value = editing ? editing.title : '';
  if (descEl) descEl.value = editing ? (editing.description || '') : '';
  if (grpEl) grpEl.value = editing && editing.groupId ? String(editing.groupId) : (appGroups[0]?.id ? String(appGroups[0].id) : '');

  const layoutVal = editing?.layout || 'dashboard';
  document.querySelectorAll('input[name="new-app-layout"]').forEach(r => { r.checked = r.value === layoutVal; });

  const feats = Array.isArray(editing?.features) ? editing.features : ['kpis', 'search', 'csv'];
  document.querySelectorAll('input[name="new-app-feature"]').forEach(c => { c.checked = feats.includes(c.value); });

  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  setTimeout(() => nameEl?.focus(), 40);
}

function closeCreateAppModal() {
  const modal = document.getElementById('create-app-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}

function saveCustomAppFromModal() {
  const editId = (document.getElementById('new-app-edit-id')?.value || '').trim();
  const title = (document.getElementById('new-app-name')?.value || '').trim();
  const desc = (document.getElementById('new-app-desc')?.value || '').trim();
  const grpRaw = document.getElementById('new-app-group')?.value || '';
  const groupId = grpRaw ? Number(grpRaw) : null;
  const layout = document.querySelector('input[name="new-app-layout"]:checked')?.value || 'dashboard';
  const features = Array.from(document.querySelectorAll('input[name="new-app-feature"]:checked')).map(c => c.value);

  if (!title) {
    if (typeof showToast === 'function') showToast('Enter an app name', 'info');
    document.getElementById('new-app-name')?.focus();
    return;
  }

  let targetApp = editId ? apps.find(a => a.id === editId && a.isCustom) : null;
  if (targetApp) {
    targetApp.title = title;
    targetApp.description = desc || `${layout.charAt(0).toUpperCase() + layout.slice(1)} workspace`;
    targetApp.groupId = groupId;
    targetApp.layout = layout;
    targetApp.features = features;
  } else {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom';
    const id = `app-${slug}-${Date.now().toString(36).slice(-4)}`;
    const illMap = {
      dashboard: illustrations.budget || illustrations.channels,
      kanban: illustrations.leads || illustrations.channels,
      table: illustrations.contacts || illustrations.channels,
      notes: illustrations.assistant || illustrations.channels
    };
    targetApp = {
      id,
      groupId,
      title,
      status: 'Active',
      description: desc || `Custom ${layout} workspace`,
      illustration: illMap[layout] || illustrations.channels,
      actionType: 'open',
      isCustom: true,
      layout,
      features,
      items: [],
      notes: '',
      aiSummary: ''
    };
    apps.push(targetApp);
  }

  persistCustomAppsLocal();
  closeCreateAppModal();
  if (typeof renderSidebarApps === 'function') renderSidebarApps();
  if (typeof renderCards === 'function') renderCards();
  if (typeof showToast === 'function') showToast(editId ? `Updated ${targetApp.title}` : `Created ${targetApp.title}`, 'success');
  openApp(targetApp.id);
}

function deleteCustomApp(appId) {
  const idx = apps.findIndex(a => a.id === appId && a.isCustom);
  if (idx === -1) return;
  const name = apps[idx].title;
  apps.splice(idx, 1);
  persistCustomAppsLocal();
  if (typeof renderSidebarApps === 'function') renderSidebarApps();
  if (typeof renderCards === 'function') renderCards();
  if (typeof showToast === 'function') showToast(`Deleted ${name}`, 'success');
  openHub();
}

let customAppSearchQuery = '';
function renderCustomAppView(app) {
  const wrap = document.getElementById('custom-app-workspace');
  if (!wrap || !app) return;
  const items = Array.isArray(app.items) ? app.items : (app.items = []);
  const feats = Array.isArray(app.features) ? app.features : [];
  const hasKpis = feats.includes('kpis') || app.layout === 'dashboard';
  const hasSearch = feats.includes('search');
  const hasCsv = feats.includes('csv');
  const hasAi = feats.includes('ai');
  const hasNotesPanel = feats.includes('notes_panel') || app.layout === 'notes';

  const q = customAppSearchQuery.trim().toLowerCase();
  const filtered = q
    ? items.filter(it => String(it.title || '').toLowerCase().includes(q) || String(it.tag || '').toLowerCase().includes(q) || String(it.status || '').toLowerCase().includes(q))
    : items;

  const doneCount = items.filter(it => it.status === 'Done').length;
  const progCount = items.filter(it => it.status === 'In Progress').length;
  const totalVal = items.reduce((s, it) => s + (Number(it.value) || 0), 0);

  const kpiHtml = hasKpis ? `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Total Items</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${items.length}</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">In Progress</div>
        <div class="text-2xl font-bold text-sky-600 tabular-nums mt-1">${progCount}</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Done</div>
        <div class="text-2xl font-bold text-emerald-600 tabular-nums mt-1">${doneCount}</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Total Value</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${totalVal.toLocaleString('en-US')}</div>
      </div>
    </div>
  ` : '';

  const toolbarHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2.5">
      <div class="flex flex-wrap items-center gap-2">
        ${hasSearch ? `<input type="text" value="${escHomeHtml(customAppSearchQuery)}" oninput="customAppSearchQuery=this.value;renderCustomAppView(apps.find(a=>a.id==='${app.id}'))" placeholder="Filter items..." class="h-8 w-52 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400" />` : ''}
        <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium capitalize">${app.layout || 'dashboard'} layout</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${hasAi ? `<button type="button" id="custom-app-ai-btn" onclick="runCustomAppAiAssist('${app.id}')" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700">✦ AI Assist</button>` : ''}
        ${hasCsv ? `<button type="button" onclick="exportCustomAppCsv('${app.id}')" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700">Export .csv</button>` : ''}
        <button type="button" onclick="openCreateAppModal('${app.id}')" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700">Edit Layout</button>
        <button type="button" onclick="deleteCustomApp('${app.id}')" class="h-8 px-2.5 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-xs font-medium text-rose-600">Delete</button>
      </div>
    </div>
  `;

  const addItemBar = `
    <form onsubmit="event.preventDefault();addCustomAppItem('${app.id}')" class="rounded-2xl border border-slate-200/80 bg-[#fbfcfd] p-3.5 flex flex-wrap items-center gap-2">
      <input id="custom-app-item-title" type="text" placeholder="${app.layout === 'notes' ? 'Add checklist task...' : 'Add new item title...'}" class="flex-1 min-w-[180px] h-8 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400" />
      <input id="custom-app-item-tag" type="text" placeholder="Tag / Owner" class="w-32 h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none" />
      <input id="custom-app-item-val" type="number" placeholder="Value" class="w-24 h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 placeholder-slate-400 tabular-nums focus:outline-none" />
      <select id="custom-app-item-status" class="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800">
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>
      <button type="submit" class="h-8 px-3.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">+ Add</button>
    </form>
  `;

  let bodyHtml = '';
  if (app.layout === 'kanban') {
    const cols = ['To Do', 'In Progress', 'Done'];
    bodyHtml = `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        ${cols.map(col => {
          const colItems = filtered.filter(it => (it.status || 'To Do') === col);
          return `
            <div class="rounded-2xl border border-slate-200/80 bg-[#fbfcfd] p-3.5 space-y-2.5 min-h-[260px]">
              <div class="flex items-center justify-between px-1">
                <span class="text-xs font-semibold text-slate-800">${col}</span>
                <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-semibold text-slate-600 tabular-nums">${colItems.length}</span>
              </div>
              <div class="space-y-2">
                ${colItems.map(it => `
                  <div class="rounded-xl border border-slate-200 bg-white p-3 card-shadow space-y-2">
                    <div class="flex items-start justify-between gap-2">
                      <div class="text-xs font-semibold text-slate-900">${escHomeHtml(it.title)}</div>
                      <button type="button" onclick="deleteCustomAppItem('${app.id}', '${it.id}')" class="text-[11px] text-slate-400 hover:text-rose-600">✕</button>
                    </div>
                    <div class="flex items-center justify-between gap-2 text-[11px]">
                      <span class="text-slate-500">${it.tag ? escHomeHtml(it.tag) : ''}${it.value ? ` · ${Number(it.value).toLocaleString('en-US')}` : ''}</span>
                      <select onchange="updateCustomAppItemStatus('${app.id}', '${it.id}', this.value)" class="h-6 px-1.5 rounded border border-slate-200 bg-slate-50 text-[10px] font-medium text-slate-700">
                        ${cols.map(c2 => `<option value="${c2}" ${c2 === col ? 'selected' : ''}>${c2}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                `).join('') || `<div class="py-8 text-center text-[11px] text-slate-400">No cards</div>`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (app.layout === 'notes') {
    bodyHtml = `
      <div class="rounded-2xl border border-slate-200/80 bg-white card-shadow overflow-hidden">
        <div class="px-5 py-3.5 border-b border-slate-100 text-xs font-semibold text-slate-900">Checklist (${doneCount}/${items.length} done)</div>
        <div class="divide-y divide-slate-100">
          ${filtered.map(it => `
            <div class="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70">
              <label class="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
                <input type="checkbox" ${it.status === 'Done' ? 'checked' : ''} onchange="updateCustomAppItemStatus('${app.id}', '${it.id}', this.checked ? 'Done' : 'To Do')" class="rounded border-slate-300" />
                <span class="text-xs font-medium ${it.status === 'Done' ? 'line-through text-slate-400' : 'text-slate-900'} truncate">${escHomeHtml(it.title)}</span>
              </label>
              <div class="flex items-center gap-2 shrink-0 text-[11px]">
                ${it.tag ? `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${escHomeHtml(it.tag)}</span>` : ''}
                <button type="button" onclick="deleteCustomAppItem('${app.id}', '${it.id}')" class="text-slate-400 hover:text-rose-600">✕</button>
              </div>
            </div>
          `).join('') || `<div class="p-8 text-center text-xs text-slate-400">No tasks yet. Add one above.</div>`}
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="rounded-2xl border border-slate-200/80 bg-white card-shadow overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-[#fbfcfd] border-b border-slate-200/80 text-[11px] text-slate-500">
                <th class="py-3 px-4 font-medium">Item</th>
                <th class="py-3 px-4 font-medium">Tag / Owner</th>
                <th class="py-3 px-4 font-medium">Status</th>
                <th class="py-3 px-4 font-medium text-right">Value</th>
                <th class="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filtered.map(it => `
                <tr class="hover:bg-slate-50/70">
                  <td class="py-3 px-4 font-semibold text-slate-900">${escHomeHtml(it.title)}</td>
                  <td class="py-3 px-4 text-slate-600">${it.tag ? `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px]">${escHomeHtml(it.tag)}</span>` : '—'}</td>
                  <td class="py-3 px-4">
                    <select onchange="updateCustomAppItemStatus('${app.id}', '${it.id}', this.value)" class="h-7 px-2 rounded-lg border border-slate-200 bg-white text-[11px] font-medium text-slate-800">
                      ${['To Do', 'In Progress', 'Done'].map(s => `<option value="${s}" ${s === (it.status || 'To Do') ? 'selected' : ''}>${s}</option>`).join('')}
                    </select>
                  </td>
                  <td class="py-3 px-4 text-right tabular-nums text-slate-700">${it.value ? Number(it.value).toLocaleString('en-US') : '—'}</td>
                  <td class="py-3 px-4 text-right">
                    <button type="button" onclick="deleteCustomAppItem('${app.id}', '${it.id}')" class="h-7 px-2 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 text-[11px] text-rose-600">✕</button>
                  </td>
                </tr>
              `).join('') || `<tr><td colspan="5" class="py-8 text-center text-xs text-slate-400">No items yet. Add your first item above.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  const aiBoxHtml = (hasAi && app.aiSummary) ? `
    <div class="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 text-xs text-indigo-950 space-y-1">
      <div class="text-[11px] font-bold uppercase text-indigo-700">AI Assist Summary</div>
      <div class="leading-relaxed whitespace-pre-line">${escHomeHtml(app.aiSummary)}</div>
    </div>
  ` : '';

  const notesHtml = hasNotesPanel ? `
    <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow space-y-2">
      <div class="text-xs font-semibold text-slate-900">Workspace Notes</div>
      <textarea oninput="updateCustomAppNotes('${app.id}', this.value)" rows="4" placeholder="Write notes, goals, or documentation for ${escHomeHtml(app.title)}..." class="w-full p-3 rounded-xl border border-slate-200 bg-[#fbfcfd] text-xs text-slate-800 focus:outline-none focus:border-slate-400">${escHomeHtml(app.notes || '')}</textarea>
    </div>
  ` : '';

  wrap.innerHTML = `${toolbarHtml}${kpiHtml}${aiBoxHtml}${addItemBar}${bodyHtml}${notesHtml}`;
}

function addCustomAppItem(appId) {
  const app = apps.find(a => a.id === appId && a.isCustom);
  if (!app) return;
  const titleEl = document.getElementById('custom-app-item-title');
  const tagEl = document.getElementById('custom-app-item-tag');
  const valEl = document.getElementById('custom-app-item-val');
  const stEl = document.getElementById('custom-app-item-status');
  const title = (titleEl?.value || '').trim();
  if (!title) { titleEl?.focus(); return; }
  app.items = Array.isArray(app.items) ? app.items : [];
  app.items.unshift({
    id: `it_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title,
    tag: (tagEl?.value || '').trim(),
    value: Number(valEl?.value) || 0,
    status: stEl?.value || 'To Do',
    createdAt: new Date().toISOString()
  });
  persistCustomAppsLocal();
  renderCustomAppView(app);
}

function updateCustomAppItemStatus(appId, itemId, status) {
  const app = apps.find(a => a.id === appId && a.isCustom);
  const item = app?.items?.find(i => i.id === itemId);
  if (!item) return;
  item.status = status;
  persistCustomAppsLocal();
  renderCustomAppView(app);
}

function deleteCustomAppItem(appId, itemId) {
  const app = apps.find(a => a.id === appId && a.isCustom);
  if (!app) return;
  app.items = (app.items || []).filter(i => i.id !== itemId);
  persistCustomAppsLocal();
  renderCustomAppView(app);
}

function updateCustomAppNotes(appId, text) {
  const app = apps.find(a => a.id === appId && a.isCustom);
  if (!app) return;
  app.notes = text;
  persistCustomAppsLocal();
}

function exportCustomAppCsv(appId) {
  const app = apps.find(a => a.id === appId && a.isCustom);
  if (!app) return;
  const rows = [['Title', 'Tag', 'Status', 'Value', 'Created']];
  (app.items || []).forEach(it => {
    rows.push([it.title || '', it.tag || '', it.status || '', String(it.value || 0), it.createdAt || '']);
  });
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${app.id}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function runCustomAppAiAssist(appId) {
  const app = apps.find(a => a.id === appId && a.isCustom);
  if (!app) return;
  const btn = document.getElementById('custom-app-ai-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Thinking...'; }
  try {
    const r = await fetch('/api/gemini-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'chat',
        message: `Summarize the current state and suggest 3 concise next actions for the custom app "${app.title}" (${app.layout} layout). Items: ${JSON.stringify((app.items || []).slice(0, 20))}`,
        geminiApiKey: typeof getSavedGeminiKeyForAssist === 'function' ? getSavedGeminiKeyForAssist() : ''
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data?.ok) throw new Error(data?.error || 'AI assist failed');
    app.aiSummary = data.reply || data.text || 'Summary ready.';
    persistCustomAppsLocal();
    renderCustomAppView(app);
  } catch (err) {
    if (typeof showToast === 'function') showToast(err?.message || 'AI assist failed', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✦ AI Assist'; }
  }
}

let wishlistStatusFilter = 'all';
let wishlistItems = [
  {
    id: 1,
    title: 'Campaign Calendar',
    category: 'New App',
    priority: 'High',
    status: 'Planned',
    author: 'Marketing Team',
    description: 'Shared monthly calendar for launches, newsletters, and paid campaigns across channels.',
    votes: 6,
    voted: false,
    createdAt: '2026-11-20'
  },
  {
    id: 2,
    title: 'HubSpot & Pipedrive Sync',
    category: 'Integration',
    priority: 'High',
    status: 'In Progress',
    author: 'Growth Ops',
    description: 'Two-way sync between Leads stages and external CRM pipelines.',
    votes: 4,
    voted: false,
    createdAt: '2026-11-22'
  },
  {
    id: 3,
    title: 'UTM Link Builder',
    category: 'Automation',
    priority: 'Medium',
    status: 'Requested',
    author: 'Performance Team',
    description: 'Generate and track standardized UTM parameters per channel and campaign.',
    votes: 3,
    voted: false,
    createdAt: '2026-11-24'
  }
];

function toggleWishlistForm(show, editId = null) {
  const panel = document.getElementById('wishlist-form-panel');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  if (editId) {
    const item = wishlistItems.find(w => w.id === editId);
    if (!item) return;
    document.getElementById('wishlist-form-title').textContent = 'Edit Wishlist Item';
    document.getElementById('wish-edit-id').value = String(item.id);
    document.getElementById('wish-title').value = item.title || '';
    document.getElementById('wish-category').value = item.category || 'New App';
    document.getElementById('wish-priority').value = item.priority || 'Medium';
    document.getElementById('wish-status').value = item.status || 'Requested';
    document.getElementById('wish-author').value = item.author || '';
    document.getElementById('wish-desc').value = item.description || '';
  } else {
    document.getElementById('wishlist-form-title').textContent = 'Add App or Feature Request';
    document.getElementById('wish-edit-id').value = '';
    document.getElementById('wish-title').value = '';
    document.getElementById('wish-category').value = 'New App';
    document.getElementById('wish-priority').value = 'Medium';
    document.getElementById('wish-status').value = 'Requested';
    document.getElementById('wish-author').value = '';
    document.getElementById('wish-desc').value = '';
  }
  panel.classList.remove('hidden');
  document.getElementById('wish-title')?.focus();
}

function saveWishlistItem() {
  const editId = document.getElementById('wish-edit-id').value;
  const title = (document.getElementById('wish-title').value || '').trim();
  const category = document.getElementById('wish-category').value || 'New App';
  const priority = document.getElementById('wish-priority').value || 'Medium';
  const status = document.getElementById('wish-status').value || 'Requested';
  const author = (document.getElementById('wish-author').value || '').trim() || 'Team';
  const description = (document.getElementById('wish-desc').value || '').trim();

  if (!title) {
    document.getElementById('wish-title').focus();
    return;
  }

  if (editId) {
    const item = wishlistItems.find(w => w.id === Number(editId));
    if (item) {
      item.title = title;
      item.category = category;
      item.priority = priority;
      item.status = status;
      item.author = author;
      item.description = description;
    }
  } else {
    wishlistItems.unshift({
      id: Date.now(),
      title,
      category,
      priority,
      status,
      author,
      description,
      votes: 1,
      voted: true,
      createdAt: new Date().toISOString().slice(0, 10)
    });
  }

  toggleWishlistForm(false);
  renderWishlistView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function toggleWishVote(id) {
  const item = wishlistItems.find(w => w.id === id);
  if (!item) return;
  if (item.voted) {
    item.voted = false;
    item.votes = Math.max(0, (item.votes || 0) - 1);
  } else {
    item.voted = true;
    item.votes = (item.votes || 0) + 1;
  }
  renderWishlistView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function updateWishStatus(id, newStatus) {
  const item = wishlistItems.find(w => w.id === id);
  if (!item) return;
  item.status = newStatus;
  renderWishlistView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function deleteWishlistItem(id) {
  const item = wishlistItems.find(w => w.id === id);
  confirmDeleteAction(`Delete "${item?.title || 'this wishlist item'}"?`, () => {
    wishlistItems = wishlistItems.filter(w => w.id !== id);
    renderWishlistView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  });
}

function setWishlistStatusFilter(status) {
  wishlistStatusFilter = status;
  document.querySelectorAll('#wishlist-status-filters button[data-wish-filter]').forEach(btn => {
    const active = btn.getAttribute('data-wish-filter') === status;
    btn.className = active
      ? 'px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0f172a] text-white'
      : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-600 hover:bg-slate-50';
  });
  renderWishlistView();
}

function renderWishlistView() {
  const total = wishlistItems.length;
  const requestedCount = wishlistItems.filter(w => w.status === 'Requested').length;
  const plannedCount = wishlistItems.filter(w => w.status === 'Planned' || w.status === 'In Progress').length;
  const shippedCount = wishlistItems.filter(w => w.status === 'Shipped').length;

  const kTotal = document.getElementById('wish-kpi-total');
  const kReq = document.getElementById('wish-kpi-requested');
  const kPlan = document.getElementById('wish-kpi-planned');
  const kShip = document.getElementById('wish-kpi-shipped');
  if (kTotal) kTotal.textContent = String(total);
  if (kReq) kReq.textContent = String(requestedCount);
  if (kPlan) kPlan.textContent = String(plannedCount);
  if (kShip) kShip.textContent = String(shippedCount);

  const query = (document.getElementById('wishlist-search')?.value || '').trim().toLowerCase();
  const sortBy = document.getElementById('wishlist-sort')?.value || 'votes';

  let rows = wishlistItems.filter(w => {
    if (wishlistStatusFilter !== 'all' && w.status !== wishlistStatusFilter) return false;
    if (query) {
      const hay = `${w.title} ${w.category} ${w.description} ${w.author}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const prioRank = { High: 3, Medium: 2, Low: 1 };
  if (sortBy === 'votes') {
    rows = [...rows].sort((a, b) => (b.votes || 0) - (a.votes || 0) || b.id - a.id);
  } else if (sortBy === 'newest') {
    rows = [...rows].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')) || b.id - a.id);
  } else if (sortBy === 'priority') {
    rows = [...rows].sort((a, b) => (prioRank[b.priority] || 0) - (prioRank[a.priority] || 0) || (b.votes || 0) - (a.votes || 0));
  }

  const emptyEl = document.getElementById('wishlist-empty-state');
  const gridEl = document.getElementById('wishlist-grid');
  if (!emptyEl || !gridEl) return;

  if (rows.length === 0) {
    emptyEl.classList.remove('hidden');
    gridEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  gridEl.classList.remove('hidden');

  const prioCls = {
    High: 'bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]',
    Medium: 'bg-[#fffbeb] text-[#b45309] border-[#fde68a]',
    Low: 'bg-slate-100 text-slate-600 border-slate-200'
  };
  const statusCls = {
    Requested: 'bg-slate-100 text-slate-700 border-slate-200',
    Planned: 'bg-[#ede9fe] text-[#6d28d9] border-[#ddd6fe]',
    'In Progress': 'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]',
    Shipped: 'bg-[#d1fae5] text-[#047857] border-[#a7f3d0]'
  };

  gridEl.innerHTML = rows.map(w => `
    <div class="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 card-shadow flex items-start justify-between gap-4">
      <div class="flex items-start gap-3.5 min-w-0 flex-1">
        <button
          type="button"
          onclick="toggleWishVote(${w.id})"
          class="w-12 py-2 rounded-xl border text-center shrink-0 transition-colors ${w.voted ? 'bg-[#0f172a] border-[#0f172a] text-white' : 'bg-[#fbfcfd] border-slate-200 text-slate-700 hover:bg-slate-100'}"
          title="Upvote request"
        >
          <div class="text-[10px] leading-none">▲</div>
          <div class="text-xs font-bold tabular-nums mt-1">${w.votes || 0}</div>
        </button>

        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <h4 class="text-sm font-bold text-slate-900">${w.title}</h4>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200/70">${w.category}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${prioCls[w.priority] || prioCls.Medium}">${w.priority}</span>
          </div>
          ${w.description ? `<p class="text-xs text-slate-600">${w.description}</p>` : ''}
          <div class="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-0.5">
            <span>Requested by <strong class="font-medium text-slate-600">${w.author || 'Team'}</strong></span>
            ${w.createdAt ? `<span>· ${w.createdAt}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <select
          onchange="updateWishStatus(${w.id}, this.value)"
          class="h-7 px-2 rounded-lg border text-[11px] font-semibold cursor-pointer focus:outline-none ${statusCls[w.status] || statusCls.Requested}"
        >
          ${['Requested', 'Planned', 'In Progress', 'Shipped'].map(st => `<option value="${st}" ${w.status === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
        ${renderActionMenuHtml(`toggleWishlistForm(true, ${w.id})`, `deleteWishlistItem(${w.id})`)}
      </div>
    </div>
  `).join('');
}

let activeSettingsCategory = null;
const WORKSPACE_SETTINGS_KEY = 'modu_workspace_settings';
const WORKSPACE_APIS_KEY = 'modu_workspace_apis';
const USER_ACCOUNT_KEY = 'modu_user_account';

let workspaceSettings = (() => {
  try {
    const raw = JSON.parse(localStorage.getItem(WORKSPACE_SETTINGS_KEY) || '{}');
    return {
      name: raw.name || 'Modu',
      logoUrl: raw.logoUrl || '',
      website: raw.website || '',
      description: raw.description || ''
    };
  } catch {
    return { name: 'Modu', logoUrl: '', website: '', description: '' };
  }
})();

let userAccountSettings = (() => {
  try {
    const raw = JSON.parse(localStorage.getItem(USER_ACCOUNT_KEY) || '{}');
    return {
      displayName: raw.displayName || '',
      role: raw.role || '',
      email: raw.email || ''
    };
  } catch {
    return { displayName: '', role: '', email: '' };
  }
})();

let workspaceApis = (() => {
  try {
    const arr = JSON.parse(localStorage.getItem(WORKSPACE_APIS_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
})();

let settingsApiFormOpen = false;
let settingsApiEditId = null;

function persistWorkspaceSettings() {
  try { localStorage.setItem(WORKSPACE_SETTINGS_KEY, JSON.stringify(workspaceSettings)); } catch {}
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function persistUserAccount() {
  try { localStorage.setItem(USER_ACCOUNT_KEY, JSON.stringify(userAccountSettings)); } catch {}
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function persistWorkspaceApis() {
  try { localStorage.setItem(WORKSPACE_APIS_KEY, JSON.stringify(workspaceApis)); } catch {}
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function applyWorkspaceBranding() {
  const logoWrap = document.getElementById('sidebar-brand-logo-wrap');
  const nameEl = document.getElementById('sidebar-brand-name');
  const userEl = document.getElementById('sidebar-user-name');
  if (nameEl) nameEl.textContent = workspaceSettings.name || 'Modu';
  if (userEl) userEl.textContent = userAccountSettings.displayName || userAccountSettings.email || 'Account';
  if (logoWrap) {
    if (workspaceSettings.logoUrl) {
      logoWrap.innerHTML = `<img src="${workspaceSettings.logoUrl}" alt="${workspaceSettings.name || 'Logo'}" class="w-full h-full object-cover" onerror="this.style.display='none'" />`;
    } else {
      logoWrap.innerHTML = `<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1" opacity="0.5"/><rect x="2" y="9" width="5" height="5" rx="1" opacity="0.5"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>`;
    }
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyWorkspaceBranding);
  } else {
    setTimeout(applyWorkspaceBranding, 0);
  }
}

const AI_PAUSED_STORAGE_KEY = 'modu_ai_paused_v1';
const AI_USAGE_LOGS_STORAGE_KEY = 'modu_ai_usage_logs_v1';

function isAiUsagePaused() {
  try {
    return window.localStorage.getItem(AI_PAUSED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function setAiUsagePaused(paused) {
  try {
    window.localStorage.setItem(AI_PAUSED_STORAGE_KEY, paused ? '1' : '0');
  } catch {}
  if (typeof showToast === 'function') {
    showToast(paused ? 'AI usage paused — AI requests are blocked' : 'AI usage resumed', paused ? 'info' : 'success');
  }
  if (typeof renderSettingsView === 'function' && !document.getElementById('view-settings')?.classList.contains('hidden')) {
    renderSettingsView();
  }
}

function toggleAiUsagePaused() {
  setAiUsagePaused(!isAiUsagePaused());
}

function getAiUsageLogs() {
  try {
    const raw = window.localStorage.getItem(AI_USAGE_LOGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function recordAiUsageLog(entry) {
  try {
    const logs = getAiUsageLogs();
    logs.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      ts: new Date().toISOString(),
      endpoint: entry.endpoint || '',
      feature: entry.feature || 'Gemini AI',
      model: entry.model || 'Gemini',
      estTokens: Number(entry.estTokens) || 0,
      status: entry.status || 'success'
    });
    window.localStorage.setItem(AI_USAGE_LOGS_STORAGE_KEY, JSON.stringify(logs.slice(0, 200)));
    if (typeof activeSettingsCategory !== 'undefined' && activeSettingsCategory === 'ai-usage' && typeof renderSettingsView === 'function' && !document.getElementById('view-settings')?.classList.contains('hidden')) {
      renderSettingsView();
    }
  } catch {}
}

function clearAiUsageLogs() {
  try {
    window.localStorage.removeItem(AI_USAGE_LOGS_STORAGE_KEY);
  } catch {}
  if (typeof showToast === 'function') showToast('AI usage history cleared', 'success');
  if (typeof renderSettingsView === 'function') renderSettingsView();
}

function inferAiFeatureName(url, bodyObj) {
  if (url.includes('/api/aeo-check')) return 'AEO Live Scan';
  if (url.includes('/api/keyword-catcher-scan')) return 'Keyword Catcher AI';
  const action = String(bodyObj?.action || '').trim();
  const map = {
    chat: 'AI Assistant Chat',
    enrich_competitor: 'Competitor Autofill',
    enrich_lead: 'Lead Enrichment',
    seo_fixes: 'SEO Fixes',
    seo_audit: 'SEO Audit AI',
    budget_insight: 'Budget Insights'
  };
  if (map[action]) return map[action];
  if (action) return action.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return 'Gemini Assist';
}

(function installAiUsageFetchInterceptor() {
  if (typeof window === 'undefined' || window.__moduAiFetchWrapped || typeof window.fetch !== 'function') return;
  window.__moduAiFetchWrapped = true;
  const origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const url = typeof input === 'string' ? input : (input && input.url ? input.url : '');
    const isPureAi = url.includes('/api/gemini-assist');
    const isHybridAi = url.includes('/api/keyword-catcher-scan') || url.includes('/api/aeo-check');
    if (!isPureAi && !isHybridAi) {
      return origFetch(input, init);
    }

    let bodyObj = {};
    let bodyStr = '';
    try {
      if (init && typeof init.body === 'string') {
        bodyStr = init.body;
        bodyObj = JSON.parse(init.body);
      }
    } catch {}
    const feature = inferAiFeatureName(url, bodyObj);
    const paused = isAiUsagePaused();

    if (paused && isPureAi) {
      recordAiUsageLog({ endpoint: url, feature, model: 'Gemini', estTokens: 0, status: 'blocked' });
      if (typeof showToast === 'function') showToast('AI is paused. Resume in Settings → AI Usage.', 'info');
      return new Response(JSON.stringify({ ok: false, paused: true, error: 'AI usage is paused in Settings → AI Usage.' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    let nextInit = init;
    if (paused && isHybridAi && init && typeof init.body === 'string') {
      try {
        const cloned = { ...bodyObj, geminiApiKey: '', aiPaused: true };
        nextInit = { ...init, body: JSON.stringify(cloned) };
      } catch {}
    }

    const resp = await origFetch(input, nextInit);
    if (!paused || isPureAi) {
      try {
        const clone = resp.clone();
        const respText = await clone.text();
        let data = {};
        try { data = JSON.parse(respText); } catch {}
        const estTokens = Math.max(1, Math.ceil((bodyStr.length + respText.length) / 4));
        recordAiUsageLog({
          endpoint: url,
          feature,
          model: data?.model || (isKwc ? 'gemini-2.5-flash' : 'Gemini'),
          estTokens,
          status: resp.ok && data?.ok !== false ? 'success' : 'error'
        });
      } catch {}
    }
    return resp;
  };
})();

function getSettingsCategories() {
  const dark = typeof isDarkTheme === 'function' && isDarkTheme();
  const dom = (typeof activeTrafficDomain !== 'undefined' && activeTrafficDomain) ? activeTrafficDomain : (workspaceSettings.website || 'modu.team');
  const curBudget = Math.round(budgetTotalByYear[budgetYear] || 0).toLocaleString('en-US');
  const activeApiCnt = workspaceApis.filter(a => a.enabled !== false).length;
  const aiPaused = isAiUsagePaused();
  const aiLogs = getAiUsageLogs();
  return [
    {
      id: 'workspace',
      title: 'Workspace & Branding',
      desc: 'Workspace name, logo, website, description, and fiscal year',
      summary: `${workspaceSettings.name || 'Modu'} · ${budgetYear}`,
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>'
    },
    {
      id: 'apis',
      title: 'APIs & Keys',
      desc: 'Add and manage API keys, ad platforms, and webhook endpoints',
      summary: `${activeApiCnt} active`,
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>'
    },
    {
      id: 'ai-usage',
      title: 'AI Usage',
      desc: 'Monitor Gemini AI requests, estimated tokens, and pause AI features',
      summary: aiPaused ? 'Paused' : `${aiLogs.length} call${aiLogs.length === 1 ? '' : 's'}`,
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>'
    },
    {
      id: 'appearance',
      title: 'Appearance & Layout',
      desc: 'Light or dark theme and sidebar preferences',
      summary: dark ? 'Dark' : 'Light',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>'
    },
    {
      id: 'currency',
      title: 'Budget & Currency',
      desc: 'Display currency and annual budget target',
      summary: `${currency} · ${curBudget} ${currency}`,
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>'
    },
    {
      id: 'channels',
      title: 'Channels',
      desc: 'Edit channel names, types, colors, or delete channels',
      summary: `${channelsList.length} channel${channelsList.length === 1 ? '' : 's'}`,
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 6h16M4 12h10M4 18h14"/>'
    },
    {
      id: 'tracking',
      title: 'Tracking & Clarity',
      desc: 'Add tracked domains, copy install script, and heatmap capture',
      summary: dom,
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>'
    },
    {
      id: 'data',
      title: 'Data & Exports',
      desc: 'Workspace backup, report export, and local cache',
      summary: 'JSON / Report',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>'
    },
    {
      id: 'account',
      title: 'Account & Profile',
      desc: 'Your name, role, email, and session controls',
      summary: userAccountSettings.displayName || 'Set Name',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>'
    }
  ];
}

function openSettingsCategory(catId) {
  activeSettingsCategory = catId || null;
  settingsApiFormOpen = false;
  settingsApiEditId = null;
  renderSettingsView();
  syncRouteUrl(activeSettingsCategory ? `/settings/${activeSettingsCategory}` : '/settings');
}

function closeSettingsCategory() {
  activeSettingsCategory = null;
  settingsApiFormOpen = false;
  settingsApiEditId = null;
  renderSettingsView();
  syncRouteUrl('/settings');
}

function saveSettingsAccount() {
  const displayName = (document.getElementById('set-acc-name')?.value || '').trim();
  const role = (document.getElementById('set-acc-role')?.value || '').trim();
  const email = (document.getElementById('set-acc-email')?.value || '').trim();
  userAccountSettings = { ...userAccountSettings, displayName, role, email };
  persistUserAccount();
  applyWorkspaceBranding();
  renderSettingsView();
  if (typeof showToast === 'function') showToast('Account profile saved', 'success');
}

function saveSettingsWorkspace() {
  const name = (document.getElementById('set-ws-name')?.value || '').trim() || 'Modu';
  const logoUrl = (document.getElementById('set-ws-logo')?.value || '').trim();
  const desc = (document.getElementById('set-ws-desc')?.value || '').trim();
  const yr = document.getElementById('set-ws-year')?.value;
  const dom = (document.getElementById('set-ws-domain')?.value || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];

  workspaceSettings = { ...workspaceSettings, name, logoUrl, website: dom, description: desc };
  persistWorkspaceSettings();
  applyWorkspaceBranding();

  if (yr && yr !== budgetYear) {
    budgetYear = yr;
    try { localStorage.setItem(WORKSPACE_YEAR_STORAGE_KEY, yr); } catch {}
  }
  if (dom && typeof trafficDomains !== 'undefined') {
    if (!trafficDomains.includes(dom)) trafficDomains.unshift(dom);
    activeTrafficDomain = dom;
  }
  renderSettingsView();
  if (typeof showToast === 'function') showToast('Workspace settings saved', 'success');
}

function autoFetchWorkspaceLogoFromDomain() {
  const dom = (document.getElementById('set-ws-domain')?.value || workspaceSettings.website || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
  if (!dom) {
    if (typeof showToast === 'function') showToast('Enter a website domain first', 'error');
    return;
  }
  const url = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(dom)}&sz=128`;
  const logoInp = document.getElementById('set-ws-logo');
  if (logoInp) logoInp.value = url;
  const prevImg = document.getElementById('set-ws-logo-preview');
  if (prevImg) prevImg.innerHTML = `<img src="${url}" class="w-full h-full object-cover" />`;
}

function handleWorkspaceLogoUpload(input) {
  const file = input?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    const logoInp = document.getElementById('set-ws-logo');
    if (logoInp) logoInp.value = dataUrl;
    const prevImg = document.getElementById('set-ws-logo-preview');
    if (prevImg) prevImg.innerHTML = `<img src="${dataUrl}" class="w-full h-full object-cover" />`;
  };
  reader.readAsDataURL(file);
}

function resetWorkspaceLogo() {
  const logoInp = document.getElementById('set-ws-logo');
  if (logoInp) logoInp.value = '';
  workspaceSettings.logoUrl = '';
  persistWorkspaceSettings();
  applyWorkspaceBranding();
  renderSettingsView();
}

function toggleSettingsApiForm(open, editId = null) {
  settingsApiFormOpen = typeof open === 'boolean' ? open : !settingsApiFormOpen;
  settingsApiEditId = editId;
  renderSettingsView();
}

function saveSettingsApi() {
  const name = (document.getElementById('set-api-name')?.value || '').trim();
  const provider = (document.getElementById('set-api-provider')?.value || 'Custom').trim();
  const connectedApp = (document.getElementById('set-api-app')?.value || '').trim();
  const targetChannel = (document.getElementById('set-api-channel')?.value || '').trim();
  const accountId = (document.getElementById('set-api-account-id')?.value || '').trim();
  const key = (document.getElementById('set-api-key')?.value || '').trim();
  const endpoint = (document.getElementById('set-api-endpoint')?.value || '').trim();
  if (!name) {
    if (typeof showToast === 'function') showToast('API name is required', 'error');
    return;
  }
  if (settingsApiEditId) {
    const idx = workspaceApis.findIndex(a => String(a.id) === String(settingsApiEditId));
    if (idx !== -1) {
      workspaceApis[idx] = {
        ...workspaceApis[idx],
        name,
        provider,
        connectedApp,
        targetChannel,
        accountId,
        key: key || workspaceApis[idx].key,
        endpoint
      };
    }
  } else {
    workspaceApis.unshift({
      id: `api_${Date.now()}`,
      name,
      provider,
      connectedApp,
      targetChannel,
      accountId,
      key,
      endpoint,
      enabled: true,
      createdAt: new Date().toISOString()
    });
  }
  persistWorkspaceApis();
  settingsApiFormOpen = false;
  settingsApiEditId = null;
  renderSettingsView();
  if (typeof showToast === 'function') showToast('API saved', 'success');
}

async function syncApiConnection(id, btn) {
  const item = workspaceApis.find(a => String(a.id) === String(id));
  if (!item) return;
  if (!item.key) {
    if (typeof showToast === 'function') showToast('Add an API key / token first', 'error');
    return;
  }

  const isMeta = item.provider === 'Meta Ads' || String(item.key).startsWith('EAA');
  const isGoogleAds = item.provider === 'Google Ads';
  if (!isMeta && !isGoogleAds) {
    item.lastSyncedAt = new Date().toISOString();
    item.lastSyncSummary = `Connected to ${item.connectedApp || 'workspace'}`;
    persistWorkspaceApis();
    renderSettingsView();
    if (typeof showToast === 'function') showToast(`${item.name} verified`, 'success');
    return;
  }

  const prevLabel = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Syncing...';
  }

  try {
    const syncEndpoint = isGoogleAds ? '/api/google-ads-sync' : '/api/meta-sync';
    const syncPayload = isGoogleAds
      ? {
          accessToken: item.key,
          developerToken: item.developerToken || item.endpoint || '',
          customerId: item.accountId || '',
          year: String(budgetYear)
        }
      : {
          accessToken: item.key,
          accountId: item.accountId || '',
          year: String(budgetYear)
        };
    const res = await fetch(syncEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(syncPayload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `Sync failed (${res.status})`);
    }

    const defaultCh = isGoogleAds ? 'Google Ads' : 'Meta Ads';
    const defaultCat = isGoogleAds ? 'Paid Search' : 'Paid Social';
    const chName = (item.targetChannel || defaultCh).trim() || defaultCh;
    if (typeof ensureChannelExists === 'function') ensureChannelExists(chName, defaultCat);

    if (typeof ensureReportsBudgetRow === 'function') {
      const bRow = ensureReportsBudgetRow(budgetYear, chName);
      if (Array.isArray(data.monthlySpend)) {
        for (let m = 0; m < 12; m++) {
          const sp = Number(data.monthlySpend[m]) || 0;
          if (sp > 0 || data.totalSpend > 0) bRow.actual[m] = sp;
        }
      }
    }

    if (typeof ensureReportsChannelMetrics === 'function') {
      const mRow = ensureReportsChannelMetrics(budgetYear, chName);
      const mapSeries = [
        ['impressions', data.monthlyImpressions],
        ['clicks', data.monthlyClicks],
        ['ctr', data.monthlyCtr],
        ['leads', data.monthlyLeads],
        ['conversions', data.monthlyConversions]
      ];
      mapSeries.forEach(([key, arr]) => {
        if (Array.isArray(arr) && arr.length === 12) {
          for (let m = 0; m < 12; m++) {
            mRow[key][m] = Number(arr[m]) || 0;
          }
        }
      });
    }

    if (Array.isArray(data.pages) && data.pages.length) {
      if (!Array.isArray(channelAccountsByName[chName])) channelAccountsByName[chName] = [];
      const accList = channelAccountsByName[chName];
      const upsertAcc = (extId, platform, name, url, followers, posts) => {
        const existing = accList.find(a => (a.externalId && a.externalId === extId) || a.name.toLowerCase() === String(name).toLowerCase());
        if (existing) {
          existing.externalId = extId;
          existing.platform = platform;
          existing.followers = Number(followers) || existing.followers || 0;
          existing.posts = Number(posts) || existing.posts || 0;
          if (url) existing.url = url;
        } else {
          accList.push({
            id: Date.now() + Math.floor(Math.random() * 10000),
            externalId: extId,
            platform,
            name,
            url: url || '',
            logo: '',
            followers: Number(followers) || 0,
            posts: Number(posts) || 0,
            bio: 'Synced from Meta Graph API',
            connectedAt: new Date().toISOString()
          });
        }
      };

      data.pages.forEach(pg => {
        const fbFollowers = pg.followers_count ?? pg.fan_count ?? 0;
        upsertAcc(`fb_${pg.id}`, 'Facebook', pg.name || 'Facebook Page', `https://facebook.com/${pg.id}`, fbFollowers, 0);
        if (pg.instagram_business_account && pg.instagram_business_account.id) {
          const ig = pg.instagram_business_account;
          const igName = ig.username ? `@${ig.username}` : `${pg.name} (IG)`;
          upsertAcc(
            `ig_${ig.id}`,
            'Instagram',
            igName,
            ig.username ? `https://instagram.com/${ig.username}` : '',
            ig.followers_count || 0,
            ig.media_count || 0
          );
        }
      });
    }

    if (data.activeAccount?.id && !item.accountId) {
      item.accountId = data.activeAccount.id;
    }
    const pageCount = Array.isArray(data.pages) ? data.pages.length : 0;
    const campCount = Array.isArray(data.campaigns) ? data.campaigns.length : 0;
    item.lastSyncedAt = new Date().toISOString();
    item.lastSyncSummary = `${Number(data.totalSpend || 0).toLocaleString()} spend · ${Number(data.totalLeads || 0)} leads · ${pageCount} pages · ${campCount} campaigns`;
    item.lastSyncData = {
      activeAccount: data.activeAccount || null,
      totalSpend: data.totalSpend || 0,
      totalImpressions: data.totalImpressions || 0,
      totalClicks: data.totalClicks || 0,
      totalLeads: data.totalLeads || 0,
      totalConversions: data.totalConversions || 0,
      campaigns: Array.isArray(data.campaigns) ? data.campaigns.slice(0, 20) : []
    };

    persistWorkspaceApis();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    renderSettingsView();
    if (typeof renderChannelsView === 'function') renderChannelsView();
    if (typeof renderChannelDetailView === 'function' && activeChannelDetailName) renderChannelDetailView();
    if (typeof renderBudgetView === 'function') renderBudgetView();
    if (typeof renderReportsView === 'function') renderReportsView();
    if (typeof renderHomeView === 'function') renderHomeView();
    if (typeof showToast === 'function') showToast(`Synced ${chName}: ${item.lastSyncSummary}`, 'success');
  } catch (err) {
    if (typeof showToast === 'function') showToast(err?.message || 'Meta sync failed', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = prevLabel || 'Sync';
    }
  }
}

async function syncConnectedApisForApp(appId, btn) {
  const matches = workspaceApis.filter(a => a.enabled !== false && a.key && (!appId || a.connectedApp === appId || a.provider === 'Meta Ads' || a.provider === 'Google Ads'));
  if (!matches.length) {
    if (typeof showToast === 'function') showToast('No active API connected yet. Add one in Settings → APIs.', 'error');
    return;
  }
  for (const api of matches) {
    await syncApiConnection(api.id, btn);
  }
}

let settingsChannelFormOpen = false;
let settingsChannelEditId = null;

function toggleSettingsChannelForm(show, editId = null) {
  settingsChannelFormOpen = typeof show === 'boolean' ? show : !settingsChannelFormOpen;
  settingsChannelEditId = settingsChannelFormOpen ? editId : null;
  renderSettingsView();
}

function saveSettingsChannel() {
  const name = (document.getElementById('set-ch-name')?.value || '').trim();
  const type = (document.getElementById('set-ch-type')?.value || 'Other').trim();
  const color = (document.getElementById('set-ch-color')?.value || '#0f172a').trim();
  if (!name) {
    if (typeof showToast === 'function') showToast('Channel name is required', 'error');
    return;
  }

  if (settingsChannelEditId !== null && settingsChannelEditId !== '') {
    const ch = channelsList.find(c => String(c.id) === String(settingsChannelEditId));
    if (ch) {
      const oldName = ch.name;
      ch.name = name;
      ch.type = type;
      ch.color = color;
      if (oldName && oldName !== name) {
        Object.keys(budgetData || {}).forEach(yr => {
          if (budgetData[yr]?.[oldName]) {
            budgetData[yr][name] = budgetData[yr][oldName];
            delete budgetData[yr][oldName];
          }
        });
        if (typeof reportsMetricsByYear === 'object') {
          Object.keys(reportsMetricsByYear).forEach(yr => {
            if (reportsMetricsByYear[yr]?.[oldName]) {
              reportsMetricsByYear[yr][name] = reportsMetricsByYear[yr][oldName];
              delete reportsMetricsByYear[yr][oldName];
            }
          });
        }
        if (channelAccountsByName?.[oldName]) {
          channelAccountsByName[name] = channelAccountsByName[oldName];
          delete channelAccountsByName[oldName];
        }
        if (channelGoalsByName?.[oldName]) {
          channelGoalsByName[name] = channelGoalsByName[oldName];
          delete channelGoalsByName[oldName];
        }
        (leadEntries || []).forEach(l => {
          if (l.channel === oldName) l.channel = name;
        });
      }
    }
  } else {
    if (channelsList.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      if (typeof showToast === 'function') showToast('Channel already exists', 'error');
      return;
    }
    channelsList.push({
      id: Date.now() + Math.floor(Math.random() * 1000),
      name,
      type,
      color
    });
  }

  settingsChannelFormOpen = false;
  settingsChannelEditId = null;
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderSettingsView();
  if (typeof renderChannelsView === 'function') renderChannelsView();
  if (typeof renderBudgetView === 'function') renderBudgetView();
  if (typeof renderHomeView === 'function') renderHomeView();
  if (typeof showToast === 'function') showToast('Channel saved', 'success');
}

function deleteSettingsChannel(id) {
  const ch = channelsList.find(c => String(c.id) === String(id));
  if (!ch) return;
  const chName = ch.name;
  const needle = String(chName || '').trim().toLowerCase();
  channelsList = channelsList.filter(c => String(c.id) !== String(id));

  const deleteMatchingKey = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    Object.keys(obj).forEach(k => {
      if (String(k).trim().toLowerCase() === needle) delete obj[k];
    });
  };

  Object.keys(budgetData || {}).forEach(yr => deleteMatchingKey(budgetData[yr]));
  if (typeof reportsMetricsByYear === 'object' && reportsMetricsByYear) {
    Object.keys(reportsMetricsByYear).forEach(yr => deleteMatchingKey(reportsMetricsByYear[yr]));
  }
  deleteMatchingKey(channelAccountsByName);
  deleteMatchingKey(channelGoalsByName);

  if (Array.isArray(leadEntries)) {
    leadEntries.forEach(l => {
      if (String(l.channel || '').trim().toLowerCase() === needle) l.channel = '';
    });
  }
  if (Array.isArray(competitorsList)) {
    competitorsList.forEach(c => {
      if (Array.isArray(c.channels)) {
        c.channels = c.channels.filter(cn => String(cn || '').trim().toLowerCase() !== needle);
      }
    });
  }
  if (Array.isArray(workspaceApis)) {
    workspaceApis.forEach(a => {
      if (String(a.targetChannel || '').trim().toLowerCase() === needle) a.targetChannel = '';
    });
  }

  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderSettingsView();
  if (typeof renderChannelsView === 'function') renderChannelsView();
  if (typeof renderBudgetView === 'function') renderBudgetView();
  if (typeof renderHomeView === 'function') renderHomeView();
  if (typeof showToast === 'function') showToast(`Deleted ${chName}`, 'success');
}

function toggleSettingsApiEnabled(id) {
  const item = workspaceApis.find(a => String(a.id) === String(id));
  if (!item) return;
  item.enabled = item.enabled === false;
  persistWorkspaceApis();
  renderSettingsView();
}

function deleteSettingsApi(id) {
  workspaceApis = workspaceApis.filter(a => String(a.id) !== String(id));
  persistWorkspaceApis();
  renderSettingsView();
  if (typeof showToast === 'function') showToast('API removed', 'success');
}

function copySettingsApiKey(id, btn) {
  const item = workspaceApis.find(a => String(a.id) === String(id));
  if (!item?.key) return;
  navigator.clipboard?.writeText(item.key).catch(() => {});
  if (btn) {
    const prev = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => { btn.textContent = prev; }, 1200);
  }
}

function addTrackingDomainFromSettings() {
  const inp = document.getElementById('set-trk-new-domain');
  const dom = (inp?.value || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
  if (!dom) return;
  if (typeof trafficDomains !== 'undefined') {
    if (!trafficDomains.includes(dom)) trafficDomains.unshift(dom);
    activeTrafficDomain = dom;
  }
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderSettingsView();
  if (typeof showToast === 'function') showToast(`Added ${dom}`, 'success');
}

function saveSettingsCurrency() {
  const cur = document.getElementById('set-cur-select')?.value;
  const bud = Number(document.getElementById('set-cur-budget')?.value);
  if (cur) currency = cur;
  if (!isNaN(bud) && bud >= 0) budgetTotalByYear[budgetYear] = bud;
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderSettingsView();
  if (typeof showToast === 'function') showToast('Budget & currency settings saved', 'success');
}

function exportWorkspaceJsonBackup() {
  const payload = {
    exportedAt: new Date().toISOString(),
    workspaceSettings,
    workspaceApis: workspaceApis.map(a => ({ ...a, key: a.key ? '••••' + a.key.slice(-4) : '' })),
    budgetYear,
    currency,
    budgetTotalByYear,
    budgetData,
    channelsList,
    leadEntries,
    integrationsList
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `modu-workspace-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (typeof showToast === 'function') showToast('Workspace backup downloaded', 'success');
}

function clearLocalTrafficCache() {
  if (typeof trafficLiveCache === 'object' && trafficLiveCache) {
    Object.keys(trafficLiveCache).forEach(k => delete trafficLiveCache[k]);
  }
  if (typeof showToast === 'function') showToast('Traffic cache cleared', 'success');
}

function renderSettingsView() {
  const listWrap = document.getElementById('settings-list-view');
  const subWrap = document.getElementById('settings-subpage-view');
  const listEl = document.getElementById('settings-category-list');
  const subTitle = document.getElementById('settings-subpage-title');
  const subDesc = document.getElementById('settings-subpage-desc');
  const subBody = document.getElementById('settings-subpage-body');
  if (!listWrap || !subWrap || !listEl || !subBody) return;

  const cats = getSettingsCategories();
  if (!activeSettingsCategory) {
    listWrap.classList.remove('hidden');
    subWrap.classList.add('hidden');
    listEl.innerHTML = cats.map(c => `
      <button type="button" onclick="openSettingsCategory('${c.id}')" class="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors group">
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-9 h-9 rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-600 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">${c.icon}</svg>
          </div>
          <div class="min-w-0">
            <div class="text-sm font-semibold text-slate-900 group-hover:underline underline-offset-2">${c.title}</div>
            <div class="text-xs text-slate-500 truncate mt-0.5">${c.desc}</div>
          </div>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px] font-medium text-slate-600">${c.summary}</span>
          <svg class="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5l7 7-7 7"/></svg>
        </div>
      </button>
    `).join('');
    return;
  }

  const cat = cats.find(c => c.id === activeSettingsCategory) || cats[0];
  listWrap.classList.add('hidden');
  subWrap.classList.remove('hidden');
  if (subTitle) subTitle.textContent = cat.title;
  if (subDesc) subDesc.textContent = cat.desc;

  const dark = typeof isDarkTheme === 'function' && isDarkTheme();
  const dom = (typeof activeTrafficDomain !== 'undefined' && activeTrafficDomain) ? activeTrafficDomain : (workspaceSettings.website || 'modu.team');

  if (cat.id === 'workspace') {
    subBody.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-5">
        <div class="flex items-center gap-4 pb-4 border-b border-slate-100">
          <div id="set-ws-logo-preview" class="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center overflow-hidden shrink-0 border border-slate-200">
            ${workspaceSettings.logoUrl
              ? `<img src="${workspaceSettings.logoUrl}" class="w-full h-full object-cover" />`
              : `<svg class="w-5 h-5" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1" opacity="0.5"/><rect x="2" y="9" width="5" height="5" rx="1" opacity="0.5"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>`}
          </div>
          <div class="flex-1 min-w-0 space-y-2">
            <div class="text-xs font-semibold text-slate-900">Workspace Logo</div>
            <div class="flex flex-wrap items-center gap-2">
              <label class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 inline-flex items-center cursor-pointer">
                Upload Image
                <input type="file" accept="image/*" class="hidden" onchange="handleWorkspaceLogoUpload(this)" />
              </label>
              <button type="button" onclick="autoFetchWorkspaceLogoFromDomain()" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700">Fetch from Website</button>
              ${workspaceSettings.logoUrl ? `<button type="button" onclick="resetWorkspaceLogo()" class="h-7 px-2.5 rounded-lg text-[11px] font-medium text-rose-600 hover:bg-rose-50">Reset</button>` : ''}
            </div>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Workspace Name</label>
            <input id="set-ws-name" type="text" value="${workspaceSettings.name || 'Modu'}" class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Primary Website Domain</label>
            <input id="set-ws-domain" type="text" value="${dom}" placeholder="example.com" class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Default Fiscal Year</label>
            <select id="set-ws-year" class="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900">
              ${['2025', '2026', '2027'].map(y => `<option value="${y}" ${budgetYear === y ? 'selected' : ''}>${y}</option>`).join('')}
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Logo URL</label>
            <input id="set-ws-logo" type="text" value="${workspaceSettings.logoUrl || ''}" placeholder="https://..." class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Short Description</label>
            <input id="set-ws-desc" type="text" value="${workspaceSettings.description || ''}" placeholder="Company or team summary..." class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
        </div>
        <div class="flex justify-end pt-2 border-t border-slate-100">
          <button type="button" onclick="saveSettingsWorkspace()" class="h-8 px-4 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">Save Workspace</button>
        </div>
      </div>
    `;
  } else if (cat.id === 'apis') {
    const editingItem = settingsApiEditId ? workspaceApis.find(a => String(a.id) === String(settingsApiEditId)) : null;
    const appTargets = [
      ['', 'Not linked'],
      ['channels', 'Channels & Performance'],
      ['budget', 'Budget'],
      ['leads', 'Leads'],
      ['traffic', 'Traffic, SEO & AEO'],
      ['clarity', 'Clarity & Heatmaps'],
      ['gemini', 'Gemini Assistant']
    ];
    const appLabelMap = Object.fromEntries(appTargets);
    subBody.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500">${workspaceApis.length} configured API${workspaceApis.length === 1 ? '' : 's'}</span>
          <button type="button" onclick="toggleSettingsApiForm(true)" class="h-8 px-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">+ Add API</button>
        </div>
        ${settingsApiFormOpen ? `
          <div class="rounded-2xl border border-slate-200 bg-[#fbfcfd] p-4 space-y-3 animate-fade">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-semibold text-slate-900">${editingItem ? 'Edit API' : 'Add API Key / Endpoint'}</h3>
              <button type="button" onclick="toggleSettingsApiForm(false)" class="text-xs text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Name</label>
                <input id="set-api-name" type="text" value="${editingItem?.name || ''}" placeholder="e.g. Meta Ads, HubSpot, Gemini" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Provider</label>
                <select id="set-api-provider" class="w-full h-8 px-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900">
                  ${['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'HubSpot', 'Gemini / AI', 'Webhook', 'Custom'].map(p => `<option value="${p}" ${editingItem?.provider === p ? 'selected' : ''}>${p}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Connect to App</label>
                <select id="set-api-app" class="w-full h-8 px-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900">
                  ${appTargets.map(([val, lbl]) => `<option value="${val}" ${editingItem?.connectedApp === val ? 'selected' : ''}>${lbl}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Target Channel (Optional)</label>
                <input id="set-api-channel" type="text" value="${editingItem?.targetChannel || ''}" placeholder="e.g. Meta Ads or Google Ads" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-[11px] font-medium text-slate-600 mb-1">API Key / OAuth / Graph Token</label>
                <input id="set-api-key" type="password" value="${editingItem?.key || ''}" placeholder="EAAa... (Meta) or ya29... (Google Ads OAuth)" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 font-mono" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Ad Account / Customer ID (Optional)</label>
                <input id="set-api-account-id" type="text" value="${editingItem?.accountId || ''}" placeholder="act_123456 or 123-456-7890" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 font-mono" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Endpoint URL / Google Ads Dev Token</label>
                <input id="set-api-endpoint" type="text" value="${editingItem?.endpoint || ''}" placeholder="https://api.example.com or Google Ads dev token" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-1">
              <button type="button" onclick="toggleSettingsApiForm(false)" class="h-7 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-600">Cancel</button>
              <button type="button" onclick="saveSettingsApi()" class="h-7 px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-medium">Save API</button>
            </div>
          </div>
        ` : ''}
        <div class="rounded-2xl border border-slate-200/80 bg-white divide-y divide-slate-100 card-shadow overflow-hidden">
          ${workspaceApis.length ? workspaceApis.map(a => `
            <div class="px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-sm font-semibold text-slate-900">${a.name}</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-600">${a.provider || 'Custom'}</span>
                  ${a.connectedApp ? `<span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-medium">→ ${appLabelMap[a.connectedApp] || a.connectedApp}</span>` : ''}
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${a.enabled !== false ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">${a.enabled !== false ? 'Active' : 'Paused'}</span>
                </div>
                <div class="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                  ${a.key ? `••••${a.key.slice(-4)}` : 'No key set'}${a.lastSyncSummary ? ` · ${a.lastSyncSummary}` : (a.endpoint ? ` · ${a.endpoint}` : '')}
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${a.key ? `<button type="button" onclick="syncApiConnection('${a.id}', this)" class="h-7 px-2.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-[11px] font-medium">Sync</button>` : ''}
                ${a.key ? `<button type="button" onclick="copySettingsApiKey('${a.id}', this)" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700">Copy</button>` : ''}
                <button type="button" onclick="toggleSettingsApiEnabled('${a.id}')" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700">${a.enabled !== false ? 'Pause' : 'Enable'}</button>
                <button type="button" onclick="toggleSettingsApiForm(true, '${a.id}')" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700">Edit</button>
                <button type="button" onclick="deleteSettingsApi('${a.id}')" class="h-7 px-2 rounded-lg text-[11px] font-medium text-rose-600 hover:bg-rose-50">✕</button>
              </div>
            </div>
          `).join('') : `<div class="p-8 text-center text-xs text-slate-400">No APIs added yet. Click "+ Add API" to connect Meta Graph API, Gemini, or webhooks to an app.</div>`}
        </div>
      </div>
    `;
  } else if (cat.id === 'ai-usage') {
    const paused = isAiUsagePaused();
    const logs = getAiUsageLogs();
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayCalls = logs.filter(l => String(l.ts || '').startsWith(todayStr) && l.status !== 'blocked').length;
    const blockedCalls = logs.filter(l => l.status === 'blocked').length;
    const totalTokens = logs.reduce((s, l) => s + (Number(l.estTokens) || 0), 0);
    const byFeature = {};
    logs.forEach(l => {
      const f = l.feature || 'Gemini AI';
      if (!byFeature[f]) byFeature[f] = { count: 0, tokens: 0, blocked: 0 };
      if (l.status === 'blocked') byFeature[f].blocked += 1;
      else byFeature[f].count += 1;
      byFeature[f].tokens += Number(l.estTokens) || 0;
    });
    const featureRows = Object.entries(byFeature).sort((a, b) => (b[1].count + b[1].blocked) - (a[1].count + a[1].blocked));
    const statusBadge = (st) => {
      if (st === 'blocked') return '<span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">Paused</span>';
      if (st === 'error') return '<span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold">Error</span>';
      return '<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">Success</span>';
    };

    subBody.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl border ${paused ? 'border-amber-200 bg-amber-50/40' : 'border-slate-200/80 bg-white'} p-5 card-shadow flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1 min-w-[220px] flex-1">
            <div class="flex items-center gap-2">
              <span class="text-sm font-semibold text-slate-900">AI Features Status</span>
              <span id="settings-ai-status-pill" class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${paused ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}">${paused ? 'Paused' : 'Active'}</span>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              ${paused
                ? 'All Gemini AI requests (AI Chat, AEO Live Scan, Lead/Competitor Enrichment, SEO Fixes, and Keyword Catcher AI) are currently paused.'
                : 'AI features are active. Every Gemini request made from this workspace is tracked below.'}
            </p>
          </div>
          <button id="settings-ai-pause-btn" type="button" onclick="toggleAiUsagePaused()" class="h-9 px-4 rounded-xl text-xs font-semibold transition-colors shrink-0 ${paused ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-[#0f172a] hover:bg-slate-800 text-white'}">
            ${paused ? 'Resume AI' : 'Pause AI'}
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
            <div class="text-[11px] font-medium text-slate-500">Total AI Calls</div>
            <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${logs.length - blockedCalls}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${blockedCalls ? `${blockedCalls} blocked while paused` : 'Recorded locally'}</div>
          </div>
          <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
            <div class="text-[11px] font-medium text-slate-500">Calls Today</div>
            <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${todayCalls}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${todayStr}</div>
          </div>
          <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
            <div class="text-[11px] font-medium text-slate-500">Est. Tokens Used</div>
            <div class="text-2xl font-bold text-indigo-600 tabular-nums mt-1">${totalTokens.toLocaleString('en-US')}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Prompt + output est.</div>
          </div>
          <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
            <div class="text-[11px] font-medium text-slate-500">Active Features</div>
            <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${featureRows.length}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Distinct AI workflows</div>
          </div>
        </div>

        ${featureRows.length ? `
          <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-3">
            <div class="text-xs font-semibold text-slate-900">Usage by Feature</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${featureRows.map(([name, info]) => `
                <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200/80 bg-[#fbfcfd]">
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-slate-900 truncate">${escHomeHtml(name)}</div>
                    <div class="text-[11px] text-slate-500">${info.tokens.toLocaleString('en-US')} est. tokens</div>
                  </div>
                  <div class="text-right shrink-0">
                    <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold tabular-nums">${info.count} call${info.count === 1 ? '' : 's'}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="rounded-2xl border border-slate-200/80 bg-white card-shadow overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
            <div class="text-xs font-semibold text-slate-900">Recent AI Activity</div>
            ${logs.length ? `<button type="button" onclick="clearAiUsageLogs()" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-600">Clear History</button>` : ''}
          </div>
          ${logs.length ? `
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="bg-[#fbfcfd] border-b border-slate-200/80 text-[11px] text-slate-500">
                    <th class="py-2.5 px-4 font-medium">Time</th>
                    <th class="py-2.5 px-4 font-medium">Feature</th>
                    <th class="py-2.5 px-4 font-medium">Model</th>
                    <th class="py-2.5 px-4 font-medium">Est. Tokens</th>
                    <th class="py-2.5 px-4 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${logs.slice(0, 50).map(l => `
                    <tr>
                      <td class="py-2.5 px-4 text-[11px] text-slate-500 whitespace-nowrap">${new Date(l.ts).toLocaleString()}</td>
                      <td class="py-2.5 px-4 font-medium text-slate-900">${escHomeHtml(l.feature || 'Gemini AI')}</td>
                      <td class="py-2.5 px-4 text-[11px] text-slate-600">${escHomeHtml(l.model || 'Gemini')}</td>
                      <td class="py-2.5 px-4 text-[11px] text-slate-600 tabular-nums">${(Number(l.estTokens) || 0).toLocaleString('en-US')}</td>
                      <td class="py-2.5 px-4 text-right">${statusBadge(l.status)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : `<div class="p-8 text-center text-xs text-slate-400">No AI requests recorded yet. Use AI Assistant, AEO Live Scan, or Enrichment to see usage here.</div>`}
        </div>
      </div>
    `;
  } else if (cat.id === 'channels') {
    const yearObj = budgetData[budgetYear] || {};
    Object.keys(yearObj).forEach(chName => {
      if (typeof ensureChannelExists === 'function') ensureChannelExists(chName);
    });
    (leadEntries || []).forEach(l => {
      if (l.channel && typeof ensureChannelExists === 'function') ensureChannelExists(l.channel);
    });
    const editingCh = settingsChannelEditId !== null && settingsChannelEditId !== ''
      ? channelsList.find(c => String(c.id) === String(settingsChannelEditId))
      : null;
    const chTypes = ['Paid Social', 'Paid Search', 'Organic', 'Outbound', 'Partner', 'Referral', 'Other'];
    subBody.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500">${channelsList.length} configured channel${channelsList.length === 1 ? '' : 's'}</span>
          <button type="button" onclick="toggleSettingsChannelForm(true)" class="h-8 px-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">+ Add Channel</button>
        </div>
        ${settingsChannelFormOpen ? `
          <div class="rounded-2xl border border-slate-200 bg-[#fbfcfd] p-4 space-y-3 animate-fade">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-semibold text-slate-900">${editingCh ? `Edit ${editingCh.name}` : 'Add Channel'}</h3>
              <button type="button" onclick="toggleSettingsChannelForm(false)" class="text-xs text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Channel Name</label>
                <input id="set-ch-name" type="text" value="${editingCh?.name || ''}" placeholder="e.g. Meta Ads" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Type</label>
                <select id="set-ch-type" class="w-full h-8 px-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900">
                  ${chTypes.map(t => `<option value="${t}" ${(editingCh?.type || 'Other') === t ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Color</label>
                <input id="set-ch-color" type="color" value="${editingCh?.color || '#0ea5e9'}" class="w-full h-8 px-1 rounded-lg border border-slate-200 bg-white cursor-pointer" />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-1">
              <button type="button" onclick="toggleSettingsChannelForm(false)" class="h-7 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-600">Cancel</button>
              <button type="button" onclick="saveSettingsChannel()" class="h-7 px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-medium">Save Channel</button>
            </div>
          </div>
        ` : ''}
        <div class="rounded-2xl border border-slate-200/80 bg-white divide-y divide-slate-100 card-shadow overflow-hidden">
          ${channelsList.length ? channelsList.map(ch => {
            const bEntry = Object.entries(yearObj).find(([k]) => k.toLowerCase() === ch.name.toLowerCase());
            const bRow = bEntry ? bEntry[1] : null;
            const planned = bRow ? Math.round(bRow.planned.reduce((a, b) => a + (Number(b) || 0), 0)) : 0;
            const actual = bRow ? Math.round(bRow.actual.reduce((a, b) => a + (Number(b) || 0), 0)) : 0;
            const leadsCnt = (leadEntries || []).filter(l => String(l.channel || '').toLowerCase() === ch.name.toLowerCase()).length;
            const escName = ch.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return `
              <div class="px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  ${renderChannelIconHtml(ch.name, 'w-7 h-7', ch.color)}
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <button type="button" onclick="openApp('channels');openChannelDetail('${escName}')" class="text-sm font-semibold text-slate-900 hover:underline truncate text-left">${ch.name}</button>
                      <span class="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-600">${ch.type || 'Other'}</span>
                    </div>
                    <div class="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                      ${budgetYear}: ${planned.toLocaleString()} ${currency} planned · ${actual.toLocaleString()} ${currency} actual · ${leadsCnt} lead${leadsCnt === 1 ? '' : 's'}
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" onclick="toggleSettingsChannelForm(true, '${ch.id}')" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700">Edit</button>
                  <button type="button" onclick="deleteSettingsChannel('${ch.id}')" class="h-7 px-2 rounded-lg text-[11px] font-medium text-rose-600 hover:bg-rose-50">✕</button>
                </div>
              </div>
            `;
          }).join('') : `<div class="p-8 text-center text-xs text-slate-400">No channels yet. Click "+ Add Channel" to create one.</div>`}
        </div>
      </div>
    `;
  } else if (cat.id === 'appearance') {
    subBody.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow divide-y divide-slate-100">
        <div class="py-3 first:pt-0 flex items-center justify-between gap-4">
          <div>
            <div class="text-sm font-medium text-slate-900">Theme</div>
            <div class="text-xs text-slate-500">Switch between Light and Dark mode</div>
          </div>
          <button type="button" onclick="toggleDarkMode(); renderSettingsView();" class="h-8 px-3.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800">${dark ? 'Switch to Light' : 'Switch to Dark'}</button>
        </div>
        <div class="py-3 last:pb-0 flex items-center justify-between gap-4">
          <div>
            <div class="text-sm font-medium text-slate-900">Sidebar</div>
            <div class="text-xs text-slate-500">Collapse or expand the left navigation rail</div>
          </div>
          <button type="button" onclick="toggleSidebar(); renderSettingsView();" class="h-8 px-3.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800">${sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}</button>
        </div>
      </div>
    `;
  } else if (cat.id === 'currency') {
    subBody.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Display Currency</label>
            <select id="set-cur-select" class="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900">
              ${['kr', 'EUR', 'USD', 'SEK', 'DKK'].map(c => `<option value="${c}" ${currency === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Annual Budget Target (${budgetYear})</label>
            <input id="set-cur-budget" type="number" min="0" step="1000" value="${Math.round(budgetTotalByYear[budgetYear] || 0)}" class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 tabular-nums" />
          </div>
        </div>
        <div class="flex justify-end pt-2 border-t border-slate-100">
          <button type="button" onclick="saveSettingsCurrency()" class="h-8 px-4 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">Save Budget & Currency</button>
        </div>
      </div>
    `;
  } else if (cat.id === 'tracking') {
    const snippet = typeof getTrafficSnippetHtml === 'function' ? getTrafficSnippetHtml(dom) : '';
    const domList = typeof trafficDomains !== 'undefined' && Array.isArray(trafficDomains) ? trafficDomains : [dom];
    subBody.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <input id="set-trk-new-domain" type="text" placeholder="Add domain (e.g. site.no)" class="flex-1 min-w-[180px] h-8 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          <button type="button" onclick="addTrackingDomainFromSettings()" class="h-8 px-3 rounded-lg bg-[#0f172a] text-white text-xs font-medium">+ Add Domain</button>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${domList.map(d => `<button type="button" onclick="activeTrafficDomain='${d}'; renderSettingsView();" class="px-2.5 py-1 rounded-full text-[11px] font-medium ${d === dom ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${d}</button>`).join('')}
        </div>
        <div class="pt-2 border-t border-slate-100 space-y-2">
          <div class="text-sm font-medium text-slate-900">Install Script (${dom})</div>
          <div class="flex flex-col sm:flex-row gap-2">
            <code class="flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-800 overflow-x-auto whitespace-nowrap">${snippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>
            <button type="button" onclick="copyTrafficSnippet(this)" class="h-8 px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-medium shrink-0">Copy Script</button>
          </div>
        </div>
      </div>
    `;
  } else if (cat.id === 'data') {
    subBody.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow divide-y divide-slate-100">
        <div class="py-3 first:pt-0 flex items-center justify-between gap-4">
          <div>
            <div class="text-sm font-medium text-slate-900">Export Workspace Backup</div>
            <div class="text-xs text-slate-500">Download all budgets, channels, leads, APIs, and settings as JSON</div>
          </div>
          <button type="button" onclick="exportWorkspaceJsonBackup()" class="h-8 px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-medium">Download JSON</button>
        </div>
        <div class="py-3 flex items-center justify-between gap-4">
          <div>
            <div class="text-sm font-medium text-slate-900">Custom Report Builder</div>
            <div class="text-xs text-slate-500">Generate formatted reports of selected metrics</div>
          </div>
          <button type="button" onclick="openCustomReportModal()" class="h-8 px-3.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800">Open Export →</button>
        </div>
        <div class="py-3 last:pb-0 flex items-center justify-between gap-4">
          <div>
            <div class="text-sm font-medium text-slate-900">Clear Traffic Cache</div>
            <div class="text-xs text-slate-500">Force fresh fetch from Supabase on next Traffic load</div>
          </div>
          <button type="button" onclick="clearLocalTrafficCache()" class="h-8 px-3.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800">Clear Cache</button>
        </div>
      </div>
    `;
  } else {
    subBody.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Your Name</label>
            <input id="set-acc-name" type="text" value="${userAccountSettings.displayName || ''}" placeholder="e.g. Ola Nordmann" class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Role / Title</label>
            <input id="set-acc-role" type="text" value="${userAccountSettings.role || ''}" placeholder="e.g. Marketing Lead" class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Email</label>
            <input id="set-acc-email" type="email" value="${userAccountSettings.email || ''}" placeholder="name@company.com" class="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-slate-100">
          <button type="button" onclick="handleLogout()" class="h-8 px-3.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium">Sign Out</button>
          <button type="button" onclick="saveSettingsAccount()" class="h-8 px-4 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">Save Account</button>
        </div>
      </div>
    `;
  }
}

function openSection(sec, subCat = null) {
  hideAllViews();
  if (sec === 'wishlist') {
    document.getElementById('view-wishlist').classList.remove('hidden');
    renderWishlistView();
    syncRouteUrl('/wishlist');
  } else if (sec === 'settings') {
    activeSettingsCategory = subCat || null;
    document.getElementById('view-settings').classList.remove('hidden');
    renderSettingsView();
    syncRouteUrl(activeSettingsCategory ? `/settings/${activeSettingsCategory}` : '/settings');
  } else {
    document.getElementById('view-generic-section').classList.remove('hidden');
    const titles = {
      wishlist: { t: 'Wishlist', d: 'Add proposals and requests for new marketing apps.' },
      settings: { t: 'Settings', d: 'Configure workspace preferences and access.' }
    };
    document.getElementById('generic-section-title').textContent = titles[sec].t;
    document.getElementById('generic-section-desc').textContent = titles[sec].d;
    syncRouteUrl(`/${sec}`);
  }
  setActiveNavHighlight(`nav-${sec}`);
}

function formatCurrency(amount) {
  if (!totalBudget || totalBudget <= 0) return '—';
  return `${Math.round(amount).toLocaleString()} ${currency}`;
}

let pendingConfirmAction = null;

function closeConfirmModal() {
  pendingConfirmAction = null;
  document.getElementById('modu-confirm-modal')?.classList.add('hidden');
}

function confirmDeleteAction(message, onConfirm) {
  pendingConfirmAction = onConfirm;
  let modal = document.getElementById('modu-confirm-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modu-confirm-modal';
    modal.className = 'hidden fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-[1px] flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="w-full max-w-xs rounded-2xl border border-slate-200 bg-white card-shadow p-5 space-y-4 animate-fade" onclick="event.stopPropagation()">
        <div class="space-y-1">
          <h3 class="text-sm font-bold text-slate-900">Confirm delete</h3>
          <p id="modu-confirm-msg" class="text-xs text-slate-500 leading-relaxed"></p>
        </div>
        <div class="flex items-center justify-end gap-2 pt-1">
          <button onclick="closeConfirmModal()" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-600">Cancel</button>
          <button id="modu-confirm-yes" class="h-8 px-3.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition-colors">Delete</button>
        </div>
      </div>
    `;
    modal.addEventListener('click', closeConfirmModal);
    document.body.appendChild(modal);
    document.getElementById('modu-confirm-yes').addEventListener('click', () => {
      const fn = pendingConfirmAction;
      closeConfirmModal();
      if (typeof fn === 'function') fn();
    });
  }
  document.getElementById('modu-confirm-msg').textContent = message || 'Are you sure you want to delete this item?';
  modal.classList.remove('hidden');
}

function closeActionPopover() {
  document.getElementById('modu-action-popover')?.classList.add('hidden');
}

function openActionPopover(btn, event) {
  if (event) event.stopPropagation();
  let pop = document.getElementById('modu-action-popover');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'modu-action-popover';
    pop.className = 'hidden fixed z-50 w-32 rounded-xl border border-slate-200/90 bg-white shadow-lg p-1 text-xs animate-fade';
    pop.addEventListener('click', e => e.stopPropagation());
    document.body.appendChild(pop);
    document.addEventListener('click', closeActionPopover);
    window.addEventListener('scroll', closeActionPopover, true);
  }

  const editCode = btn.getAttribute('data-edit') || '';
  const delCode = btn.getAttribute('data-del') || '';

  if (!pop.classList.contains('hidden') && pop._anchorBtn === btn) {
    closeActionPopover();
    return;
  }
  pop._anchorBtn = btn;

  pop.innerHTML = `
    ${editCode ? `<button type="button" id="modu-pop-edit" class="w-full text-left px-2.5 py-1.5 rounded-lg text-slate-700 hover:bg-slate-100 font-medium transition-colors">Edit</button>` : ''}
    ${delCode ? `<button type="button" id="modu-pop-del" class="w-full text-left px-2.5 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 font-medium transition-colors">Delete</button>` : ''}
  `;

  if (editCode) {
    document.getElementById('modu-pop-edit').onclick = () => {
      closeActionPopover();
      new Function(editCode)();
    };
  }
  if (delCode) {
    document.getElementById('modu-pop-del').onclick = () => {
      closeActionPopover();
      new Function(delCode)();
    };
  }

  pop.classList.remove('hidden');
  const rect = btn.getBoundingClientRect();
  const popW = 128;
  let left = rect.right - popW;
  if (left < 8) left = rect.left;
  let top = rect.bottom + 4;
  if (top + 80 > window.innerHeight) top = rect.top - 74;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function renderActionMenuHtml(editCode, delCode, extraBtnClass = '') {
  const escAttr = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `
    <button
      type="button"
      data-edit="${escAttr(editCode)}"
      data-del="${escAttr(delCode)}"
      onclick="openActionPopover(this, event)"
      title="Actions"
      class="w-7 h-7 rounded-lg border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-900 inline-flex items-center justify-center transition-colors ${extraBtnClass}"
    >
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="5" cy="12" r="1.7"/>
        <circle cx="12" cy="12" r="1.7"/>
        <circle cx="19" cy="12" r="1.7"/>
      </svg>
    </button>
  `;
}

function changeChannelsYear(yr) {
  requestYearChange(yr, document.getElementById('channels-year'));
}

function getConnectedBudgetTotals(year = budgetYear) {
  const yearObj = budgetData[year] || {};
  const channels = Object.keys(yearObj);
  let channelPlannedSum = 0;
  let channelActualSum = 0;
  channels.forEach(ch => {
    channelPlannedSum += yearObj[ch].planned.reduce((a, b) => a + b, 0);
    channelActualSum += yearObj[ch].actual.reduce((a, b) => a + b, 0);
  });
  const annualTarget = budgetTotalByYear[year] || 0;
  const totalPlanned = annualTarget > 0 ? annualTarget : channelPlannedSum;
  return { yearObj, channels, totalPlanned, channelPlannedSum, totalActual: channelActualSum };
}

function getChannelBudgetStats(channelName, year = budgetYear) {
  const { yearObj, totalPlanned, totalActual } = getConnectedBudgetTotals(year);
  const row = yearObj[channelName];
  if (!row) return { hasBudget: false, plannedNok: 0, actualNok: 0, plannedShare: 0, actualShare: 0 };
  const plannedNok = row.planned.reduce((a, b) => a + b, 0);
  const actualNok = row.actual.reduce((a, b) => a + b, 0);
  const plannedShare = totalPlanned > 0 ? (plannedNok / totalPlanned) * 100 : 0;
  const actualShare = totalActual > 0 ? (actualNok / totalActual) * 100 : 0;
  return { hasBudget: true, plannedNok, actualNok, plannedShare, actualShare };
}

const CHANNEL_PALETTE = ['#7c3aed', '#10b981', '#0ea5e9', '#f59e0b', '#f43f5e', '#6366f1', '#14b8a6', '#ec4899'];

let channelsList = [
  { id: 1, name: 'LinkedIn Ads', type: 'Paid Social', color: '#7c3aed' },
  { id: 2, name: 'Meta Ads', type: 'Paid Social', color: '#10b981' },
  { id: 3, name: 'Google Ads', type: 'Paid Search', color: '#0ea5e9' },
  { id: 4, name: 'Organic Search', type: 'Organic', color: '#f59e0b' },
  { id: 5, name: 'Email Marketing', type: 'Outbound', color: '#6366f1' },
  { id: 6, name: 'Partnerships', type: 'Partner', color: '#14b8a6' }
];

function getChannelNames() {
  return channelsList.map(c => c.name);
}

function getChannelColor(name, fallbackIdx = 0) {
  const found = channelsList.find(c => c.name.toLowerCase() === String(name || '').toLowerCase());
  return found?.color || CHANNEL_PALETTE[fallbackIdx % CHANNEL_PALETTE.length];
}

function renderChannelIconHtml(name, sizeClass = 'w-6 h-6', colorOverride = '') {
  const n = String(name || '').trim().toLowerCase();
  const color = colorOverride || getChannelColor(name);
  const isSmall = sizeClass.includes('w-3.5') || sizeClass.includes('w-4');
  const iconPad = isSmall ? 'p-0.5' : 'p-1';
  const radius = isSmall ? 'rounded' : 'rounded-lg';

  let svg = '';
  let bg = '#ffffff';
  let border = 'border-slate-200/80';

  if (n.includes('linkedin')) {
    bg = '#0A66C2';
    border = 'border-[#0A66C2]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full fill-white"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`;
  } else if (n.includes('instagram')) {
    bg = '#E1306C';
    border = 'border-[#E1306C]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full stroke-white fill-none" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="fill-white stroke-none"/></svg>`;
  } else if (n.includes('meta')) {
    bg = '#0081FB';
    border = 'border-[#0081FB]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full stroke-white fill-none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c-1.8-2.9-3.6-4.4-5.4-4.4C4.2 7.6 2.5 9.6 2.5 12.2c0 2.5 1.5 4.2 3.4 4.2 1.6 0 3.1-1.2 4.9-4.1l1.2-1.9 1.2 1.9c1.8 2.9 3.3 4.1 4.9 4.1 1.9 0 3.4-1.7 3.4-4.2 0-2.6-1.7-4.6-4.1-4.6-1.8 0-3.6 1.5-5.4 4.4Z"/></svg>`;
  } else if (n.includes('facebook')) {
    bg = '#0866FF';
    border = 'border-[#0866FF]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full fill-white"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.89 1.41-3.89 4v2.17H7.8v3h2.57V21h3.13Z"/></svg>`;
  } else if (n.includes('google')) {
    bg = '#ffffff';
    border = 'border-slate-200';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full"><path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2.1 3v2.5h3.4c2-1.8 3-4.5 3-7.3Z"/><path fill="#34A853" d="M12 22c2.8 0 5.1-.9 6.8-2.5l-3.4-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H2.8v2.6C4.5 19.8 8 22 12 22Z"/><path fill="#FBBC05" d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H2.8C2.3 8.9 2 10.4 2 12s.3 3.1.8 4.4l3.5-2.6Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.9.5 4 1.5l3-3C17.1 2.8 14.8 2 12 2 8 2 4.5 4.2 2.8 7.6l3.5 2.6C7.1 7.8 9.4 6 12 6Z"/></svg>`;
  } else if (n.includes('youtube')) {
    bg = '#FF0000';
    border = 'border-[#FF0000]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full fill-white"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z"/></svg>`;
  } else if (n.includes('tiktok')) {
    bg = '#0f172a';
    border = 'border-[#0f172a]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full fill-white"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.9-2.5V9.7a5.7 5.7 0 1 0 5.1 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6Z"/></svg>`;
  } else if (n.includes('twitter') || n === 'x' || n.includes('x /')) {
    bg = '#0f172a';
    border = 'border-[#0f172a]';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full fill-white"><path d="M18.2 3H21l-6.5 7.4L22 21h-5.9l-4.6-6-5.3 6H3.4l7-8L3 3h6l4.2 5.5L18.2 3Zm-1 16.2h1.6L8 4.7H6.3l10.9 14.5Z"/></svg>`;
  } else if (n.includes('email') || n.includes('mail') || n.includes('newsletter')) {
    bg = color;
    border = 'border-transparent';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full stroke-white fill-none" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
  } else if (n.includes('seo') || n.includes('aeo') || n.includes('organic') || n.includes('web')) {
    bg = color;
    border = 'border-transparent';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full stroke-white fill-none" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
  } else if (n.includes('event') || n.includes('webinar') || n.includes('messe')) {
    bg = color;
    border = 'border-transparent';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full stroke-white fill-none" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;
  } else if (n.includes('partner') || n.includes('referral') || n.includes('affiliate')) {
    bg = color;
    border = 'border-transparent';
    svg = `<svg viewBox="0 0 24 24" class="w-full h-full stroke-white fill-none" stroke-width="2"><circle cx="9" cy="7" r="3"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 1.5 4.5 4"/></svg>`;
  } else {
    const mono = (String(name || '?').trim().slice(0, 2) || '?').toUpperCase();
    return `<span class="${sizeClass} ${radius} inline-flex items-center justify-center text-[10px] font-bold text-white shrink-0" style="background:${color}">${mono}</span>`;
  }

  return `<span class="${sizeClass} ${radius} ${iconPad} inline-flex items-center justify-center border ${border} shrink-0 overflow-hidden" style="background:${bg}">${svg}</span>`;
}

function ensureChannelExists(name, type = 'Other') {
  const trimmed = String(name || '').trim();
  if (!trimmed) return null;
  const existing = channelsList.find(c => c.name.toLowerCase() === trimmed.toLowerCase());
  if (existing) return existing;
  const next = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: trimmed,
    type,
    color: CHANNEL_PALETTE[channelsList.length % CHANNEL_PALETTE.length]
  };
  channelsList.push(next);
  return next;
}

function toggleChannelForm(show, editId = null) {
  const panel = document.getElementById('channel-form-panel');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');

  if (editId) {
    const ch = channelsList.find(c => c.id === editId);
    if (!ch) return;
    document.getElementById('channel-form-title').textContent = 'Edit Channel';
    document.getElementById('ch-edit-id').value = String(ch.id);
    document.getElementById('ch-name').value = ch.name;
    document.getElementById('ch-type').value = ch.type || 'Other';
    document.getElementById('ch-color').value = ch.color || CHANNEL_PALETTE[0];
  } else {
    document.getElementById('channel-form-title').textContent = 'Add Channel';
    document.getElementById('ch-edit-id').value = '';
    document.getElementById('ch-name').value = '';
    document.getElementById('ch-type').value = 'Paid Social';
    document.getElementById('ch-color').value = CHANNEL_PALETTE[channelsList.length % CHANNEL_PALETTE.length];
  }
  document.getElementById('ch-name').focus();
}

function saveChannel() {
  const editId = document.getElementById('ch-edit-id').value;
  const name = (document.getElementById('ch-name').value || '').trim();
  const type = document.getElementById('ch-type').value || 'Other';
  const color = document.getElementById('ch-color').value || CHANNEL_PALETTE[0];

  if (!name) {
    document.getElementById('ch-name').focus();
    return;
  }

  if (editId) {
    const idx = channelsList.findIndex(c => c.id === Number(editId));
    if (idx !== -1) {
      const oldName = channelsList[idx].name;
      channelsList[idx] = { ...channelsList[idx], name, type, color };
      if (oldName !== name) {
        Object.keys(budgetData).forEach(yr => {
          if (budgetData[yr] && budgetData[yr][oldName]) {
            budgetData[yr][name] = budgetData[yr][oldName];
            delete budgetData[yr][oldName];
          }
        });
        leadEntries.forEach(l => {
          if (l.channel === oldName) l.channel = name;
        });
      }
    }
  } else {
    const dup = channelsList.find(c => c.name.toLowerCase() === name.toLowerCase());
    if (dup) {
      dup.type = type;
      dup.color = color;
    } else {
      channelsList.push({ id: Date.now(), name, type, color });
    }
  }

  toggleChannelForm(false);
  renderChannelsView();
}

function deleteChannel(id) {
  const ch = channelsList.find(c => String(c.id) === String(id));
  if (!ch) return;
  confirmDeleteAction(`Delete channel "${ch.name || 'this channel'}"?`, () => {
    deleteSettingsChannel(ch.id);
  });
}

function getChartTooltipEl() {
  let el = document.getElementById('modu-chart-tooltip');
  if (!el) {
    el = document.createElement('div');
    el.id = 'modu-chart-tooltip';
    el.className = 'fixed z-50 pointer-events-none hidden px-3 py-2 rounded-xl bg-white text-slate-900 text-[11px] shadow-lg border border-slate-200/90 tabular-nums whitespace-nowrap';
    document.body.appendChild(el);
  }
  return el;
}

function showChartTooltip(clientX, clientY, html) {
  const el = getChartTooltipEl();
  el.innerHTML = html;
  el.classList.remove('hidden');
  const pad = 12;
  const rect = el.getBoundingClientRect();
  let left = clientX + pad;
  let top = clientY - rect.height - 10;
  if (left + rect.width > window.innerWidth - 8) left = clientX - rect.width - pad;
  if (top < 8) top = clientY + pad;
  el.style.left = left + 'px';
  el.style.top = top + 'px';
}

function hideChartTooltip() {
  const el = document.getElementById('modu-chart-tooltip');
  if (el) el.classList.add('hidden');
}

function drawChannelDonut(canvasId, segments, centerTop, centerSub, unitFormatter = v => String(v)) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const total = segments.reduce((a, s) => a + s.value, 0);
  let startAngle = -Math.PI / 2;
  const slices = segments.filter(s => s.value > 0).map(seg => {
    const angle = (seg.value / total) * Math.PI * 2;
    const item = { ...seg, startAngle, endAngle: startAngle + angle, pct: total > 0 ? (seg.value / total) * 100 : 0 };
    startAngle += angle;
    return item;
  });

  const renderCanvas = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 180;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const ringR = 59;
    const strokeW = 20;

    // Soft background ring track
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = strokeW;
    ctx.stroke();

    if (total > 0) {
      const gapAngle = slices.length > 1 ? 0.06 : 0;
      slices.forEach((seg, idx) => {
        const isHovered = idx === hoverIdx;
        const span = seg.endAngle - seg.startAngle;
        const pad = span > gapAngle * 2 ? gapAngle : 0;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, isHovered ? ringR + 2 : ringR, seg.startAngle + pad, seg.endAngle - pad);
        ctx.strokeStyle = seg.color;
        ctx.lineWidth = isHovered ? strokeW + 3 : strokeW;
        ctx.lineCap = 'round';
        ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.45 : 1;
        ctx.stroke();
        ctx.restore();
      });
    }

    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const active = hoverIdx !== -1 ? slices[hoverIdx] : null;
    ctx.fillStyle = active || total > 0 ? (isDarkTheme() ? '#f1f5f9' : '#0f172a') : '#94a3b8';
    ctx.font = `700 14px ${uiFont}`;
    ctx.fillText(active ? `${active.pct.toFixed(1)}%` : centerTop, cx, cy - 7);
    ctx.fillStyle = '#64748b';
    ctx.font = `500 10px ${uiFont}`;
    ctx.fillText(active ? active.label.slice(0, 14) : centerSub, cx, cy + 10);
  };

  canvas._donutMeta = { slices, total, centerTop, centerSub, unitFormatter, hoverIdx: -1, render: renderCanvas };
  renderCanvas(-1);

  if (!canvas._donutBound) {
    canvas._donutBound = true;
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._donutMeta;
      if (!meta || meta.total <= 0) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - 90;
      const y = e.clientY - rect.top - 90;
      const dist = Math.hypot(x, y);
      if (dist < 44 || dist > 78) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          meta.render(-1);
        }
        hideChartTooltip();
        return;
      }
      let ang = Math.atan2(y, x);
      if (ang < -Math.PI / 2) ang += Math.PI * 2;
      const idx = meta.slices.findIndex(s => ang >= s.startAngle && ang <= s.endAngle);
      if (idx !== -1) {
        if (meta.hoverIdx !== idx) {
          meta.hoverIdx = idx;
          meta.render(idx);
        }
        const s = meta.slices[idx];
        showChartTooltip(
          e.clientX,
          e.clientY,
          `<div class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full shrink-0" style="background:${s.color}"></span><span class="font-semibold">${s.label}</span><span class="text-slate-400">·</span><span>${meta.unitFormatter(s.value)}</span><span class="text-slate-400">(${s.pct.toFixed(1)}%)</span></div>`
        );
      } else {
        hideChartTooltip();
      }
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._donutMeta;
      if (meta && meta.hoverIdx !== -1) {
        meta.hoverIdx = -1;
        meta.render(-1);
      }
      hideChartTooltip();
    });
  }
}

let activeChannelDetailName = null;
let channelAccountsByName = {};

function openChannelDetail(channelName) {
  activeChannelDetailName = channelName;
  renderChannelsView();
  syncRouteUrl(`/channels/${slugifyRouteSegment(channelName)}`);
}

function closeChannelDetail() {
  activeChannelDetailName = null;
  toggleChannelAccountForm(false);
  renderChannelsView();
  syncRouteUrl('/channels');
}

function inferSocialMetadataFromUrl(rawUrl) {
  let normalized = (rawUrl || '').trim();
  if (!normalized) return null;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = 'https://' + normalized;
  }
  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
    const parts = parsed.pathname.split('/').filter(Boolean);
    let platform = 'Other';
    if (host.includes('instagram.com')) platform = 'Instagram';
    else if (host.includes('linkedin.com')) platform = 'LinkedIn';
    else if (host.includes('tiktok.com')) platform = 'TikTok';
    else if (host.includes('youtube.com') || host.includes('youtu.be')) platform = 'YouTube';
    else if (host === 'x.com' || host.includes('twitter.com')) platform = 'X / Twitter';
    else if (host.includes('facebook.com') || host.includes('fb.com')) platform = 'Meta / Facebook';
    else if (host.includes('threads.net')) platform = 'Threads';
    else if (host.includes('pinterest.')) platform = 'Pinterest';
    else if (host.includes('github.com')) platform = 'GitHub';

    let handle = '';
    if (parts.length > 0) {
      if (['company', 'in', 'channel', 'c', 'user', 'pages'].includes(parts[0].toLowerCase()) && parts[1]) {
        handle = parts[1];
      } else {
        handle = parts[0];
      }
    }
    const cleanHandle = handle.replace(/^@/, '');
    const name = cleanHandle ? (handle.startsWith('@') ? handle : `@${cleanHandle}`) : host;
    const logo = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`;
    return { ok: true, url: parsed.toString(), platform, name, logo, followers: '', posts: '', bio: '', fromApi: false };
  } catch (e) {
    return null;
  }
}

async function fetchSocialProfileInfo(rawUrl) {
  const fallback = inferSocialMetadataFromUrl(rawUrl);
  if (!fallback) return null;

  const canFetchApi = typeof window !== 'undefined' && (window.location.protocol === 'http:' || window.location.protocol === 'https:');
  if (canFetchApi) {
    try {
      const resp = await fetch(`/api/social-preview?url=${encodeURIComponent(fallback.url)}`);
      if (resp.ok) {
        const data = await resp.json();
        if (data && (data.ok || data.name || data.logo || data.followers || data.posts)) {
          return {
            ok: true,
            url: data.url || fallback.url,
            platform: data.platform && data.platform !== 'Other' ? data.platform : fallback.platform,
            name: data.name || fallback.name,
            logo: data.logo || fallback.logo,
            followers: data.followers || '',
            posts: data.posts || '',
            bio: data.bio || '',
            fromApi: true
          };
        }
      }
    } catch (e) {
      // Fall back to URL metadata + favicon
    }
  }
  return fallback;
}

function toggleChannelAccountForm(show) {
  const panel = document.getElementById('ch-account-form-panel');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  const chName = (activeChannelDetailName || '').toLowerCase();
  const platSel = document.getElementById('cha-platform');
  if (platSel) {
    if (chName.includes('linkedin')) platSel.value = 'LinkedIn';
    else if (chName.includes('meta') || chName.includes('facebook')) platSel.value = 'Meta / Facebook';
    else if (chName.includes('instagram')) platSel.value = 'Instagram';
    else if (chName.includes('google')) platSel.value = 'Google Ads';
    else if (chName.includes('tiktok')) platSel.value = 'TikTok';
    else if (chName.includes('youtube')) platSel.value = 'YouTube';
    else platSel.value = 'Other';
  }
  const nameInput = document.getElementById('cha-name');
  const urlInput = document.getElementById('cha-url');
  const logoInput = document.getElementById('cha-logo');
  const followersInput = document.getElementById('cha-followers');
  const postsInput = document.getElementById('cha-posts');
  const bioInput = document.getElementById('cha-bio');
  const statusEl = document.getElementById('cha-fetch-status');
  if (nameInput) nameInput.value = '';
  if (urlInput) urlInput.value = '';
  if (logoInput) logoInput.value = '';
  if (followersInput) followersInput.value = '';
  if (postsInput) postsInput.value = '';
  if (bioInput) bioInput.value = '';
  if (statusEl) {
    statusEl.textContent = '';
    statusEl.classList.add('hidden');
  }
  panel.classList.remove('hidden');
  (urlInput || nameInput)?.focus();
}

async function fetchChannelAccountInfo() {
  const urlInput = document.getElementById('cha-url');
  const btn = document.getElementById('cha-fetch-btn');
  const statusEl = document.getElementById('cha-fetch-status');
  const rawUrl = (urlInput?.value || '').trim();
  if (!rawUrl) {
    urlInput?.focus();
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Fetching...';
  }
  if (statusEl) {
    statusEl.textContent = 'Fetching profile logo, followers, and post stats...';
    statusEl.classList.remove('hidden');
  }

  const info = await fetchSocialProfileInfo(rawUrl);

  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Fetch Info';
  }
  if (!info) {
    if (statusEl) {
      statusEl.textContent = 'Could not parse URL. Please enter a valid https:// social link.';
      statusEl.classList.remove('hidden');
    }
    return;
  }

  if (urlInput) urlInput.value = info.url;
  const platSel = document.getElementById('cha-platform');
  if (platSel && info.platform) {
    const match = Array.from(platSel.options).find(o => o.value.toLowerCase() === info.platform.toLowerCase() || (info.platform === 'Meta / Facebook' && o.value === 'Meta / Facebook'));
    if (match) platSel.value = match.value;
  }
  const nameInput = document.getElementById('cha-name');
  if (nameInput && !nameInput.value.trim() && info.name) nameInput.value = info.name;
  const logoInput = document.getElementById('cha-logo');
  if (logoInput && info.logo) logoInput.value = info.logo;
  const followersInput = document.getElementById('cha-followers');
  if (followersInput && info.followers) followersInput.value = info.followers;
  const postsInput = document.getElementById('cha-posts');
  if (postsInput && info.posts) postsInput.value = info.posts;
  const bioInput = document.getElementById('cha-bio');
  if (bioInput && info.bio) bioInput.value = info.bio;

  if (statusEl) {
    const parts = [info.platform, info.followers ? `${info.followers} followers` : '', info.posts ? `${info.posts} posts` : ''].filter(Boolean);
    statusEl.textContent = info.fromApi
      ? `Fetched: ${parts.join(' · ')}`
      : `Detected ${info.platform} logo from URL (enter followers/posts manually if needed)`;
    statusEl.classList.remove('hidden');
  }
}

async function refreshChannelAccount(accountId) {
  if (!activeChannelDetailName) return;
  const list = channelAccountsByName[activeChannelDetailName] || [];
  const acc = list.find(a => a.id === accountId);
  if (!acc || !acc.url) return;
  const info = await fetchSocialProfileInfo(acc.url);
  if (!info) return;
  if (info.logo) acc.logo = info.logo;
  if (info.followers) acc.followers = info.followers;
  if (info.posts) acc.posts = info.posts;
  if (info.bio) acc.bio = info.bio;
  if (info.platform && acc.platform === 'Other') acc.platform = info.platform;
  acc.fetchedAt = new Date().toISOString();
  renderChannelDetailView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function saveChannelAccount() {
  if (!activeChannelDetailName) return;
  const platform = document.getElementById('cha-platform')?.value || 'Other';
  const name = (document.getElementById('cha-name')?.value || '').trim();
  const url = (document.getElementById('cha-url')?.value || '').trim();
  const logo = (document.getElementById('cha-logo')?.value || '').trim();
  const followers = (document.getElementById('cha-followers')?.value || '').trim();
  const posts = (document.getElementById('cha-posts')?.value || '').trim();
  const bio = (document.getElementById('cha-bio')?.value || '').trim();
  if (!name) {
    document.getElementById('cha-name')?.focus();
    return;
  }
  if (!Array.isArray(channelAccountsByName[activeChannelDetailName])) {
    channelAccountsByName[activeChannelDetailName] = [];
  }
  channelAccountsByName[activeChannelDetailName].push({
    id: Date.now() + Math.floor(Math.random() * 1000),
    platform,
    name,
    url,
    logo,
    followers,
    posts,
    bio,
    connectedAt: new Date().toISOString()
  });
  toggleChannelAccountForm(false);
  renderChannelDetailView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function deleteChannelAccount(accountId) {
  if (!activeChannelDetailName) return;
  const list = channelAccountsByName[activeChannelDetailName] || [];
  const acc = list.find(a => a.id === accountId);
  confirmDeleteAction(`Disconnect "${acc?.name || 'this account'}" from ${activeChannelDetailName}?`, () => {
    channelAccountsByName[activeChannelDetailName] = list.filter(a => a.id !== accountId);
    renderChannelDetailView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  });
}

const CHANNEL_GOAL_DEFS = [
  { key: 'leads', label: 'Leads', unit: '', format: 'int', agg: 'sum', color: '#0ea5e9', step: '1' },
  { key: 'ctr', label: 'CTR (%)', unit: '%', format: 'pct', agg: 'avg', color: '#f59e0b', step: '0.01' },
  { key: 'engagement_rate', label: 'Engagement Rate (%)', unit: '%', format: 'pct', agg: 'avg', color: '#8b5cf6', step: '0.01' },
  { key: 'clicks', label: 'Clicks', unit: '', format: 'int', agg: 'sum', color: '#6366f1', step: '1' },
  { key: 'impressions', label: 'Impressions', unit: '', format: 'int', agg: 'sum', color: '#14b8a6', step: '1' },
  { key: 'conversions', label: 'Conversions', unit: '', format: 'int', agg: 'sum', color: '#10b981', step: '1' },
  { key: 'roas', label: 'ROAS (x)', unit: 'x', format: 'dec', agg: 'avg', color: '#f43f5e', step: '0.1' }
];
let channelGoalsByName = {};

function getGoalDef(key) {
  return CHANNEL_GOAL_DEFS.find(g => g.key === key) || CHANNEL_GOAL_DEFS[0];
}

function getChannelGoals(channelName) {
  const saved = channelGoalsByName[channelName];
  const primary = saved && saved.primary && CHANNEL_GOAL_DEFS.some(g => g.key === saved.primary)
    ? saved.primary
    : 'leads';
  const secondary = saved && Array.isArray(saved.secondary)
    ? saved.secondary.filter(k => k !== primary && CHANNEL_GOAL_DEFS.some(g => g.key === k))
    : [];
  return { primary, secondary };
}

function getChannelMeasuredGoalKeys(channelName) {
  const { primary, secondary } = getChannelGoals(channelName);
  return [primary, ...secondary];
}

function updateChannelPrimaryGoal(goalKey) {
  if (!activeChannelDetailName) return;
  const current = getChannelGoals(activeChannelDetailName);
  channelGoalsByName[activeChannelDetailName] = {
    primary: goalKey,
    secondary: current.secondary.filter(k => k !== goalKey)
  };
  renderChannelDetailView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function toggleChannelSecondaryGoal(goalKey) {
  if (!activeChannelDetailName) return;
  const current = getChannelGoals(activeChannelDetailName);
  if (goalKey === current.primary) return;
  const exists = current.secondary.includes(goalKey);
  channelGoalsByName[activeChannelDetailName] = {
    primary: current.primary,
    secondary: exists
      ? current.secondary.filter(k => k !== goalKey)
      : [...current.secondary, goalKey]
  };
  renderChannelDetailView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

let chDetailChartMetric = 'spend_budget'; // 'spend_budget' | 'leads' | 'impressions' | 'clicks' | 'ctr' | 'conversions' | 'cpl' | 'roas'
let chDetailChartPeriod = '12m'; // '12m' | 'h1' | 'h2' | 'q1' | 'q2' | 'q3' | 'q4'
let chDetailChartType = 'bar'; // 'bar' | 'line' | 'area'
let chDetailPopoverOpen = null; // null | 'metric' | 'period' | 'type'
let chDetailBudgetOpen = false;

function toggleChannelBudgetEditor(forceState) {
  chDetailBudgetOpen = typeof forceState === 'boolean' ? forceState : !chDetailBudgetOpen;
  renderChannelDetailBudgetEditor();
}

function toggleChannelDetailPopover(kind, evt) {
  if (evt) evt.stopPropagation();
  chDetailPopoverOpen = chDetailPopoverOpen === kind ? null : kind;
  const ch = channelsList.find(c => c.name.toLowerCase() === String(activeChannelDetailName || '').toLowerCase()) || { name: activeChannelDetailName, color: '#0f172a' };
  renderChannelDetailAnalytics(ch);
}

function setChannelDetailChartOption(kind, val, evt) {
  if (evt) evt.stopPropagation();
  if (kind === 'metric') chDetailChartMetric = val;
  if (kind === 'period') chDetailChartPeriod = val;
  if (kind === 'type') chDetailChartType = val;
  chDetailPopoverOpen = null;
  const ch = channelsList.find(c => c.name.toLowerCase() === String(activeChannelDetailName || '').toLowerCase()) || { name: activeChannelDetailName, color: '#0f172a' };
  renderChannelDetailAnalytics(ch);
}

document.addEventListener('click', () => {
  if (chDetailPopoverOpen) {
    chDetailPopoverOpen = null;
    if (activeChannelDetailName) {
      const ch = channelsList.find(c => c.name.toLowerCase() === String(activeChannelDetailName || '').toLowerCase()) || { name: activeChannelDetailName, color: '#0f172a' };
      renderChannelDetailAnalytics(ch);
    }
  }
});

function applyChannelAnnualBudget(chName) {
  const inp = document.getElementById('ch-annual-budget-input');
  const total = Math.max(0, Number(inp?.value) || 0);
  if (typeof ensureReportsBudgetRow === 'function') {
    const row = ensureReportsBudgetRow(budgetYear, chName);
    const base = Math.floor(total / 12);
    let rem = Math.round(total - base * 12);
    for (let m = 0; m < 12; m++) {
      row.planned[m] = base + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
    }
  }
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderChannelDetailView();
  if (typeof renderBudgetView === 'function') renderBudgetView();
  if (typeof renderHomeView === 'function') renderHomeView();
  if (typeof showToast === 'function') showToast(`Updated ${chName} ${budgetYear} budget`, 'success');
}

function updateChannelMonthCell(chName, field, monthIdx, rawVal) {
  const val = Math.max(0, Number(rawVal) || 0);
  if (field === 'planned' || field === 'actual') {
    const row = ensureReportsBudgetRow(budgetYear, chName);
    row[field][monthIdx] = val;
    if (field === 'actual') {
      const mRow = ensureReportsChannelMetrics(budgetYear, chName);
      if (!Array.isArray(mRow.cpc) || mRow.cpc.length !== 12) mRow.cpc = Array(12).fill(0);
      if (mRow.clicks[monthIdx] > 0) {
        mRow.cpc[monthIdx] = Number((val / mRow.clicks[monthIdx]).toFixed(2));
      }
    }
  } else {
    const mRow = ensureReportsChannelMetrics(budgetYear, chName);
    if (!Array.isArray(mRow.cpc) || mRow.cpc.length !== 12) mRow.cpc = Array(12).fill(0);
    if (mRow[field]) mRow[field][monthIdx] = val;
    if ((field === 'impressions' || field === 'clicks') && mRow.impressions[monthIdx] > 0) {
      mRow.ctr[monthIdx] = Number(((mRow.clicks[monthIdx] / mRow.impressions[monthIdx]) * 100).toFixed(2));
    }
    if (field === 'clicks') {
      const bRow = ensureReportsBudgetRow(budgetYear, chName);
      if (val > 0 && bRow.actual[monthIdx] > 0) {
        mRow.cpc[monthIdx] = Number((bRow.actual[monthIdx] / val).toFixed(2));
      }
    }
  }
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderChannelDetailView();
  if (typeof renderBudgetView === 'function') renderBudgetView();
  if (typeof renderHomeView === 'function') renderHomeView();
}

function renderChannelDetailBudgetEditor(chObj) {
  const el = document.getElementById('ch-detail-budget-editor');
  if (!el) return;
  const ch = chObj || channelsList.find(c => c.name.toLowerCase() === String(activeChannelDetailName || '').toLowerCase()) || { name: activeChannelDetailName };
  if (!ch || !ch.name) return;
  el.classList.toggle('hidden', !chDetailBudgetOpen);
  if (!chDetailBudgetOpen) return;

  const bRow = ensureReportsBudgetRow(budgetYear, ch.name);
  const mRow = ensureReportsChannelMetrics(budgetYear, ch.name);
  if (!Array.isArray(mRow.cpc) || mRow.cpc.length !== 12) mRow.cpc = Array(12).fill(0);
  const totalPlanned = bRow.planned.reduce((a, b) => a + (Number(b) || 0), 0);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const escName = ch.name.replace(/'/g, "\\'");

  el.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/70">
      <div>
        <h3 class="text-sm font-semibold text-slate-900">Edit ${ch.name} Budget &amp; Monthly Data (${budgetYear})</h3>
        <p class="text-[11px] text-slate-500">Enter budget, spend, CTR, CPC, and conversions manually — syncs with Budget, Reports, and Home.</p>
      </div>
      <div class="flex items-center gap-2">
        <input id="ch-annual-budget-input" type="number" min="0" step="1000" value="${Math.round(totalPlanned)}" class="w-32 h-8 px-2.5 rounded-lg border border-slate-200 bg-[#fbfcfd] text-xs text-slate-900 tabular-nums" placeholder="Annual budget" />
        <button type="button" onclick="applyChannelAnnualBudget('${escName}')" class="h-8 px-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">Split Evenly</button>
        <button type="button" onclick="toggleChannelBudgetEditor(false)" class="h-8 w-8 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center text-xs">✕</button>
      </div>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-xs">
        <thead>
          <tr class="text-[11px] text-slate-500 border-b border-slate-100">
            <th class="py-2 pr-3 text-left font-medium">Month</th>
            <th class="py-2 px-1.5 text-right font-medium">Planned (${currency})</th>
            <th class="py-2 px-1.5 text-right font-medium">Actual (${currency})</th>
            <th class="py-2 px-1.5 text-right font-medium">Leads</th>
            <th class="py-2 px-1.5 text-right font-medium">Impressions</th>
            <th class="py-2 px-1.5 text-right font-medium">Clicks</th>
            <th class="py-2 px-1.5 text-right font-medium">CTR (%)</th>
            <th class="py-2 px-1.5 text-right font-medium">CPC (${currency})</th>
            <th class="py-2 px-1.5 text-right font-medium">Conv.</th>
            <th class="py-2 pl-1.5 text-right font-medium">ROAS (x)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${months.map((mLbl, idx) => {
            const sp = Number(bRow.actual[idx]) || 0;
            const imp = Number(mRow.impressions[idx]) || 0;
            const clk = Number(mRow.clicks[idx]) || 0;
            const ctrVal = Number(mRow.ctr[idx]) || (imp > 0 ? Number(((clk / imp) * 100).toFixed(2)) : 0);
            const cpcVal = Number(mRow.cpc[idx]) || (clk > 0 && sp > 0 ? Number((sp / clk).toFixed(2)) : 0);
            return `
            <tr class="hover:bg-slate-50/60">
              <td class="py-1.5 pr-3 font-medium text-slate-700">${mLbl}</td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" value="${Math.round(bRow.planned[idx] || 0)}" onchange="updateChannelMonthCell('${escName}', 'planned', ${idx}, this.value)" class="w-20 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" value="${Math.round(sp)}" onchange="updateChannelMonthCell('${escName}', 'actual', ${idx}, this.value)" class="w-20 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" value="${Math.round(mRow.leads[idx] || 0)}" onchange="updateChannelMonthCell('${escName}', 'leads', ${idx}, this.value)" class="w-14 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" value="${Math.round(imp)}" onchange="updateChannelMonthCell('${escName}', 'impressions', ${idx}, this.value)" class="w-20 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" value="${Math.round(clk)}" onchange="updateChannelMonthCell('${escName}', 'clicks', ${idx}, this.value)" class="w-16 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" step="0.01" value="${ctrVal}" onchange="updateChannelMonthCell('${escName}', 'ctr', ${idx}, this.value)" class="w-16 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" step="0.01" value="${cpcVal}" onchange="updateChannelMonthCell('${escName}', 'cpc', ${idx}, this.value)" class="w-16 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 px-1.5 text-right"><input type="number" min="0" value="${Math.round(mRow.conversions[idx] || 0)}" onchange="updateChannelMonthCell('${escName}', 'conversions', ${idx}, this.value)" class="w-14 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
              <td class="py-1.5 pl-1.5 text-right"><input type="number" min="0" step="0.1" value="${Number(mRow.roas[idx] || 0)}" onchange="updateChannelMonthCell('${escName}', 'roas', ${idx}, this.value)" class="w-14 h-7 px-1.5 text-right rounded-md border border-slate-200 bg-white tabular-nums text-slate-900" /></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function buildSmoothSvgPath(pts) {
  if (!pts.length) return '';
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

function handleChDetailChartHover(evt) {
  const d = window._chDetailHoverData;
  const wrap = document.getElementById('ch-detail-chart-wrap');
  const svg = document.getElementById('ch-detail-chart-svg');
  const cross = document.getElementById('ch-detail-crosshair');
  const dot = document.getElementById('ch-detail-hover-dot');
  const tip = document.getElementById('ch-detail-chart-tooltip');
  if (!d || !wrap || !svg || !tip) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((evt.clientX - rect.left) / rect.width) * d.W;
  let idx = Math.floor((svgX - d.padL) / d.stepX);
  idx = Math.max(0, Math.min(d.labels.length - 1, idx));
  const cx = d.padL + idx * d.stepX + d.stepX / 2;
  const val = d.values[idx] || 0;
  const cy = d.padT + d.plotH - (val / d.maxVal) * d.plotH;

  if (cross) {
    cross.setAttribute('x1', cx.toFixed(1));
    cross.setAttribute('x2', cx.toFixed(1));
    cross.classList.remove('hidden');
  }
  if (dot) {
    dot.setAttribute('cx', cx.toFixed(1));
    dot.setAttribute('cy', cy.toFixed(1));
    dot.classList.remove('hidden');
  }

  const fmtVal = (v) => {
    if (d.unit === '%' || d.unit === 'x' || d.metricKey === 'cpc') return `${Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 })}${d.unit ? ` ${d.unit}` : ''}`;
    return `${Math.round(v).toLocaleString('en-US')}${d.unit ? ` ${d.unit}` : ''}`;
  };

  let rowsHtml = `
    <div class="flex items-center justify-between gap-4">
      <span class="inline-flex items-center gap-1.5 text-slate-600"><span class="w-2 h-2 rounded-full" style="background:${d.color}"></span>${d.metricKey === 'spend_budget' ? 'Actual' : d.metricLabel}</span>
      <strong class="tabular-nums text-slate-900">${fmtVal(val)}</strong>
    </div>
  `;
  if (d.metricKey === 'spend_budget') {
    const pv = d.plannedValues[idx] || 0;
    rowsHtml += `
      <div class="flex items-center justify-between gap-4 mt-1">
        <span class="inline-flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-slate-300"></span>Planned</span>
        <span class="tabular-nums text-slate-700 font-medium">${fmtVal(pv)}</span>
      </div>
    `;
  }
  tip.innerHTML = `<div class="font-semibold text-slate-900 mb-1">${d.labels[idx]}</div>${rowsHtml}`;
  tip.classList.remove('hidden');

  const wrapRect = wrap.getBoundingClientRect();
  const relX = (cx / d.W) * rect.width;
  const relY = Math.max(8, (cy / d.H) * rect.height - 12);
  const flipLeft = relX > wrapRect.width * 0.65;
  tip.style.left = flipLeft ? 'auto' : `${Math.round(relX + 12)}px`;
  tip.style.right = flipLeft ? `${Math.round(wrapRect.width - relX + 12)}px` : 'auto';
  tip.style.top = `${Math.round(relY)}px`;
}

function hideChDetailChartHover() {
  document.getElementById('ch-detail-crosshair')?.classList.add('hidden');
  document.getElementById('ch-detail-hover-dot')?.classList.add('hidden');
  document.getElementById('ch-detail-chart-tooltip')?.classList.add('hidden');
}

function renderChannelDetailAnalytics(ch) {
  const container = document.getElementById('ch-detail-analytics');
  if (!container || !ch?.name) return;

  const cfg = universalChartConfigs['channel-detail'] || {};
  const metricKey = cfg.metric || chDetailChartMetric || 'spend_budget';
  const periodKey = cfg.period || chDetailChartPeriod || '12m';
  const viewType = cfg.view || chDetailChartType || 'area';
  chDetailChartMetric = metricKey;
  chDetailChartPeriod = periodKey;
  chDetailChartType = viewType;

  const bRow = ensureReportsBudgetRow(budgetYear, ch.name);
  const mRow = ensureReportsChannelMetrics(budgetYear, ch.name);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const pipeLeadsByMonth = Array(12).fill(0);
  (leadEntries || []).forEach(l => {
    if (String(l.channel || '').toLowerCase() !== ch.name.toLowerCase()) return;
    const d = l.createdAt ? new Date(l.createdAt) : null;
    if (d && !isNaN(d.getTime()) && String(d.getFullYear()) === String(budgetYear)) {
      pipeLeadsByMonth[d.getMonth()] += 1;
    }
  });
  const combinedLeads12 = months.map((_, i) => Math.max(mRow.leads[i] || 0, pipeLeadsByMonth[i] || 0));

  const periodRanges = {
    '12m': [0, 11, 'Full Year (12M)'],
    'h1': [0, 5, 'H1 (Jan–Jun)'],
    'h2': [6, 11, 'H2 (Jul–Dec)'],
    'q1': [0, 2, 'Q1 (Jan–Mar)'],
    'q2': [3, 5, 'Q2 (Apr–Jun)'],
    'q3': [6, 8, 'Q3 (Jul–Sep)'],
    'q4': [9, 11, 'Q4 (Oct–Dec)']
  };
  const [pStart, pEnd, pLabel] = periodRanges[periodKey] || periodRanges['12m'];
  const sliceIdxs = [];
  for (let i = pStart; i <= pEnd; i++) sliceIdxs.push(i);

  const metricDefs = {
    spend_budget: { label: 'Spend vs Budget', unit: currency, color: ch.color || '#0f172a' },
    leads: { label: 'Leads', unit: '', color: '#0ea5e9' },
    impressions: { label: 'Impressions', unit: '', color: '#14b8a6' },
    clicks: { label: 'Clicks', unit: '', color: '#6366f1' },
    ctr: { label: 'CTR (%)', unit: '%', color: '#f59e0b' },
    cpc: { label: 'CPC', unit: currency, color: '#8b5cf6' },
    cpl: { label: 'Cost per Lead', unit: currency, color: '#f43f5e' },
    conversions: { label: 'Conversions', unit: '', color: '#10b981' },
    roas: { label: 'ROAS (x)', unit: 'x', color: '#ec4899' }
  };
  const activeMetric = metricDefs[metricKey] || metricDefs.spend_budget;

  const getSeriesVal = (mIdx) => {
    if (metricKey === 'spend_budget') return Number(bRow.actual[mIdx]) || 0;
    if (metricKey === 'leads') return combinedLeads12[mIdx] || 0;
    if (metricKey === 'cpl') {
      const sp = Number(bRow.actual[mIdx]) || 0;
      const ld = combinedLeads12[mIdx] || 0;
      return ld > 0 ? Math.round(sp / ld) : 0;
    }
    if (metricKey === 'cpc') {
      const sp = Number(bRow.actual[mIdx]) || 0;
      const cl = Number(mRow.clicks?.[mIdx]) || 0;
      return cl > 0 ? Number((sp / cl).toFixed(2)) : 0;
    }
    return Number(mRow[metricKey]?.[mIdx]) || 0;
  };

  const labels = sliceIdxs.map(i => months[i]);
  const values = sliceIdxs.map(i => getSeriesVal(i));
  const plannedValues = sliceIdxs.map(i => Number(bRow.planned[i]) || 0);
  const maxVal = Math.max(1, ...values, ...(metricKey === 'spend_budget' ? plannedValues : [0]));

  const W = 720, H = 220, padL = 44, padR = 16, padT = 16, padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const n = labels.length;
  const stepX = plotW / Math.max(1, n);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => {
    const v = maxVal * t;
    const y = padT + plotH - t * plotH;
    const fmt = v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k` : (activeMetric.unit === '%' || activeMetric.unit === 'x' || metricKey === 'cpc' ? v.toFixed(1) : Math.round(v));
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#f1f5f9" stroke-width="1" /><text x="${padL - 8}" y="${y + 3}" text-anchor="end" font-size="10" fill="#94a3b8">${fmt}</text>`;
  }).join('');

  const gradId = `chGrad_${ch.name.replace(/[^a-zA-Z0-9]/g, '')}`;
  let seriesSvg = '';
  if (viewType === 'bar') {
    seriesSvg = values.map((v, idx) => {
      const cx = padL + idx * stepX + stepX / 2;
      const barW = Math.min(28, Math.max(12, stepX * (metricKey === 'spend_budget' ? 0.34 : 0.52)));
      const h1 = (v / maxVal) * plotH;
      const y1 = padT + plotH - h1;
      if (metricKey === 'spend_budget') {
        const pv = plannedValues[idx];
        const hp = (pv / maxVal) * plotH;
        const yp = padT + plotH - hp;
        return `
          <rect x="${cx - barW - 1.5}" y="${yp}" width="${barW}" height="${Math.max(1, hp)}" rx="4" fill="#e2e8f0"><title>${labels[idx]} Planned: ${Math.round(pv).toLocaleString()} ${currency}</title></rect>
          <rect x="${cx + 1.5}" y="${y1}" width="${barW}" height="${Math.max(1, h1)}" rx="4" fill="${activeMetric.color}"><title>${labels[idx]} Actual: ${Math.round(v).toLocaleString()} ${currency}</title></rect>
        `;
      }
      return `<rect x="${cx - barW / 2}" y="${y1}" width="${barW}" height="${Math.max(1, h1)}" rx="4" fill="${activeMetric.color}"><title>${labels[idx]}: ${v.toLocaleString()} ${activeMetric.unit}</title></rect>`;
    }).join('');
  } else {
    const pts = values.map((v, idx) => ({
      x: padL + idx * stepX + stepX / 2,
      y: padT + plotH - (v / maxVal) * plotH,
      v,
      lbl: labels[idx]
    }));
    const pathD = buildSmoothSvgPath(pts);
    const areaD = pts.length ? `${pathD} L ${pts[pts.length - 1].x.toFixed(1)} ${padT + plotH} L ${pts[0].x.toFixed(1)} ${padT + plotH} Z` : '';
    let plannedLine = '';
    if (metricKey === 'spend_budget') {
      const pPts = plannedValues.map((pv, idx) => ({
        x: padL + idx * stepX + stepX / 2,
        y: padT + plotH - (pv / maxVal) * plotH
      }));
      plannedLine = `<path d="${buildSmoothSvgPath(pPts)}" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3" />`;
    }
    seriesSvg = `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${activeMetric.color}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${activeMetric.color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${plannedLine}
      ${viewType === 'area' && areaD ? `<path d="${areaD}" fill="url(#${gradId})" />` : ''}
      ${pathD ? `<path d="${pathD}" fill="none" stroke="${activeMetric.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />` : ''}
      ${pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#ffffff" stroke="${activeMetric.color}" stroke-width="2"><title>${p.lbl}: ${p.v.toLocaleString()} ${activeMetric.unit}</title></circle>`).join('')}
    `;
  }

  const xLabels = labels.map((l, idx) => `<text x="${padL + idx * stepX + stepX / 2}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#94a3b8">${l}</text>`).join('');

  // Totals for right-hand breakdown
  const sumImp = sliceIdxs.reduce((s, i) => s + (mRow.impressions[i] || 0), 0);
  const sumClk = sliceIdxs.reduce((s, i) => s + (mRow.clicks[i] || 0), 0);
  const sumConv = sliceIdxs.reduce((s, i) => s + (mRow.conversions[i] || 0), 0);
  const sumLds = sliceIdxs.reduce((s, i) => s + combinedLeads12[i], 0);
  const sumSpend = sliceIdxs.reduce((s, i) => s + (bRow.actual[i] || 0), 0);
  const sumPlanned = sliceIdxs.reduce((s, i) => s + (bRow.planned[i] || 0), 0);
  const manualCtrs = sliceIdxs.map(i => Number(mRow.ctr?.[i]) || 0).filter(v => v > 0);
  const manualCpcs = sliceIdxs.map(i => Number(mRow.cpc?.[i]) || 0).filter(v => v > 0);
  const avgCtr = sumImp > 0
    ? ((sumClk / sumImp) * 100).toFixed(2)
    : (manualCtrs.length ? (manualCtrs.reduce((a, b) => a + b, 0) / manualCtrs.length).toFixed(2) : '0.00');
  const hasCpc = (sumClk > 0 && sumSpend > 0) || manualCpcs.length > 0;
  const avgCpc = (sumClk > 0 && sumSpend > 0)
    ? (sumSpend / sumClk).toFixed(2)
    : (manualCpcs.length ? (manualCpcs.reduce((a, b) => a + b, 0) / manualCpcs.length).toFixed(2) : '0');
  const avgCpl = sumLds > 0 ? Math.round(sumSpend / sumLds) : 0;

  let heroTotalStr = `${Math.round(sumSpend).toLocaleString()} ${currency}`;
  if (metricKey === 'leads') heroTotalStr = sumLds.toLocaleString();
  else if (metricKey === 'impressions') heroTotalStr = sumImp.toLocaleString();
  else if (metricKey === 'clicks') heroTotalStr = sumClk.toLocaleString();
  else if (metricKey === 'conversions') heroTotalStr = sumConv.toLocaleString();
  else if (metricKey === 'ctr') heroTotalStr = `${avgCtr}%`;
  else if (metricKey === 'cpc') heroTotalStr = hasCpc ? `${avgCpc} ${currency}` : '—';
  else if (metricKey === 'cpl') heroTotalStr = avgCpl > 0 ? `${avgCpl.toLocaleString()} ${currency}` : '—';

  const breakdownRows = [
    { label: 'Budget Pacing', val: `${Math.round(sumSpend).toLocaleString()} ${currency}`, pct: sumPlanned > 0 ? Math.min(100, Math.round((sumSpend / sumPlanned) * 100)) : 0, color: ch.color || '#0f172a' },
    { label: 'Click-Through Rate', val: `${avgCtr}%`, pct: Math.min(100, Math.round(Number(avgCtr) * 10)), color: '#f59e0b' },
    { label: 'Cost per Click', val: hasCpc ? `${avgCpc} ${currency}` : '—', pct: hasCpc ? Math.min(100, Math.max(12, Math.round(100 - Math.min(85, Number(avgCpc))))) : 0, color: '#6366f1' },
    { label: 'Cost per Lead', val: avgCpl > 0 ? `${avgCpl.toLocaleString()} ${currency}` : '—', pct: avgCpl > 0 ? Math.min(100, Math.max(15, 75)) : 0, color: '#0ea5e9' }
  ];

  const matchedApi = (workspaceApis || []).find(a => a.enabled !== false && a.lastSyncData && ((a.targetChannel || a.provider || 'Meta Ads').toLowerCase() === ch.name.toLowerCase()));
  const campaigns = matchedApi?.lastSyncData?.campaigns || [];
  const maxMonthSpend = Math.max(1, ...sliceIdxs.map(i => bRow.actual[i] || 0));

  window._chDetailHoverData = {
    labels,
    values,
    plannedValues,
    unit: activeMetric.unit,
    metricKey,
    metricLabel: activeMetric.label,
    color: activeMetric.color,
    padL,
    padT,
    plotH,
    W,
    H,
    maxVal,
    stepX
  };

  container.innerHTML = `
    <!-- Hero Card: Traffic-style 12-col Trend + Efficiency Breakdown -->
    <div class="rounded-2xl border border-slate-200/80 bg-white p-6 card-shadow">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-8 space-y-4">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-lg font-bold text-slate-900 tracking-tight">Performance Overview</h3>
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">${activeMetric.label} · ${periodKey.toUpperCase()}</span>
              <button type="button" onclick="openUniversalChartPopover(this, 'channel-detail')" title="Chart options" aria-label="Chart options" class="h-7 w-7 rounded-lg border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-900 inline-flex items-center justify-center transition-colors">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
              </button>
            </div>
          </div>
          <div id="ch-detail-chart-wrap" class="relative cursor-crosshair" onmousemove="handleChDetailChartHover(event)" onmouseleave="hideChDetailChartHover()">
            <svg id="ch-detail-chart-svg" viewBox="0 0 ${W} ${H}" class="w-full h-56 select-none">
              ${yTicks}
              <line id="ch-detail-crosshair" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3" class="hidden" />
              ${seriesSvg}
              <circle id="ch-detail-hover-dot" cx="0" cy="0" r="5" fill="${activeMetric.color}" stroke="#ffffff" stroke-width="2" class="hidden" />
              ${xLabels}
            </svg>
            <div id="ch-detail-chart-tooltip" class="hidden pointer-events-none absolute z-20 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-xs shadow-lg px-3 py-2 text-xs text-slate-800 whitespace-nowrap"></div>
          </div>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-600">
            <span class="inline-flex items-center gap-1.5 font-medium"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${activeMetric.color}"></span>${activeMetric.label}</span>
            ${metricKey === 'spend_budget' ? `<span class="inline-flex items-center gap-1.5 text-slate-400"><span class="w-3 border-t-2 border-dashed border-slate-300"></span>Planned Budget</span>` : ''}
          </div>
        </div>

        <div class="lg:col-span-4 lg:border-l lg:border-slate-200/70 lg:pl-6 space-y-5">
          <div>
            <div class="text-3xl font-bold text-slate-900 tracking-tight tabular-nums">${heroTotalStr}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${activeMetric.label} · ${pLabel}</div>
          </div>
          <div class="space-y-3.5">
            ${breakdownRows.map(br => `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-medium text-slate-700">${br.label}</span>
                  <span class="font-semibold text-slate-800 tabular-nums">${br.val}</span>
                </div>
                <div class="h-2 w-full rounded-md bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-md transition-all duration-300" style="width:${br.pct}%; background:${br.color}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Details Grid: Monthly Breakdown Table + Synced Campaigns -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white overflow-hidden card-shadow">
        <div class="px-5 py-4 border-b border-slate-200/70 flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-900">Monthly Breakdown (${pLabel})</h3>
          <span class="text-[11px] text-slate-400">${budgetYear}</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-200/70 text-[11px] text-slate-500 bg-[#fbfcfd]">
                <th class="py-2.5 px-4 font-medium">Month</th>
                <th class="py-2.5 px-4 font-medium text-right">Spend</th>
                <th class="py-2.5 px-4 font-medium text-right">Clicks</th>
                <th class="py-2.5 px-4 font-medium text-right">CPC</th>
                <th class="py-2.5 px-4 font-medium text-right">Leads</th>
                <th class="py-2.5 px-4 font-medium w-20">Share</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              ${sliceIdxs.map(i => {
                const sp = Math.round(bRow.actual[i] || 0);
                const cl = Math.round(mRow.clicks[i] || 0);
                const ld = combinedLeads12[i] || 0;
                const cpcM = cl > 0 && sp > 0 ? (sp / cl).toFixed(2) : (Number(mRow.cpc?.[i]) > 0 ? Number(mRow.cpc[i]).toFixed(2) : '—');
                const barW = Math.round((sp / maxMonthSpend) * 100);
                return `
                  <tr class="hover:bg-slate-50/70 transition-colors">
                    <td class="py-2.5 px-4 font-medium text-slate-900">${months[i]}</td>
                    <td class="py-2.5 px-4 text-right font-semibold text-slate-800 tabular-nums">${sp.toLocaleString()} ${currency}</td>
                    <td class="py-2.5 px-4 text-right text-slate-600 tabular-nums">${cl.toLocaleString()}</td>
                    <td class="py-2.5 px-4 text-right text-slate-600 tabular-nums">${cpcM !== '—' ? `${cpcM} ${currency}` : '—'}</td>
                    <td class="py-2.5 px-4 text-right text-slate-600 tabular-nums">${ld}</td>
                    <td class="py-2.5 px-4"><div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full bg-[#0f172a]" style="width:${barW}%"></div></div></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-3">
        <div class="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 class="text-sm font-semibold text-slate-900">${campaigns.length ? 'Synced Campaigns' : 'Channel Summary'}</h3>
          <span class="text-[11px] text-slate-400">${campaigns.length ? `${campaigns.length} campaigns` : `${sumConv} conversions`}</span>
        </div>
        ${campaigns.length ? `
          <div class="divide-y divide-slate-100 max-h-64 overflow-y-auto">
            ${campaigns.slice(0, 8).map(c => `
              <div class="py-2.5 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-medium text-slate-900 truncate">${c.name}</div>
                  ${c.objective ? `<div class="text-[10px] text-slate-400 mt-0.5">${c.objective}</div>` : ''}
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0 ${c.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">${c.status || 'UNKNOWN'}</span>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="space-y-2.5 text-xs text-slate-600 py-2">
            <div class="flex justify-between"><span>Total Impressions</span><strong class="text-slate-900 tabular-nums">${sumImp.toLocaleString()}</strong></div>
            <div class="flex justify-between"><span>Total Clicks</span><strong class="text-slate-900 tabular-nums">${sumClk.toLocaleString()}</strong></div>
            <div class="flex justify-between"><span>Total Leads</span><strong class="text-slate-900 tabular-nums">${sumLds.toLocaleString()}</strong></div>
            <div class="flex justify-between"><span>Total Conversions</span><strong class="text-slate-900 tabular-nums">${sumConv.toLocaleString()}</strong></div>
          </div>
        `}
      </div>
    </div>
  `;
}

function renderChannelDetailView() {
  const name = activeChannelDetailName;
  if (!name) return;
  const ch = channelsList.find(c => c.name.toLowerCase() === name.toLowerCase()) || { name, type: 'Other', color: '#0f172a' };

  document.getElementById('ch-crumb-sep')?.classList.remove('hidden');
  const crumbName = document.getElementById('ch-crumb-name');
  if (crumbName) {
    crumbName.textContent = ch.name;
    crumbName.classList.remove('hidden');
  }
  document.getElementById('ch-back-btn')?.classList.remove('hidden');
  document.getElementById('ch-add-btn')?.classList.add('hidden');

  const dotEl = document.getElementById('ch-detail-dot');
  if (dotEl) {
    dotEl.className = 'shrink-0';
    dotEl.style.background = 'transparent';
    dotEl.innerHTML = renderChannelIconHtml(ch.name, 'w-8 h-8', ch.color);
  }
  const nameEl = document.getElementById('ch-detail-name');
  if (nameEl) nameEl.textContent = ch.name;
  const typeEl = document.getElementById('ch-detail-type');
  if (typeEl) typeEl.textContent = ch.type || 'Other';

  const headerActions = document.getElementById('ch-detail-header-actions');
  if (headerActions) {
    const hasConnectedApi = (workspaceApis || []).some(a => a.enabled !== false && a.key && (a.connectedApp === 'channels' || (a.targetChannel || '').toLowerCase() === ch.name.toLowerCase() || (a.provider === 'Meta Ads' && /meta/i.test(ch.name)) || (a.provider === 'Google Ads' && /google/i.test(ch.name))));
    const escName = ch.name.replace(/'/g, "\\'");
    headerActions.innerHTML = `
      ${hasConnectedApi ? `<button type="button" onclick="syncConnectedApisForApp('channels', this)" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5"><span>↻ Sync</span></button>` : ''}
      <button type="button" onclick="toggleChannelBudgetEditor()" class="h-8 px-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5"><span>Edit Budget</span></button>
    `;
  }

  const yearObj = budgetData[budgetYear] || {};
  const bRow = yearObj[ch.name];
  const mRow = (typeof reportsMetricsByYear === 'object' && reportsMetricsByYear[budgetYear]) ? reportsMetricsByYear[budgetYear][ch.name] : null;
  const budgetNok = bRow ? bRow.planned.reduce((a, b) => a + b, 0) : 0;
  const actualNok = bRow ? bRow.actual.reduce((a, b) => a + b, 0) : 0;
  const pipeLeads = leadEntries.filter(l => !l.spam && String(l.channel || '').toLowerCase() === ch.name.toLowerCase()).length;
  const syncedLeads = mRow && Array.isArray(mRow.leads) ? mRow.leads.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  const leadCount = Math.max(pipeLeads, syncedLeads);

  document.getElementById('ch-detail-budget').textContent = `${Math.round(budgetNok).toLocaleString('en-US')} ${currency}`;
  document.getElementById('ch-detail-year-lbl').textContent = `Year ${budgetYear}`;
  document.getElementById('ch-detail-actual').textContent = `${Math.round(actualNok).toLocaleString('en-US')} ${currency}`;
  const actualSub = document.getElementById('ch-detail-actual-sub');
  if (actualSub) {
    const pct = budgetNok > 0 ? Math.round((actualNok / budgetNok) * 100) : 0;
    actualSub.textContent = budgetNok > 0 ? `${pct}% of allocated budget` : 'Recorded in Budget';
  }
  document.getElementById('ch-detail-leads').textContent = String(leadCount);
  const leadsSub = document.getElementById('ch-detail-leads-sub');
  if (leadsSub) {
    const cpl = leadCount > 0 && actualNok > 0 ? Math.round(actualNok / leadCount) : 0;
    leadsSub.textContent = cpl > 0 ? `CPL: ${cpl.toLocaleString('en-US')} ${currency}` : 'Pipeline & synced';
  }
  const syncedClicks = mRow && Array.isArray(mRow.clicks) ? mRow.clicks.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  const clicksEl = document.getElementById('ch-detail-clicks');
  if (clicksEl) clicksEl.textContent = syncedClicks.toLocaleString('en-US');
  const cpcSubEl = document.getElementById('ch-detail-cpc-sub');
  if (cpcSubEl) {
    const manualCpcs = mRow && Array.isArray(mRow.cpc) ? mRow.cpc.map(v => Number(v) || 0).filter(v => v > 0) : [];
    const cpcVal = syncedClicks > 0 && actualNok > 0
      ? (actualNok / syncedClicks).toFixed(2)
      : (manualCpcs.length ? (manualCpcs.reduce((a, b) => a + b, 0) / manualCpcs.length).toFixed(2) : null);
    cpcSubEl.textContent = cpcVal ? `CPC: ${cpcVal} ${currency}` : 'CPC: —';
  }

  renderChannelDetailBudgetEditor(ch);
  renderChannelDetailAnalytics(ch);

  const goals = getChannelGoals(ch.name);
  const primarySel = document.getElementById('ch-primary-goal');
  if (primarySel) {
    primarySel.innerHTML = CHANNEL_GOAL_DEFS.map(g =>
      `<option value="${g.key}" ${g.key === goals.primary ? 'selected' : ''}>${g.label}</option>`
    ).join('');
  }
  const secContainer = document.getElementById('ch-secondary-goals');
  if (secContainer) {
    secContainer.innerHTML = CHANNEL_GOAL_DEFS.filter(g => g.key !== goals.primary).map(g => {
      const active = goals.secondary.includes(g.key);
      return `
        <button
          type="button"
          onclick="toggleChannelSecondaryGoal('${g.key}')"
          class="h-8 px-3 rounded-lg text-xs font-medium border transition-colors ${active ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-[#fbfcfd] text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'}"
        >
          ${active ? '✓ ' : '+ '}${g.label}
        </button>
      `;
    }).join('');
  }

  const listEl = document.getElementById('ch-accounts-list');
  if (!listEl) return;
  const accounts = channelAccountsByName[ch.name] || [];

  if (accounts.length === 0) {
    listEl.innerHTML = `
      <div class="rounded-xl border border-dashed border-slate-200 bg-[#fbfcfd] p-8 text-center text-xs text-slate-500">
        No social accounts connected to <strong>${ch.name}</strong> yet. Click <strong>+ Connect Account</strong> above to add one.
      </div>
    `;
    return;
  }

  listEl.innerHTML = accounts.map(acc => {
    const initials = (acc.name || acc.platform || '?').replace(/^@/, '').slice(0, 2).toUpperCase();
    const logoUrl = acc.logo || (acc.url ? getLogoUrl(acc.url) : '');
    const logoHtml = logoUrl
      ? `<div class="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0">
           <img src="${logoUrl}" alt="${acc.name}" class="w-6 h-6 object-cover rounded" onerror="this.parentElement.innerHTML='<span class=\\'text-[11px] font-bold text-slate-600\\'>${initials}</span>'" />
         </div>`
      : `<div class="w-9 h-9 rounded-lg border border-slate-200 bg-slate-100 text-slate-700 flex items-center justify-center text-[11px] font-bold shrink-0">${initials}</div>`;
    const statsHtml = (acc.followers || acc.posts)
      ? `<div class="flex flex-wrap items-center gap-1.5 mt-1">
           ${acc.followers ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Followers: ${acc.followers}</span>` : ''}
           ${acc.posts ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Posts: ${acc.posts}</span>` : ''}
         </div>`
      : '';
    return `
      <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200/80 bg-[#fbfcfd]">
        <div class="flex items-start gap-3 min-w-0 flex-1">
          ${logoHtml}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-semibold text-slate-900 truncate">${acc.name}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white border border-slate-200 text-slate-700 shrink-0">${acc.platform}</span>
            </div>
            ${acc.url ? `<a href="${acc.url}" target="_blank" rel="noopener noreferrer" class="block text-[11px] text-slate-500 hover:text-slate-900 underline underline-offset-2 truncate mt-0.5">${acc.url} ↗</a>` : ''}
            ${statsHtml}
            ${acc.bio ? `<p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${acc.bio}</p>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${acc.url ? `<button type="button" onclick="refreshChannelAccount(${acc.id})" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 transition-colors">Refresh</button>` : ''}
          <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#d1fae5] text-[#047857]">
            <span class="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
            Connected
          </span>
          ${renderActionMenuHtml('', `deleteChannelAccount(${acc.id})`)}
        </div>
      </div>
    `;
  }).join('');
}

let channelsLeftChartMode = 'budget'; // 'budget' | 'actual' | 'cpc'
let channelsRightChartMode = 'leads'; // 'leads' | 'value' | 'cpl'

function cycleChannelsLeftChartMode() {
  const order = ['budget', 'actual', 'cpc'];
  channelsLeftChartMode = order[(order.indexOf(channelsLeftChartMode) + 1) % order.length];
  renderChannelsView();
}

function cycleChannelsRightChartMode() {
  const order = ['leads', 'value', 'cpl'];
  channelsRightChartMode = order[(order.indexOf(channelsRightChartMode) + 1) % order.length];
  renderChannelsView();
}

function toggleChannelsQuickBudget(forceState) {
  const bar = document.getElementById('channels-quick-budget-bar');
  if (!bar) return;
  const show = typeof forceState === 'boolean' ? forceState : bar.classList.contains('hidden');
  bar.classList.toggle('hidden', !show);
  if (show) renderChannelsView();
}

function applyChannelsQuickBudget() {
  const inp = document.getElementById('ch-qb-input');
  if (!inp) return;
  const val = Math.max(0, Number(inp.value) || 0);
  budgetTotalByYear[budgetYear] = val;
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderChannelsView();
  if (typeof renderHomeView === 'function') renderHomeView();
  if (typeof showToast === 'function') showToast(`Saved ${budgetYear} budget: ${Math.round(val).toLocaleString('en-US')} kr`, 'success');
}

function renderChannelsView() {
  const yearSel = document.getElementById('channels-year');
  if (yearSel) yearSel.value = budgetYear;

  const overviewEl = document.getElementById('channels-overview');
  const detailEl = document.getElementById('channels-detail');
  if (activeChannelDetailName) {
    overviewEl?.classList.add('hidden');
    detailEl?.classList.remove('hidden');
    renderChannelDetailView();
    return;
  }

  detailEl?.classList.add('hidden');
  overviewEl?.classList.remove('hidden');
  document.getElementById('ch-crumb-sep')?.classList.add('hidden');
  document.getElementById('ch-crumb-name')?.classList.add('hidden');
  document.getElementById('ch-back-btn')?.classList.add('hidden');
  document.getElementById('ch-add-btn')?.classList.remove('hidden');

  const yearObj = budgetData[budgetYear] || {};
  Object.keys(yearObj).forEach(chName => ensureChannelExists(chName));
  leadEntries.forEach(l => {
    if (!l.spam && l.channel) ensureChannelExists(l.channel);
  });

  const rows = channelsList.map((ch, idx) => {
    const budgetRow = yearObj[ch.name];
    const mRow = (typeof reportsMetricsByYear === 'object' && reportsMetricsByYear[budgetYear]) ? reportsMetricsByYear[budgetYear][ch.name] : null;
    const budgetNok = budgetRow ? budgetRow.planned.reduce((a, b) => a + b, 0) : 0;
    const spendNok = budgetRow ? budgetRow.actual.reduce((a, b) => a + b, 0) : 0;
    const chLeads = leadEntries.filter(l => !l.spam && l.channel === ch.name);
    const leadCount = chLeads.length;
    const dealAmount = chLeads.reduce((acc, l) => acc + (Number(l.value) || 0), 0);
    const cpl = leadCount > 0 && spendNok > 0 ? Math.round(spendNok / leadCount) : 0;
    const clicks = mRow && Array.isArray(mRow.clicks) ? mRow.clicks.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
    const cpc = clicks > 0 && spendNok > 0 ? Number((spendNok / clicks).toFixed(2)) : 0;
    return { ...ch, color: ch.color || CHANNEL_PALETTE[idx % CHANNEL_PALETTE.length], budgetNok, spendNok, leadCount, dealAmount, cpl, clicks, cpc };
  }).sort((a, b) => (b.budgetNok - a.budgetNok) || (b.spendNok - a.spendNok) || (b.dealAmount - a.dealAmount) || (b.leadCount - a.leadCount));

  const totalChannelBudget = rows.reduce((a, r) => a + r.budgetNok, 0);
  const totalChannelSpend = rows.reduce((a, r) => a + r.spendNok, 0);
  const totalLeads = rows.reduce((a, r) => a + r.leadCount, 0);
  const totalDealAmt = rows.reduce((a, r) => a + r.dealAmount, 0);
  const totalClicks = rows.reduce((a, r) => a + r.clicks, 0);

  // Update Quick Budget & Cost Control bar
  const qbYearEl = document.getElementById('ch-qb-year');
  if (qbYearEl) qbYearEl.textContent = budgetYear;
  const qbInp = document.getElementById('ch-qb-input');
  const annualTarget = budgetTotalByYear[budgetYear] || totalChannelBudget || 0;
  if (qbInp && document.activeElement !== qbInp) qbInp.value = Math.round(annualTarget);
  const qbPacing = document.getElementById('ch-qb-pacing');
  if (qbPacing) {
    const pct = annualTarget > 0 ? Math.round((totalChannelSpend / annualTarget) * 100) : 0;
    qbPacing.textContent = `${Math.round(totalChannelSpend).toLocaleString('en-US')} / ${Math.round(annualTarget).toLocaleString('en-US')} kr (${pct}%)`;
  }
  const qbCpl = document.getElementById('ch-qb-cpl');
  if (qbCpl) qbCpl.textContent = totalLeads > 0 && totalChannelSpend > 0 ? `${Math.round(totalChannelSpend / totalLeads).toLocaleString('en-US')} kr` : '—';
  const qbRoi = document.getElementById('ch-qb-roi');
  if (qbRoi) {
    if (totalChannelSpend > 0 && totalDealAmt > 0) {
      const roi = Math.round(((totalDealAmt - totalChannelSpend) / totalChannelSpend) * 100);
      qbRoi.textContent = `${roi >= 0 ? '+' : ''}${roi}%`;
      qbRoi.className = `text-sm font-bold tabular-nums mt-0.5 ${roi >= 0 ? 'text-emerald-600' : 'text-rose-600'}`;
    } else {
      qbRoi.textContent = '—';
    }
  }

  // Left Chart: Budget Share vs Actual Spend Share vs CPC per Channel
  const leftMode = channelsLeftChartMode;
  const leftIsActual = leftMode === 'actual';
  const leftIsCpc = leftMode === 'cpc';
  const leftTitle = document.getElementById('ch-left-chart-title');
  const leftSub = document.getElementById('ch-left-chart-sub');
  const budgetLbl = document.getElementById('channels-budget-total-label');
  const leftView = universalChartConfigs['channels-left']?.view || 'donut';
  const budgetLegendEl = document.getElementById('channel-share-legend');

  if (leftIsCpc) {
    if (leftTitle) leftTitle.textContent = 'Cost per Click (CPC)';
    if (leftSub) leftSub.textContent = 'Average cost per click per channel (lower is better)';
    const avgCpcAll = totalClicks > 0 && totalChannelSpend > 0 ? Number((totalChannelSpend / totalClicks).toFixed(2)) : 0;
    if (budgetLbl) budgetLbl.textContent = avgCpcAll > 0 ? `Avg ${avgCpcAll.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${currency}` : '—';
    const cpcRows = rows.filter(r => r.cpc > 0).sort((a, b) => a.cpc - b.cpc);
    const cpcSegs = cpcRows.map(r => ({ label: r.name, value: r.cpc, color: r.color }));
    if (leftView === 'bar') {
      drawHorizontalBarChart('channelShareChart', cpcSegs);
    } else {
      drawChannelDonut(
        'channelShareChart',
        cpcSegs,
        avgCpcAll > 0 ? `${avgCpcAll.toLocaleString('en-US', { maximumFractionDigits: 2 })}` : `0 ${currency}`,
        `Avg CPC (${currency})`,
        v => `${Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${currency}/click`
      );
    }
    if (budgetLegendEl) {
      budgetLegendEl.innerHTML = cpcRows.length ? cpcRows.map(r => {
        const escName = r.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return `
          <div onclick="openChannelDetail('${escName}')" class="cursor-pointer flex items-center justify-between gap-2 text-xs hover:bg-slate-50 rounded px-1.5 py-0.5 -mx-1.5 transition-colors">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${r.color}"></span>
              <span class="font-medium text-slate-800 truncate hover:underline underline-offset-2">${r.name}</span>
            </div>
            <div class="flex items-center gap-2 tabular-nums shrink-0">
              <span class="text-slate-500">${r.clicks.toLocaleString('en-US')} clicks</span>
              <span class="font-semibold text-slate-900">${r.cpc.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${currency}</span>
            </div>
          </div>
        `;
      }).join('') : `<p class="text-xs text-slate-400">Add spend &amp; clicks (via Sync or Channel Editor) to compare CPC across channels.</p>`;
    }
  } else {
    if (leftTitle) leftTitle.textContent = leftIsActual ? 'Actual Spend Share' : 'Channel Share';
    if (leftSub) leftSub.textContent = leftIsActual ? 'Actual spend share per channel' : 'Budget allocation share per channel';

    const leftValKey = leftIsActual ? 'spendNok' : 'budgetNok';
    const leftTotal = leftIsActual ? totalChannelSpend : totalChannelBudget;
    if (budgetLbl) budgetLbl.textContent = `${Math.round(leftTotal).toLocaleString('en-US')} kr`;

    const budgetSegments = rows.filter(r => r[leftValKey] > 0).sort((a, b) => b[leftValKey] - a[leftValKey]).map(r => ({ label: r.name, value: r[leftValKey], color: r.color }));
    if (leftView === 'bar') {
      drawHorizontalBarChart('channelShareChart', budgetSegments);
    } else {
      drawChannelDonut(
        'channelShareChart',
        budgetSegments,
        leftTotal > 0 ? `${Math.round(leftTotal).toLocaleString()}` : '0 kr',
        leftTotal > 0 ? 'kr' : (leftIsActual ? 'No spend' : 'No budget'),
        v => `${Math.round(v).toLocaleString('en-US')} kr`
      );
    }

    if (budgetLegendEl) {
      if (budgetSegments.length === 0) {
        budgetLegendEl.innerHTML = `<p class="text-xs text-slate-400">No channel ${leftIsActual ? 'spend' : 'budgets'} recorded for ${budgetYear} yet.</p>`;
      } else {
        budgetLegendEl.innerHTML = [...rows]
          .filter(r => r[leftValKey] > 0)
          .sort((a, b) => b[leftValKey] - a[leftValKey])
          .map(r => {
            const pct = leftTotal > 0 ? (r[leftValKey] / leftTotal) * 100 : 0;
            const escName = r.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return `
              <div onclick="openChannelDetail('${escName}')" class="cursor-pointer flex items-center justify-between gap-2 text-xs hover:bg-slate-50 rounded px-1.5 py-0.5 -mx-1.5 transition-colors">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${r.color}"></span>
                  <span class="font-medium text-slate-800 truncate hover:underline underline-offset-2">${r.name}</span>
                </div>
                <div class="flex items-center gap-2 tabular-nums shrink-0">
                  <span class="text-slate-500">${Math.round(r[leftValKey]).toLocaleString('en-US')} kr</span>
                  <span class="font-semibold text-slate-900 w-11 text-right">${pct.toFixed(1)}%</span>
                </div>
              </div>
            `;
          }).join('');
      }
    }
  }

  // Right Chart: Lead Share | Pipeline Value Share | Cost per Lead
  const rightTitle = document.getElementById('ch-right-chart-title');
  const rightSub = document.getElementById('ch-right-chart-sub');
  const leadsLbl = document.getElementById('channels-leads-total-label');
  const rightView = universalChartConfigs['channels-right']?.view || 'donut';
  if (channelsRightChartMode === 'value') {
    if (rightTitle) rightTitle.textContent = 'Pipeline Value Share';
    if (rightSub) rightSub.textContent = 'Deal value generated per channel';
    if (leadsLbl) leadsLbl.textContent = `${Math.round(totalDealAmt).toLocaleString('en-US')} kr`;
    const valSegs = rows.filter(r => r.dealAmount > 0).sort((a, b) => b.dealAmount - a.dealAmount).map(r => ({ label: r.name, value: r.dealAmount, color: r.color }));
    if (rightView === 'bar') drawHorizontalBarChart('channelLeadShareChart', valSegs);
    else drawChannelDonut('channelLeadShareChart', valSegs, totalDealAmt > 0 ? `${Math.round(totalDealAmt).toLocaleString()}` : '0 kr', 'kr pipeline', v => `${Math.round(v).toLocaleString('en-US')} kr`);
    const leadLegendEl = document.getElementById('channel-lead-share-legend');
    if (leadLegendEl) {
      leadLegendEl.innerHTML = valSegs.length ? rows.filter(r => r.dealAmount > 0).sort((a, b) => b.dealAmount - a.dealAmount).map(r => {
        const pct = totalDealAmt > 0 ? (r.dealAmount / totalDealAmt) * 100 : 0;
        const escName = r.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return `<div onclick="openChannelDetail('${escName}')" class="cursor-pointer flex items-center justify-between gap-2 text-xs hover:bg-slate-50 rounded px-1.5 py-0.5 -mx-1.5"><div class="flex items-center gap-2 min-w-0"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${r.color}"></span><span class="font-medium text-slate-800 truncate">${r.name}</span></div><div class="flex items-center gap-2 tabular-nums shrink-0"><span class="text-slate-500">${Math.round(r.dealAmount).toLocaleString('en-US')} kr</span><span class="font-semibold text-slate-900 w-11 text-right">${pct.toFixed(1)}%</span></div></div>`;
      }).join('') : `<p class="text-xs text-slate-400">No deal amounts recorded in Leads yet.</p>`;
    }
  } else if (channelsRightChartMode === 'cpl') {
    if (rightTitle) rightTitle.textContent = 'Cost per Lead (CPL)';
    if (rightSub) rightSub.textContent = 'Spend efficiency per channel (lower is better)';
    const avgCplAll = totalLeads > 0 && totalChannelSpend > 0 ? Math.round(totalChannelSpend / totalLeads) : 0;
    if (leadsLbl) leadsLbl.textContent = avgCplAll > 0 ? `Avg ${avgCplAll.toLocaleString('en-US')} kr` : '—';
    const cplRows = rows.filter(r => r.cpl > 0).sort((a, b) => a.cpl - b.cpl);
    const cplSegs = cplRows.map(r => ({ label: r.name, value: r.cpl, color: r.color }));
    if (rightView === 'bar') drawHorizontalBarChart('channelLeadShareChart', cplSegs);
    else drawChannelDonut('channelLeadShareChart', cplSegs, avgCplAll > 0 ? `${avgCplAll.toLocaleString()}` : '0 kr', 'Avg CPL (kr)', v => `${Math.round(v).toLocaleString('en-US')} kr/lead`);
    const leadLegendEl = document.getElementById('channel-lead-share-legend');
    if (leadLegendEl) {
      leadLegendEl.innerHTML = cplRows.length ? cplRows.map(r => {
        const escName = r.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return `<div onclick="openChannelDetail('${escName}')" class="cursor-pointer flex items-center justify-between gap-2 text-xs hover:bg-slate-50 rounded px-1.5 py-0.5 -mx-1.5"><div class="flex items-center gap-2 min-w-0"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${r.color}"></span><span class="font-medium text-slate-800 truncate">${r.name}</span></div><div class="flex items-center gap-2 tabular-nums shrink-0"><span class="text-slate-500">${r.leadCount} leads</span><span class="font-semibold text-slate-900">${r.cpl.toLocaleString('en-US')} kr</span></div></div>`;
      }).join('') : `<p class="text-xs text-slate-400">Add spend & leads to compare Cost per Lead across channels.</p>`;
    }
  } else {
    if (rightTitle) rightTitle.textContent = 'Channel Lead Share';
    if (rightSub) rightSub.textContent = 'Inbound leads share per channel';
    if (leadsLbl) leadsLbl.textContent = `${totalLeads} lead${totalLeads === 1 ? '' : 's'}`;
    const leadSegments = rows.filter(r => r.leadCount > 0).sort((a, b) => b.leadCount - a.leadCount).map(r => ({ label: r.name, value: r.leadCount, color: r.color }));
    if (rightView === 'bar') {
      drawHorizontalBarChart('channelLeadShareChart', leadSegments);
    } else {
      drawChannelDonut(
        'channelLeadShareChart',
        leadSegments,
        String(totalLeads),
        totalLeads === 1 ? 'Total lead' : 'Total leads',
        v => `${v} lead${v === 1 ? '' : 's'}`
      );
    }

    const leadLegendEl = document.getElementById('channel-lead-share-legend');
    if (leadLegendEl) {
      if (leadSegments.length === 0) {
        leadLegendEl.innerHTML = `<p class="text-xs text-slate-400">No leads registered yet. Add leads in the Leads app to see lead share per channel.</p>`;
      } else {
        leadLegendEl.innerHTML = [...rows]
          .filter(r => r.leadCount > 0)
          .sort((a, b) => b.leadCount - a.leadCount)
          .map(r => {
            const pct = totalLeads > 0 ? (r.leadCount / totalLeads) * 100 : 0;
            const escName = r.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return `
              <div onclick="openChannelDetail('${escName}')" class="cursor-pointer flex items-center justify-between gap-2 text-xs hover:bg-slate-50 rounded px-1.5 py-0.5 -mx-1.5 transition-colors">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${r.color}"></span>
                  <span class="font-medium text-slate-800 truncate hover:underline underline-offset-2">${r.name}</span>
                </div>
                <div class="flex items-center gap-2 tabular-nums shrink-0">
                  <span class="text-slate-500">${r.leadCount} lead${r.leadCount === 1 ? '' : 's'}${r.dealAmount > 0 ? ` · ${Math.round(r.dealAmount).toLocaleString('en-US')} kr` : ''}</span>
                  <span class="font-semibold text-slate-900 w-11 text-right">${pct.toFixed(1)}%</span>
                </div>
              </div>
            `;
          }).join('');
      }
    }
  }

  const emptyEl = document.getElementById('channels-empty-state');
  const tableWrap = document.getElementById('channels-table-wrapper');
  const tbody = document.getElementById('channels-table-body');
  if (!emptyEl || !tableWrap || !tbody) return;

  if (rows.length === 0) {
    emptyEl.classList.remove('hidden');
    tableWrap.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  tableWrap.classList.remove('hidden');

  tbody.innerHTML = rows.map(r => {
    const budgetShare = totalChannelBudget > 0 ? (r.budgetNok / totalChannelBudget) * 100 : 0;
    const spendPctOfBudget = r.budgetNok > 0 ? (r.spendNok / r.budgetNok) * 100 : 0;
    const spendBarPct = Math.min(100, Math.max(0, spendPctOfBudget));
    const spendBarColor = spendPctOfBudget > 100 ? '#ef4444' : r.color;
    const leadShare = totalLeads > 0 ? (r.leadCount / totalLeads) * 100 : 0;
    const escName = r.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    return `
      <tr onclick="openChannelDetail('${escName}')" class="group cursor-pointer hover:bg-slate-50/80 transition-colors">
        <td class="py-3 px-4">
          <div class="flex items-center gap-2.5">
            ${renderChannelIconHtml(r.name, 'w-6 h-6', r.color)}
            <span class="font-semibold text-slate-900 group-hover:underline underline-offset-2">${r.name}</span>
          </div>
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200/70">${r.type || 'Other'}</span>
        </td>
        <td class="py-3 px-4 text-right tabular-nums font-medium text-slate-900">
          ${r.budgetNok > 0 ? `${Math.round(r.budgetNok).toLocaleString('en-US')} kr` : '—'}
        </td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-2">
            <div class="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full rounded-full" style="width:${budgetShare.toFixed(1)}%; background:${r.color}"></div>
            </div>
            <span class="tabular-nums font-medium text-slate-700">${budgetShare.toFixed(1)}%</span>
          </div>
        </td>
        <td class="py-3 px-4 text-right tabular-nums font-medium text-slate-900">
          ${r.spendNok > 0 ? `${Math.round(r.spendNok).toLocaleString('en-US')} kr` : '—'}
        </td>
        <td class="py-3 px-4">
          ${r.budgetNok > 0 ? `
            <div class="flex items-center gap-2">
              <div class="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div class="h-full rounded-full" style="width:${spendBarPct.toFixed(1)}%; background:${spendBarColor}"></div>
              </div>
              <span class="tabular-nums font-medium ${spendPctOfBudget > 100 ? 'text-red-600' : 'text-slate-700'}">${spendPctOfBudget.toFixed(1)}%</span>
            </div>
          ` : `<span class="text-slate-400">—</span>`}
        </td>
        <td class="py-3 px-4 text-right tabular-nums font-medium text-slate-900">
          ${r.leadCount}
        </td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-2">
            <div class="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full rounded-full" style="width:${leadShare.toFixed(1)}%; background:${r.color}"></div>
            </div>
            <span class="tabular-nums font-medium text-slate-700">${leadShare.toFixed(1)}%</span>
          </div>
        </td>
        <td class="py-3 px-4 text-right tabular-nums">
          <div class="font-semibold text-slate-900">${r.dealAmount > 0 ? `${Math.round(r.dealAmount).toLocaleString('en-US')} kr` : '—'}</div>
          ${r.cpl > 0 ? `<div class="text-[10px] text-slate-400">CPL ${r.cpl.toLocaleString('en-US')} kr</div>` : ''}
        </td>
        <td class="py-3 px-4 text-right" onclick="event.stopPropagation()">
          ${renderActionMenuHtml(`toggleChannelForm(true, ${r.id})`, `deleteChannel(${r.id})`)}
        </td>
      </tr>
    `;
  }).join('');
}

let budgetData = {};
let budgetTotalByYear = {};
let budgetMonthlyCapByYear = {};
let budgetTotalLockByYear = {};
let budgetMonthLocksByYear = {};
let budgetPlannedUnit = 'nok';
let budgetYear = '2026';
let budgetSubView = 'summary';
const budgetCurrency = 'kr';
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function ensureMonthlyCaps(year) {
  if (!budgetMonthlyCapByYear[year]) {
    budgetMonthlyCapByYear[year] = Array(12).fill(0);
  }
  return budgetMonthlyCapByYear[year];
}

function ensureMonthLocks(year) {
  if (!Array.isArray(budgetMonthLocksByYear[year]) || budgetMonthLocksByYear[year].length !== 12) {
    budgetMonthLocksByYear[year] = Array(12).fill(false);
  }
  return budgetMonthLocksByYear[year];
}

function isAnnualBudgetLocked(year) {
  return Boolean(budgetTotalLockByYear[year]);
}

function setBudgetSubView(sv) {
  budgetSubView = sv;
  const views = ['summary', 'total', 'allocated', 'actual', 'variance'];
  views.forEach(v => {
    document.getElementById('budget-sub-' + v)?.classList.toggle('hidden', v !== sv);
  });

  document.querySelectorAll('.budget-flow-tab').forEach(btn => {
    const active = btn.getAttribute('data-budget-tab') === sv;
    btn.className = active
      ? 'budget-flow-tab h-8 px-3 rounded-lg text-xs font-medium transition-colors bg-[#0f172a] text-white'
      : 'budget-flow-tab h-8 px-3 rounded-lg text-xs font-medium transition-colors bg-[#fbfcfd] border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50';
  });

  const meta = {
    summary: {
      crumb: '',
      title: 'Budget',
      desc: 'Summary of your marketing budget in NOK. Select any card below to open its detailed view.'
    },
    total: {
      crumb: 'Total Budget',
      title: 'Total Budget per Year',
      desc: 'Set and lock your Annual Total and Monthly budgets in NOK, then allocate each month by kr or %.'
    },
    allocated: {
      crumb: 'Allocated to Channels',
      title: 'Allocated to Channels',
      desc: 'Planned monthly budgets and % share by channel in NOK.'
    },
    actual: {
      crumb: 'Total Actual Spend',
      title: 'Total Actual Spend',
      desc: 'Record and review actual monthly spend per channel in NOK.'
    },
    variance: {
      crumb: 'Net Variance',
      title: 'Net Variance',
      desc: 'Compare allocated budget vs. actual spend per channel in NOK.'
    }
  };

  const m = meta[sv] || meta.summary;
  const isSummary = sv === 'summary';
  document.getElementById('budget-sub-crumb-sep')?.classList.toggle('hidden', isSummary);
  const crumbEl = document.getElementById('budget-sub-crumb');
  if (crumbEl) {
    crumbEl.classList.toggle('hidden', isSummary);
    crumbEl.textContent = m.crumb;
  }
  document.getElementById('budget-back-btn')?.classList.toggle('hidden', isSummary);
  const titleEl = document.getElementById('budget-page-title');
  if (titleEl) titleEl.textContent = m.title;
  const descEl = document.getElementById('budget-page-desc');
  if (descEl) descEl.textContent = m.desc;

  renderBudgetView();
  if (!document.getElementById('view-budget')?.classList.contains('hidden')) {
    syncRouteUrl(sv === 'summary' ? '/budget' : `/budget/${sv}`);
  }
}

function toggleAnnualBudgetLock() {
  budgetTotalLockByYear[budgetYear] = !isAnnualBudgetLocked(budgetYear);
  renderBudgetView();
}

function toggleMonthBudgetLock(mIdx) {
  const locks = ensureMonthLocks(budgetYear);
  locks[mIdx] = !locks[mIdx];
  renderBudgetView();
}

function syncBudgetDependents() {
  if (!document.getElementById('view-channels')?.classList.contains('hidden')) renderChannelsView();
  if (!document.getElementById('ch-detail-view')?.classList.contains('hidden') && activeChannelDetailName) renderChannelDetailView();
  if (!document.getElementById('view-marketing-reports')?.classList.contains('hidden')) renderMarketingReportsView();
  if (typeof renderCards === 'function') renderCards();
}

function syncAnnualBudgetWithChannels(year = budgetYear) {
  const yearObj = budgetData[year] || {};
  const channels = Object.keys(yearObj);
  const monthlyPlannedSum = Array(12).fill(0);
  let totalPlanned = 0;

  channels.forEach(ch => {
    const row = yearObj[ch];
    for (let m = 0; m < 12; m++) {
      const val = row.planned[m] || 0;
      monthlyPlannedSum[m] += val;
      totalPlanned += val;
    }
  });

  const caps = ensureMonthlyCaps(year);
  const locks = ensureMonthLocks(year);
  for (let m = 0; m < 12; m++) {
    if (!locks[m] && (monthlyPlannedSum[m] > (caps[m] || 0) || !caps[m])) {
      caps[m] = Math.round(monthlyPlannedSum[m] * 100) / 100;
    }
  }

  if (!isAnnualBudgetLocked(year)) {
    const currentAnnual = budgetTotalByYear[year] || 0;
    const capSum = caps.reduce((a, b) => a + b, 0);
    const targetTotal = Math.max(totalPlanned, capSum);
    if (targetTotal > currentAnnual || currentAnnual === 0) {
      budgetTotalByYear[year] = Math.round(targetTotal * 100) / 100;
    }
  }
}

function handleAnnualBudgetChange() {
  if (isAnnualBudgetLocked(budgetYear)) return;
  const val = parseFloat(document.getElementById('budget-annual-total').value);
  budgetTotalByYear[budgetYear] = isNaN(val) || val < 0 ? 0 : val;
  distributeAnnualEvenly({ skipRender: true });
  renderBudgetView();
  syncBudgetDependents();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function distributeAnnualEvenly(opts = {}) {
  const annual = budgetTotalByYear[budgetYear] || 0;
  const caps = ensureMonthlyCaps(budgetYear);
  const locks = ensureMonthLocks(budgetYear);
  let lockedSum = 0;
  const unlockedIndices = [];
  for (let m = 0; m < 12; m++) {
    if (locks[m]) lockedSum += caps[m] || 0;
    else unlockedIndices.push(m);
  }
  if (unlockedIndices.length > 0) {
    const remaining = Math.max(0, annual - lockedSum);
    const perMonth = remaining > 0 ? Math.round((remaining / unlockedIndices.length) * 100) / 100 : 0;
    unlockedIndices.forEach(m => {
      caps[m] = perMonth;
    });
  }
  if (!opts.skipRender) {
    renderBudgetView();
    syncBudgetDependents();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  }
}

function updateMonthlyCap(mIdx, val) {
  const locks = ensureMonthLocks(budgetYear);
  if (locks[mIdx]) return;
  const num = parseFloat(val);
  const caps = ensureMonthlyCaps(budgetYear);
  caps[mIdx] = isNaN(num) || num < 0 ? 0 : num;
  if (!isAnnualBudgetLocked(budgetYear)) {
    budgetTotalByYear[budgetYear] = Math.round(caps.reduce((a, b) => a + b, 0) * 100) / 100;
    const annualInput = document.getElementById('budget-annual-total');
    if (annualInput) {
      annualInput.value = budgetTotalByYear[budgetYear] > 0 ? Math.round(budgetTotalByYear[budgetYear]) : '';
    }
  }
  renderBudgetView();
  syncBudgetDependents();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function handleBudgetYearChange() {
  const sel = document.getElementById('budget-year-select');
  if (sel) requestYearChange(sel.value, sel);
}

function renderBudgetChannelOptions(selectedValue = '') {
  const sel = document.getElementById('b-channel');
  if (!sel) return;
  if (selectedValue && selectedValue !== '__add_new__') {
    ensureChannelExists(selectedValue);
  }
  const names = getChannelNames();
  sel.innerHTML = `
    <option value="" disabled ${!selectedValue ? 'selected' : ''}>Select channel...</option>
    ${names.map(c => `<option value="${c}" ${c === selectedValue ? 'selected' : ''}>${c}</option>`).join('')}
    <option value="__add_new__">+ Add new channel...</option>
  `;
}

function handleBudgetChannelSelectChange() {
  const sel = document.getElementById('b-channel');
  const wrap = document.getElementById('b-channel-custom-wrap');
  const customInput = document.getElementById('b-channel-custom');
  if (sel.value === '__add_new__') {
    wrap.classList.remove('hidden');
    customInput.value = '';
    customInput.focus();
  } else {
    wrap.classList.add('hidden');
  }
}

function confirmAddBudgetCustomChannel() {
  const customInput = document.getElementById('b-channel-custom');
  const val = (customInput.value || '').trim();
  if (!val) {
    customInput.focus();
    return;
  }
  ensureChannelExists(val);
  renderBudgetChannelOptions(val);
  document.getElementById('b-channel-custom-wrap').classList.add('hidden');
}

function setBudgetPlannedUnit(unit) {
  budgetPlannedUnit = unit === 'pct' ? 'pct' : 'nok';
  const nokBtn = document.getElementById('b-planned-unit-nok');
  const pctBtn = document.getElementById('b-planned-unit-pct');
  const lbl = document.getElementById('b-planned-label');
  if (nokBtn && pctBtn) {
    if (budgetPlannedUnit === 'nok') {
      nokBtn.className = 'px-1.5 py-0.5 rounded bg-[#0f172a] text-white font-semibold';
      pctBtn.className = 'px-1.5 py-0.5 rounded text-slate-600 hover:text-slate-900 font-medium';
    } else {
      pctBtn.className = 'px-1.5 py-0.5 rounded bg-[#0f172a] text-white font-semibold';
      nokBtn.className = 'px-1.5 py-0.5 rounded text-slate-600 hover:text-slate-900 font-medium';
    }
  }
  if (lbl) {
    lbl.textContent = budgetPlannedUnit === 'pct' ? 'Planned Share (% of Total)' : 'Planned Budget (kr)';
  }
  updateBudgetFormHint();
}

function updateBudgetFormHint() {
  const hintEl = document.getElementById('b-form-hint');
  if (!hintEl) return;
  const monthVal = document.getElementById('b-month')?.value || 'all';
  const rawPlanned = parseFloat(document.getElementById('b-planned')?.value) || 0;
  const caps = ensureMonthlyCaps(budgetYear);
  const capSum = caps.reduce((a, b) => a + b, 0);
  const annualBudget = budgetTotalByYear[budgetYear] || capSum || 0;

  if (monthVal === 'all') {
    if (budgetPlannedUnit === 'pct') {
      if (annualBudget <= 0) {
        hintEl.textContent = 'All Months selected (% of Total): set an Annual Total or Monthly budgets first so % can be converted to kr and divided by 12.';
      } else {
        const totalNok = (rawPlanned / 100) * annualBudget;
        const perMonth = Math.round((totalNok / 12) * 100) / 100;
        hintEl.textContent = `All Months selected: ${rawPlanned}% of ${Math.round(annualBudget).toLocaleString('en-US')} kr = ${Math.round(totalNok).toLocaleString('en-US')} kr total → ${perMonth.toLocaleString('en-US')} kr / month (÷ 12).`;
      }
    } else {
      if (rawPlanned > 0) {
        const perMonth = Math.round((rawPlanned / 12) * 100) / 100;
        hintEl.textContent = `All Months selected: ${rawPlanned.toLocaleString('en-US')} kr will be divided evenly across 12 months → ${perMonth.toLocaleString('en-US')} kr / month.`;
      } else {
        hintEl.textContent = 'All Months selected: the planned amount will be divided evenly across 12 months (÷ 12).';
      }
    }
  } else {
    const mIdx = parseInt(monthVal, 10);
    const mName = monthNames[mIdx] || 'selected month';
    const monthBase = caps[mIdx] > 0 ? caps[mIdx] : (annualBudget > 0 ? annualBudget / 12 : 0);
    if (budgetPlannedUnit === 'pct') {
      if (monthBase <= 0) {
        hintEl.textContent = `${mName} selected (% of Total): set ${mName}'s budget or an Annual Total first to calculate NOK.`;
      } else {
        const nokVal = Math.round(((rawPlanned / 100) * monthBase) * 100) / 100;
        hintEl.textContent = `${mName} selected: ${rawPlanned}% of ${Math.round(monthBase).toLocaleString('en-US')} kr = ${nokVal.toLocaleString('en-US')} kr applied only to ${mName}.`;
      }
    } else {
      hintEl.textContent = rawPlanned > 0
        ? `${mName} selected: ${rawPlanned.toLocaleString('en-US')} kr will be applied only to ${mName}.`
        : `${mName} selected: the planned amount will be applied only to ${mName}.`;
    }
  }
}

function toggleBudgetForm(show) {
  const panel = document.getElementById('budget-form-panel');
  if (!show) {
    panel.classList.add('hidden');
    document.getElementById('b-channel-custom-wrap').classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');
  document.getElementById('b-channel-custom-wrap').classList.add('hidden');
  renderBudgetChannelOptions('');
  document.getElementById('b-month').value = 'all';
  document.getElementById('b-planned').value = '';
  document.getElementById('b-actual').value = '';
  setBudgetPlannedUnit('nok');
  document.getElementById('b-channel').focus();
}

function saveBudgetEntry() {
  const selVal = document.getElementById('b-channel').value;
  const customVal = (document.getElementById('b-channel-custom').value || '').trim();
  const channel = selVal === '__add_new__' ? customVal : (selVal || '').trim();
  const monthVal = document.getElementById('b-month').value;
  const rawPlanned = parseFloat(document.getElementById('b-planned').value) || 0;
  const actual = parseFloat(document.getElementById('b-actual').value) || 0;

  if (!channel) {
    if (selVal === '__add_new__') document.getElementById('b-channel-custom').focus();
    else document.getElementById('b-channel').focus();
    return;
  }
  ensureChannelExists(channel);

  const caps = ensureMonthlyCaps(budgetYear);
  const capSum = caps.reduce((a, b) => a + b, 0);
  const annualBudget = budgetTotalByYear[budgetYear] || capSum || 0;

  let plannedAmount = rawPlanned;
  if (budgetPlannedUnit === 'pct') {
    if (monthVal === 'all') {
      plannedAmount = annualBudget > 0 ? (rawPlanned / 100) * annualBudget : 0;
    } else {
      const mIdx = parseInt(monthVal, 10);
      const monthBase = caps[mIdx] > 0 ? caps[mIdx] : (annualBudget > 0 ? annualBudget / 12 : 0);
      plannedAmount = monthBase > 0 ? (rawPlanned / 100) * monthBase : 0;
    }
  }

  if (!budgetData[budgetYear]) budgetData[budgetYear] = {};
  if (!budgetData[budgetYear][channel]) {
    budgetData[budgetYear][channel] = {
      planned: Array(12).fill(0),
      actual: Array(12).fill(0)
    };
  }

  if (monthVal === 'all') {
    const plannedPerMonth = Math.round((plannedAmount / 12) * 100) / 100;
    const actualPerMonth = Math.round((actual / 12) * 100) / 100;
    for (let m = 0; m < 12; m++) {
      budgetData[budgetYear][channel].planned[m] = plannedPerMonth;
      budgetData[budgetYear][channel].actual[m] = actualPerMonth;
    }
  } else {
    const mIdx = parseInt(monthVal, 10);
    budgetData[budgetYear][channel].planned[mIdx] = Math.round(plannedAmount * 100) / 100;
    budgetData[budgetYear][channel].actual[mIdx] = actual;
  }

  toggleBudgetForm(false);
  syncAnnualBudgetWithChannels(budgetYear);
  renderBudgetView();
  syncBudgetDependents();
}

function updateBudgetCell(channel, monthIdx, val) {
  const num = parseFloat(val);
  if (!budgetData[budgetYear] || !budgetData[budgetYear][channel]) return;
  budgetData[budgetYear][channel].planned[monthIdx] = isNaN(num) || num < 0 ? 0 : num;
  syncAnnualBudgetWithChannels(budgetYear);
  renderBudgetView();
  syncBudgetDependents();
}

function updateBudgetCellPct(channel, monthIdx, pctVal) {
  const pct = parseFloat(pctVal);
  if (!budgetData[budgetYear] || !budgetData[budgetYear][channel]) return;
  if (isNaN(pct) || pct < 0) return;
  const caps = ensureMonthlyCaps(budgetYear);
  const capSum = caps.reduce((a, b) => a + b, 0);
  const annualBudget = budgetTotalByYear[budgetYear] || capSum || 0;
  let monthAllocated = 0;
  Object.keys(budgetData[budgetYear]).forEach(ch => {
    monthAllocated += budgetData[budgetYear][ch].planned[monthIdx] || 0;
  });
  const monthBase = caps[monthIdx] > 0 ? caps[monthIdx] : (annualBudget > 0 ? annualBudget / 12 : monthAllocated);
  if (monthBase <= 0) return;
  budgetData[budgetYear][channel].planned[monthIdx] = Math.round(((pct / 100) * monthBase) * 100) / 100;
  syncAnnualBudgetWithChannels(budgetYear);
  renderBudgetView();
  syncBudgetDependents();
}

function updateBudgetActualCell(channel, monthIdx, val) {
  const num = parseFloat(val);
  if (!budgetData[budgetYear] || !budgetData[budgetYear][channel]) return;
  budgetData[budgetYear][channel].actual[monthIdx] = isNaN(num) || num < 0 ? 0 : num;
  renderBudgetView();
  syncBudgetDependents();
}

function deleteBudgetChannel(channel) {
  confirmDeleteAction(`Remove "${channel}" from ${budgetYear} budget?`, () => {
    if (budgetData[budgetYear]) {
      delete budgetData[budgetYear][channel];
    }
    syncAnnualBudgetWithChannels(budgetYear);
    renderBudgetView();
    syncBudgetDependents();
  });
}

function renderBudgetView() {
  const yearObj = budgetData[budgetYear] || {};
  const channels = Object.keys(yearObj);
  const caps = ensureMonthlyCaps(budgetYear);
  const monthlyCapSum = caps.reduce((a, b) => a + b, 0);
  const annualBudget = budgetTotalByYear[budgetYear] || monthlyCapSum || 0;
  const annualInput = document.getElementById('budget-annual-total');
  if (annualInput && document.activeElement !== annualInput) {
    annualInput.value = annualBudget > 0 ? Math.round(annualBudget) : '';
  }

  let totalPlanned = 0;
  let totalActual = 0;
  const monthlyPlanned = Array(12).fill(0);
  const monthlyActual = Array(12).fill(0);

  channels.forEach(ch => {
    const row = yearObj[ch];
    for (let m = 0; m < 12; m++) {
      totalPlanned += row.planned[m];
      totalActual += row.actual[m];
      monthlyPlanned[m] += row.planned[m];
      monthlyActual[m] += row.actual[m];
    }
  });

  const variance = totalActual - totalPlanned;
  const varSign = variance > 0 ? '+' : '';

  document.getElementById('budget-chart-year').textContent = budgetYear;
  document.getElementById('budget-empty-title').textContent = `No budgets for ${budgetYear} yet`;
  document.getElementById('b-sum-annual').textContent = `${Math.round(annualBudget).toLocaleString('en-US')} kr`;
  if (annualBudget > 0) {
    const unallocated = annualBudget - totalPlanned;
    document.getElementById('b-sum-annual-sub').textContent = unallocated >= 0
      ? `${Math.round(unallocated).toLocaleString('en-US')} kr unallocated`
      : `${Math.round(Math.abs(unallocated)).toLocaleString('en-US')} kr over budget`;
  } else {
    document.getElementById('b-sum-annual-sub').textContent = `Set per year or month`;
  }

  document.getElementById('b-sum-planned').textContent = `${Math.round(totalPlanned).toLocaleString('en-US')} kr`;
  document.getElementById('b-sum-year-lbl').textContent = annualBudget > 0
    ? `${((totalPlanned / annualBudget) * 100).toFixed(1)}% of ${budgetYear} budget`
    : `${channels.length} channels · Year ${budgetYear}`;

  document.getElementById('b-sum-actual').textContent = `${Math.round(totalActual).toLocaleString('en-US')} kr`;
  document.getElementById('b-sum-actual-sub').textContent = annualBudget > 0
    ? `${((totalActual / annualBudget) * 100).toFixed(1)}% of ${budgetYear} budget`
    : 'Recorded actuals';

  document.getElementById('b-sum-variance').textContent = `${varSign}${Math.round(variance).toLocaleString('en-US')} kr`;

  if (budgetSubView === 'summary') renderBudgetSummary(channels, yearObj, monthlyPlanned, monthlyActual, totalPlanned, annualBudget);
  if (budgetSubView === 'total') renderBudgetSubTotal(channels, yearObj, caps, monthlyPlanned);
  if (budgetSubView === 'allocated') renderBudgetAllocated(channels, yearObj);
  if (budgetSubView === 'actual') renderBudgetActual(channels, yearObj);
  if (budgetSubView === 'variance') renderBudgetVariance(channels, yearObj);
}

function drawBudgetChannelPie(segments) {
  const canvas = document.getElementById('budgetChannelPieChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 160;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const r = 68;
  const total = segments.reduce((a, s) => a + s.value, 0);

  const slices = [];
  if (total > 0) {
    let angle = -Math.PI / 2;
    segments.forEach((seg, idx) => {
      const span = (seg.value / total) * Math.PI * 2;
      slices.push({ ...seg, idx, start: angle, end: angle + span });
      angle += span;
    });
  }

  const renderPie = (hoverIdx = -1) => {
    ctx.clearRect(0, 0, size, size);
    const ringR = 54;
    const strokeW = 18;

    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = strokeW;
    ctx.stroke();

    if (total > 0) {
      const gapAngle = slices.length > 1 ? 0.06 : 0;
      slices.forEach(s => {
        const isHovered = s.idx === hoverIdx;
        const span = s.end - s.start;
        const pad = span > gapAngle * 2 ? gapAngle : 0;
        ctx.save();
        ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.45 : 1;
        ctx.beginPath();
        ctx.arc(cx, cy, isHovered ? ringR + 2 : ringR, s.start + pad, s.end - pad);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = isHovered ? strokeW + 3 : strokeW;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      });
    }

    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';
    const active = hoverIdx !== -1 ? slices[hoverIdx] : null;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = active || total > 0 ? (isDarkTheme() ? '#f1f5f9' : '#0f172a') : '#94a3b8';
    ctx.font = `700 13px ${uiFont}`;
    const mainTxt = active
      ? `${((active.value / total) * 100).toFixed(0)}%`
      : (total >= 1000 ? `${Math.round(total / 1000)}k` : String(Math.round(total)));
    ctx.fillText(mainTxt, cx, cy - 6);
    ctx.fillStyle = '#64748b';
    ctx.font = `500 9.5px ${uiFont}`;
    ctx.fillText(active ? active.label.slice(0, 12) : 'Total', cx, cy + 9);
  };

  canvas._pieMeta = { slices, total, hoverIdx: -1, render: renderPie };
  renderPie(-1);

  if (!canvas._hasPieHover) {
    canvas._hasPieHover = true;
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._pieMeta;
      if (!meta || meta.total <= 0) return;
      const rect = canvas.getBoundingClientRect();
      const dx = e.clientX - rect.left - cx;
      const dy = e.clientY - rect.top - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > r + 4) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          meta.render(-1);
        }
        hideChartTooltip();
        return;
      }
      let ang = Math.atan2(dy, dx);
      if (ang < -Math.PI / 2) ang += Math.PI * 2;
      const hit = meta.slices.find(s => ang >= s.start && ang <= s.end);
      if (!hit) return;
      if (meta.hoverIdx !== hit.idx) {
        meta.hoverIdx = hit.idx;
        meta.render(hit.idx);
      }
      const pct = ((hit.value / meta.total) * 100).toFixed(1);
      showChartTooltip(
        e.clientX,
        e.clientY,
        `<div class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full" style="background:${hit.color}"></span><span class="font-semibold">${hit.label}</span><span class="text-slate-400">·</span><span>${Math.round(hit.value).toLocaleString('en-US')} kr</span><span class="text-slate-400">(${pct}%)</span></div>`
      );
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._pieMeta;
      if (meta && meta.hoverIdx !== -1) {
        meta.hoverIdx = -1;
        meta.render(-1);
      }
      hideChartTooltip();
    });
  }
}

function renderBudgetSummary(channels, yearObj, monthlyPlanned, monthlyActual, totalPlanned, annualBudget) {
  const graphsEl = document.getElementById('budget-summary-graphs');
  const emptyEl = document.getElementById('budget-empty-state');
  const hasData = channels.length > 0 || annualBudget > 0;

  if (!hasData) {
    graphsEl.classList.add('hidden');
    emptyEl.classList.remove('hidden');
    return;
  }

  graphsEl.classList.remove('hidden');
  emptyEl.classList.add('hidden');

  drawBudgetChart(monthlyPlanned, monthlyActual);

  const barsContainer = document.getElementById('budget-channel-bars');
  if (channels.length === 0) {
    drawBudgetChannelPie([]);
    barsContainer.innerHTML = `<p class="text-xs text-slate-400">No channels added yet. Click <strong>+ Add Budget</strong> to allocate across channels.</p>`;
    return;
  }

  const palette = ['#7c3aed', '#10b981', '#f43f5e', '#f59e0b', '#0ea5e9', '#6366f1', '#14b8a6'];
  const segments = channels.map((ch, idx) => {
    const chSum = yearObj[ch].planned.reduce((a, b) => a + b, 0);
    return {
      label: ch,
      value: chSum,
      color: getChannelColor(ch, idx) || palette[idx % palette.length]
    };
  }).filter(s => s.value > 0);

  drawBudgetChannelPie(segments);

  barsContainer.innerHTML = channels.map((ch, idx) => {
    const chSum = yearObj[ch].planned.reduce((a, b) => a + b, 0);
    const pctExact = totalPlanned > 0 ? (chSum / totalPlanned) * 100 : 0;
    const color = getChannelColor(ch, idx) || palette[idx % palette.length];
    const safeCh = ch.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    const tipHtml = `<div class=&quot;flex items-center gap-1.5&quot;><span class=&quot;w-2 h-2 rounded-full&quot; style=&quot;background:${color}&quot;></span><span class=&quot;font-semibold&quot;>${safeCh}</span><span class=&quot;text-slate-400&quot;>·</span><span>${Math.round(chSum).toLocaleString('en-US')} kr</span><span class=&quot;text-slate-400&quot;>(${pctExact.toFixed(1)}%)</span></div>`;
    return `
      <div class="flex items-center justify-between gap-2 text-xs cursor-pointer rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-slate-50/90 transition-colors" onmousemove="showChartTooltip(event.clientX, event.clientY, '${tipHtml.replace(/'/g, "\\'")}')" onmouseleave="hideChartTooltip()">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${color}"></span>
          <span class="font-medium text-slate-800 truncate">${ch}</span>
        </div>
        <span class="tabular-nums text-[11px] text-slate-600 shrink-0">${Math.round(chSum).toLocaleString('en-US')} kr (${pctExact.toFixed(1)}%)</span>
      </div>
    `;
  }).join('');
}

function renderBudgetSubTotal(channels, yearObj, caps, monthlyPlanned) {
  if (!channels) {
    yearObj = budgetData[budgetYear] || {};
    channels = Object.keys(yearObj);
    caps = ensureMonthlyCaps(budgetYear);
    monthlyPlanned = Array(12).fill(0);
    channels.forEach(ch => {
      for (let m = 0; m < 12; m++) monthlyPlanned[m] += yearObj[ch].planned[m];
    });
  }

  const annualLocked = isAnnualBudgetLocked(budgetYear);
  const monthLocks = ensureMonthLocks(budgetYear);

  document.getElementById('bt-year-lbl').textContent = budgetYear;
  const annualInput = document.getElementById('budget-annual-total');
  const annualWrap = document.getElementById('budget-annual-total-wrap');
  const annualLockBtn = document.getElementById('budget-annual-lock-btn');
  if (annualInput) {
    if (document.activeElement !== annualInput) {
      const saved = budgetTotalByYear[budgetYear];
      annualInput.value = saved > 0 ? saved : '';
    }
    annualInput.disabled = annualLocked;
  }
  if (annualWrap) {
    annualWrap.className = annualLocked
      ? 'flex items-center gap-1.5 bg-slate-100 border border-slate-300 rounded-lg px-3 h-8 text-xs'
      : 'flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-3 h-8 text-xs';
  }
  if (annualLockBtn) {
    annualLockBtn.className = annualLocked
      ? 'h-8 px-2.5 rounded-lg border border-slate-900 bg-[#0f172a] text-white text-xs font-medium flex items-center gap-1.5 transition-colors'
      : 'h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors';
    annualLockBtn.innerHTML = annualLocked
      ? `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg><span>Locked</span>`
      : `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg><span>Lock Total</span>`;
  }

  const capSum = caps.reduce((a, b) => a + b, 0);
  document.getElementById('bt-monthly-sum-lbl').textContent = `Monthly sum: ${Math.round(capSum).toLocaleString('en-US')} kr`;

  document.getElementById('bt-month-inputs').innerHTML = monthNames.map((mName, mIdx) => {
    const isLocked = Boolean(monthLocks[mIdx]);
    return `
      <div class="p-2.5 rounded-xl ${isLocked ? 'bg-slate-100/90 border-slate-300' : 'bg-white border-slate-200/80'} border space-y-1 transition-colors">
        <div class="flex items-center justify-between text-[11px] text-slate-500">
          <span class="font-medium text-slate-700">${mName}</span>
          <div class="flex items-center gap-1.5">
            <span>kr</span>
            <button
              type="button"
              onclick="toggleMonthBudgetLock(${mIdx})"
              title="${isLocked ? 'Unlock month budget' : 'Lock month budget'}"
              class="p-0.5 rounded ${isLocked ? 'text-slate-900 bg-white border border-slate-300' : 'text-slate-400 hover:text-slate-700'}"
            >
              ${isLocked
                ? `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`
                : `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>`
              }
            </button>
          </div>
        </div>
        <input
          type="number"
          min="0"
          step="any"
          value="${caps[mIdx] > 0 ? Math.round(caps[mIdx]) : ''}"
          placeholder="0"
          ${isLocked ? 'disabled' : ''}
          onchange="updateMonthlyCap(${mIdx}, this.value)"
          class="w-full text-xs font-semibold tabular-nums ${isLocked ? 'text-slate-500 cursor-not-allowed' : 'text-slate-900'} bg-transparent border-b border-transparent focus:border-slate-400 focus:outline-none"
        />
      </div>
    `;
  }).join('');

  const monthFilter = document.getElementById('bt-divide-month').value;
  const targetMonths = monthFilter === 'all' ? [0,1,2,3,4,5,6,7,8,9,10,11] : [parseInt(monthFilter, 10)];
  const container = document.getElementById('bt-divided-channels-container');

  if (channels.length === 0 && capSum === 0) {
    container.innerHTML = `<div class="p-6 rounded-xl border border-dashed border-slate-200 bg-[#fbfcfd] text-center text-xs text-slate-500">Set monthly budgets above or add channels to see each month divided by channel.</div>`;
    return;
  }

  const annualBudget = budgetTotalByYear[budgetYear] || capSum || 0;

  container.innerHTML = targetMonths.map(mIdx => {
    const monthCap = caps[mIdx] || 0;
    const isLocked = Boolean(monthLocks[mIdx]);
    const monthAllocated = monthlyPlanned[mIdx] || 0;
    const denom = monthCap > 0 ? monthCap : (annualBudget > 0 ? annualBudget / 12 : Math.max(1, monthAllocated));
    const unallocated = monthCap > 0 ? monthCap - monthAllocated : 0;

    const chRows = channels.length === 0
      ? `<div class="flex items-center justify-between text-[11px] text-slate-400 py-1">
           <span>No channels added yet for ${budgetYear}.</span>
           <button onclick="toggleBudgetForm(true)" class="text-slate-700 font-medium underline">+ Add channel</button>
         </div>`
      : channels.map(ch => {
          const val = yearObj[ch].planned[mIdx] || 0;
          const pct = denom > 0 ? ((val / denom) * 100).toFixed(1) : '0.0';
          const escCh = ch.replace(/'/g, "\\'");
          return `
            <div class="flex items-center justify-between gap-3 text-xs py-1">
              <span class="text-slate-700 font-medium">${ch}</span>
              <div class="flex items-center gap-2 tabular-nums">
                <div class="flex items-center gap-1 bg-white border border-slate-200 rounded-md px-2 h-7">
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value="${val > 0 ? Math.round(val) : ''}"
                    placeholder="0"
                    onchange="updateBudgetCell('${escCh}', ${mIdx}, this.value)"
                    class="w-20 text-right bg-transparent text-xs font-semibold text-slate-900 focus:outline-none tabular-nums"
                  />
                  <span class="text-[10px] text-slate-400">kr</span>
                </div>
                <div class="flex items-center gap-1 bg-white border border-slate-200 rounded-md px-2 h-7">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value="${val > 0 ? pct : ''}"
                    placeholder="0"
                    onchange="updateBudgetCellPct('${escCh}', ${mIdx}, this.value)"
                    class="w-12 text-right bg-transparent text-xs font-medium text-slate-700 focus:outline-none tabular-nums"
                  />
                  <span class="text-[10px] text-slate-400">%</span>
                </div>
              </div>
            </div>
          `;
        }).join('');

    return `
      <div class="p-3.5 rounded-xl border border-slate-200/80 bg-[#fbfcfd] space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-200/70 text-xs">
          <div class="flex items-center gap-2">
            <span class="font-semibold text-slate-900">${monthNames[mIdx]} ${budgetYear}</span>
            ${isLocked ? '<span class="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 text-[10px] font-medium">Locked</span>' : ''}
          </div>
          <div class="flex items-center gap-3 tabular-nums text-[11px] text-slate-500">
            <span>Month Budget: <strong class="text-slate-900">${Math.round(monthCap).toLocaleString('en-US')} kr</strong></span>
            <span>Allocated: <strong class="text-slate-900">${Math.round(monthAllocated).toLocaleString('en-US')} kr</strong></span>
            ${monthCap > 0 ? `<span>Remaining: <strong class="text-slate-700">${Math.round(unallocated).toLocaleString('en-US')} kr</strong></span>` : ''}
          </div>
        </div>
        <div class="space-y-0.5">${chRows}</div>
      </div>
    `;
  }).join('');
}

function renderBudgetAllocated(channels, yearObj) {
  const emptyEl = document.getElementById('budget-allocated-empty');
  const wrapEl = document.getElementById('budget-table-wrapper');
  const tbody = document.getElementById('budget-table-body');

  if (channels.length === 0) {
    emptyEl.classList.remove('hidden');
    wrapEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  wrapEl.classList.remove('hidden');

  const caps = ensureMonthlyCaps(budgetYear);
  const capSum = caps.reduce((a, b) => a + b, 0);
  const totalAllPlanned = channels.reduce((sum, ch) => sum + yearObj[ch].planned.reduce((a, b) => a + b, 0), 0);
  const denomTotal = budgetTotalByYear[budgetYear] || capSum || totalAllPlanned || 1;
  const sortedAllocatedChannels = [...channels].sort((a, b) =>
    yearObj[b].planned.reduce((x, y) => x + y, 0) - yearObj[a].planned.reduce((x, y) => x + y, 0)
  );

  tbody.innerHTML = sortedAllocatedChannels.map(ch => {
    const row = yearObj[ch];
    const rowPlanned = row.planned.reduce((a, b) => a + b, 0);
    const pctOfTotal = denomTotal > 0 ? ((rowPlanned / denomTotal) * 100).toFixed(1) : '0.0';
    const escCh = ch.replace(/'/g, "\\'");

    const monthCells = row.planned.map((val, mIdx) => `
      <td class="py-2.5 px-1.5 text-right tabular-nums">
        <input
          type="number"
          min="0"
          step="any"
          value="${val}"
          onchange="updateBudgetCell('${escCh}', ${mIdx}, this.value)"
          class="w-16 text-right bg-transparent hover:bg-slate-50 focus:bg-white border border-transparent focus:border-slate-300 rounded px-1 py-0.5 text-xs text-slate-800 focus:outline-none tabular-nums"
        />
      </td>
    `).join('');

    return `
      <tr class="hover:bg-slate-50/70 transition-colors">
        <td class="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap sticky left-0 bg-white">
          <div class="flex items-center gap-2">
            ${renderChannelIconHtml(ch, 'w-5 h-5')}
            <span>${ch}</span>
          </div>
        </td>
        ${monthCells}
        <td class="py-3 px-3 text-right font-semibold tabular-nums text-slate-900 whitespace-nowrap">${Math.round(rowPlanned).toLocaleString('en-US')} kr</td>
        <td class="py-2.5 px-3 text-right tabular-nums whitespace-nowrap">
          <div class="inline-flex items-center justify-end gap-1">
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value="${pctOfTotal}"
              onchange="updateBudgetChannelTotalPct('${escCh}', this.value)"
              onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}"
              class="w-14 text-right bg-transparent hover:bg-slate-50 focus:bg-white border border-transparent focus:border-slate-300 rounded px-1 py-0.5 text-xs font-medium text-slate-700 focus:outline-none tabular-nums"
            />
            <span class="text-[11px] text-slate-400">%</span>
          </div>
        </td>
        <td class="py-3 px-3 text-right">
          ${renderActionMenuHtml('', `deleteBudgetChannel('${escCh}')`)}
        </td>
      </tr>
    `;
  }).join('');
}

function updateBudgetChannelTotalPct(channel, pctVal) {
  const pct = parseFloat(pctVal);
  if (!budgetData[budgetYear] || !budgetData[budgetYear][channel]) return;
  if (isNaN(pct) || pct < 0) {
    renderBudgetView();
    return;
  }
  const caps = ensureMonthlyCaps(budgetYear);
  const capSum = caps.reduce((a, b) => a + b, 0);
  const totalAllPlanned = Object.keys(budgetData[budgetYear]).reduce(
    (sum, ch) => sum + budgetData[budgetYear][ch].planned.reduce((a, b) => a + b, 0),
    0
  );
  const annualBase = budgetTotalByYear[budgetYear] || capSum || totalAllPlanned || 0;
  if (annualBase <= 0) {
    renderBudgetView();
    return;
  }

  const targetChannelTotal = Math.round(((pct / 100) * annualBase) * 100) / 100;
  const row = budgetData[budgetYear][channel];
  const currentRowSum = row.planned.reduce((a, b) => a + b, 0);

  if (currentRowSum > 0) {
    const ratio = targetChannelTotal / currentRowSum;
    for (let m = 0; m < 12; m++) {
      row.planned[m] = Math.round((row.planned[m] * ratio) * 100) / 100;
    }
  } else if (capSum > 0) {
    for (let m = 0; m < 12; m++) {
      row.planned[m] = Math.round(((caps[m] / capSum) * targetChannelTotal) * 100) / 100;
    }
  } else {
    const perMonth = Math.round((targetChannelTotal / 12) * 100) / 100;
    for (let m = 0; m < 12; m++) {
      row.planned[m] = perMonth;
    }
  }

  syncAnnualBudgetWithChannels(budgetYear);
  renderBudgetView();
  syncBudgetDependents();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function renderBudgetActual(channels, yearObj) {
  const emptyEl = document.getElementById('budget-actual-empty');
  const wrapEl = document.getElementById('budget-actual-wrapper');
  const tbody = document.getElementById('budget-actual-body');

  if (channels.length === 0) {
    emptyEl.classList.remove('hidden');
    wrapEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  wrapEl.classList.remove('hidden');

  const sortedActualChannels = [...channels].sort((a, b) =>
    yearObj[b].actual.reduce((x, y) => x + y, 0) - yearObj[a].actual.reduce((x, y) => x + y, 0)
  );

  tbody.innerHTML = sortedActualChannels.map(ch => {
    const row = yearObj[ch];
    const rowActual = row.actual.reduce((a, b) => a + b, 0);
    const escCh = ch.replace(/'/g, "\\'");

    const monthCells = row.actual.map((val, mIdx) => `
      <td class="py-2.5 px-1.5 text-right tabular-nums">
        <input
          type="number"
          min="0"
          step="any"
          value="${val}"
          onchange="updateBudgetActualCell('${escCh}', ${mIdx}, this.value)"
          class="w-16 text-right bg-transparent hover:bg-slate-50 focus:bg-white border border-transparent focus:border-slate-300 rounded px-1 py-0.5 text-xs text-slate-800 focus:outline-none tabular-nums"
        />
      </td>
    `).join('');

    return `
      <tr class="hover:bg-slate-50/70 transition-colors">
        <td class="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap sticky left-0 bg-white">${ch}</td>
        ${monthCells}
        <td class="py-3 px-3 text-right font-semibold tabular-nums text-slate-900 whitespace-nowrap">${Math.round(rowActual).toLocaleString('en-US')} kr</td>
      </tr>
    `;
  }).join('');
}

function renderBudgetVariance(channels, yearObj) {
  const emptyEl = document.getElementById('budget-variance-empty');
  const wrapEl = document.getElementById('budget-variance-wrapper');
  const tbody = document.getElementById('budget-variance-body');

  if (channels.length === 0) {
    emptyEl.classList.remove('hidden');
    wrapEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  wrapEl.classList.remove('hidden');

  const sortedVarChannels = [...channels].sort((a, b) => {
    const aAct = yearObj[a].actual.reduce((x, y) => x + y, 0);
    const bAct = yearObj[b].actual.reduce((x, y) => x + y, 0);
    if (bAct !== aAct) return bAct - aAct;
    return yearObj[b].planned.reduce((x, y) => x + y, 0) - yearObj[a].planned.reduce((x, y) => x + y, 0);
  });

  tbody.innerHTML = sortedVarChannels.map(ch => {
    const row = yearObj[ch];
    const p = row.planned.reduce((a, b) => a + b, 0);
    const a = row.actual.reduce((a, b) => a + b, 0);
    const diff = a - p;
    const sign = diff > 0 ? '+' : '';
    const util = p > 0 ? Math.round((a / p) * 100) : 0;

    return `
      <tr class="hover:bg-slate-50/70 transition-colors">
        <td class="py-3.5 px-4 font-semibold text-slate-900">${ch}</td>
        <td class="py-3.5 px-4 text-right tabular-nums text-slate-700">${Math.round(p).toLocaleString('en-US')} kr</td>
        <td class="py-3.5 px-4 text-right tabular-nums text-slate-700">${Math.round(a).toLocaleString('en-US')} kr</td>
        <td class="py-3.5 px-4 text-right tabular-nums">
          <span class="px-2 py-0.5 rounded text-[11px] ${diff > 0 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}">
            ${sign}${Math.round(diff).toLocaleString('en-US')} kr
          </span>
        </td>
        <td class="py-3.5 px-4 text-right tabular-nums text-slate-600">${util}%</td>
      </tr>
    `;
  }).join('');
}

function drawBudgetChart(monthlyPlanned, monthlyActual) {
  const cfg = universalChartConfigs['budget-compare'] || { period: 'full', view: 'bars' };
  if (cfg.period !== 'full' || cfg.view !== 'bars') {
    let lbls = monthNames.slice();
    let pArr = monthlyPlanned.slice();
    let aArr = monthlyActual.slice();
    if (cfg.period === 'h1') {
      lbls = monthNames.slice(0, 6);
      pArr = monthlyPlanned.slice(0, 6);
      aArr = monthlyActual.slice(0, 6);
    } else if (cfg.period === 'h2') {
      lbls = monthNames.slice(6, 12);
      pArr = monthlyPlanned.slice(6, 12);
      aArr = monthlyActual.slice(6, 12);
    }
    drawHomeBarChart('budgetCompareChart', lbls, pArr, aArr, {
      mode: cfg.view === 'bars' ? 'bars' : cfg.view,
      granularity: cfg.period === 'quarterly' ? 'quarterly' : 'monthly'
    });
    return;
  }
  const canvas = document.getElementById('budgetCompareChart');
  if (!canvas) return;
  const totalYearPlanned = monthlyPlanned.reduce((a, b) => a + b, 0);
  canvas._barMeta = { monthlyPlanned, monthlyActual, totalYearPlanned, hoverIdx: -1 };

  const renderBars = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 680;
    const height = 200;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const maxVal = Math.max(100, ...monthlyPlanned, ...monthlyActual) * 1.15;
    const padL = 48, padR = 14, padT = 14, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';

    canvas._barMeta.padL = padL;
    canvas._barMeta.padR = padR;
    canvas._barMeta.width = width;
    canvas._barMeta.plotW = plotW;

    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 0.5, 1].forEach(frac => {
      const val = Math.round(maxVal * frac);
      const y = padT + plotH - frac * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(val >= 1000 ? Math.round(val / 1000) + 'k' : String(val), 4, y + 3);
    });
    ctx.setLineDash([]);

    const groupW = plotW / 12;
    const barW = Math.min(12, Math.max(5, (groupW - 12) / 2));
    const pillR = barW / 2;

    monthNames.forEach((mLbl, idx) => {
      const colX = padL + idx * groupW;
      const centerX = colX + groupW / 2;
      const isHovered = idx === hoverIdx;

      ctx.fillStyle = isDarkTheme() ? (isHovered ? 'rgba(30, 41, 59, 0.9)' : 'rgba(30, 41, 59, 0.45)') : (isHovered ? 'rgba(241, 245, 249, 0.95)' : 'rgba(248, 250, 252, 0.95)');
      ctx.beginPath();
      ctx.roundRect(colX + 3, padT, Math.max(4, groupW - 6), plotH, 7);
      ctx.fill();

      const pH = (monthlyPlanned[idx] / maxVal) * plotH;
      const aH = (monthlyActual[idx] / maxVal) * plotH;

      ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.55 : 1;
      if (pH > 0) {
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(centerX - barW - 1.5, padT + plotH - pH, barW, pH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }

      if (aH > 0) {
        ctx.fillStyle = '#7c3aed';
        ctx.beginPath();
        ctx.roundRect(centerX + 1.5, padT + plotH - aH, barW, aH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = isHovered ? '#0f172a' : '#64748b';
      ctx.font = `${isHovered ? '600 ' : ''}10px ${uiFont}`;
      ctx.textAlign = 'center';
      ctx.fillText(mLbl, centerX, height - 10);
      ctx.textAlign = 'left';
    });
  };

  canvas._barMeta.render = renderBars;
  renderBars(-1);

  if (!canvas._barsBound) {
    canvas._barsBound = true;
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._barMeta;
      if (!meta || !meta.plotW) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      if (mx < meta.padL || mx > meta.width - meta.padR) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          meta.render(-1);
        }
        hideChartTooltip();
        return;
      }
      const idx = Math.min(11, Math.max(0, Math.floor((mx - meta.padL) / (meta.plotW / 12))));
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        meta.render(idx);
      }
      const p = meta.monthlyPlanned[idx] || 0;
      const a = meta.monthlyActual[idx] || 0;
      const pShare = meta.totalYearPlanned > 0 ? (p / meta.totalYearPlanned) * 100 : 0;
      const aPct = p > 0 ? (a / p) * 100 : 0;
      showChartTooltip(
        e.clientX,
        e.clientY,
        `<div class="space-y-1">
          <div class="font-semibold text-slate-900">${monthNames[idx]} ${budgetYear}</div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#10b981]"></span>Planned</span><span>${Math.round(p).toLocaleString('en-US')} kr (${pShare.toFixed(1)}%)</span></div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#7c3aed]"></span>Actual</span><span>${Math.round(a).toLocaleString('en-US')} kr (${aPct.toFixed(1)}%)</span></div>
        </div>`
      );
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._barMeta;
      if (meta && meta.hoverIdx !== -1) {
        meta.hoverIdx = -1;
        meta.render(-1);
      }
      hideChartTooltip();
    });
  }
}

let contactGroups = [];
let selectedGroupId = null;
let availableCountries = ['Norway', 'Sweden', 'Denmark', 'Finland', 'UK', 'Germany', 'USA', 'Netherlands'];
let selectedCountriesTemp = [];
let countryWebsitesTemp = {};

function normalizeWebsiteUrl(url) {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function getDomainFromUrl(url) {
  const norm = normalizeWebsiteUrl(url);
  if (!norm) return '';
  try {
    return new URL(norm).hostname.replace(/^www\./i, '');
  } catch {
    return '';
  }
}

function getLogoUrl(website) {
  const domain = getDomainFromUrl(website);
  if (!domain) return '';
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

function renderLogoBadgeHtml(website, label, sizeClass = 'w-8 h-8') {
  const logoUrl = getLogoUrl(website);
  const initial = ((label || '?').trim().charAt(0) || '?').toUpperCase();
  if (!logoUrl) {
    return `<div class="${sizeClass} rounded-lg border border-slate-200 bg-[#fbfcfd] flex items-center justify-center text-xs font-semibold text-slate-500 shrink-0">${initial}</div>`;
  }
  return `
    <div class="${sizeClass} rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0">
      <img src="${logoUrl}" alt="${label || 'Logo'}" class="w-4/5 h-4/5 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-xs font-semibold text-slate-500\\'>${initial}</span>'" />
    </div>
  `;
}

function updatePartnerLogoPreview() {
  const previewEl = document.getElementById('p-logo-preview');
  if (!previewEl) return;
  const website = document.getElementById('p-website-input').value;
  const name = document.getElementById('p-name-input').value || '?';
  const logoUrl = getLogoUrl(website);
  if (!logoUrl) {
    previewEl.innerHTML = '—';
    return;
  }
  const initial = name.trim().charAt(0).toUpperCase() || '?';
  previewEl.innerHTML = `<img src="${logoUrl}" alt="Logo" class="w-5 h-5 object-contain" onerror="this.parentElement.textContent='${initial}'" />`;
}

function toggleContactGroupForm(show) {
  const form = document.getElementById('contact-group-form');
  if (!show) {
    form.classList.add('hidden');
    return;
  }
  form.classList.remove('hidden');
  document.getElementById('cg-name-input').value = '';
  document.getElementById('cg-name-input').focus();
}

function saveContactGroup() {
  const name = (document.getElementById('cg-name-input').value || '').trim();
  if (!name) {
    document.getElementById('cg-name-input').focus();
    return;
  }
  const newGroup = { id: Date.now(), name, partners: [] };
  contactGroups.push(newGroup);
  toggleContactGroupForm(false);
  selectContactGroup(newGroup.id);
}

function deleteContactGroup(groupId, e) {
  if (e) e.stopPropagation();
  const grp = contactGroups.find(g => g.id === groupId);
  confirmDeleteAction(`Delete contact group "${grp?.name || 'this group'}" and all its partners?`, () => {
    contactGroups = contactGroups.filter(g => g.id !== groupId);
    if (selectedGroupId === groupId) selectedGroupId = null;
    renderContactsView();
  });
}

function selectContactGroup(groupId) {
  selectedGroupId = groupId;
  togglePartnerForm(false);
  toggleContactPersonForm(false);
  closeContactModal();
  renderContactsView();
}

function renderCountryPills() {
  const container = document.getElementById('p-countries-pills');
  if (!container) return;
  container.innerHTML = availableCountries.map(c => {
    const isSel = selectedCountriesTemp.includes(c);
    const escC = c.replace(/'/g, "\\'");
    return `
      <button
        type="button"
        onclick="toggleCountrySelection('${escC}')"
        class="px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${isSel ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}"
      >
        ${c}
      </button>
    `;
  }).join('');
  renderCountryWebsiteInputs();
}

function renderCountryWebsiteInputs() {
  const wrap = document.getElementById('p-country-websites-wrap');
  const list = document.getElementById('p-country-websites-list');
  if (!wrap || !list) return;

  if (selectedCountriesTemp.length === 0) {
    wrap.classList.add('hidden');
    list.innerHTML = '';
    return;
  }
  wrap.classList.remove('hidden');

  list.innerHTML = selectedCountriesTemp.map(c => {
    const val = countryWebsitesTemp[c] || '';
    const escC = c.replace(/'/g, "\\'");
    const logoUrl = getLogoUrl(val);
    const initial = c.charAt(0).toUpperCase();
    return `
      <div class="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
        <div class="w-6 h-6 rounded border border-slate-200/80 bg-[#fbfcfd] flex items-center justify-center shrink-0 overflow-hidden text-[10px] font-semibold text-slate-400">
          ${logoUrl ? `<img src="${logoUrl}" alt="${c}" class="w-4 h-4 object-contain" onerror="this.parentElement.textContent='${initial}'" />` : initial}
        </div>
        <span class="text-[11px] font-medium text-slate-700 w-16 truncate shrink-0" title="${c}">${c}</span>
        <input
          type="url"
          value="${val.replace(/"/g, '&quot;')}"
          placeholder="https://..."
          oninput="updateCountryWebsite('${escC}', this.value)"
          class="flex-1 min-w-0 h-7 px-2 text-[11px] bg-[#fbfcfd] border border-slate-200/80 rounded text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400"
        />
      </div>
    `;
  }).join('');
}

function updateCountryWebsite(country, value) {
  countryWebsitesTemp[country] = value;
  const list = document.getElementById('p-country-websites-list');
  if (!list) return;
  const idx = selectedCountriesTemp.indexOf(country);
  if (idx === -1 || !list.children[idx]) return;
  const logoBox = list.children[idx].firstElementChild;
  const logoUrl = getLogoUrl(value);
  const initial = country.charAt(0).toUpperCase();
  logoBox.innerHTML = logoUrl
    ? `<img src="${logoUrl}" alt="${country}" class="w-4 h-4 object-contain" onerror="this.parentElement.textContent='${initial}'" />`
    : initial;
}

function toggleCountrySelection(country) {
  if (selectedCountriesTemp.includes(country)) {
    selectedCountriesTemp = selectedCountriesTemp.filter(c => c !== country);
  } else {
    selectedCountriesTemp.push(country);
  }
  renderCountryPills();
}

function addCustomCountry() {
  const input = document.getElementById('p-country-custom');
  const val = (input.value || '').trim();
  if (!val) return;
  if (!availableCountries.includes(val)) availableCountries.push(val);
  if (!selectedCountriesTemp.includes(val)) selectedCountriesTemp.push(val);
  input.value = '';
  renderCountryPills();
}

function togglePartnerForm(show, editId = null) {
  const panel = document.getElementById('partner-form-panel');
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');
  toggleContactPersonForm(false);

  const grp = contactGroups.find(g => g.id === selectedGroupId);
  if (editId && grp) {
    const p = grp.partners.find(x => x.id === editId);
    if (!p) return;
    document.getElementById('partner-form-title').textContent = 'Edit Partner / Entry';
    document.getElementById('p-edit-id').value = String(p.id);
    document.getElementById('p-name-input').value = p.name;
    document.getElementById('p-website-input').value = p.website || '';
    selectedCountriesTemp = [...p.countries];
    countryWebsitesTemp = { ...(p.countryWebsites || {}) };
    p.countries.forEach(c => { if (!availableCountries.includes(c)) availableCountries.push(c); });
  } else {
    document.getElementById('partner-form-title').textContent = 'Add Partner / Entry';
    document.getElementById('p-edit-id').value = '';
    document.getElementById('p-name-input').value = '';
    document.getElementById('p-website-input').value = '';
    selectedCountriesTemp = [];
    countryWebsitesTemp = {};
  }
  updatePartnerLogoPreview();
  renderCountryPills();
  document.getElementById('p-name-input').focus();
}

function savePartner() {
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  if (!grp) return;
  const editId = document.getElementById('p-edit-id').value;
  const name = (document.getElementById('p-name-input').value || '').trim();
  const website = normalizeWebsiteUrl(document.getElementById('p-website-input').value);
  if (!name) {
    document.getElementById('p-name-input').focus();
    return;
  }

  const cleanedCountryWebsites = {};
  selectedCountriesTemp.forEach(c => {
    const cw = normalizeWebsiteUrl(countryWebsitesTemp[c]);
    if (cw) cleanedCountryWebsites[c] = cw;
  });

  if (editId) {
    const p = grp.partners.find(x => x.id === Number(editId));
    if (p) {
      p.name = name;
      p.website = website;
      p.countries = [...selectedCountriesTemp];
      p.countryWebsites = cleanedCountryWebsites;
    }
  } else {
    grp.partners.push({
      id: Date.now(),
      name,
      website,
      countries: [...selectedCountriesTemp],
      countryWebsites: cleanedCountryWebsites,
      contacts: []
    });
  }

  togglePartnerForm(false);
  renderContactsView();
}

function deletePartner(partnerId) {
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  const partner = grp?.partners.find(p => p.id === partnerId);
  if (!grp) return;
  confirmDeleteAction(`Delete partner "${partner?.name || 'this partner'}" and its contacts?`, () => {
    grp.partners = grp.partners.filter(p => p.id !== partnerId);
    renderContactsView();
  });
}

function getLinkedInHandle(url) {
  const m = String(url || '').trim().match(/linkedin\.com\/in\/([^\/?#]+)/i);
  return m ? decodeURIComponent(m[1]) : '';
}

function getLinkedInAvatarUrl(url) {
  const handle = getLinkedInHandle(url);
  return handle ? `https://unavatar.io/linkedin/${encodeURIComponent(handle)}?fallback=false` : '';
}

function renderContactAvatarInner(name, linkedinUrl) {
  const initials = String(name || '').trim().split(/\s+/).map(w => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase() || '?';
  const avatarUrl = getLinkedInAvatarUrl(linkedinUrl);
  if (!avatarUrl) return initials;
  return `<img src="${avatarUrl}" alt="${initials}" class="w-full h-full object-cover" onerror="const s=this.nextElementSibling;this.remove();if(s)s.classList.remove('hidden');" /><span class="hidden">${initials}</span>`;
}

function updateContactAvatarPreview() {
  const preview = document.getElementById('cp-avatar-preview');
  if (!preview) return;
  const name = document.getElementById('cp-name')?.value || '';
  const linkedin = document.getElementById('cp-linkedin')?.value || '';
  preview.innerHTML = renderContactAvatarInner(name, linkedin);
}

function toggleContactPersonForm(show, partnerId = null, editContactId = null) {
  const panel = document.getElementById('contact-person-form');
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');
  togglePartnerForm(false);

  document.getElementById('cp-partner-id').value = String(partnerId);
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  const partner = grp?.partners.find(p => p.id === partnerId);

  if (editContactId && partner) {
    const c = partner.contacts.find(x => x.id === editContactId);
    if (!c) return;
    document.getElementById('cp-form-title').textContent = `Edit Contact — ${partner.name}`;
    document.getElementById('cp-edit-id').value = String(c.id);
    document.getElementById('cp-name').value = c.name;
    document.getElementById('cp-function').value = c.function;
    document.getElementById('cp-phone').value = c.phone;
    document.getElementById('cp-email').value = c.email;
    document.getElementById('cp-location').value = c.location;
    document.getElementById('cp-linkedin').value = c.linkedin || '';
  } else {
    document.getElementById('cp-form-title').textContent = partner ? `Add Contact — ${partner.name}` : 'Add Contact Person';
    document.getElementById('cp-edit-id').value = '';
    document.getElementById('cp-name').value = '';
    document.getElementById('cp-function').value = '';
    document.getElementById('cp-phone').value = '';
    document.getElementById('cp-email').value = '';
    document.getElementById('cp-location').value = '';
    document.getElementById('cp-linkedin').value = '';
  }
  updateContactAvatarPreview();
  document.getElementById('cp-name').focus();
}

function saveContactPerson() {
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  const partnerId = Number(document.getElementById('cp-partner-id').value);
  const partner = grp?.partners.find(p => p.id === partnerId);
  if (!partner) return;

  const editId = document.getElementById('cp-edit-id').value;
  const name = (document.getElementById('cp-name').value || '').trim();
  const fn = (document.getElementById('cp-function').value || '').trim();
  const phone = (document.getElementById('cp-phone').value || '').trim();
  const email = (document.getElementById('cp-email').value || '').trim();
  const location = (document.getElementById('cp-location').value || '').trim();
  const linkedin = normalizeWebsiteUrl(document.getElementById('cp-linkedin').value);

  if (!name) {
    document.getElementById('cp-name').focus();
    return;
  }

  const data = { id: editId ? Number(editId) : Date.now(), name, function: fn, phone, email, location, linkedin };
  if (editId) {
    const idx = partner.contacts.findIndex(c => c.id === Number(editId));
    if (idx !== -1) partner.contacts[idx] = data;
  } else {
    partner.contacts.push(data);
  }

  toggleContactPersonForm(false);
  renderContactsView();
}

function deleteContactPerson(partnerId, contactId) {
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  const partner = grp?.partners.find(p => p.id === partnerId);
  const c = partner?.contacts.find(x => x.id === contactId);
  if (!partner) return;
  confirmDeleteAction(`Delete contact "${c?.name || 'this contact'}"?`, () => {
    partner.contacts = partner.contacts.filter(x => x.id !== contactId);
    renderContactsView();
  });
}

function openContactModal(partnerId, contactId) {
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  const partner = grp?.partners.find(p => p.id === partnerId);
  const c = partner?.contacts.find(x => x.id === contactId);
  if (!partner || !c) return;

  const modal = document.getElementById('contact-detail-modal');
  document.getElementById('modal-c-avatar').innerHTML = renderContactAvatarInner(c.name, c.linkedin);
  document.getElementById('modal-c-name').textContent = c.name;
  document.getElementById('modal-c-sub').textContent = `${partner.name}${grp ? ' · ' + grp.name : ''}`;
  document.getElementById('modal-c-function').textContent = c.function || '—';

  const phoneEl = document.getElementById('modal-c-phone');
  phoneEl.textContent = c.phone || '—';
  phoneEl.href = c.phone ? `tel:${c.phone}` : '#';

  const emailEl = document.getElementById('modal-c-email');
  emailEl.textContent = c.email || '—';
  emailEl.href = c.email ? `mailto:${c.email}` : '#';

  document.getElementById('modal-c-location').textContent = c.location || '—';

  const liEl = document.getElementById('modal-c-linkedin');
  if (c.linkedin) {
    liEl.textContent = getDomainFromUrl(c.linkedin) ? 'Open LinkedIn ↗' : c.linkedin;
    liEl.href = c.linkedin;
    liEl.classList.remove('pointer-events-none', 'text-slate-400');
  } else {
    liEl.textContent = '—';
    liEl.href = '#';
    liEl.classList.add('pointer-events-none', 'text-slate-400');
  }

  document.getElementById('modal-c-edit-btn').onclick = () => {
    closeContactModal();
    toggleContactPersonForm(true, partner.id, c.id);
  };
  document.getElementById('modal-c-delete-btn').onclick = () => {
    closeContactModal();
    deleteContactPerson(partner.id, c.id);
  };

  modal.classList.remove('hidden');
}

function closeContactModal() {
  document.getElementById('contact-detail-modal')?.classList.add('hidden');
}

function syncLeadsToCustomersGroup() {
  if (!Array.isArray(leadEntries)) return;
  let customersGroup = contactGroups.find(g => String(g.name || '').trim().toLowerCase() === 'customers');
  if (!customersGroup) {
    if (leadEntries.every(l => l.spam)) return;
    customersGroup = { id: Date.now() + 50, name: 'Customers', partners: [] };
    contactGroups.push(customersGroup);
  }
  if (!Array.isArray(customersGroup.partners)) customersGroup.partners = [];

  const spamLeadIds = new Set(leadEntries.filter(l => l.spam).map(l => String(l.id)));
  const spamCompanyNames = new Set(
    leadEntries.filter(l => l.spam && l.company).map(l => String(l.company).trim().toLowerCase())
  );
  const activeCompanyNames = new Set(
    leadEntries.filter(l => !l.spam && l.company).map(l => String(l.company).trim().toLowerCase())
  );

  // Remove partners synced from leads that are now marked as spam
  customersGroup.partners = customersGroup.partners.filter(p => {
    if (p.leadId && spamLeadIds.has(String(p.leadId))) return false;
    const pName = String(p.name || '').trim().toLowerCase();
    if (pName && spamCompanyNames.has(pName) && !activeCompanyNames.has(pName)) return false;
    return true;
  });

  leadEntries.forEach((lead, idx) => {
    if (lead.spam) return;
    const company = String(lead.company || '').trim();
    if (!company) return;
    let existing = customersGroup.partners.find(
      p => (p.leadId && p.leadId === lead.id) || String(p.name || '').trim().toLowerCase() === company.toLowerCase()
    );
    if (existing) {
      existing.leadId = lead.id;
      if (lead.website && !existing.website) existing.website = lead.website;
      if (lead.logo && !existing.logo) existing.logo = lead.logo;
    } else {
      customersGroup.partners.push({
        id: Date.now() + idx + 100,
        leadId: lead.id,
        name: company,
        website: lead.website || '',
        logo: lead.logo || '',
        countries: [],
        countryWebsites: {},
        contacts: []
      });
    }
  });
}

function renderContactsView() {
  syncLeadsToCustomersGroup();
  const grp = contactGroups.find(g => g.id === selectedGroupId);
  const isDetail = Boolean(grp);

  document.getElementById('contacts-crumb-sep').classList.toggle('hidden', !isDetail);
  const crumbGroup = document.getElementById('contacts-crumb-group');
  crumbGroup.classList.toggle('hidden', !isDetail);
  crumbGroup.textContent = grp ? grp.name : '';

  document.getElementById('contacts-back-btn').classList.toggle('hidden', !isDetail);
  document.getElementById('contacts-add-partner-btn').classList.toggle('hidden', !isDetail);
  document.getElementById('contacts-groups-view').classList.toggle('hidden', isDetail);
  document.getElementById('contacts-group-detail').classList.toggle('hidden', !isDetail);

  const topChart = document.getElementById('contacts-top-chart');
  const chartColors = ['bg-[#7c3aed]', 'bg-[#10b981]', 'bg-[#0ea5e9]', 'bg-[#f59e0b]', 'bg-[#f43f5e]'];

  if (!isDetail) {
    document.getElementById('contacts-page-title').textContent = 'Contacts';
    document.getElementById('contacts-page-desc').textContent = 'Create contact groups (e.g., Partners), add organizations with working countries, and manage contact persons.';

    const emptyEl = document.getElementById('contacts-groups-empty');
    const gridEl = document.getElementById('contacts-groups-grid');
    if (contactGroups.length === 0) {
      emptyEl.classList.remove('hidden');
      gridEl.classList.add('hidden');
      topChart?.classList.add('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    gridEl.classList.remove('hidden');

    if (topChart) {
      const totalPartners = contactGroups.reduce((a, g) => a + g.partners.length, 0);
      const totalContacts = contactGroups.reduce((a, g) => a + g.partners.reduce((b, p) => b + p.contacts.length, 0), 0);
      if (totalPartners === 0) {
        topChart.classList.add('hidden');
      } else {
        topChart.classList.remove('hidden');
        document.getElementById('contacts-chart-title').textContent = 'Network Overview';
        document.getElementById('contacts-chart-sub').textContent = 'Organizations & contacts across groups';
        document.getElementById('contacts-chart-meta').textContent = `${totalPartners} entries · ${totalContacts} contacts`;
        document.getElementById('contacts-chart-segments').innerHTML = contactGroups.map((g, idx) => {
          if (g.partners.length === 0) return '';
          const pct = (g.partners.length / totalPartners) * 100;
          return `<div class="${chartColors[idx % chartColors.length]} h-full" style="width: ${pct}%"></div>`;
        }).join('');
        document.getElementById('contacts-chart-legend').innerHTML = contactGroups.map((g, idx) => `
          <span class="inline-flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full ${chartColors[idx % chartColors.length]}"></span>
            <span class="text-slate-700">${g.name}</span>
            <span class="tabular-nums text-slate-400">${g.partners.length}</span>
          </span>
        `).join('');
      }
    }

    const sortedContactGroups = [...contactGroups].sort((a, b) => {
      const aTotal = a.partners.reduce((acc, p) => acc + p.contacts.length, 0);
      const bTotal = b.partners.reduce((acc, p) => acc + p.contacts.length, 0);
      return (b.partners.length - a.partners.length) || (bTotal - aTotal);
    });
    gridEl.innerHTML = sortedContactGroups.map(g => {
      const totalPeople = g.partners.reduce((acc, p) => acc + p.contacts.length, 0);
      return `
        <div onclick="selectContactGroup(${g.id})" class="group rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow cursor-pointer flex flex-col justify-between space-y-4 transition-all">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-[#f5f7fa] border border-slate-200/70 flex items-center justify-center text-slate-700 shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-[15px] font-bold text-slate-900">${g.name}</h3>
                <p class="text-xs text-slate-500 mt-0.5 tabular-nums">${g.partners.length} entries · ${totalPeople} contacts</p>
              </div>
            </div>
            ${renderActionMenuHtml('', `deleteContactGroup(${g.id})`)}
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs">
            <span class="text-slate-400">Directory</span>
            <span class="font-medium text-slate-900">Open →</span>
          </div>
        </div>
      `;
    }).join('');
    return;
  }

  document.getElementById('contacts-page-title').textContent = grp.name;
  document.getElementById('contacts-page-desc').textContent = `Manage partners, working countries, websites, logos, and contact persons inside ${grp.name}.`;

  const emptyP = document.getElementById('partners-empty-state');
  const listP = document.getElementById('partners-list');
  if (grp.partners.length === 0) {
    emptyP.classList.remove('hidden');
    listP.innerHTML = '';
    topChart?.classList.add('hidden');
    return;
  }
  emptyP.classList.add('hidden');

  if (topChart) {
    const countryCounts = {};
    grp.partners.forEach(p => p.countries.forEach(c => { countryCounts[c] = (countryCounts[c] || 0) + 1; }));
    const entries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);
    const totalCountryLinks = entries.reduce((a, b) => a + b[1], 0);
    const totalContacts = grp.partners.reduce((a, p) => a + p.contacts.length, 0);
    if (entries.length === 0) {
      topChart.classList.add('hidden');
    } else {
      topChart.classList.remove('hidden');
      document.getElementById('contacts-chart-title').textContent = 'Country Coverage';
      document.getElementById('contacts-chart-sub').textContent = `Working countries across ${grp.name}`;
      document.getElementById('contacts-chart-meta').textContent = `${entries.length} countries · ${totalContacts} contacts`;
      document.getElementById('contacts-chart-segments').innerHTML = entries.map(([, cnt], idx) => {
        const pct = (cnt / totalCountryLinks) * 100;
        return `<div class="${chartColors[idx % chartColors.length]} h-full" style="width: ${pct}%"></div>`;
      }).join('');
      document.getElementById('contacts-chart-legend').innerHTML = entries.slice(0, 8).map(([cName, cnt], idx) => `
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full ${chartColors[idx % chartColors.length]}"></span>
          <span class="text-slate-700">${cName}</span>
          <span class="tabular-nums text-slate-400">${cnt}</span>
        </span>
      `).join('');
    }
  }

  const sortedPartners = [...grp.partners].sort((a, b) => (b.contacts.length - a.contacts.length) || (b.countries.length - a.countries.length));
  listP.innerHTML = sortedPartners.map(p => {
    const firstCountrySite = p.countries.map(c => p.countryWebsites?.[c]).find(Boolean) || '';
    const partnerSite = p.website || firstCountrySite;
    const partnerLogoHtml = renderLogoBadgeHtml(partnerSite, p.name, 'w-10 h-10');
    const partnerDomain = getDomainFromUrl(p.website);

    const countriesHtml = p.countries.length
      ? p.countries.map(c => {
          const cw = p.countryWebsites?.[c] || '';
          const cDomain = getDomainFromUrl(cw);
          const cLogo = getLogoUrl(cw || p.website);
          return `
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-slate-100/80 text-slate-700 border border-slate-200/70">
              ${cLogo ? `<img src="${cLogo}" alt="${c}" class="w-3.5 h-3.5 rounded-xs object-contain" onerror="this.style.display='none'" />` : ''}
              <span>${c}</span>
              ${cw ? `<a href="${cw}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-[10px] text-slate-400 hover:text-slate-900 underline underline-offset-2">${cDomain || 'site'}</a>` : ''}
            </span>
          `;
        }).join(' ')
      : `<span class="text-[11px] text-slate-400">No countries selected</span>`;

    const contactsTable = p.contacts.length === 0
      ? `<div class="px-5 py-4 text-xs text-slate-400">No contact persons added yet.</div>`
      : `
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="border-b border-slate-200/70 bg-[#fbfcfd] text-slate-500">
                <th class="py-2.5 px-5 font-medium">Contact</th>
                <th class="py-2.5 px-3 font-medium">Phone</th>
                <th class="py-2.5 px-3 font-medium">Email</th>
                <th class="py-2.5 px-3 font-medium">Location</th>
                <th class="py-2.5 px-3 font-medium">LinkedIn</th>
                <th class="py-2.5 px-5 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/60">
              ${p.contacts.map(c => {
                return `
                  <tr onclick="openContactModal(${p.id}, ${c.id})" class="group hover:bg-slate-50/80 cursor-pointer transition-colors">
                    <td class="py-2.5 px-5">
                      <div class="flex items-center gap-2.5">
                        <span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold flex items-center justify-center shrink-0 overflow-hidden">${renderContactAvatarInner(c.name, c.linkedin)}</span>
                        <div>
                          <div class="font-medium text-slate-900">${c.name}</div>
                          ${c.function ? `<div class="text-[11px] text-slate-400">${c.function}</div>` : ''}
                        </div>
                      </div>
                    </td>
                    <td class="py-2.5 px-3 tabular-nums text-slate-600">${c.phone || '—'}</td>
                    <td class="py-2.5 px-3 text-slate-600">${c.email || '—'}</td>
                    <td class="py-2.5 px-3 text-slate-600">${c.location || '—'}</td>
                    <td class="py-2.5 px-3 text-slate-600">
                      ${c.linkedin ? `<a href="${c.linkedin}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-slate-900 underline underline-offset-2 hover:text-slate-600">Profile ↗</a>` : '—'}
                    </td>
                    <td class="py-2.5 px-5 text-right">
                      ${renderActionMenuHtml(`toggleContactPersonForm(true, ${p.id}, ${c.id})`, `deleteContactPerson(${p.id}, ${c.id})`)}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

    return `
      <div class="rounded-2xl border border-slate-200/80 bg-white overflow-hidden card-shadow">
        <div class="px-5 py-4 border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            ${partnerLogoHtml}
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[15px] font-bold text-slate-900">${p.name}</span>
                ${p.website ? `<a href="${p.website}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-slate-500 hover:text-slate-900 underline underline-offset-2">${partnerDomain || p.website} ↗</a>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-1.5">${countriesHtml}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="toggleContactPersonForm(true, ${p.id})" class="h-8 px-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">+ Add Contact</button>
            ${renderActionMenuHtml(`togglePartnerForm(true, ${p.id})`, `deletePartner(${p.id})`, 'h-8 w-8')}
          </div>
        </div>
        ${contactsTable}
      </div>
    `;
  }).join('');
}

let leadStages = [];
let leadEntries = [];
let draggedLeadId = null;

function toggleLeadStageForm(show) {
  const form = document.getElementById('lead-stage-form');
  if (!show) {
    form.classList.add('hidden');
    return;
  }
  form.classList.remove('hidden');
  toggleLeadForm(false);
  document.getElementById('ls-name-input').value = '';
  document.getElementById('ls-name-input').focus();
}

function saveLeadStage() {
  const name = (document.getElementById('ls-name-input').value || '').trim();
  if (!name) {
    document.getElementById('ls-name-input').focus();
    return;
  }
  leadStages.push({ id: Date.now(), name });
  toggleLeadStageForm(false);
  renderLeadsView();
}

function deleteLeadStage(stageId) {
  const stg = leadStages.find(s => s.id === stageId);
  confirmDeleteAction(`Delete stage "${stg?.name || 'this stage'}" and all leads in it?`, () => {
    leadStages = leadStages.filter(s => s.id !== stageId);
    leadEntries = leadEntries.filter(l => l.stageId !== stageId);
    renderLeadsView();
  });
}

function populateLeadChannelSelect(selectedVal) {
  const sel = document.getElementById('l-channel');
  if (!sel) return;
  const names = getChannelNames();
  sel.innerHTML = [
    ...names.map(ch => `<option value="${ch}">${ch}</option>`),
    `<option value="__add_new__">+ Add new channel...</option>`
  ].join('');
  if (selectedVal && names.includes(selectedVal)) {
    sel.value = selectedVal;
  } else if (names.length > 0) {
    sel.value = names[0];
  }
  document.getElementById('l-channel-custom-wrap').classList.add('hidden');
}

function handleLeadChannelChange() {
  const sel = document.getElementById('l-channel');
  const wrap = document.getElementById('l-channel-custom-wrap');
  if (sel.value === '__add_new__') {
    wrap.classList.remove('hidden');
    document.getElementById('l-channel-custom').value = '';
    document.getElementById('l-channel-custom').focus();
  } else {
    wrap.classList.add('hidden');
  }
}

function confirmAddLeadChannel() {
  const input = document.getElementById('l-channel-custom');
  const val = (input.value || '').trim();
  if (!val) return;
  ensureChannelExists(val);
  populateLeadChannelSelect(val);
}

let integrationsList = [];
const INTEGRATION_TYPE_COLORS = {
  'ERP': '#6366f1',
  'TA': '#10b981',
  'Other Integration': '#0ea5e9'
};

function ensureIntegrationExists(name, type = 'Other Integration') {
  const trimmed = String(name || '').trim();
  if (!trimmed) return null;
  const existing = integrationsList.find(i => i.name.toLowerCase() === trimmed.toLowerCase());
  if (existing) return existing;
  const next = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: trimmed,
    type: INTEGRATION_TYPE_COLORS[type] ? type : 'Other Integration'
  };
  integrationsList.push(next);
  return next;
}

function populateLeadIntegrationSelect(field, selectedValue = '') {
  const sel = document.getElementById(field === 'erp' ? 'l-erp' : 'l-integration');
  const wrap = document.getElementById(field === 'erp' ? 'l-erp-custom-wrap' : 'l-integration-custom-wrap');
  if (wrap) wrap.classList.add('hidden');
  if (!sel) return;

  if (selectedValue) {
    ensureIntegrationExists(selectedValue, field === 'erp' ? 'ERP' : 'Other Integration');
  }

  sel.innerHTML = `
    <option value="">None</option>
    ${integrationsList.map(i => `<option value="${i.name}" ${i.name === selectedValue ? 'selected' : ''}>${i.name} (${i.type})</option>`).join('')}
    <option value="__add_new__">+ Add new integration...</option>
  `;
  sel.value = selectedValue || '';
}

function handleLeadIntegrationSelectChange(field) {
  const sel = document.getElementById(field === 'erp' ? 'l-erp' : 'l-integration');
  const wrap = document.getElementById(field === 'erp' ? 'l-erp-custom-wrap' : 'l-integration-custom-wrap');
  const input = document.getElementById(field === 'erp' ? 'l-erp-custom' : 'l-integration-custom');
  if (!sel || !wrap) return;
  if (sel.value === '__add_new__') {
    wrap.classList.remove('hidden');
    if (input) {
      input.value = '';
      input.focus();
    }
  } else {
    wrap.classList.add('hidden');
  }
}

function confirmAddLeadIntegration(field) {
  const input = document.getElementById(field === 'erp' ? 'l-erp-custom' : 'l-integration-custom');
  const typeSel = document.getElementById(field === 'erp' ? 'l-erp-custom-type' : 'l-integration-custom-type');
  const val = (input?.value || '').trim();
  if (!val) {
    input?.focus();
    return;
  }
  const type = typeSel?.value || (field === 'erp' ? 'ERP' : 'Other Integration');
  ensureIntegrationExists(val, type);
  const otherField = field === 'erp' ? 'integration' : 'erp';
  const otherSel = document.getElementById(otherField === 'erp' ? 'l-erp' : 'l-integration');
  const otherVal = otherSel && otherSel.value !== '__add_new__' ? otherSel.value : '';
  populateLeadIntegrationSelect(field, val);
  populateLeadIntegrationSelect(otherField, otherVal);
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function toggleIntegrationForm(show, editId = null) {
  const panel = document.getElementById('integration-form-panel');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');
  if (editId) {
    const item = integrationsList.find(i => i.id === editId);
    if (!item) return;
    document.getElementById('integration-form-title').textContent = 'Edit Integration';
    document.getElementById('int-edit-id').value = String(item.id);
    document.getElementById('int-name').value = item.name;
    document.getElementById('int-type').value = item.type || 'ERP';
  } else {
    document.getElementById('integration-form-title').textContent = 'Add Integration';
    document.getElementById('int-edit-id').value = '';
    document.getElementById('int-name').value = '';
    document.getElementById('int-type').value = 'ERP';
  }
  document.getElementById('int-name')?.focus();
}

function saveIntegration() {
  const editId = document.getElementById('int-edit-id').value;
  const name = (document.getElementById('int-name').value || '').trim();
  const type = document.getElementById('int-type').value || 'Other Integration';
  if (!name) {
    document.getElementById('int-name')?.focus();
    return;
  }
  if (editId) {
    const item = integrationsList.find(i => i.id === Number(editId));
    if (item) {
      const oldName = item.name;
      item.name = name;
      item.type = type;
      if (oldName !== name) {
        leadEntries.forEach(l => {
          if (l.erp === oldName) l.erp = name;
          if (l.integration === oldName) l.integration = name;
        });
      }
    }
  } else {
    const existing = integrationsList.find(i => i.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      existing.type = type;
    } else {
      integrationsList.push({ id: Date.now() + Math.floor(Math.random() * 1000), name, type });
    }
  }
  toggleIntegrationForm(false);
  renderIntegrationsView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function deleteIntegration(intId) {
  const item = integrationsList.find(i => i.id === intId);
  confirmDeleteAction(`Delete integration "${item?.name || 'this integration'}"?`, () => {
    integrationsList = integrationsList.filter(i => i.id !== intId);
    renderIntegrationsView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  });
}

function drawIntegrationsPieChart(segments, canvasId = 'integrationsPieChart') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 160;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const r = 68;
  const total = segments.reduce((a, s) => a + s.value, 0);
  const slices = [];
  if (total > 0) {
    let angle = -Math.PI / 2;
    segments.forEach((seg, idx) => {
      const span = (seg.value / total) * Math.PI * 2;
      slices.push({ ...seg, idx, start: angle, end: angle + span });
      angle += span;
    });
  }

  const renderPie = (hoverIdx = -1) => {
    ctx.clearRect(0, 0, size, size);
    const ringR = 54;
    const strokeW = 18;

    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = strokeW;
    ctx.stroke();

    if (total > 0) {
      const gapAngle = slices.length > 1 ? 0.06 : 0;
      slices.forEach(s => {
        const isHovered = s.idx === hoverIdx;
        const span = s.end - s.start;
        const pad = span > gapAngle * 2 ? gapAngle : 0;
        ctx.save();
        ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.45 : 1;
        ctx.beginPath();
        ctx.arc(cx, cy, isHovered ? ringR + 2 : ringR, s.start + pad, s.end - pad);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = isHovered ? strokeW + 3 : strokeW;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      });
    }

    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';
    const active = hoverIdx !== -1 ? slices[hoverIdx] : null;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = active || total > 0 ? (isDarkTheme() ? '#f1f5f9' : '#0f172a') : '#94a3b8';
    ctx.font = `700 13px ${uiFont}`;
    ctx.fillText(active ? `${((active.value / total) * 100).toFixed(0)}%` : String(Math.round(total)), cx, cy - 6);
    ctx.fillStyle = '#64748b';
    ctx.font = `500 9.5px ${uiFont}`;
    ctx.fillText(active ? active.label.slice(0, 12) : 'Total', cx, cy + 9);
  };

  canvas._pieMeta = { slices, total, hoverIdx: -1, render: renderPie };
  renderPie(-1);

  if (!canvas._hasPieHover) {
    canvas._hasPieHover = true;
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._pieMeta;
      if (!meta || meta.total <= 0) return;
      const rect = canvas.getBoundingClientRect();
      const dx = e.clientX - rect.left - cx;
      const dy = e.clientY - rect.top - cy;
      if (Math.sqrt(dx * dx + dy * dy) > r + 4) {
        if (meta.hoverIdx !== -1) { meta.hoverIdx = -1; meta.render(-1); }
        hideChartTooltip();
        return;
      }
      let ang = Math.atan2(dy, dx);
      if (ang < -Math.PI / 2) ang += Math.PI * 2;
      const hit = meta.slices.find(s => ang >= s.start && ang <= s.end);
      if (!hit) return;
      if (meta.hoverIdx !== hit.idx) { meta.hoverIdx = hit.idx; meta.render(hit.idx); }
      const pct = ((hit.value / meta.total) * 100).toFixed(1);
      showChartTooltip(e.clientX, e.clientY, `<div class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full" style="background:${hit.color}"></span><span class="font-semibold">${hit.label}</span><span class="text-slate-400">·</span><span>${hit.value}</span><span class="text-slate-400">(${pct}%)</span></div>`);
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._pieMeta;
      if (meta && meta.hoverIdx !== -1) { meta.hoverIdx = -1; meta.render(-1); }
      hideChartTooltip();
    });
  }
}

function renderIntegrationsView() {
  (leadEntries || []).forEach(l => {
    if (l.erp) ensureIntegrationExists(l.erp, 'ERP');
    if (l.integration) ensureIntegrationExists(l.integration, 'Other Integration');
  });

  const total = integrationsList.length;
  const totalLbl = document.getElementById('integrations-total-label');
  if (totalLbl) totalLbl.textContent = `${total} integration${total === 1 ? '' : 's'}`;

  const types = ['ERP', 'TA', 'Other Integration'];
  const segments = types.map(t => ({
    label: t,
    value: integrationsList.filter(i => i.type === t).length,
    color: INTEGRATION_TYPE_COLORS[t]
  })).filter(s => s.value > 0);

  drawIntegrationsPieChart(segments);

  const legendEl = document.getElementById('integrations-pie-legend');
  if (legendEl) {
    if (total === 0) {
      legendEl.innerHTML = `<p class="text-xs text-slate-400">Add integrations below to see the distribution across ERP, TA, and Other Integration.</p>`;
    } else {
      legendEl.innerHTML = types.map(t => {
        const count = integrationsList.filter(i => i.type === t).length;
        const pct = total > 0 ? ((count / total) * 100).toFixed(1) : '0.0';
        return `
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${INTEGRATION_TYPE_COLORS[t]}"></span>
              <span class="font-medium text-slate-800">${t}</span>
            </div>
            <span class="tabular-nums text-slate-600">${count} <span class="text-slate-400">(${pct}%)</span></span>
          </div>
        `;
      }).join('');
    }
  }

  const leadSharePalette = ['#6366f1', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316'];
  const integrationLeadCounts = integrationsList.map((item, idx) => {
    const count = (leadEntries || []).filter(l =>
      String(l.erp || '').toLowerCase() === item.name.toLowerCase() ||
      String(l.integration || '').toLowerCase() === item.name.toLowerCase()
    ).length;
    return {
      label: item.name,
      value: count,
      color: leadSharePalette[idx % leadSharePalette.length]
    };
  });
  const totalLeadUsage = integrationLeadCounts.reduce((acc, s) => acc + s.value, 0);
  const leadShareSegments = integrationLeadCounts.filter(s => s.value > 0).sort((a, b) => b.value - a.value);

  drawIntegrationsPieChart(leadShareSegments, 'integrationsLeadSharePieChart');

  const leadShareTotalLbl = document.getElementById('integrations-lead-share-total-label');
  if (leadShareTotalLbl) leadShareTotalLbl.textContent = `${totalLeadUsage} lead${totalLeadUsage === 1 ? '' : 's'}`;

  const leadShareLegendEl = document.getElementById('integrations-lead-share-legend');
  if (leadShareLegendEl) {
    if (totalLeadUsage === 0) {
      leadShareLegendEl.innerHTML = `<p class="text-xs text-slate-400">Connect integrations to leads to see lead share per integration.</p>`;
    } else {
      leadShareLegendEl.innerHTML = leadShareSegments.map(seg => {
        const pct = ((seg.value / totalLeadUsage) * 100).toFixed(1);
        return `
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${seg.color}"></span>
              <span class="font-medium text-slate-800 truncate">${seg.label}</span>
            </div>
            <span class="tabular-nums text-slate-600 shrink-0">${seg.value} <span class="text-slate-400">(${pct}%)</span></span>
          </div>
        `;
      }).join('');
    }
  }

  const emptyEl = document.getElementById('integrations-empty-state');
  const tableWrap = document.getElementById('integrations-table-wrapper');
  const tbody = document.getElementById('integrations-table-body');
  if (!emptyEl || !tableWrap || !tbody) return;

  if (total === 0) {
    emptyEl.classList.remove('hidden');
    tableWrap.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  tableWrap.classList.remove('hidden');

  const sortedIntegrationsForTable = integrationsList.map(item => {
    const leadsCount = (leadEntries || []).filter(l =>
      String(l.erp || '').toLowerCase() === item.name.toLowerCase() ||
      String(l.integration || '').toLowerCase() === item.name.toLowerCase()
    ).length;
    return { item, leadsCount };
  }).sort((a, b) => b.leadsCount - a.leadsCount);

  tbody.innerHTML = sortedIntegrationsForTable.map(({ item, leadsCount }) => {
    const color = INTEGRATION_TYPE_COLORS[item.type] || '#0ea5e9';
    return `
      <tr class="group hover:bg-slate-50/80 transition-colors">
        <td class="py-3 px-4 font-semibold text-slate-900">${item.name}</td>
        <td class="py-3 px-4">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200/70">
            <span class="w-1.5 h-1.5 rounded-full" style="background:${color}"></span>
            ${item.type}
          </span>
        </td>
        <td class="py-3 px-4 text-right tabular-nums text-slate-700">${leadsCount}</td>
        <td class="py-3 px-4 text-right">
          ${renderActionMenuHtml(`toggleIntegrationForm(true, ${item.id})`, `deleteIntegration(${item.id})`)}
        </td>
      </tr>
    `;
  }).join('');
}

function populateLeadStageSelect(selectedStageId) {
  const sel = document.getElementById('l-stage');
  if (!sel) return;
  if (leadStages.length === 0) {
    sel.innerHTML = `<option value="">No stages — add a stage first</option>`;
    return;
  }
  sel.innerHTML = leadStages.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  if (selectedStageId && leadStages.some(s => s.id === Number(selectedStageId))) {
    sel.value = String(selectedStageId);
  } else {
    sel.value = String(leadStages[0].id);
  }
}

function toggleLeadForm(show, editId = null, presetStageId = null) {
  const panel = document.getElementById('lead-form-panel');
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  if (leadStages.length === 0) {
    toggleLeadStageForm(true);
    return;
  }
  document.getElementById('lead-stage-form').classList.add('hidden');
  panel.classList.remove('hidden');

  if (editId) {
    const item = leadEntries.find(l => l.id === editId);
    if (!item) return;
    document.getElementById('lead-form-title').textContent = 'Edit Lead';
    document.getElementById('l-edit-id').value = String(item.id);
    document.getElementById('l-company').value = item.company;
    const lWeb = document.getElementById('l-website');
    const lLogo = document.getElementById('l-logo');
    if (lWeb) lWeb.value = item.website || '';
    if (lLogo) lLogo.value = item.logo || '';
    populateLeadIntegrationSelect('erp', item.erp || '');
    populateLeadIntegrationSelect('integration', item.integration || '');
    document.getElementById('l-value').value = item.value > 0 ? String(item.value) : '';
    if (item.channel) ensureChannelExists(item.channel);
    populateLeadChannelSelect(item.channel);
    populateLeadStageSelect(item.stageId);
  } else {
    document.getElementById('lead-form-title').textContent = 'New Lead';
    document.getElementById('l-edit-id').value = '';
    document.getElementById('l-company').value = '';
    const lWeb = document.getElementById('l-website');
    const lLogo = document.getElementById('l-logo');
    if (lWeb) lWeb.value = '';
    if (lLogo) lLogo.value = '';
    populateLeadIntegrationSelect('erp', '');
    populateLeadIntegrationSelect('integration', '');
    document.getElementById('l-value').value = '';
    populateLeadChannelSelect(getChannelNames()[0] || '');
    populateLeadStageSelect(presetStageId);
  }
  document.getElementById('l-company').focus();
}

async function fetchNewLeadLogo() {
  const webInput = document.getElementById('l-website');
  const logoInput = document.getElementById('l-logo');
  const btn = document.getElementById('l-fetch-logo-btn');
  const rawUrl = (webInput?.value || '').trim();
  if (!rawUrl) {
    webInput?.focus();
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Fetching...';
  }
  const info = await fetchSocialProfileInfo(rawUrl);
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Fetch Logo';
  }
  if (!info) return;
  if (webInput) webInput.value = info.url;
  if (logoInput && info.logo) logoInput.value = info.logo;
  const compInput = document.getElementById('l-company');
  if (compInput && !compInput.value.trim() && info.name) {
    compInput.value = info.name.replace(/^@/, '');
  }
}

function isWonStage(stageId) {
  const st = leadStages.find(s => s.id === Number(stageId));
  return Boolean(st && /\b(won|vunnet)\b/i.test(st.name || ''));
}

function formatLeadDateDisplay(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function toDateInputValue(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function saveLead() {
  const editId = document.getElementById('l-edit-id').value;
  const company = (document.getElementById('l-company').value || '').trim();
  const website = normalizeWebsiteUrl(document.getElementById('l-website')?.value || '');
  const logo = (document.getElementById('l-logo')?.value || '').trim() || (website ? getLogoUrl(website) : '');
  let erp = document.getElementById('l-erp').value;
  if (erp === '__add_new__') {
    const customErp = (document.getElementById('l-erp-custom').value || '').trim();
    const customType = document.getElementById('l-erp-custom-type')?.value || 'ERP';
    if (!customErp) {
      document.getElementById('l-erp-custom').focus();
      return;
    }
    ensureIntegrationExists(customErp, customType);
    erp = customErp;
  }
  let integration = document.getElementById('l-integration').value;
  if (integration === '__add_new__') {
    const customInt = (document.getElementById('l-integration-custom').value || '').trim();
    const customType = document.getElementById('l-integration-custom-type')?.value || 'Other Integration';
    if (!customInt) {
      document.getElementById('l-integration-custom').focus();
      return;
    }
    ensureIntegrationExists(customInt, customType);
    integration = customInt;
  }
  let channel = document.getElementById('l-channel').value;
  if (channel === '__add_new__') {
    const customVal = (document.getElementById('l-channel-custom').value || '').trim();
    if (!customVal) {
      document.getElementById('l-channel-custom').focus();
      return;
    }
    ensureChannelExists(customVal);
    channel = customVal;
  }
  const stageId = Number(document.getElementById('l-stage').value);
  const value = Math.max(0, parseFloat(document.getElementById('l-value').value) || 0);
  const country = (document.getElementById('l-country')?.value || '').trim();
  const quality = (document.getElementById('l-quality')?.value || '').trim().toLowerCase();
  const summary = (document.getElementById('l-summary')?.value || '').trim();

  if (!company) {
    document.getElementById('l-company').focus();
    return;
  }
  if (!stageId) return;

  const existingLead = editId ? leadEntries.find(l => l.id === Number(editId)) : null;
  const nowIso = new Date().toISOString();
  const data = {
    id: editId ? Number(editId) : Date.now(),
    company,
    website,
    logo,
    erp,
    integration,
    channel,
    stageId,
    value,
    country,
    quality,
    summary,
    notes: existingLead?.notes || '',
    createdAt: existingLead?.createdAt || nowIso,
    wonAt: isWonStage(stageId) ? (existingLead?.wonAt || nowIso) : ''
  };

  if (editId) {
    const idx = leadEntries.findIndex(l => l.id === Number(editId));
    if (idx !== -1) leadEntries[idx] = data;
  } else {
    leadEntries.push(data);
  }

  syncLeadsToCustomersGroup();
  toggleLeadForm(false);
  renderLeadsView();
}

function renderLeadQualityBadgeHtml(quality) {
  const q = String(quality || '').trim().toLowerCase();
  if (!q) return '';
  const map = {
    high: { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200/80', dot: 'bg-emerald-500', lbl: 'High' },
    medium: { cls: 'bg-amber-50 text-amber-700 border-amber-200/80', dot: 'bg-amber-500', lbl: 'Medium' },
    low: { cls: 'bg-slate-100 text-slate-600 border-slate-200/80', dot: 'bg-slate-400', lbl: 'Low' }
  };
  const cfg = map[q];
  if (!cfg) return '';
  return `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium border ${cfg.cls}"><span class="w-1.5 h-1.5 rounded-full ${cfg.dot}"></span>${cfg.lbl}</span>`;
}

async function runLeadGeminiEnrich({ website, company, value, channel }) {
  const apiKey = typeof getGeminiChatApiKey === 'function' ? getGeminiChatApiKey() : '';
  const r = await fetch('/api/gemini-assist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'enrich_lead',
      website,
      company,
      value,
      channel,
      geminiApiKey: apiKey
    })
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok || !json.ok || !json.lead) {
    throw new Error(json?.error || 'Gemini enrichment failed');
  }
  return json.lead;
}

async function enrichNewLeadWithGemini(silent = false) {
  const webEl = document.getElementById('l-website');
  const compEl = document.getElementById('l-company');
  const countryEl = document.getElementById('l-country');
  const qualEl = document.getElementById('l-quality');
  const sumEl = document.getElementById('l-summary');
  const logoEl = document.getElementById('l-logo');
  const btn = document.getElementById('l-gemini-enrich-btn');
  const website = (webEl?.value || '').trim();
  const company = (compEl?.value || '').trim();
  if (!website && !company) {
    if (!silent) webEl?.focus();
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = '✨ Enriching...';
  }
  try {
    const res = await runLeadGeminiEnrich({
      website,
      company,
      value: document.getElementById('l-value')?.value || '',
      channel: document.getElementById('l-channel')?.value || ''
    });
    if (compEl && !compEl.value.trim() && res.company) compEl.value = res.company;
    if (webEl && res.website && !webEl.value.trim()) webEl.value = res.website;
    if (logoEl && !logoEl.value.trim() && (res.website || website)) logoEl.value = getLogoUrl(res.website || website);
    if (countryEl && res.country) countryEl.value = res.country;
    if (qualEl && res.quality) qualEl.value = res.quality;
    if (sumEl && res.summary) sumEl.value = res.summary;
    if (!silent && typeof showToast === 'function') showToast('Lead enriched with Gemini', 'success');
  } catch (err) {
    if (!silent && typeof showToast === 'function') showToast(err?.message || 'Gemini enrich failed', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<span>✨ Gemini</span>';
    }
  }
}

async function enrichDrawerLeadWithGemini() {
  const webEl = document.getElementById('ld-website');
  const compEl = document.getElementById('ld-company');
  const countryEl = document.getElementById('ld-country');
  const qualEl = document.getElementById('ld-quality');
  const sumEl = document.getElementById('ld-summary');
  const logoEl = document.getElementById('ld-logo');
  const btn = document.getElementById('ld-gemini-enrich-btn');
  const website = (webEl?.value || '').trim();
  const company = (compEl?.value || '').trim();
  if (!website && !company) {
    webEl?.focus();
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = '✨ Enriching...';
  }
  try {
    const res = await runLeadGeminiEnrich({
      website,
      company,
      value: document.getElementById('ld-value')?.value || '',
      channel: document.getElementById('ld-channel')?.value || ''
    });
    if (compEl && !compEl.value.trim() && res.company) compEl.value = res.company;
    if (logoEl && !logoEl.value.trim() && (res.website || website)) logoEl.value = getLogoUrl(res.website || website);
    if (countryEl && res.country) countryEl.value = res.country;
    if (qualEl && res.quality) qualEl.value = res.quality;
    if (sumEl && res.summary) sumEl.value = res.summary;
    syncLeadDrawerHeaderPreview();
    if (typeof showToast === 'function') showToast('Lead enriched with Gemini', 'success');
  } catch (err) {
    if (typeof showToast === 'function') showToast(err?.message || 'Gemini enrich failed', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = '✨ Gemini';
    }
  }
}

function populateLeadDrawerSelects(lead) {
  const stageSel = document.getElementById('ld-stage');
  if (stageSel) {
    stageSel.innerHTML = leadStages.map(s => `<option value="${s.id}" ${s.id === lead.stageId ? 'selected' : ''}>${s.name}</option>`).join('');
  }
  const chSel = document.getElementById('ld-channel');
  if (chSel) {
    const chNames = getChannelNames();
    chSel.innerHTML = chNames.map(ch => `<option value="${ch}" ${ch === lead.channel ? 'selected' : ''}>${ch}</option>`).join('');
  }
  const erpSel = document.getElementById('ld-erp');
  if (erpSel) {
    const list = integrationsList.map(i => i.name);
    erpSel.innerHTML = `<option value="">None</option>` + list.map(n => `<option value="${n}" ${n === lead.erp ? 'selected' : ''}>${n}</option>`).join('');
  }
  const intSel = document.getElementById('ld-integration');
  if (intSel) {
    const list = integrationsList.map(i => i.name);
    intSel.innerHTML = `<option value="">None</option>` + list.map(n => `<option value="${n}" ${n === lead.integration ? 'selected' : ''}>${n}</option>`).join('');
  }
}

function syncLeadDrawerHeaderPreview() {
  const company = (document.getElementById('ld-company')?.value || '').trim() || 'Lead Details';
  const website = normalizeWebsiteUrl(document.getElementById('ld-website')?.value || '');
  const logoInput = (document.getElementById('ld-logo')?.value || '').trim();
  const logoUrl = logoInput || (website ? getLogoUrl(website) : '');
  const initials = company.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';

  const titleEl = document.getElementById('ld-header-title');
  if (titleEl) titleEl.textContent = company;

  const webEl = document.getElementById('ld-header-website');
  if (webEl) {
    if (website) {
      webEl.href = website;
      webEl.textContent = `${getDomainFromUrl(website) || website} ↗`;
      webEl.classList.remove('hidden');
    } else {
      webEl.classList.add('hidden');
    }
  }

  const logoEl = document.getElementById('ld-header-logo');
  if (logoEl) {
    logoEl.innerHTML = logoUrl
      ? `<img src="${logoUrl}" alt="${company}" class="w-6 h-6 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-xs font-bold text-slate-600\\'>${initials}</span>'" />`
      : `<span class="text-xs font-bold text-slate-600">${initials}</span>`;
  }
}

function renderLeadDrawerViewMode(lead) {
  const stageObj = leadStages.find(s => s.id === lead.stageId);
  const stageName = stageObj?.name || '—';
  const isWon = isWonStage(lead.stageId) || Boolean(lead.wonAt);

  const valEl = document.getElementById('ld-view-value');
  if (valEl) valEl.textContent = lead.value > 0 ? `${Math.round(lead.value).toLocaleString('en-US')} kr` : '—';

  const stEl = document.getElementById('ld-view-stage');
  if (stEl) {
    stEl.innerHTML = `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${isWon ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-800'}">${stageName}</span>`;
  }

  const qualEl = document.getElementById('ld-view-quality');
  if (qualEl) {
    qualEl.innerHTML = renderLeadQualityBadgeHtml(lead.quality) || '<span class="text-slate-400">Not rated</span>';
  }
  const ctryEl = document.getElementById('ld-view-country');
  if (ctryEl) ctryEl.textContent = lead.country || '—';

  const chEl = document.getElementById('ld-view-channel');
  if (chEl) {
    chEl.innerHTML = lead.channel
      ? `<span class="inline-flex items-center gap-1.5">${renderChannelIconHtml(lead.channel, 'w-4 h-4')}<span>${lead.channel}</span></span>`
      : '—';
  }

  const erpEl = document.getElementById('ld-view-erp');
  if (erpEl) erpEl.textContent = lead.erp || '—';

  const intEl = document.getElementById('ld-view-integration');
  if (intEl) intEl.textContent = lead.integration || '—';

  const createdEl = document.getElementById('ld-view-created');
  if (createdEl) createdEl.textContent = formatLeadDateDisplay(lead.createdAt);

  const wonRow = document.getElementById('ld-view-won-row');
  const wonEl = document.getElementById('ld-view-won');
  if (wonRow && wonEl) {
    if (isWon) {
      wonEl.textContent = formatLeadDateDisplay(lead.wonAt || lead.createdAt);
      wonRow.classList.remove('hidden');
    } else {
      wonRow.classList.add('hidden');
    }
  }

  const sumEl = document.getElementById('ld-view-summary');
  if (sumEl) {
    sumEl.textContent = (lead.summary || '').trim() || 'No summary yet.';
    sumEl.classList.toggle('text-slate-400', !(lead.summary || '').trim());
    sumEl.classList.toggle('text-slate-700', Boolean((lead.summary || '').trim()));
  }

  const notesEl = document.getElementById('ld-view-notes');
  if (notesEl) {
    notesEl.textContent = (lead.notes || '').trim() || 'No notes added.';
    notesEl.classList.toggle('text-slate-400', !(lead.notes || '').trim());
    notesEl.classList.toggle('text-slate-700', Boolean((lead.notes || '').trim()));
  }
}

let leadDrawerEditMode = false;

function toggleLeadDrawerEditMode(forceEdit = null) {
  const next = forceEdit === null ? !leadDrawerEditMode : Boolean(forceEdit);
  leadDrawerEditMode = next;
  document.getElementById('ld-view-mode')?.classList.toggle('hidden', next);
  document.getElementById('ld-edit-mode')?.classList.toggle('hidden', !next);
  document.getElementById('ld-footer-view')?.classList.toggle('hidden', next);
  document.getElementById('ld-footer-edit')?.classList.toggle('hidden', !next);
  const editBtn = document.getElementById('ld-edit-toggle-btn');
  if (editBtn) {
    editBtn.classList.toggle('bg-slate-900', next);
    editBtn.classList.toggle('text-white', next);
    editBtn.classList.toggle('hover:text-slate-900', !next);
  }
}

function openLeadDrawer(leadId, startInEdit = false) {
  const lead = leadEntries.find(l => l.id === leadId);
  if (!lead) return;
  document.getElementById('ld-id').value = String(lead.id);
  document.getElementById('ld-company').value = lead.company || '';
  document.getElementById('ld-website').value = lead.website || '';
  document.getElementById('ld-logo').value = lead.logo || '';
  const ctryInp = document.getElementById('ld-country');
  if (ctryInp) ctryInp.value = lead.country || '';
  const qualInp = document.getElementById('ld-quality');
  if (qualInp) qualInp.value = lead.quality || '';
  const sumInp = document.getElementById('ld-summary');
  if (sumInp) sumInp.value = lead.summary || '';
  document.getElementById('ld-value').value = lead.value > 0 ? String(lead.value) : '';
  document.getElementById('ld-notes').value = lead.notes || '';
  const createdInput = document.getElementById('ld-created-date');
  if (createdInput) createdInput.value = toDateInputValue(lead.createdAt);
  const wonInput = document.getElementById('ld-won-date');
  if (wonInput) wonInput.value = toDateInputValue(lead.wonAt);
  const statusEl = document.getElementById('ld-fetch-status');
  if (statusEl) {
    statusEl.textContent = '';
    statusEl.classList.add('hidden');
  }
  if (lead.channel) ensureChannelExists(lead.channel);
  populateLeadDrawerSelects(lead);
  syncLeadDrawerHeaderPreview();
  renderLeadDrawerViewMode(lead);
  const spamBtn = document.getElementById('ld-spam-btn');
  if (spamBtn) {
    spamBtn.textContent = lead.spam ? 'Restore Lead' : 'Mark as Spam';
  }
  toggleLeadDrawerEditMode(Boolean(startInEdit));
  document.getElementById('lead-detail-drawer')?.classList.remove('hidden');
}

function closeLeadDrawer() {
  document.getElementById('lead-detail-drawer')?.classList.add('hidden');
}

async function fetchLeadWebsiteLogo() {
  const webInput = document.getElementById('ld-website');
  const logoInput = document.getElementById('ld-logo');
  const btn = document.getElementById('ld-fetch-logo-btn');
  const statusEl = document.getElementById('ld-fetch-status');
  const rawUrl = (webInput?.value || '').trim();
  if (!rawUrl) {
    webInput?.focus();
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Fetching...';
  }
  if (statusEl) {
    statusEl.textContent = 'Fetching website & logo...';
    statusEl.classList.remove('hidden');
  }

  const info = await fetchSocialProfileInfo(rawUrl);

  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Fetch Logo';
  }
  if (!info) {
    if (statusEl) {
      statusEl.textContent = 'Invalid website URL';
      statusEl.classList.remove('hidden');
    }
    return;
  }

  if (webInput) webInput.value = info.url;
  if (logoInput && info.logo) logoInput.value = info.logo;
  syncLeadDrawerHeaderPreview();

  if (statusEl) {
    statusEl.textContent = info.fromApi ? 'Fetched logo & metadata' : 'Logo detected from domain';
    statusEl.classList.remove('hidden');
  }
}

function saveLeadFromDrawer() {
  const leadId = Number(document.getElementById('ld-id')?.value);
  const lead = leadEntries.find(l => l.id === leadId);
  if (!lead) return;
  const company = (document.getElementById('ld-company')?.value || '').trim();
  if (!company) {
    document.getElementById('ld-company')?.focus();
    return;
  }
  const website = normalizeWebsiteUrl(document.getElementById('ld-website')?.value || '');
  const logo = (document.getElementById('ld-logo')?.value || '').trim() || (website ? getLogoUrl(website) : '');
  const nextStageId = Number(document.getElementById('ld-stage')?.value) || lead.stageId;
  lead.company = company;
  lead.website = website;
  lead.logo = logo;
  lead.stageId = nextStageId;
  lead.channel = document.getElementById('ld-channel')?.value || lead.channel;
  lead.erp = document.getElementById('ld-erp')?.value || '';
  lead.integration = document.getElementById('ld-integration')?.value || '';
  lead.value = Math.max(0, parseFloat(document.getElementById('ld-value')?.value) || 0);
  lead.country = (document.getElementById('ld-country')?.value || '').trim();
  lead.quality = (document.getElementById('ld-quality')?.value || '').trim().toLowerCase();
  lead.summary = (document.getElementById('ld-summary')?.value || '').trim();
  lead.notes = (document.getElementById('ld-notes')?.value || '').trim();

  const createdVal = document.getElementById('ld-created-date')?.value;
  if (createdVal) {
    if (toDateInputValue(lead.createdAt) !== createdVal) {
      lead.createdAt = `${createdVal}T12:00:00.000Z`;
    }
  } else if (!lead.createdAt) {
    lead.createdAt = new Date().toISOString();
  }

  const wonVal = document.getElementById('ld-won-date')?.value;
  if (wonVal) {
    if (toDateInputValue(lead.wonAt) !== wonVal) {
      lead.wonAt = `${wonVal}T12:00:00.000Z`;
    }
  } else if (isWonStage(nextStageId)) {
    lead.wonAt = lead.wonAt || new Date().toISOString();
  } else {
    lead.wonAt = '';
  }

  syncLeadsToCustomersGroup();
  syncLeadDrawerHeaderPreview();
  renderLeadDrawerViewMode(lead);
  toggleLeadDrawerEditMode(false);
  renderLeadsView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function setLeadSpam(leadId, isSpam = true) {
  const lead = (leadEntries || []).find(l => String(l.id) === String(leadId));
  if (!lead) return;
  lead.spam = Boolean(isSpam);
  lead.spamAt = lead.spam ? new Date().toISOString() : '';
  if (typeof syncLeadsToCustomersGroup === 'function') syncLeadsToCustomersGroup();
  if (!document.getElementById('view-contacts')?.classList.contains('hidden') && typeof renderContactsView === 'function') {
    renderContactsView();
  }
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderLeadsView();
  if (typeof renderHomeView === 'function') renderHomeView();
  if (typeof showToast === 'function') {
    showToast(lead.spam ? `Marked "${lead.company || 'Lead'}" as spam (removed from Contacts)` : `Restored "${lead.company || 'Lead'}" to Leads & Contacts`, 'success');
  }
}

function toggleLeadSpamFromDrawer() {
  const leadId = Number(document.getElementById('ld-id')?.value);
  const lead = (leadEntries || []).find(l => String(l.id) === String(leadId));
  if (!lead) return;
  closeLeadDrawer();
  setLeadSpam(leadId, !lead.spam);
}

function emptySpamLeads() {
  const spamCount = (leadEntries || []).filter(l => l.spam).length;
  if (!spamCount) return;
  confirmDeleteAction(`Permanently delete all ${spamCount} spam lead${spamCount === 1 ? '' : 's'}?`, () => {
    leadEntries = (leadEntries || []).filter(l => !l.spam);
    if (typeof syncLeadsToCustomersGroup === 'function') syncLeadsToCustomersGroup();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    renderLeadsView();
    if (typeof renderHomeView === 'function') renderHomeView();
  });
}

function deleteLeadFromDrawer() {
  const leadId = Number(document.getElementById('ld-id')?.value);
  if (!leadId) return;
  closeLeadDrawer();
  deleteLead(leadId);
}

function deleteLead(leadId) {
  const lead = leadEntries.find(l => l.id === leadId);
  confirmDeleteAction(`Delete lead "${lead?.company || 'this lead'}"?`, () => {
    leadEntries = leadEntries.filter(l => l.id !== leadId);
    if (typeof syncLeadsToCustomersGroup === 'function') syncLeadsToCustomersGroup();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    renderLeadsView();
    if (typeof renderHomeView === 'function') renderHomeView();
  });
}

function moveLeadToStage(leadId, newStageId) {
  const lead = leadEntries.find(l => l.id === leadId);
  if (!lead) return;
  lead.stageId = Number(newStageId);
  if (isWonStage(lead.stageId)) {
    if (!lead.wonAt) lead.wonAt = new Date().toISOString();
  } else {
    lead.wonAt = '';
  }
  renderLeadsView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

let draggedStageId = null;

function moveLeadStageOrder(stageId, delta) {
  const idx = leadStages.findIndex(s => String(s.id) === String(stageId));
  if (idx === -1) return;
  const targetIdx = idx + delta;
  if (targetIdx < 0 || targetIdx >= leadStages.length) return;
  const [moved] = leadStages.splice(idx, 1);
  leadStages.splice(targetIdx, 0, moved);
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderLeadsView();
}

function reorderLeadStageTo(sourceStageId, targetStageId) {
  const fromIdx = leadStages.findIndex(s => String(s.id) === String(sourceStageId));
  const toIdx = leadStages.findIndex(s => String(s.id) === String(targetStageId));
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;
  const [moved] = leadStages.splice(fromIdx, 1);
  leadStages.splice(toIdx, 0, moved);
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderLeadsView();
}

function onLeadStageDragStart(e, stageId) {
  draggedStageId = stageId;
  draggedLeadId = null;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/stage', String(stageId));
  }
}

function onLeadStageDragEnd() {
  draggedStageId = null;
  document.querySelectorAll('[data-lead-stage-col]').forEach(el => {
    el.classList.remove('ring-2', 'ring-slate-400');
  });
}

function onLeadDragStart(e, leadId) {
  e.stopPropagation();
  draggedLeadId = leadId;
  draggedStageId = null;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(leadId));
  }
}

function onLeadDragOver(e, stageId = null) {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
  if (draggedStageId && stageId && String(draggedStageId) !== String(stageId)) {
    document.querySelectorAll('[data-lead-stage-col]').forEach(el => {
      el.classList.toggle('ring-2', el.getAttribute('data-lead-stage-col') === String(stageId));
      el.classList.toggle('ring-slate-400', el.getAttribute('data-lead-stage-col') === String(stageId));
    });
  }
}

function onLeadDrop(e, stageId) {
  e.preventDefault();
  document.querySelectorAll('[data-lead-stage-col]').forEach(el => {
    el.classList.remove('ring-2', 'ring-slate-400');
  });
  if (draggedStageId !== null) {
    const src = draggedStageId;
    draggedStageId = null;
    if (String(src) !== String(stageId)) {
      reorderLeadStageTo(src, stageId);
    }
    return;
  }
  const id = draggedLeadId || Number(e.dataTransfer?.getData('text/plain'));
  draggedLeadId = null;
  if (id) moveLeadToStage(id, stageId);
}

function drawLeadsStageChart() {
  const card = document.getElementById('leads-chart-card');
  const canvas = document.getElementById('leadsStageChart');
  const metaEl = document.getElementById('leads-chart-meta');
  if (!card || !canvas) return;

  if (leadStages.length === 0 || leadEntries.length === 0) {
    card.classList.add('hidden');
    return;
  }
  card.classList.remove('hidden');

  const totalLeads = leadEntries.length;
  const totalValue = leadEntries.reduce((acc, l) => acc + (l.value || 0), 0);
  if (metaEl) {
    metaEl.textContent = `${totalLeads} lead${totalLeads === 1 ? '' : 's'} · ${Math.round(totalValue).toLocaleString('en-US')} kr`;
  }

  const rows = leadStages.map(s => {
    const items = leadEntries.filter(l => l.stageId === s.id);
    const count = items.length;
    const value = items.reduce((acc, l) => acc + (l.value || 0), 0);
    const countPct = totalLeads > 0 ? (count / totalLeads) * 100 : 0;
    const valuePct = totalValue > 0 ? (value / totalValue) * 100 : 0;
    return { name: s.name, count, value, countPct, valuePct };
  });

  canvas._leadsMeta = { rows, hoverIdx: -1 };

  const renderChart = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 680;
    const height = 200;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const padL = 40, padR = 16, padT = 14, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';

    canvas._leadsMeta.padL = padL;
    canvas._leadsMeta.padR = padR;
    canvas._leadsMeta.width = width;
    canvas._leadsMeta.plotW = plotW;

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 50, 100].forEach(pct => {
      const y = padT + plotH - (pct / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(`${pct}%`, 4, y + 3);
    });
    ctx.setLineDash([]);

    const n = rows.length;
    const groupW = plotW / Math.max(1, n);
    const barW = Math.min(18, Math.max(8, (groupW - 18) / 2));
    const pillR = Math.min(6, barW / 2);

    rows.forEach((r, idx) => {
      const colX = padL + idx * groupW;
      const centerX = colX + groupW / 2;
      const isHovered = idx === hoverIdx;

      if (isHovered) {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
        ctx.beginPath();
        ctx.roundRect(colX + 4, padT, groupW - 8, plotH + 4, 6);
        ctx.fill();
      }

      const cH = (r.countPct / 100) * plotH;
      const vH = (r.valuePct / 100) * plotH;

      ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.55 : 1;
      if (cH > 0) {
        ctx.fillStyle = '#7c3aed';
        ctx.beginPath();
        ctx.roundRect(centerX - barW - 2, padT + plotH - cH, barW, cH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      if (vH > 0) {
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(centerX + 2, padT + plotH - vH, barW, vH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = isHovered ? '#0f172a' : '#64748b';
      ctx.font = `${isHovered ? '600 ' : ''}10px ${uiFont}`;
      ctx.textAlign = 'center';
      const lbl = r.name.length > 14 ? r.name.slice(0, 13) + '…' : r.name;
      ctx.fillText(lbl, centerX, height - 10);
      ctx.textAlign = 'left';
    });
  };

  canvas._leadsMeta.render = renderChart;
  renderChart(-1);

  if (!canvas._leadsBound) {
    canvas._leadsBound = true;
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._leadsMeta;
      if (!meta || !meta.plotW || meta.rows.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      if (mx < meta.padL || mx > meta.width - meta.padR) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          meta.render(-1);
        }
        hideChartTooltip();
        return;
      }
      const n = meta.rows.length;
      const idx = Math.min(n - 1, Math.max(0, Math.floor((mx - meta.padL) / (meta.plotW / n))));
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        meta.render(idx);
      }
      const r = meta.rows[idx];
      showChartTooltip(
        e.clientX,
        e.clientY,
        `<div class="space-y-1">
          <div class="font-semibold text-slate-900">${r.name}</div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#7c3aed]"></span>Leads</span><span>${r.count} (${r.countPct.toFixed(1)}%)</span></div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#10b981]"></span>Value</span><span>${Math.round(r.value).toLocaleString('en-US')} kr (${r.valuePct.toFixed(1)}%)</span></div>
        </div>`
      );
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._leadsMeta;
      if (meta && meta.hoverIdx !== -1) {
        meta.hoverIdx = -1;
        meta.render(-1);
      }
      hideChartTooltip();
    });
  }
}

let leadsViewMode = 'board'; // 'board' | 'list' | 'spam'
let leadsBoardExpanded = false;

function setLeadsViewMode(mode) {
  leadsViewMode = ['list', 'spam'].includes(mode) ? mode : 'board';
  renderLeadsView();
}

function toggleLeadsBoardExpand(forceState) {
  leadsBoardExpanded = typeof forceState === 'boolean' ? forceState : !leadsBoardExpanded;
  renderLeadsView();
}

function moveLeadStage(leadId, newStageId) {
  const lead = leadEntries.find(l => String(l.id) === String(leadId));
  if (!lead) return;
  lead.stageId = isNaN(Number(newStageId)) ? newStageId : Number(newStageId);
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderLeadsView();
}

function renderLeadsView() {
  const emptyEl = document.getElementById('leads-empty-state');
  const boardEl = document.getElementById('leads-kanban-board');
  const listEl = document.getElementById('leads-list-view');
  const spamEl = document.getElementById('leads-spam-view');
  const summaryEl = document.getElementById('leads-pipeline-summary');
  const boardBtn = document.getElementById('leads-view-board-btn');
  const listBtn = document.getElementById('leads-view-list-btn');
  const spamBtn = document.getElementById('leads-view-spam-btn');
  const spamBadge = document.getElementById('leads-spam-count-badge');
  const expandBtn = document.getElementById('leads-expand-btn');

  const activeLeads = (leadEntries || []).filter(l => !l.spam);
  const spamLeads = (leadEntries || []).filter(l => Boolean(l.spam));

  if (spamBadge) {
    spamBadge.textContent = String(spamLeads.length);
    spamBadge.classList.toggle('hidden', spamLeads.length === 0);
  }

  if (boardBtn && listBtn && spamBtn) {
    const activeCls = 'h-7 px-2.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors bg-[#0f172a] text-white';
    const idleCls = 'h-7 px-2.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors text-slate-600 hover:text-slate-900';
    boardBtn.className = leadsViewMode === 'board' ? activeCls : idleCls;
    listBtn.className = leadsViewMode === 'list' ? activeCls : idleCls;
    spamBtn.className = leadsViewMode === 'spam' ? activeCls : idleCls;
  }
  if (expandBtn) {
    expandBtn.innerHTML = leadsBoardExpanded
      ? `<svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 15l7-7 7 7"/></svg><span>Collapse</span>`
      : `<svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 9l-7 7-7-7"/></svg><span>Expand</span>`;
  }

  if (leadStages.length === 0 && leadsViewMode !== 'spam') {
    emptyEl.classList.remove('hidden');
    boardEl?.classList.add('hidden');
    listEl?.classList.add('hidden');
    spamEl?.classList.add('hidden');
    summaryEl?.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  summaryEl?.classList.toggle('hidden', leadsViewMode === 'spam' || leadStages.length === 0);

  [boardEl, listEl, spamEl].forEach(el => {
    if (!el) return;
    el.classList.toggle('max-h-[540px]', !leadsBoardExpanded);
    el.classList.toggle('overflow-y-auto', !leadsBoardExpanded);
  });

  if (leadsViewMode === 'spam') {
    boardEl?.classList.add('hidden');
    listEl?.classList.add('hidden');
    spamEl?.classList.remove('hidden');
  } else if (leadsViewMode === 'list') {
    boardEl?.classList.add('hidden');
    spamEl?.classList.add('hidden');
    listEl?.classList.remove('hidden');
  } else {
    listEl?.classList.add('hidden');
    spamEl?.classList.add('hidden');
    boardEl?.classList.remove('hidden');
  }

  const shades = ['bg-[#7c3aed]', 'bg-[#10b981]', 'bg-[#0ea5e9]', 'bg-[#f59e0b]', 'bg-[#f43f5e]'];
  const shadeHex = ['#7c3aed', '#10b981', '#0ea5e9', '#f59e0b', '#f43f5e'];

  const totalDeals = activeLeads.length;
  const totalAmount = activeLeads.reduce((acc, l) => acc + (l.value || 0), 0);
  const kpiAmountEl = document.getElementById('leads-kpi-amount');
  const kpiCountEl = document.getElementById('leads-kpi-count');
  const kpiCountSubEl = document.getElementById('leads-kpi-count-sub');
  const pieMetaEl = document.getElementById('leads-pipeline-pie-meta');
  if (kpiAmountEl) kpiAmountEl.textContent = `${Math.round(totalAmount).toLocaleString('en-US')} kr`;
  if (kpiCountEl) kpiCountEl.textContent = String(totalDeals);
  if (kpiCountSubEl) kpiCountSubEl.textContent = `Across ${leadStages.length} stage${leadStages.length === 1 ? '' : 's'}`;
  if (pieMetaEl) pieMetaEl.textContent = `${totalDeals} deal${totalDeals === 1 ? '' : 's'}`;

  const leadsPieMetric = universalChartConfigs['leads-pie']?.metric || 'count';
  const leadsPieTitleEl = document.getElementById('leads-pie-title');
  const leadsPieSubEl = document.getElementById('leads-pie-sub');
  if (leadsPieTitleEl) leadsPieTitleEl.textContent = leadsPieMetric === 'value' ? 'Pipeline Value by Stage' : 'Pipeline Distribution';
  if (leadsPieSubEl) leadsPieSubEl.textContent = leadsPieMetric === 'value' ? 'Total deal value (kr) breakdown by Kanban stage' : 'Deals and kr value breakdown by Kanban stage';

  const pieSegments = leadStages.map((s, idx) => {
    const stageLeads = activeLeads.filter(l => l.stageId === s.id);
    const stageVal = stageLeads.reduce((acc, l) => acc + (l.value || 0), 0);
    return {
      label: s.name,
      value: leadsPieMetric === 'value' ? stageVal : stageLeads.length,
      stageVal,
      color: shadeHex[idx % shadeHex.length]
    };
  }).filter(seg => seg.value > 0).sort((a, b) => (b.value - a.value) || (b.stageVal - a.stageVal));

  drawIntegrationsPieChart(pieSegments, 'leadsPipelinePieChart');

  const pieLegendEl = document.getElementById('leads-pipeline-pie-legend');
  if (pieLegendEl) {
    if (totalDeals === 0) {
      pieLegendEl.innerHTML = `<p class="text-xs text-slate-400">Add leads to the Kanban board above to see pipeline distribution.</p>`;
    } else {
      const sortedLegendStages = leadStages.map((s, idx) => {
        const stageLeads = activeLeads.filter(l => l.stageId === s.id);
        const count = stageLeads.length;
        const stageVal = stageLeads.reduce((acc, l) => acc + (l.value || 0), 0);
        return { s, idx, count, stageVal };
      }).sort((a, b) => (b.count - a.count) || (b.stageVal - a.stageVal));
      pieLegendEl.innerHTML = sortedLegendStages.map(({ s, idx, count, stageVal }) => {
        const pct = totalDeals > 0 ? ((count / totalDeals) * 100).toFixed(1) : '0.0';
        const color = shadeHex[idx % shadeHex.length];
        return `
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${color}"></span>
              <span class="font-medium text-slate-800 truncate">${s.name}</span>
            </div>
            <div class="flex items-center gap-2 tabular-nums shrink-0 text-slate-600">
              ${stageVal > 0 ? `<span class="text-slate-400">${Math.round(stageVal).toLocaleString('en-US')} kr</span>` : ''}
              <span>${count} <span class="text-slate-400">(${pct}%)</span></span>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  boardEl.innerHTML = leadStages.map((stage, sIdx) => {
    const stageLeads = activeLeads.filter(l => l.stageId === stage.id).sort((a, b) => (b.value || 0) - (a.value || 0));
    const stageTotal = stageLeads.reduce((acc, l) => acc + (l.value || 0), 0);
    const stageDot = shades[sIdx % shades.length];

    const cardsHtml = stageLeads.length === 0
      ? `<div class="rounded-xl border border-dashed border-slate-200/80 bg-white/60 p-5 text-center text-[11px] text-slate-400">Drop lead here or click +</div>`
      : stageLeads.map(l => {
          const logoUrl = l.logo || (l.website ? getLogoUrl(l.website) : '');
          const initials = (l.company || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
          const logoHtml = logoUrl
            ? `<div class="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0">
                 <img src="${logoUrl}" alt="${l.company}" class="w-4 h-4 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-[10px] font-bold text-slate-600\\'>${initials}</span>'" />
               </div>`
            : '';
          const qualityBadge = renderLeadQualityBadgeHtml(l.quality);
          return `
            <div
              draggable="true"
              ondragstart="onLeadDragStart(event, ${l.id})"
              onclick="openLeadDrawer(${l.id})"
              class="group rounded-xl border border-slate-200/80 bg-white p-3.5 card-shadow space-y-2.5 cursor-pointer hover:border-slate-300 transition-all"
            >
              <div class="flex items-start justify-between gap-2 min-w-0">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${logoHtml}
                  <div class="min-w-0">
                    <div class="font-semibold text-xs text-slate-900 leading-snug truncate">${l.company}</div>
                    ${l.country ? `<div class="text-[10px] text-slate-400 truncate">${l.country}</div>` : ''}
                  </div>
                </div>
                ${qualityBadge}
              </div>
              ${l.summary ? `<p class="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">${l.summary}</p>` : ''}

              <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 truncate">
                  ${renderChannelIconHtml(l.channel, 'w-3.5 h-3.5')}
                  <span class="truncate">${l.channel}</span>
                </span>
                ${l.value > 0 ? `<span class="text-[11px] font-semibold tabular-nums text-slate-900 shrink-0">${Math.round(l.value).toLocaleString('en-US')} kr</span>` : ''}
              </div>
            </div>
          `;
        }).join('');

    const isFirst = sIdx === 0;
    const isLast = sIdx === leadStages.length - 1;
    return `
      <div
        data-lead-stage-col="${stage.id}"
        ondragover="onLeadDragOver(event, ${stage.id})"
        ondrop="onLeadDrop(event, ${stage.id})"
        class="w-[290px] shrink-0 rounded-2xl border border-slate-200/80 bg-[#fbfcfd] p-3.5 space-y-3 transition-shadow"
      >
        <div
          draggable="true"
          ondragstart="onLeadStageDragStart(event, ${stage.id})"
          ondragend="onLeadStageDragEnd()"
          title="Drag to reorder column"
          class="flex items-center justify-between gap-2 px-1 cursor-grab active:cursor-grabbing select-none"
        >
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-slate-300 text-[10px] leading-none">⋮⋮</span>
              <span class="w-2 h-2 rounded-full ${stageDot} shrink-0"></span>
              <h3 class="text-xs font-bold text-slate-900 truncate">${stage.name}</h3>
              <span class="px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums bg-slate-200/70 text-slate-700">${stageLeads.length}</span>
            </div>
            ${stageTotal > 0 ? `<div class="text-[10px] tabular-nums text-slate-400 mt-0.5">${Math.round(stageTotal).toLocaleString('en-US')} kr</div>` : ''}
          </div>
          <div class="inline-flex items-center gap-1 shrink-0" onclick="event.stopPropagation()">
            <button type="button" onclick="moveLeadStageOrder(${stage.id}, -1)" ${isFirst ? 'disabled' : ''} title="Move column left" class="w-5 h-6 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[10px] text-slate-600 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed">←</button>
            <button type="button" onclick="moveLeadStageOrder(${stage.id}, 1)" ${isLast ? 'disabled' : ''} title="Move column right" class="w-5 h-6 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[10px] text-slate-600 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed">→</button>
            <button onclick="toggleLeadForm(true, null, ${stage.id})" title="Add lead to stage" class="w-6 h-6 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs text-slate-700 flex items-center justify-center">+</button>
            ${renderActionMenuHtml('', `deleteLeadStage(${stage.id})`, 'w-6 h-6')}
          </div>
        </div>
        <div class="space-y-2.5">${cardsHtml}</div>
      </div>
    `;
  }).join('');

  if (listEl) {
    const sortedLeads = [...activeLeads].sort((a, b) => (b.value || 0) - (a.value || 0));
    listEl.innerHTML = `
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="sticky top-0 z-10 bg-[#fbfcfd] border-b border-slate-200/70 text-[11px] text-slate-500">
            <tr>
              <th class="py-2.5 px-4 font-medium">Company</th>
              <th class="py-2.5 px-4 font-medium">Quality</th>
              <th class="py-2.5 px-4 font-medium">Country</th>
              <th class="py-2.5 px-4 font-medium">Stage</th>
              <th class="py-2.5 px-4 font-medium">Channel</th>
              <th class="py-2.5 px-4 font-medium text-right">Value</th>
              <th class="py-2.5 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-xs">
            ${sortedLeads.length ? sortedLeads.map(l => {
              const logoUrl = l.logo || (l.website ? getLogoUrl(l.website) : '');
              const initials = (l.company || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
              const qualityBadge = renderLeadQualityBadgeHtml(l.quality) || '<span class="text-slate-400">—</span>';
              return `
                <tr onclick="if(window.getSelection&&window.getSelection().toString())return;openLeadDrawer(${l.id})" class="hover:bg-slate-50/80 cursor-pointer transition-colors">
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2.5 min-w-0">
                      ${logoUrl
                        ? `<div class="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0"><img src="${logoUrl}" alt="${l.company}" class="w-4 h-4 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-[10px] font-bold text-slate-600\\'>${initials}</span>'" /></div>`
                        : `<div class="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0">${initials}</div>`
                      }
                      <div class="min-w-0">
                        <div class="font-semibold text-slate-900 truncate">${l.company || 'Unnamed Lead'}</div>
                        ${l.summary ? `<div class="text-[11px] text-slate-400 truncate max-w-[260px]">${l.summary}</div>` : (l.contact || l.email ? `<div class="text-[11px] text-slate-400 truncate">${[l.contact, l.email].filter(Boolean).join(' · ')}</div>` : '')}
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-4">${qualityBadge}</td>
                  <td class="py-3 px-4 text-slate-600">${l.country || '—'}</td>
                  <td class="py-3 px-4" onclick="event.stopPropagation()">
                    <select onchange="moveLeadStage(${l.id}, this.value)" class="h-7 px-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800">
                      ${leadStages.map(st => `<option value="${st.id}" ${String(st.id) === String(l.stageId) ? 'selected' : ''}>${st.name}</option>`).join('')}
                    </select>
                  </td>
                  <td class="py-3 px-4">
                    <span class="inline-flex items-center gap-1.5 text-slate-700">
                      ${renderChannelIconHtml(l.channel, 'w-3.5 h-3.5')}
                      <span>${l.channel || '—'}</span>
                    </span>
                  </td>
                  <td class="py-3 px-4 text-right font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                    ${l.value > 0 ? `${Math.round(l.value).toLocaleString('en-US')} ${currency}` : '—'}
                  </td>
                  <td class="py-3 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
                    <button type="button" onclick="setLeadSpam(${l.id}, true)" title="Mark as Spam" class="h-7 px-2 rounded-lg border border-slate-200 bg-white hover:bg-amber-50 hover:text-amber-700 text-[11px] font-medium text-slate-600 mr-1">Spam</button>
                    <button type="button" onclick="openLeadDrawer(${l.id})" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700">Open</button>
                  </td>
                </tr>
              `;
            }).join('') : `<tr><td colspan="7" class="py-10 px-4 text-center text-xs text-slate-400">No leads yet. Click + above to add one.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  if (spamEl) {
    const sortedSpam = [...spamLeads].sort((a, b) => new Date(b.spamAt || b.createdAt || 0) - new Date(a.spamAt || a.createdAt || 0));
    spamEl.innerHTML = `
      <div class="px-5 py-3.5 border-b border-slate-200/70 bg-[#fbfcfd] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Spam Leads (${sortedSpam.length})</h3>
          <p class="text-[11px] text-slate-500">Excluded from pipeline, KPIs, and Contacts. Restore any lead to move it back.</p>
        </div>
        ${sortedSpam.length ? `<button type="button" onclick="emptySpamLeads()" class="h-7 px-3 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-[11px] font-medium text-rose-600">Empty Spam</button>` : ''}
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-[#fbfcfd] border-b border-slate-200/70 text-[11px] text-slate-500">
            <tr>
              <th class="py-2.5 px-4 font-medium">Company</th>
              <th class="py-2.5 px-4 font-medium">Country</th>
              <th class="py-2.5 px-4 font-medium">Channel</th>
              <th class="py-2.5 px-4 font-medium text-right">Value</th>
              <th class="py-2.5 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-xs">
            ${sortedSpam.length ? sortedSpam.map(l => {
              const logoUrl = l.logo || (l.website ? getLogoUrl(l.website) : '');
              const initials = (l.company || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
              return `
                <tr onclick="openLeadDrawer(${l.id})" class="hover:bg-slate-50/80 cursor-pointer transition-colors">
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2.5 min-w-0">
                      ${logoUrl
                        ? `<div class="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0"><img src="${logoUrl}" alt="${l.company}" class="w-4 h-4 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-[10px] font-bold text-slate-600\\'>${initials}</span>'" /></div>`
                        : `<div class="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0">${initials}</div>`
                      }
                      <div class="min-w-0">
                        <div class="font-semibold text-slate-900 truncate">${l.company || 'Unnamed Lead'}</div>
                        ${l.website ? `<div class="text-[11px] text-slate-400 truncate">${l.website}</div>` : ''}
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-slate-600">${l.country || '—'}</td>
                  <td class="py-3 px-4 text-slate-700">${l.channel || '—'}</td>
                  <td class="py-3 px-4 text-right font-semibold text-slate-900 tabular-nums whitespace-nowrap">${l.value > 0 ? `${Math.round(l.value).toLocaleString('en-US')} ${currency}` : '—'}</td>
                  <td class="py-3 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
                    <button type="button" onclick="setLeadSpam(${l.id}, false)" class="h-7 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-emerald-50 hover:text-emerald-700 text-[11px] font-medium text-slate-700 mr-1">Restore</button>
                    <button type="button" onclick="deleteLead(${l.id})" class="h-7 px-2 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 text-[11px] font-medium text-rose-600">✕</button>
                  </td>
                </tr>
              `;
            }).join('') : `<tr><td colspan="5" class="py-10 px-4 text-center text-xs text-slate-400">No spam leads. Leads marked as spam will appear here.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }
}

let competitorsList = [];
let selectedCompChannelsTemp = [];

function renderCompetitorChannelsPicker() {
  const wrap = document.getElementById('comp-channels-picker');
  if (!wrap) return;
  const names = getChannelNames();
  if (names.length === 0) {
    wrap.innerHTML = `<span class="text-[11px] text-slate-400">No channels in Channels app yet.</span>`;
    return;
  }
  wrap.innerHTML = names.map(ch => {
    const active = selectedCompChannelsTemp.includes(ch);
    const color = getChannelColor(ch);
    const safeCh = ch.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    return `
      <button
        type="button"
        onclick="toggleCompetitorChannelTemp('${safeCh}')"
        class="px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors inline-flex items-center gap-1.5 ${
          active
            ? 'bg-[#0f172a] text-white border-[#0f172a]'
            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
        }"
      >
        <span class="w-1.5 h-1.5 rounded-full" style="background:${active ? '#ffffff' : color}"></span>
        <span>${ch}</span>
      </button>
    `;
  }).join('');
}

function toggleCompetitorChannelTemp(ch) {
  if (selectedCompChannelsTemp.includes(ch)) {
    selectedCompChannelsTemp = selectedCompChannelsTemp.filter(c => c !== ch);
  } else {
    selectedCompChannelsTemp.push(ch);
  }
  renderCompetitorChannelsPicker();
}

function normalizeCompScore(raw) {
  const n = Number(raw);
  if (isNaN(n) || n <= 0) return 65;
  if (n <= 10) return Math.min(100, Math.round(n * 10));
  return Math.min(100, Math.max(0, Math.round(n)));
}

function toggleCompetitorForm(show, editId = null) {
  const panel = document.getElementById('competitor-form-panel');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');

  if (editId) {
    const item = competitorsList.find(c => c.id === editId);
    if (!item) return;
    document.getElementById('competitor-form-title').textContent = 'Edit Competitor';
    document.getElementById('comp-edit-id').value = String(item.id);
    document.getElementById('comp-name').value = item.name || '';
    document.getElementById('comp-website').value = item.website || '';
    const ctryEl = document.getElementById('comp-country');
    if (ctryEl) ctryEl.value = item.country || '';
    document.getElementById('comp-social-url').value = item.socialUrl || '';
    document.getElementById('comp-logo').value = item.logo || getLogoUrl(item.website || item.socialUrl) || '';
    document.getElementById('comp-followers').value = item.followers || '';
    document.getElementById('comp-posts').value = item.posts || '';
    document.getElementById('comp-description').value = item.description || '';
    document.getElementById('comp-positioning').value = item.positioning || '';
    document.getElementById('comp-pricing').value = item.pricing || '';
    document.getElementById('comp-score').value = String(normalizeCompScore(item.score));
    document.getElementById('comp-strengths').value = item.strengths || '';
    document.getElementById('comp-weaknesses').value = item.weaknesses || '';
    selectedCompChannelsTemp = [...(item.channels || [])];
  } else {
    document.getElementById('competitor-form-title').textContent = 'Add Competitor';
    document.getElementById('comp-edit-id').value = '';
    document.getElementById('comp-name').value = '';
    document.getElementById('comp-website').value = '';
    const ctryEl = document.getElementById('comp-country');
    if (ctryEl) ctryEl.value = '';
    document.getElementById('comp-social-url').value = '';
    document.getElementById('comp-logo').value = '';
    document.getElementById('comp-followers').value = '';
    document.getElementById('comp-posts').value = '';
    document.getElementById('comp-description').value = '';
    document.getElementById('comp-positioning').value = '';
    document.getElementById('comp-pricing').value = '';
    document.getElementById('comp-score').value = '75';
    document.getElementById('comp-strengths').value = '';
    document.getElementById('comp-weaknesses').value = '';
    selectedCompChannelsTemp = [];
  }
  const socialStatusEl = document.getElementById('comp-social-status');
  if (socialStatusEl) {
    socialStatusEl.textContent = '';
    socialStatusEl.classList.add('hidden');
  }
  renderCompetitorChannelsPicker();
  (document.getElementById('comp-website') || document.getElementById('comp-name'))?.focus();
}

function autoDeriveCompetitorLogo() {
  const webVal = (document.getElementById('comp-website')?.value || '').trim();
  const logoEl = document.getElementById('comp-logo');
  if (!webVal || !logoEl) return;
  const normalized = normalizeWebsiteUrl(webVal);
  const derived = getLogoUrl(normalized);
  if (derived) logoEl.value = derived;
}

let compAutoEnrichInFlight = false;
async function autoEnrichCompetitorOnDomainBlur() {
  autoDeriveCompetitorLogo();
  const website = (document.getElementById('comp-website')?.value || '').trim();
  const desc = (document.getElementById('comp-description')?.value || '').trim();
  const ctry = (document.getElementById('comp-country')?.value || '').trim();
  if (!website || (desc && ctry) || compAutoEnrichInFlight) return;
  if (typeof getSavedGeminiKeyForAssist === 'function' && !getSavedGeminiKeyForAssist()) return;
  compAutoEnrichInFlight = true;
  try {
    await autoFillCompetitorWithGemini(true);
  } finally {
    compAutoEnrichInFlight = false;
  }
}

function getSavedGeminiKeyForAssist() {
  const inp = document.getElementById('live-aeo-api-key');
  const v = (inp?.value || '').trim();
  if (v) return v;
  if (typeof getGeminiChatApiKey === 'function') {
    const k = getGeminiChatApiKey();
    if (k) return k;
  }
  try { return (window.localStorage.getItem('modu_gemini_api_key') || '').trim(); } catch { return ''; }
}

async function autoFillCompetitorWithGemini(silent = false) {
  const nameEl = document.getElementById('comp-name');
  const webEl = document.getElementById('comp-website');
  const btn = document.getElementById('comp-gemini-autofill-btn');
  const name = (nameEl?.value || '').trim();
  const website = (webEl?.value || '').trim();
  if (!name && !website) {
    if (!silent && typeof showToast === 'function') showToast('Enter a Website / Domain or Company Name first', 'error');
    webEl?.focus();
    return;
  }
  const prevHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = '✦ Enriching...';
  }
  try {
    const r = await fetch('/api/gemini-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'enrich_competitor',
        name,
        website,
        geminiApiKey: getSavedGeminiKeyForAssist()
      })
    });
    const data = await r.json();
    if (!r.ok || !data?.ok || !data.profile) {
      throw new Error(data?.error || 'Gemini enrichment failed');
    }
    const p = data.profile;
    const setIf = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined && val !== null && String(val).trim()) el.value = String(val).trim(); };
    setIf('comp-name', p.name);
    setIf('comp-website', p.website);
    setIf('comp-country', p.country);
    autoDeriveCompetitorLogo();
    setIf('comp-description', p.description);
    setIf('comp-positioning', p.positioning);
    setIf('comp-pricing', p.pricing);
    if (p.score !== undefined && p.score !== null) setIf('comp-score', normalizeCompScore(p.score));
    setIf('comp-strengths', p.strengths);
    setIf('comp-weaknesses', p.weaknesses);
    if (!silent && typeof showToast === 'function') showToast('Competitor enriched with Gemini', 'success');
  } catch (err) {
    if (!silent && typeof showToast === 'function') showToast(err.message || 'Gemini enrichment failed', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = prevHtml || '<span class="text-indigo-600">✦</span><span>Enrich with Gemini</span>';
    }
  }
}

async function enrichAllCompetitorsWithGemini() {
  const targets = (competitorsList || []).filter(c => !c.description || !c.country || !c.strengths).slice(0, 10);
  const list = targets.length ? targets : (competitorsList || []).slice(0, 10);
  if (!list.length) {
    if (typeof showToast === 'function') showToast('Add competitors first', 'info');
    return;
  }
  const btn = document.getElementById('comp-enrich-all-btn');
  const prevHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span class="animate-spin inline-block">✦</span><span>Enriching...</span>';
  }
  let count = 0;
  for (const c of list) {
    try {
      const r = await fetch('/api/gemini-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'enrich_competitor',
          name: c.name || '',
          website: c.website || '',
          geminiApiKey: getSavedGeminiKeyForAssist()
        })
      });
      const data = await r.json();
      if (r.ok && data?.ok && data.profile) {
        const p = data.profile;
        if (p.name) c.name = p.name;
        if (p.website) c.website = normalizeWebsiteUrl(p.website);
        if (p.country) c.country = p.country;
        if (p.description) c.description = p.description;
        if (p.positioning) c.positioning = p.positioning;
        if (p.pricing) c.pricing = p.pricing;
        if (p.score !== undefined) c.score = normalizeCompScore(p.score);
        if (p.strengths) c.strengths = p.strengths;
        if (p.weaknesses) c.weaknesses = p.weaknesses;
        if (c.website && !c.logo) c.logo = getLogoUrl(c.website);
        count++;
      }
    } catch {}
  }
  if (btn) {
    btn.disabled = false;
    btn.innerHTML = prevHtml;
  }
  if (count > 0) {
    renderCompetitorsView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    if (typeof showToast === 'function') showToast(`Enriched ${count} competitor${count === 1 ? '' : 's'}`, 'success');
  } else if (typeof showToast === 'function') {
    showToast('Could not enrich competitors — check Gemini API key in Settings', 'error');
  }
}

async function generateSeoFixesWithGemini() {
  const box = document.getElementById('seo-gemini-fixes-box');
  const btn = document.getElementById('seo-gemini-fixes-btn');
  if (!box) return;
  const snap = typeof getLatestSearchSnapshot === 'function' ? getLatestSearchSnapshot() : null;
  const primary = snap?.domains?.[0];
  const domain = primary?.domain || activeTrafficDomain || 'bxlogistics.no';
  const prevHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = '✨ Generating...';
  }
  box.classList.remove('hidden');
  box.innerHTML = '<div class="text-slate-500 animate-pulse">Generating optimized title, meta description, JSON-LD, and llms.txt with Gemini...</div>';
  try {
    const r = await fetch('/api/gemini-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'seo_fixes',
        domain,
        title: primary?.onPage?.title || '',
        description: primary?.onPage?.description || '',
        schemas: primary?.onPage?.schemas || [],
        hasLlmsTxt: Boolean(primary?.llmsTxt?.present),
        geminiApiKey: getSavedGeminiKeyForAssist()
      })
    });
    const data = await r.json();
    if (!r.ok || !data?.ok || !data.fixes) {
      throw new Error(data?.error || 'Could not generate SEO fixes');
    }
    const f = data.fixes;
    const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    box.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-semibold text-slate-900">Gemini SEO &amp; AEO Fixes for ${esc(domain)}</span>
        <button type="button" onclick="document.getElementById('seo-gemini-fixes-box').classList.add('hidden')" class="text-slate-400 hover:text-slate-700">✕</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
          <div class="text-[11px] font-medium text-slate-500">Suggested &lt;title&gt;</div>
          <div class="font-mono text-[11px] text-slate-800 select-all">${esc(f.title)}</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
          <div class="text-[11px] font-medium text-slate-500">Suggested &lt;meta name="description"&gt;</div>
          <div class="font-mono text-[11px] text-slate-800 select-all">${esc(f.description)}</div>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
          <div class="text-[11px] font-medium text-slate-500">JSON-LD Schema</div>
          <pre class="font-mono text-[10.5px] text-slate-700 overflow-x-auto max-h-36 whitespace-pre-wrap select-all">${esc(f.jsonLd)}</pre>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
          <div class="text-[11px] font-medium text-slate-500">llms.txt Starter</div>
          <pre class="font-mono text-[10.5px] text-slate-700 overflow-x-auto max-h-36 whitespace-pre-wrap select-all">${esc(f.llmsTxt)}</pre>
        </div>
      </div>
    `;
  } catch (err) {
    box.innerHTML = `<div class="text-rose-600">${String(err.message || 'Failed to generate fixes').replace(/</g, '&lt;')}</div>`;
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = prevHtml || '<span>✨ Generate SEO Fixes</span>';
    }
  }
}

async function fetchCompetitorSocialInfo() {
  const urlInput = document.getElementById('comp-social-url');
  const btn = document.getElementById('comp-fetch-btn');
  const statusEl = document.getElementById('comp-social-status');
  const rawUrl = (urlInput?.value || '').trim();
  if (!rawUrl) {
    urlInput?.focus();
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Fetching...';
  }
  if (statusEl) {
    statusEl.textContent = 'Fetching social logo, followers, and post stats...';
    statusEl.classList.remove('hidden');
  }

  const info = await fetchSocialProfileInfo(rawUrl);

  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Fetch Info';
  }
  if (!info) {
    if (statusEl) {
      statusEl.textContent = 'Could not parse URL. Please enter a valid https:// social link.';
      statusEl.classList.remove('hidden');
    }
    return;
  }

  if (urlInput) urlInput.value = info.url;
  const nameInput = document.getElementById('comp-name');
  if (nameInput && !nameInput.value.trim() && info.name) nameInput.value = info.name.replace(/^@/, '');
  const logoInput = document.getElementById('comp-logo');
  if (logoInput && info.logo) logoInput.value = info.logo;
  const followersInput = document.getElementById('comp-followers');
  if (followersInput && info.followers) followersInput.value = info.followers;
  const postsInput = document.getElementById('comp-posts');
  if (postsInput && info.posts) postsInput.value = info.posts;

  if (info.platform && info.platform !== 'Other') {
    const matchedChObj = channelsList.find(ch => {
      const chName = typeof ch === 'string' ? ch : (ch?.name || '');
      return chName.toLowerCase().includes(info.platform.toLowerCase().split(' ')[0]);
    });
    const matchedChannel = typeof matchedChObj === 'string' ? matchedChObj : (matchedChObj?.name || '');
    if (matchedChannel && !selectedCompChannelsTemp.includes(matchedChannel)) {
      selectedCompChannelsTemp.push(matchedChannel);
      renderCompetitorChannelsPicker();
    }
  }

  if (statusEl) {
    const parts = [info.platform, info.followers ? `${info.followers} followers` : '', info.posts ? `${info.posts} posts` : ''].filter(Boolean);
    statusEl.textContent = info.fromApi
      ? `Fetched: ${parts.join(' · ')}`
      : `Detected ${info.platform} logo from URL (enter followers/posts manually if needed)`;
    statusEl.classList.remove('hidden');
  }
}

function syncCompetitorsEverywhere() {
  const domains = Array.from(new Set(
    (competitorsList || []).map(c => getDomainFromUrl(c.website)).filter(Boolean)
  ));
  const auditEl = document.getElementById('audit-competitor-domains');
  if (auditEl && domains.length > 0) {
    auditEl.value = domains.slice(0, 5).join(', ');
  }
  const aeoEl = document.getElementById('aeo-live-competitors');
  if (aeoEl && domains.length > 0) {
    aeoEl.value = domains.slice(0, 5).join(', ');
  }
  if (typeof renderAuditCompetitorChips === 'function') renderAuditCompetitorChips();
  if (typeof renderAeoCompetitorChips === 'function') renderAeoCompetitorChips();
  if (typeof renderAeoIndustryRanking === 'function') renderAeoIndustryRanking();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function saveCompetitor() {
  const editId = document.getElementById('comp-edit-id').value;
  const name = (document.getElementById('comp-name').value || '').trim();
  const website = normalizeWebsiteUrl(document.getElementById('comp-website').value);
  const country = (document.getElementById('comp-country')?.value || '').trim();
  const socialUrl = normalizeWebsiteUrl(document.getElementById('comp-social-url')?.value || '');
  const logo = (document.getElementById('comp-logo')?.value || '').trim() || getLogoUrl(website || socialUrl) || '';
  const followers = (document.getElementById('comp-followers')?.value || '').trim();
  const posts = (document.getElementById('comp-posts')?.value || '').trim();
  const description = (document.getElementById('comp-description')?.value || '').trim();
  const positioning = (document.getElementById('comp-positioning').value || '').trim();
  const pricing = (document.getElementById('comp-pricing').value || '').trim();
  const rawScore = parseInt(document.getElementById('comp-score').value, 10);
  const score = !isNaN(rawScore) ? Math.min(100, Math.max(0, rawScore)) : 65;
  const strengths = (document.getElementById('comp-strengths').value || '').trim();
  const weaknesses = (document.getElementById('comp-weaknesses').value || '').trim();

  if (!name) {
    document.getElementById('comp-name').focus();
    return;
  }

  const data = {
    id: editId ? Number(editId) : Date.now(),
    name,
    website,
    country,
    socialUrl,
    logo,
    followers,
    posts,
    description,
    positioning,
    pricing,
    score,
    channels: [...selectedCompChannelsTemp],
    strengths,
    weaknesses
  };

  if (editId) {
    const idx = competitorsList.findIndex(c => c.id === Number(editId));
    if (idx !== -1) competitorsList[idx] = data;
  } else {
    competitorsList.push(data);
  }

  toggleCompetitorForm(false);
  renderCompetitorsView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function deleteCompetitor(id) {
  const c = competitorsList.find(x => x.id === id);
  confirmDeleteAction(`Delete competitor "${c?.name || 'this competitor'}"?`, () => {
    competitorsList = competitorsList.filter(x => x.id !== id);
    renderCompetitorsView();
    syncCompetitorsEverywhere();
  });
}

function drawCompetitorsChart(rows) {
  const card = document.getElementById('competitors-chart-card');
  const canvas = document.getElementById('competitorsChart');
  if (!card || !canvas) return;
  if (rows.length === 0) {
    card.classList.add('hidden');
    return;
  }
  card.classList.remove('hidden');

  canvas._compMeta = { rows, hoverIdx: -1 };

  const renderChart = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 680;
    const height = 200;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const padL = 40, padR = 16, padT = 14, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';

    canvas._compMeta.padL = padL;
    canvas._compMeta.padR = padR;
    canvas._compMeta.width = width;
    canvas._compMeta.plotW = plotW;

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 50, 100].forEach(pct => {
      const y = padT + plotH - (pct / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(`${pct}%`, 4, y + 3);
    });
    ctx.setLineDash([]);

    const n = rows.length;
    const groupW = plotW / Math.max(1, n);
    const barW = Math.min(18, Math.max(8, (groupW - 18) / 2));
    const pillR = Math.min(6, barW / 2);

    rows.forEach((r, idx) => {
      const colX = padL + idx * groupW;
      const centerX = colX + groupW / 2;
      const isHovered = idx === hoverIdx;

      if (isHovered) {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
        ctx.beginPath();
        ctx.roundRect(colX + 4, padT, groupW - 8, plotH + 4, 6);
        ctx.fill();
      }

      const sH = (r.strengthPct / 100) * plotH;
      const oH = (r.overlapPct / 100) * plotH;

      ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.55 : 1;
      if (sH > 0) {
        ctx.fillStyle = '#7c3aed';
        ctx.beginPath();
        ctx.roundRect(centerX - barW - 2, padT + plotH - sH, barW, sH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      if (oH > 0) {
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(centerX + 2, padT + plotH - oH, barW, oH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = isHovered ? '#0f172a' : '#64748b';
      ctx.font = `${isHovered ? '600 ' : ''}10px ${uiFont}`;
      ctx.textAlign = 'center';
      const lbl = r.name.length > 14 ? r.name.slice(0, 13) + '…' : r.name;
      ctx.fillText(lbl, centerX, height - 10);
      ctx.textAlign = 'left';
    });
  };

  canvas._compMeta.render = renderChart;
  renderChart(-1);

  if (!canvas._compBound) {
    canvas._compBound = true;
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._compMeta;
      if (!meta || !meta.plotW || meta.rows.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      if (mx < meta.padL || mx > meta.width - meta.padR) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          meta.render(-1);
        }
        hideChartTooltip();
        return;
      }
      const n = meta.rows.length;
      const idx = Math.min(n - 1, Math.max(0, Math.floor((mx - meta.padL) / (meta.plotW / n))));
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        meta.render(idx);
      }
      const r = meta.rows[idx];
      showChartTooltip(
        e.clientX,
        e.clientY,
        `<div class="space-y-1">
          <div class="font-semibold text-slate-900">${r.name}</div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#7c3aed]"></span>Strength</span><span>${r.score}/10 (${r.strengthPct.toFixed(0)}%)</span></div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#10b981]"></span>Channel Overlap</span><span>${r.channels.length}/${r.totalChannels} (${r.overlapPct.toFixed(1)}%)</span></div>
        </div>`
      );
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._compMeta;
      if (meta && meta.hoverIdx !== -1) {
        meta.hoverIdx = -1;
        meta.render(-1);
      }
      hideChartTooltip();
    });
  }
}

let competitorsViewMode = 'board';
let competitorsBoardExpanded = false;

function setCompetitorsViewMode(mode) {
  competitorsViewMode = mode === 'list' ? 'list' : 'board';
  renderCompetitorsView();
}

function toggleCompetitorsBoardExpand(forceState) {
  competitorsBoardExpanded = typeof forceState === 'boolean' ? forceState : !competitorsBoardExpanded;
  renderCompetitorsView();
}

function getCompScoreTier(score) {
  const s = normalizeCompScore(score);
  if (s >= 75) return { id: 'high', label: 'High Threat', range: '75–100', dot: '#e11d48', badge: 'bg-rose-50 text-rose-700 border-rose-200' };
  if (s >= 45) return { id: 'medium', label: 'Medium Threat', range: '45–74', dot: '#0284c7', badge: 'bg-sky-50 text-sky-700 border-sky-200' };
  return { id: 'low', label: 'Low / Emerging', range: '0–44', dot: '#64748b', badge: 'bg-slate-100 text-slate-700 border-slate-200' };
}

let activeCompetitorDetailId = null;
let detailCompChannelsTemp = [];

function renderDetailCompChannelsPicker() {
  const wrap = document.getElementById('cd-channels-picker');
  if (!wrap) return;
  const chNames = typeof getChannelNames === 'function' ? getChannelNames() : (channelsList || []).map(c => c.name);
  if (!chNames.length) {
    wrap.innerHTML = '<span class="text-[11px] text-slate-400">No channels configured</span>';
    return;
  }
  wrap.innerHTML = chNames.map(ch => {
    const active = detailCompChannelsTemp.includes(ch);
    const esc = ch.replace(/'/g, "\\'");
    return `<button type="button" onclick="toggleDetailCompChannel('${esc}')" class="px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${active ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">${escHomeHtml(ch)}</button>`;
  }).join('');
}

function toggleDetailCompChannel(chName) {
  if (detailCompChannelsTemp.includes(chName)) {
    detailCompChannelsTemp = detailCompChannelsTemp.filter(c => c !== chName);
  } else {
    detailCompChannelsTemp.push(chName);
  }
  renderDetailCompChannelsPicker();
  const kpiCh = document.getElementById('comp-detail-kpi-channels');
  if (kpiCh) kpiCh.textContent = String(detailCompChannelsTemp.length);
}

function openCompetitorDetail(id) {
  const c = (competitorsList || []).find(x => String(x.id) === String(id));
  const detailView = document.getElementById('competitor-detail-view');
  const overviewWrap = document.getElementById('competitors-overview-wrap');
  if (!c || !detailView || !overviewWrap) return;

  activeCompetitorDetailId = c.id;
  detailCompChannelsTemp = [...(c.channels || [])];
  overviewWrap.classList.add('hidden');
  detailView.classList.remove('hidden');

  const score = normalizeCompScore(c.score);
  const tier = getCompScoreTier(score);
  const logoUrl = c.logo || getLogoUrl(c.website || c.socialUrl);
  const initials = (c.name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';

  const logoEl = document.getElementById('comp-detail-logo');
  if (logoEl) {
    logoEl.innerHTML = logoUrl
      ? `<img src="${logoUrl}" alt="${escHomeHtml(c.name)}" class="w-7 h-7 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-xs font-bold text-slate-600\\'>${initials}</span>'" />`
      : `<span class="text-xs font-bold text-slate-600">${initials}</span>`;
  }
  const crumbEl = document.getElementById('cd-crumb-name');
  if (crumbEl) crumbEl.textContent = c.name || 'Competitor';
  const titleEl = document.getElementById('comp-detail-title');
  if (titleEl) titleEl.textContent = c.name || 'Competitor';
  const subEl = document.getElementById('comp-detail-sub');
  if (subEl) subEl.textContent = [c.positioning, c.country].filter(Boolean).join(' · ') || 'Competitor profile';

  const linkEl = document.getElementById('comp-detail-link');
  if (linkEl) {
    if (c.website) {
      linkEl.href = c.website;
      linkEl.textContent = `${getDomainFromUrl(c.website) || 'Website'} ↗`;
      linkEl.classList.remove('hidden');
    } else {
      linkEl.classList.add('hidden');
    }
  }

  const badgeEl = document.getElementById('comp-detail-score-badge');
  if (badgeEl) {
    badgeEl.className = `px-2.5 py-0.5 rounded-full border text-xs font-semibold tabular-nums ${tier.badge}`;
    badgeEl.textContent = `${score}/100 · ${tier.label}`;
  }
  const tierLbl = document.getElementById('comp-detail-tier-lbl');
  if (tierLbl) tierLbl.textContent = tier.label;
  const kpiScore = document.getElementById('comp-detail-kpi-score');
  if (kpiScore) kpiScore.textContent = `${score} / 100`;
  const barEl = document.getElementById('comp-detail-score-bar');
  if (barEl) {
    barEl.style.width = `${score}%`;
    barEl.style.background = tier.dot;
  }
  const kpiPricing = document.getElementById('comp-detail-kpi-pricing');
  if (kpiPricing) kpiPricing.textContent = c.pricing || '—';
  const kpiCountry = document.getElementById('comp-detail-kpi-country');
  if (kpiCountry) kpiCountry.textContent = c.country || '—';
  const kpiCh = document.getElementById('comp-detail-kpi-channels');
  if (kpiCh) kpiCh.textContent = String(detailCompChannelsTemp.length);

  document.getElementById('cd-id').value = String(c.id);
  document.getElementById('cd-name').value = c.name || '';
  document.getElementById('cd-website').value = c.website || '';
  document.getElementById('cd-country').value = c.country || '';
  document.getElementById('cd-score').value = String(score);
  document.getElementById('cd-positioning').value = c.positioning || '';
  document.getElementById('cd-pricing').value = c.pricing || '';
  document.getElementById('cd-description').value = c.description || '';
  document.getElementById('cd-strengths').value = c.strengths || '';
  document.getElementById('cd-weaknesses').value = c.weaknesses || '';
  const socEl = document.getElementById('cd-social-url');
  if (socEl) socEl.value = c.socialUrl || '';
  const folEl = document.getElementById('cd-followers');
  if (folEl) folEl.value = c.followers || '';
  const pstEl = document.getElementById('cd-posts');
  if (pstEl) pstEl.value = c.posts || '';
  renderDetailCompChannelsPicker();
  renderCompetitorThreatExplainer(c, score);

  const cdScoreEl = document.getElementById('cd-score');
  if (cdScoreEl) {
    cdScoreEl.oninput = () => {
      const nextScore = normalizeCompScore(cdScoreEl.value);
      const nextTier = getCompScoreTier(nextScore);
      const bEl = document.getElementById('comp-detail-score-badge');
      if (bEl) {
        bEl.className = `px-2.5 py-0.5 rounded-full border text-xs font-semibold tabular-nums ${nextTier.badge}`;
        bEl.textContent = `${nextScore}/100 · ${nextTier.label}`;
      }
      const tLbl = document.getElementById('comp-detail-tier-lbl');
      if (tLbl) tLbl.textContent = nextTier.label;
      const kScore = document.getElementById('comp-detail-kpi-score');
      if (kScore) kScore.textContent = `${nextScore} / 100`;
      const sBar = document.getElementById('comp-detail-score-bar');
      if (sBar) {
        sBar.style.width = `${nextScore}%`;
        sBar.style.background = nextTier.dot;
      }
      renderCompetitorThreatExplainer(c, nextScore);
    };
  }

  if (typeof syncRouteUrl === 'function' && c.name) {
    syncRouteUrl(`/competitors/${slugifyRouteSegment(c.name)}`);
  }
}

function renderCompetitorThreatExplainer(c, scoreOverride) {
  const score = normalizeCompScore(scoreOverride !== undefined ? scoreOverride : c?.score);
  const tier = getCompScoreTier(score);

  const badgeEl = document.getElementById('comp-explainer-tier-badge');
  if (badgeEl) {
    badgeEl.className = `px-2 py-0.5 rounded-full border text-[11px] font-semibold ${tier.badge}`;
    badgeEl.textContent = tier.label;
  }
  const numEl = document.getElementById('comp-explainer-score-num');
  if (numEl) numEl.textContent = String(score);

  const headlineEl = document.getElementById('comp-explainer-headline');
  const summaryEl = document.getElementById('comp-explainer-summary');
  if (headlineEl && summaryEl) {
    if (score >= 75) {
      headlineEl.textContent = 'High Threat — direct overlap across core growth levers';
      summaryEl.textContent = 'This competitor competes head-to-head for your target buyers, search visibility, and paid acquisition channels. Monitor pricing, ad creative, and SERP movements closely.';
    } else if (score >= 45) {
      headlineEl.textContent = 'Medium Threat — strong overlap in key channels or positioning';
      summaryEl.textContent = 'Noticeable competition in one or more acquisition channels or buyer segments. Track messaging shifts, campaigns, and keyword rankings regularly.';
    } else {
      headlineEl.textContent = 'Low / Emerging — limited direct overlap today';
      summaryEl.textContent = 'Minimal overlap with your primary acquisition channels and ICP right now. Maintain light-touch monitoring for market entry or positioning pivots.';
    }
  }

  const factorsEl = document.getElementById('comp-explainer-factors');
  if (!factorsEl || !c) return;

  const channels = Array.isArray(detailCompChannelsTemp) && detailCompChannelsTemp.length
    ? detailCompChannelsTemp
    : (Array.isArray(c.channels) ? c.channels : []);
  const chCount = channels.length;

  let kwHitsCount = 0;
  try {
    const rawHost = String(c.website || '').trim().toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .split('/')[0];
    if (rawHost && typeof seoKeywordCatcher !== 'undefined' && seoKeywordCatcher) {
      const rows = Array.isArray(seoKeywordCatcher.results) ? seoKeywordCatcher.results : [];
      rows.forEach((r) => {
        const hits = Array.isArray(r?.competitorHits) ? r.competitorHits : [];
        if (hits.some((h) => String(h?.domain || h?.url || h || '').toLowerCase().includes(rawHost))) {
          kwHitsCount += 1;
        }
      });
    }
  } catch (_) {}

  const hasPricing = Boolean(String(c.pricing || '').trim());
  const hasPositioning = Boolean(String(c.positioning || '').trim());
  const pricingVal = hasPricing ? String(c.pricing).trim() : (hasPositioning ? 'Positioned' : 'Not set');
  const pricingSub = hasPositioning ? 'Positioning mapped' : (hasPricing ? 'Add positioning note' : 'Add pricing & positioning');

  const followersStr = String(c.followers || '').trim();
  const hasSocialUrl = Boolean(String(c.socialUrl || '').trim());
  const socialVal = followersStr ? `${followersStr}` : (hasSocialUrl ? 'Linked' : 'Not tracked');
  const socialSub = followersStr ? 'Tracked followers' : (hasSocialUrl ? 'Social profile added' : 'No social data yet');

  const strengthsItems = String(c.strengths || '')
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const strCount = strengthsItems.length;

  const factors = [
    {
      label: 'Channel Footprint',
      value: chCount ? `${chCount} active` : 'None',
      sub: chCount ? channels.slice(0, 2).join(', ') + (chCount > 2 ? ` +${chCount - 2}` : '') : 'Tag acquisition channels',
      active: chCount > 0,
    },
    {
      label: 'Keyword Overlap',
      value: kwHitsCount ? `${kwHitsCount} ${kwHitsCount === 1 ? 'keyword' : 'keywords'}` : '0 detected',
      sub: kwHitsCount ? 'Matched in SEO scans' : 'No SERP overlap logged',
      active: kwHitsCount > 0,
    },
    {
      label: 'Pricing & Offer',
      value: pricingVal,
      sub: pricingSub,
      active: hasPricing || hasPositioning,
    },
    {
      label: 'Social Presence',
      value: socialVal,
      sub: socialSub,
      active: Boolean(followersStr || hasSocialUrl),
    },
    {
      label: 'Logged Strengths',
      value: strCount ? `${strCount} ${strCount === 1 ? 'point' : 'points'}` : '0 logged',
      sub: strCount ? 'SWOT advantages noted' : 'Add SWOT strengths',
      active: strCount > 0,
    },
  ];

  factorsEl.innerHTML = factors.map((f) => `
    <div class="p-3 rounded-xl border ${f.active ? 'border-slate-200 bg-slate-50/70' : 'border-slate-100 bg-slate-50/30'} space-y-1">
      <div class="flex items-center justify-between gap-1.5">
        <span class="text-[11px] font-medium text-slate-500">${escHomeHtml(f.label)}</span>
        <span class="w-1.5 h-1.5 rounded-full ${f.active ? 'bg-indigo-500' : 'bg-slate-300'}"></span>
      </div>
      <div class="text-sm font-semibold text-slate-900 truncate" title="${escHomeHtml(f.value)}">${escHomeHtml(f.value)}</div>
      <div class="text-[11px] text-slate-500 truncate" title="${escHomeHtml(f.sub)}">${escHomeHtml(f.sub)}</div>
    </div>
  `).join('');
}

function openCompetitorDetailModal(id) {
  return openCompetitorDetail(id);
}

function closeCompetitorDetail(skipRoute = false) {
  activeCompetitorDetailId = null;
  document.getElementById('competitor-detail-view')?.classList.add('hidden');
  document.getElementById('competitors-overview-wrap')?.classList.remove('hidden');
  if (!skipRoute && typeof syncRouteUrl === 'function') {
    syncRouteUrl('/competitors');
  }
}

function saveCompetitorDetail() {
  const id = Number(document.getElementById('cd-id')?.value);
  const c = (competitorsList || []).find(x => x.id === id);
  if (!c) return;
  const name = (document.getElementById('cd-name')?.value || '').trim();
  if (!name) return;
  c.name = name;
  c.website = normalizeWebsiteUrl(document.getElementById('cd-website')?.value || '');
  c.country = (document.getElementById('cd-country')?.value || '').trim();
  const rawScore = parseInt(document.getElementById('cd-score')?.value, 10);
  c.score = !isNaN(rawScore) ? Math.min(100, Math.max(0, rawScore)) : normalizeCompScore(c.score);
  c.positioning = (document.getElementById('cd-positioning')?.value || '').trim();
  c.pricing = (document.getElementById('cd-pricing')?.value || '').trim();
  c.description = (document.getElementById('cd-description')?.value || '').trim();
  c.strengths = (document.getElementById('cd-strengths')?.value || '').trim();
  c.weaknesses = (document.getElementById('cd-weaknesses')?.value || '').trim();
  c.channels = [...detailCompChannelsTemp];
  c.socialUrl = normalizeWebsiteUrl(document.getElementById('cd-social-url')?.value || '');
  c.followers = (document.getElementById('cd-followers')?.value || '').trim();
  c.posts = (document.getElementById('cd-posts')?.value || '').trim();
  if (c.website) c.logo = getLogoUrl(c.website);

  openCompetitorDetail(c.id);
  renderCompetitorsView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  if (typeof showToast === 'function') showToast('Competitor updated', 'success');
}

function deleteCompetitorFromDetail() {
  const id = Number(document.getElementById('cd-id')?.value);
  if (!id) return;
  const c = (competitorsList || []).find(x => x.id === id);
  confirmDeleteAction(`Delete competitor "${c?.name || 'this competitor'}"?`, () => {
    competitorsList = (competitorsList || []).filter(x => x.id !== id);
    closeCompetitorDetail();
    renderCompetitorsView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  });
}

async function enrichCompetitorDetailWithGemini() {
  const btn = document.getElementById('comp-detail-enrich-btn');
  const name = (document.getElementById('cd-name')?.value || '').trim();
  const website = (document.getElementById('cd-website')?.value || '').trim();
  if (!name && !website) return;
  const prevHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = '✦ Enriching...';
  }
  try {
    const r = await fetch('/api/gemini-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'enrich_competitor',
        name,
        website,
        geminiApiKey: getSavedGeminiKeyForAssist()
      })
    });
    const data = await r.json();
    if (!r.ok || !data?.ok || !data.profile) throw new Error(data?.error || 'Enrichment failed');
    const p = data.profile;
    if (p.name) document.getElementById('cd-name').value = p.name;
    if (p.website) document.getElementById('cd-website').value = p.website;
    if (p.country) document.getElementById('cd-country').value = p.country;
    if (p.score !== undefined) document.getElementById('cd-score').value = String(normalizeCompScore(p.score));
    if (p.positioning) document.getElementById('cd-positioning').value = p.positioning;
    if (p.pricing) document.getElementById('cd-pricing').value = p.pricing;
    if (p.description) document.getElementById('cd-description').value = p.description;
    if (p.strengths) document.getElementById('cd-strengths').value = p.strengths;
    if (p.weaknesses) document.getElementById('cd-weaknesses').value = p.weaknesses;
    if (typeof showToast === 'function') showToast('Enriched with Gemini — click Save Changes to apply', 'success');
  } catch (err) {
    if (typeof showToast === 'function') showToast(err.message || 'Enrichment failed', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = prevHtml;
    }
  }
}

function renderCompetitorsView() {
  const rows = (competitorsList || []).map(c => ({
    ...c,
    score100: normalizeCompScore(c.score)
  })).sort((a, b) => b.score100 - a.score100);

  const countEl = document.getElementById('comp-sum-count');
  if (countEl) countEl.textContent = String(rows.length);
  const avgScore = rows.length > 0 ? Math.round(rows.reduce((a, r) => a + r.score100, 0) / rows.length) : 0;
  const scoreEl = document.getElementById('comp-sum-score');
  if (scoreEl) scoreEl.textContent = `${avgScore} / 100`;
  const highEl = document.getElementById('comp-sum-high');
  if (highEl) highEl.textContent = String(rows.filter(r => r.score100 >= 75).length);
  const enrEl = document.getElementById('comp-sum-enriched');
  if (enrEl) enrEl.textContent = String(rows.filter(r => r.description && (r.country || r.strengths)).length);

  const boardBtn = document.getElementById('comp-view-board-btn');
  const listBtn = document.getElementById('comp-view-list-btn');
  if (boardBtn && listBtn) {
    const activeCls = 'h-7 px-2.5 rounded-md text-xs font-medium bg-[#0f172a] text-white inline-flex items-center gap-1.5 transition-colors';
    const idleCls = 'h-7 px-2.5 rounded-md text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 transition-colors';
    boardBtn.className = competitorsViewMode === 'board' ? activeCls : idleCls;
    listBtn.className = competitorsViewMode === 'list' ? activeCls : idleCls;
  }
  const expBtn = document.getElementById('comp-expand-btn');
  if (expBtn) {
    expBtn.innerHTML = competitorsBoardExpanded
      ? '<svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 15l7-7 7 7"/></svg><span>Collapse</span>'
      : '<svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 9l-7 7-7-7"/></svg><span>Expand</span>';
  }

  const emptyEl = document.getElementById('competitors-empty-state');
  const gridEl = document.getElementById('competitors-grid');
  if (!emptyEl || !gridEl) return;
  if (rows.length === 0) {
    emptyEl.classList.remove('hidden');
    gridEl.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  gridEl.classList.remove('hidden');

  const maxHCls = competitorsBoardExpanded ? '' : 'max-h-[540px] overflow-y-auto';

  const renderLogo = (c) => {
    const logoUrl = c.logo || getLogoUrl(c.website || c.socialUrl);
    const initials = (c.name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';
    return logoUrl
      ? `<div class="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0"><img src="${logoUrl}" alt="${escHomeHtml(c.name)}" class="w-5 h-5 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-[10px] font-bold text-slate-600\\'>${initials}</span>'" /></div>`
      : `<div class="w-8 h-8 rounded-lg border border-slate-200 bg-slate-100 text-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0">${initials}</div>`;
  };

  if (competitorsViewMode === 'list') {
    gridEl.className = `rounded-2xl border border-slate-200/80 bg-white card-shadow overflow-hidden ${maxHCls}`;
    gridEl.innerHTML = `
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="border-b border-slate-200/80 bg-[#fbfcfd] text-[11px] text-slate-500">
              <th class="py-3 px-4 font-medium">Competitor</th>
              <th class="py-3 px-4 font-medium">Country</th>
              <th class="py-3 px-4 font-medium">Score</th>
              <th class="py-3 px-4 font-medium">Summary</th>
              <th class="py-3 px-4 font-medium">Pricing</th>
              <th class="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map(c => {
              const tier = getCompScoreTier(c.score100);
              const domain = getDomainFromUrl(c.website);
              return `
                <tr onclick="openCompetitorDetailModal(${c.id})" class="cursor-pointer hover:bg-slate-50/70 transition-colors">
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2.5">
                      ${renderLogo(c)}
                      <div class="min-w-0">
                        <div class="font-semibold text-slate-900 truncate">${escHomeHtml(c.name)}</div>
                        <div class="text-[11px] text-slate-400 truncate">${escHomeHtml(domain || c.positioning || '')}</div>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-slate-600">${escHomeHtml(c.country || '—')}</td>
                  <td class="py-3 px-4">
                    <div class="inline-flex items-center gap-1.5">
                      <span class="px-2 py-0.5 rounded-full border text-[10px] font-semibold tabular-nums ${tier.badge}">${c.score100}/100</span>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-slate-600 max-w-xs"><div class="line-clamp-2">${escHomeHtml(c.description || '—')}</div></td>
                  <td class="py-3 px-4 text-slate-700 font-medium whitespace-nowrap">${escHomeHtml(c.pricing || '—')}</td>
                  <td class="py-3 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
                    <button type="button" onclick="openCompetitorDetailModal(${c.id})" class="px-2 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 mr-1">Edit</button>
                    <button type="button" onclick="deleteCompetitor(${c.id})" class="px-2 py-1 rounded-md border border-slate-200 bg-white hover:bg-rose-50 text-[11px] font-medium text-rose-600">✕</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  // Board view (Leads-style Kanban columns by Threat Score Tier)
  const tiers = [
    { id: 'high', label: 'High Threat (75–100)', dot: '#e11d48', filter: r => r.score100 >= 75 },
    { id: 'medium', label: 'Medium Threat (45–74)', dot: '#0284c7', filter: r => r.score100 >= 45 && r.score100 < 75 },
    { id: 'low', label: 'Low / Emerging (0–44)', dot: '#64748b', filter: r => r.score100 < 45 }
  ];

  gridEl.className = `grid grid-cols-1 md:grid-cols-3 gap-4 items-start ${maxHCls}`;
  gridEl.innerHTML = tiers.map(t => {
    const colRows = rows.filter(t.filter);
    return `
      <div class="rounded-2xl border border-slate-200/80 bg-[#fbfcfd] p-3.5 space-y-3">
        <div class="flex items-center justify-between px-1">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full" style="background:${t.dot}"></span>
            <span class="text-xs font-semibold text-slate-900">${t.label}</span>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-semibold text-slate-600 tabular-nums">${colRows.length}</span>
        </div>
        <div class="space-y-2.5">
          ${colRows.length ? colRows.map(c => {
            const tier = getCompScoreTier(c.score100);
            const domain = getDomainFromUrl(c.website);
            return `
              <div onclick="openCompetitorDetailModal(${c.id})" class="cursor-pointer rounded-xl border border-slate-200/80 bg-white p-3.5 card-shadow hover:border-slate-300 transition-colors space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    ${renderLogo(c)}
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-slate-900 truncate">${escHomeHtml(c.name)}</div>
                      <div class="text-[11px] text-slate-400 truncate">${escHomeHtml(domain || c.positioning || '—')}</div>
                    </div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full border text-[10px] font-semibold tabular-nums shrink-0 ${tier.badge}">${c.score100}/100</span>
                </div>
                ${c.description ? `<p class="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">${escHomeHtml(c.description)}</p>` : ''}
                <div class="flex flex-wrap items-center gap-1.5 text-[10px]">
                  ${c.country ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">${escHomeHtml(c.country)}</span>` : ''}
                  ${c.pricing ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium truncate max-w-[140px]">${escHomeHtml(c.pricing)}</span>` : ''}
                </div>
              </div>
            `;
          }).join('') : `<div class="rounded-xl border border-dashed border-slate-200 p-4 text-center text-[11px] text-slate-400">No competitors in this tier</div>`}
        </div>
      </div>
    `;
  }).join('');
}

let aeoSeoEntries = [];

function toggleAeoSeoForm(show, editId = null) {
  const panel = document.getElementById('aeo-seo-form-panel');
  if (!panel) return;
  if (!show) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');

  if (editId) {
    const item = aeoSeoEntries.find(e => e.id === editId);
    if (!item) return;
    document.getElementById('aeo-seo-form-title').textContent = 'Edit Query';
    document.getElementById('as-edit-id').value = String(item.id);
    document.getElementById('as-query').value = item.query;
    document.getElementById('as-intent').value = item.intent || 'Commercial';
    document.getElementById('as-aeo-engine').value = item.engine || 'ChatGPT';
    document.getElementById('as-aeo-score').value = String(item.aeoScore);
    document.getElementById('as-seo-score').value = String(item.seoScore);
    document.getElementById('as-seo-pos').value = item.seoPos > 0 ? String(item.seoPos) : '';
    document.getElementById('as-cited').value = item.cited || 'Cited';
  } else {
    document.getElementById('aeo-seo-form-title').textContent = 'Add Query';
    document.getElementById('as-edit-id').value = '';
    document.getElementById('as-query').value = '';
    document.getElementById('as-intent').value = 'Commercial';
    document.getElementById('as-aeo-engine').value = 'ChatGPT';
    document.getElementById('as-aeo-score').value = '';
    document.getElementById('as-seo-score').value = '';
    document.getElementById('as-seo-pos').value = '';
    document.getElementById('as-cited').value = 'Cited';
  }
  document.getElementById('as-query').focus();
}

function saveAeoSeoEntry() {
  const editId = document.getElementById('as-edit-id').value;
  const query = (document.getElementById('as-query').value || '').trim();
  const intent = document.getElementById('as-intent').value || 'Commercial';
  const engine = document.getElementById('as-aeo-engine').value || 'ChatGPT';
  const aeoScore = Math.min(100, Math.max(0, parseFloat(document.getElementById('as-aeo-score').value) || 0));
  const seoScore = Math.min(100, Math.max(0, parseFloat(document.getElementById('as-seo-score').value) || 0));
  const seoPos = Math.max(0, parseInt(document.getElementById('as-seo-pos').value, 10) || 0);
  const cited = document.getElementById('as-cited').value || 'Cited';

  if (!query) {
    document.getElementById('as-query').focus();
    return;
  }

  const data = {
    id: editId ? Number(editId) : Date.now(),
    query,
    intent,
    engine,
    aeoScore,
    seoScore,
    seoPos,
    cited
  };

  if (editId) {
    const idx = aeoSeoEntries.findIndex(e => e.id === Number(editId));
    if (idx !== -1) aeoSeoEntries[idx] = data;
  } else {
    aeoSeoEntries.push(data);
  }

  toggleAeoSeoForm(false);
  renderAeoSeoView();
}

function deleteAeoSeoEntry(id) {
  const entry = aeoSeoEntries.find(e => e.id === id);
  confirmDeleteAction(`Delete query "${entry?.query || 'this query'}"?`, () => {
    aeoSeoEntries = aeoSeoEntries.filter(e => e.id !== id);
    renderAeoSeoView();
  });
}

function drawAeoSeoChart(rows) {
  const card = document.getElementById('aeo-seo-chart-card');
  const canvas = document.getElementById('aeoSeoChart');
  if (!card || !canvas) return;
  if (rows.length === 0) {
    card.classList.add('hidden');
    return;
  }
  card.classList.remove('hidden');

  canvas._asMeta = { rows, hoverIdx: -1 };

  const renderChart = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 680;
    const height = 200;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const padL = 40, padR = 16, padT = 14, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';

    canvas._asMeta.padL = padL;
    canvas._asMeta.padR = padR;
    canvas._asMeta.width = width;
    canvas._asMeta.plotW = plotW;

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 50, 100].forEach(pct => {
      const y = padT + plotH - (pct / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(`${pct}%`, 4, y + 3);
    });
    ctx.setLineDash([]);

    const n = rows.length;
    const groupW = plotW / Math.max(1, n);
    const barW = Math.min(18, Math.max(8, (groupW - 18) / 2));
    const pillR = Math.min(6, barW / 2);

    rows.forEach((r, idx) => {
      const colX = padL + idx * groupW;
      const centerX = colX + groupW / 2;
      const isHovered = idx === hoverIdx;

      if (isHovered) {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
        ctx.beginPath();
        ctx.roundRect(colX + 4, padT, groupW - 8, plotH + 4, 6);
        ctx.fill();
      }

      const aH = (r.aeoScore / 100) * plotH;
      const sH = (r.seoScore / 100) * plotH;

      ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.55 : 1;
      if (aH > 0) {
        ctx.fillStyle = '#7c3aed';
        ctx.beginPath();
        ctx.roundRect(centerX - barW - 2, padT + plotH - aH, barW, aH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      if (sH > 0) {
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(centerX + 2, padT + plotH - sH, barW, sH, [pillR, pillR, pillR, pillR]);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = isHovered ? '#0f172a' : '#64748b';
      ctx.font = `${isHovered ? '600 ' : ''}10px ${uiFont}`;
      ctx.textAlign = 'center';
      const lbl = r.query.length > 14 ? r.query.slice(0, 13) + '…' : r.query;
      ctx.fillText(lbl, centerX, height - 10);
      ctx.textAlign = 'left';
    });
  };

  canvas._asMeta.render = renderChart;
  renderChart(-1);

  if (!canvas._asBound) {
    canvas._asBound = true;
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._asMeta;
      if (!meta || !meta.plotW || meta.rows.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      if (mx < meta.padL || mx > meta.width - meta.padR) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          meta.render(-1);
        }
        hideChartTooltip();
        return;
      }
      const n = meta.rows.length;
      const idx = Math.min(n - 1, Math.max(0, Math.floor((mx - meta.padL) / (meta.plotW / n))));
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        meta.render(idx);
      }
      const r = meta.rows[idx];
      showChartTooltip(
        e.clientX,
        e.clientY,
        `<div class="space-y-1">
          <div class="font-semibold text-slate-900">${r.query}</div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#7c3aed]"></span>AEO (${r.engine})</span><span>${r.aeoScore}% (${r.cited})</span></div>
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-slate-500"><span class="w-2 h-2 rounded-full bg-[#10b981]"></span>SEO</span><span>${r.seoScore}%${r.seoPos > 0 ? ` (#${r.seoPos})` : ''}</span></div>
        </div>`
      );
    });
    canvas.addEventListener('mouseleave', () => {
      const meta = canvas._asMeta;
      if (meta && meta.hoverIdx !== -1) {
        meta.hoverIdx = -1;
        meta.render(-1);
      }
      hideChartTooltip();
    });
  }
}

function renderAeoSeoView() {
  const sortedAeoSeo = [...aeoSeoEntries].sort((a, b) =>
    (Math.max(b.aeoScore || 0, b.seoScore || 0) - Math.max(a.aeoScore || 0, a.seoScore || 0)) ||
    (((b.aeoScore || 0) + (b.seoScore || 0)) - ((a.aeoScore || 0) + (a.seoScore || 0)))
  );
  drawAeoSeoChart(sortedAeoSeo);

  const count = sortedAeoSeo.length;
  document.getElementById('as-sum-count').textContent = String(count);
  const citedCount = sortedAeoSeo.filter(e => e.cited === 'Cited').length;
  document.getElementById('as-sum-cited').textContent = `${citedCount} cited in AI`;

  const avgAeo = count > 0 ? sortedAeoSeo.reduce((a, e) => a + e.aeoScore, 0) / count : 0;
  const avgSeo = count > 0 ? sortedAeoSeo.reduce((a, e) => a + e.seoScore, 0) / count : 0;
  document.getElementById('as-sum-aeo').textContent = `${avgAeo.toFixed(1)}%`;
  document.getElementById('as-sum-seo').textContent = `${avgSeo.toFixed(1)}%`;

  const ranked = sortedAeoSeo.filter(e => e.seoPos > 0);
  const avgRank = ranked.length > 0 ? ranked.reduce((a, e) => a + e.seoPos, 0) / ranked.length : 0;
  document.getElementById('as-sum-rank').textContent = avgRank > 0 ? `Avg. rank: #${avgRank.toFixed(1)}` : 'Avg. rank: —';

  const gap = avgAeo - avgSeo;
  document.getElementById('as-sum-gap').textContent = `${gap > 0 ? '+' : ''}${gap.toFixed(1)}%`;
  document.getElementById('as-sum-gap-sub').textContent =
    count === 0 ? 'Parity' : gap > 0 ? 'AEO leads SEO' : gap < 0 ? 'SEO leads AEO' : 'Parity';

  const emptyEl = document.getElementById('aeo-seo-empty-state');
  const tableWrap = document.getElementById('aeo-seo-table-wrapper');
  const tbody = document.getElementById('aeo-seo-table-body');
  if (count === 0) {
    emptyEl.classList.remove('hidden');
    tableWrap.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  tableWrap.classList.remove('hidden');

  tbody.innerHTML = sortedAeoSeo.map(e => {
    const rowGap = e.aeoScore - e.seoScore;
    const statusCls = e.cited === 'Cited'
      ? 'bg-[#d1fae5] text-[#047857]'
      : e.cited === 'Mentioned'
        ? 'bg-[#fef3c7] text-[#b45309]'
        : 'bg-slate-100 text-slate-600';
    const checked = selectedAeoPromptIds.has(e.id);
    return `
      <tr class="group hover:bg-slate-50/80 transition-colors ${checked ? 'bg-slate-50/90' : ''}">
        <td class="py-3 pl-4 pr-2 w-8">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleAeoPromptRow(${e.id}, this.checked)" class="rounded border-slate-300 accent-slate-900 cursor-pointer" />
        </td>
        <td class="py-3 px-4 font-semibold text-slate-900 cursor-text hover:text-indigo-700" title="Click to edit inline" onclick="startInlineEditAeoPrompt(${e.id}, 'query', this)">${e.query}</td>
        <td class="py-3 px-4">
          <button type="button" title="Click to change intent" onclick="startInlineEditAeoPrompt(${e.id}, 'intent', this)" class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 hover:bg-slate-200/80 text-slate-600 border border-slate-200/70 transition-colors">${e.intent}</button>
        </td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-2">
            <div class="w-16 h-1.5 rounded-full bg-[#ede9fe] overflow-hidden">
              <div class="h-full rounded-full bg-[#7c3aed]" style="width:${e.aeoScore}%"></div>
            </div>
            <span class="tabular-nums font-medium text-slate-800">${e.aeoScore}%</span>
            <span class="text-[10px] text-slate-400">${e.engine}</span>
          </div>
        </td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-2">
            <div class="w-16 h-1.5 rounded-full bg-[#d1fae5] overflow-hidden">
              <div class="h-full rounded-full bg-[#10b981]" style="width:${e.seoScore}%"></div>
            </div>
            <span class="tabular-nums font-medium text-slate-800">${e.seoScore}%</span>
            ${e.seoPos > 0 ? `<span class="text-[10px] text-slate-400">#${e.seoPos}</span>` : ''}
          </div>
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusCls}">${e.cited}</span>
        </td>
        <td class="py-3 px-4 text-right tabular-nums font-semibold ${rowGap >= 0 ? 'text-emerald-600' : 'text-rose-500'}">
          ${rowGap > 0 ? '+' : ''}${rowGap.toFixed(0)}%
        </td>
        <td class="py-3 px-4 text-right">
          ${renderActionMenuHtml(`toggleAeoSeoForm(true, ${e.id})`, `deleteAeoSeoEntry(${e.id})`)}
        </td>
      </tr>
    `;
  }).join('');
  updateAeoBulkBar();
}

const selectedAeoPromptIds = new Set();

function updateAeoBulkBar() {
  const bar = document.getElementById('aeo-bulk-bar');
  const cnt = document.getElementById('aeo-bulk-count');
  const allCb = document.getElementById('aeo-select-all-cb');
  const n = selectedAeoPromptIds.size;
  if (bar) bar.classList.toggle('hidden', n === 0);
  if (cnt) cnt.textContent = `${n} selected`;
  if (allCb) {
    allCb.checked = aeoSeoEntries.length > 0 && n === aeoSeoEntries.length;
  }
}

function toggleAeoPromptRow(id, checked) {
  if (checked) selectedAeoPromptIds.add(id);
  else selectedAeoPromptIds.delete(id);
  updateAeoBulkBar();
}

function toggleAllAeoPrompts(checked) {
  selectedAeoPromptIds.clear();
  if (checked) aeoSeoEntries.forEach(e => selectedAeoPromptIds.add(e.id));
  renderAeoSeoView();
}

function clearAeoSelection() {
  selectedAeoPromptIds.clear();
  renderAeoSeoView();
}

function deleteSelectedAeoPrompts() {
  if (selectedAeoPromptIds.size === 0) return;
  const count = selectedAeoPromptIds.size;
  aeoSeoEntries = aeoSeoEntries.filter(e => !selectedAeoPromptIds.has(e.id));
  selectedAeoPromptIds.clear();
  renderAeoSeoView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  if (typeof showToast === 'function') showToast(`Deleted ${count} prompt${count === 1 ? '' : 's'}`, 'success');
}

function startInlineEditAeoPrompt(id, field, el) {
  if (!el || el.querySelector('input, select')) return;
  const entry = aeoSeoEntries.find(e => e.id === id);
  if (!entry) return;

  if (field === 'intent') {
    const intents = ['Commercial', 'Informational', 'Navigational', 'Transactional'];
    const curIdx = intents.indexOf(entry.intent);
    entry.intent = intents[(curIdx + 1) % intents.length];
    renderAeoSeoView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    if (typeof showToast === 'function') showToast(`Intent updated to ${entry.intent}`, 'info');
    return;
  }

  const prev = entry.query || '';
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.value = prev;
  inp.className = 'w-full h-7 px-2 text-xs font-medium text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900/15';
  inp.onclick = ev => ev.stopPropagation();

  let done = false;
  const commit = save => {
    if (done) return;
    done = true;
    const next = inp.value.trim();
    if (save && next && next !== prev) {
      entry.query = next;
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof showToast === 'function') showToast('Prompt updated', 'success');
    }
    renderAeoSeoView();
  };

  inp.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') { ev.preventDefault(); commit(true); }
    else if (ev.key === 'Escape') { ev.preventDefault(); commit(false); }
  });
  inp.addEventListener('blur', () => commit(true));

  el.textContent = '';
  el.appendChild(inp);
  inp.focus();
  inp.select();
}

const SEARCH_RUNS_STORAGE_KEY = 'modu_search_report_runs_v1';
const AEO_RUNS_STORAGE_KEY = 'modu_aeo_report_runs_v1';

function loadStoredRuns(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredRuns(key, arr) {
  try {
    localStorage.setItem(key, JSON.stringify((arr || []).slice(-30)));
  } catch {}
}

let searchReportRuns = loadStoredRuns(SEARCH_RUNS_STORAGE_KEY);
let aeoReportRuns = loadStoredRuns(AEO_RUNS_STORAGE_KEY);

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function getLatestSearchSnapshot() {
  return searchReportRuns.length > 0 ? searchReportRuns[searchReportRuns.length - 1] : null;
}

function computeDomainReadinessParts(d) {
  if (!d || d.error) return { titleMeta: 0, ssr: 0, bots: 0, llms: 0, schemas: 0, overall: 0 };
  const op = d.onPage || {};
  const titleMeta = (op.titleLength >= 20 && op.titleLength <= 65 ? 50 : op.titleLength > 0 ? 25 : 0) +
                    (op.descriptionLength >= 50 && op.descriptionLength <= 165 ? 50 : op.descriptionLength > 0 ? 25 : 0);
  const ssr = op.isLikelyCSR ? 20 : op.ssrBodyChars >= 1000 ? 100 : op.ssrBodyChars >= 300 ? 75 : 0;
  const botsObj = d.aiBots || {};
  const botEntries = Object.values(botsObj);
  const allowedCnt = botEntries.filter(v => v === 'allowed').length;
  const bots = botEntries.length > 0 ? Math.round((allowedCnt / botEntries.length) * 100) : 100;
  const llms = d.llmsTxt?.present ? (d.llmsFullTxt?.present ? 100 : 75) : 0;
  const schemaCnt = (op.schemas || []).length;
  const schemas = Math.min(100, schemaCnt * 35);
  const overall = Math.round(titleMeta * 0.2 + ssr * 0.25 + bots * 0.25 + llms * 0.15 + schemas * 0.15);
  return { titleMeta, ssr, bots, llms, schemas, overall };
}

function drawMultiLineChart(canvasId, labels, seriesList, opts = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const maxVal = opts.maxVal || 100;
  const suffix = opts.suffix !== undefined ? opts.suffix : '%';
  if (!canvas.dataset.baseHeight) {
    canvas.dataset.baseHeight = String(Number(canvas.getAttribute('height')) || 210);
  }
  const baseHeight = Number(canvas.dataset.baseHeight) || 210;
  canvas._lineMeta = { labels, seriesList, maxVal, suffix, hoverIdx: -1 };

  const renderLines = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width || 520));
    const height = baseHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const padL = maxVal >= 1000 ? 46 : 36, padR = 24, padT = 16, padB = 28;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';
    canvas._lineMeta.padL = padL;
    canvas._lineMeta.plotW = plotW;

    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 0.5, 1].forEach(frac => {
      const y = padT + plotH - frac * plotH;
      const v = Math.round(maxVal * frac);
      const lbl = v >= 1000 && !suffix ? `${Math.round(v / 1000)}k` : `${v}${suffix}`;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(lbl, 4, y + 3);
    });
    ctx.setLineDash([]);

    const n = Math.max(1, labels.length);
    const getX = i => (n === 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW);
    const getY = v => padT + plotH - (Math.min(maxVal, Math.max(0, v)) / maxVal) * plotH;

    if (hoverIdx >= 0 && hoverIdx < n) {
      const hx = getX(hoverIdx);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hx, padT);
      ctx.lineTo(hx, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const traceSmoothPath = pts => {
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else {
          const prev = pts[i - 1];
          const cx = (prev.x + p.x) / 2;
          ctx.bezierCurveTo(cx, prev.y, cx, p.y, p.x, p.y);
        }
      });
    };

    seriesList.forEach((s, sIdx) => {
      const pts = (s.values || []).map((v, i) => ({ x: getX(i), y: getY(v), v }));
      if (pts.length === 0) return;

      if (sIdx === 0 && pts.length > 1) {
        ctx.save();
        traceSmoothPath(pts);
        ctx.lineTo(pts[pts.length - 1].x, padT + plotH);
        ctx.lineTo(pts[0].x, padT + plotH);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
        grad.addColorStop(0, s.color);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = s.color;
      ctx.lineWidth = sIdx === 0 ? 2.8 : 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      traceSmoothPath(pts);
      ctx.stroke();

      pts.forEach((p, i) => {
        if (i === hoverIdx) {
          ctx.save();
          ctx.globalAlpha = 0.18;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = i === hoverIdx ? '#ffffff' : s.color;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === hoverIdx ? 4.5 : 2.8, 0, Math.PI * 2);
        ctx.fill();
        if (i === hoverIdx) ctx.stroke();
      });
    });

    ctx.fillStyle = '#64748b';
    ctx.font = `10px ${uiFont}`;
    ctx.textAlign = 'center';
    labels.forEach((lbl, i) => {
      const short = String(lbl).length > 12 ? String(lbl).slice(0, 11) + '…' : String(lbl);
      ctx.fillText(short, getX(i), height - 8);
    });
    ctx.textAlign = 'left';
  };

  canvas._activeChartKind = 'line';
  canvas._renderLines = renderLines;
  renderLines(-1);

  if (!canvas._hasLineHover) {
    canvas._hasLineHover = true;
    canvas.addEventListener('mousemove', e => {
      if (canvas._activeChartKind !== 'line') return;
      const meta = canvas._lineMeta;
      if (!meta || !meta.labels?.length) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const n = meta.labels.length;
      let idx = 0;
      if (n > 1) {
        const rel = Math.max(0, Math.min(1, (x - meta.padL) / Math.max(1, meta.plotW)));
        idx = Math.round(rel * (n - 1));
      }
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        canvas._renderLines?.(idx);
      }
      let html = `<div class="font-semibold text-slate-900 mb-1">${meta.labels[idx]}</div>`;
      meta.seriesList.forEach(s => {
        const v = s.values?.[idx] ?? 0;
        html += `<div class="flex items-center justify-between gap-4"><span style="color:${s.color}">${s.label}</span><span class="tabular-nums font-medium">${Math.round(v).toLocaleString()}${meta.suffix}</span></div>`;
      });
      showChartTooltip(e.clientX, e.clientY, html);
    });
    canvas.addEventListener('mouseleave', () => {
      if (canvas._activeChartKind !== 'line') return;
      if (canvas._lineMeta && canvas._lineMeta.hoverIdx !== -1) {
        canvas._lineMeta.hoverIdx = -1;
        canvas._renderLines?.(-1);
      }
      hideChartTooltip();
    });
  }
}

function syncCompetitorDomainsAcrossApps(domains, source = 'SEO/AEO') {
  const cleanList = Array.from(new Set(
    (domains || []).map(d => getDomainFromUrl(d)).filter(Boolean)
  ));
  if (cleanList.length === 0) return [];

  let added = false;
  cleanList.forEach(dom => {
    const exists = (competitorsList || []).some(c => {
      const wDom = getDomainFromUrl(c.website);
      return wDom && wDom.toLowerCase() === dom.toLowerCase();
    });
    if (!exists) {
      const label = dom.split('.')[0] || dom;
      const prettyName = label.charAt(0).toUpperCase() + label.slice(1);
      competitorsList.push({
        id: Date.now() + Math.floor(Math.random() * 10000),
        name: prettyName,
        website: `https://${dom}`,
        positioning: '',
        pricing: '',
        channels: [],
        strengths: [],
        weaknesses: [],
        notes: `Synced from ${source}`
      });
      added = true;
    }
  });

  if (added) {
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    if (!document.getElementById('view-competitors')?.classList.contains('hidden') && typeof renderCompetitorsView === 'function') {
      renderCompetitorsView();
    }
  }
  renderAuditCompetitorChips();
  renderAeoCompetitorChips();
  return cleanList;
}

function onCompetitorDomainsInputChange(source, rawValue) {
  const list = String(rawValue || '').split(',').map(s => s.trim()).filter(Boolean);
  const synced = syncCompetitorDomainsAcrossApps(list, source === 'aeo' ? 'AEO' : 'SEO');
  if (source === 'seo') {
    const aeoEl = document.getElementById('aeo-live-competitors');
    if (aeoEl && synced.length > 0) aeoEl.value = synced.join(', ');
  } else if (source === 'aeo') {
    const seoEl = document.getElementById('audit-competitor-domains');
    if (seoEl && synced.length > 0) seoEl.value = synced.join(', ');
  }
  renderAuditCompetitorChips();
  renderAeoCompetitorChips();
}

function renderAuditCompetitorChips() {
  const wrap = document.getElementById('audit-competitor-chips');
  if (!wrap) return;
  const comps = (competitorsList || [])
    .map(c => ({ name: c.name, domain: getDomainFromUrl(c.website) }))
    .filter(c => c.domain);

  if (comps.length === 0) {
    wrap.innerHTML = `<span class="text-[11px] text-slate-400">Add websites in Competitor Analysis or type domains above to sync.</span>`;
    return;
  }

  const inputEl = document.getElementById('audit-competitor-domains');
  const currentSet = new Set((inputEl?.value || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean));
  wrap.innerHTML = comps.map(c => {
    const active = currentSet.has(c.domain.toLowerCase());
    return `<button type="button" onclick="toggleAuditCompetitorChip('${c.domain}')" class="px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${c.name} (${c.domain})</button>`;
  }).join('') + `<button type="button" onclick="loadAllAuditCompetitors()" class="px-2 py-0.5 rounded-full text-[11px] font-medium text-slate-500 hover:text-slate-900 underline underline-offset-2">Use all</button>`;
}

function toggleAuditCompetitorChip(domain) {
  const inputEl = document.getElementById('audit-competitor-domains');
  if (!inputEl) return;
  const list = inputEl.value.split(',').map(s => s.trim()).filter(Boolean);
  const idx = list.findIndex(d => d.toLowerCase() === domain.toLowerCase());
  if (idx !== -1) list.splice(idx, 1);
  else list.push(domain);
  inputEl.value = list.join(', ');
  renderAuditCompetitorChips();
}

function loadAllAuditCompetitors() {
  const inputEl = document.getElementById('audit-competitor-domains');
  if (!inputEl) return;
  const domains = (competitorsList || []).map(c => getDomainFromUrl(c.website)).filter(Boolean);
  inputEl.value = Array.from(new Set(domains)).slice(0, 5).join(', ');
  renderAuditCompetitorChips();
}

function prefillAuditCompetitors() {
  const compEl = document.getElementById('audit-competitor-domains');
  if (compEl && !compEl.value.trim() && Array.isArray(competitorsList) && competitorsList.length > 0) {
    const domains = competitorsList.map(c => getDomainFromUrl(c.website)).filter(Boolean);
    if (domains.length > 0) compEl.value = Array.from(new Set(domains)).slice(0, 4).join(', ');
  }
  const primEl = document.getElementById('audit-primary-domain');
  const latest = getLatestSearchSnapshot();
  if (primEl && !primEl.value.trim() && latest?.primaryDomain) {
    primEl.value = latest.primaryDomain;
  }
  renderAuditCompetitorChips();
}

function renderAeoCompetitorChips() {
  const wrap = document.getElementById('aeo-competitor-chips');
  if (!wrap) return;
  const comps = (competitorsList || [])
    .map(c => ({ name: c.name, domain: getDomainFromUrl(c.website) }))
    .filter(c => c.domain);

  if (comps.length === 0) {
    wrap.innerHTML = `<span class="text-[11px] text-slate-400">Add websites in Competitor Analysis or type domains above to sync.</span>`;
    return;
  }

  const inputEl = document.getElementById('aeo-live-competitors');
  const currentSet = new Set((inputEl?.value || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean));
  wrap.innerHTML = comps.map(c => {
    const active = currentSet.has(c.domain.toLowerCase());
    return `<button type="button" onclick="toggleAeoCompetitorChip('${c.domain}')" class="px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${c.name} (${c.domain})</button>`;
  }).join('') + `<button type="button" onclick="loadAllAeoCompetitors()" class="px-2 py-0.5 rounded-full text-[11px] font-medium text-slate-500 hover:text-slate-900 underline underline-offset-2">Use all</button>`;
}

function toggleAeoCompetitorChip(domain) {
  const inputEl = document.getElementById('aeo-live-competitors');
  if (!inputEl) return;
  const list = inputEl.value.split(',').map(s => s.trim()).filter(Boolean);
  const idx = list.findIndex(d => d.toLowerCase() === domain.toLowerCase());
  if (idx !== -1) list.splice(idx, 1);
  else list.push(domain);
  inputEl.value = list.join(', ');
  renderAeoCompetitorChips();
}

function loadAllAeoCompetitors() {
  const inputEl = document.getElementById('aeo-live-competitors');
  if (!inputEl) return;
  const domains = (competitorsList || []).map(c => getDomainFromUrl(c.website)).filter(Boolean);
  inputEl.value = Array.from(new Set(domains)).slice(0, 5).join(', ');
  renderAeoCompetitorChips();
}

function prefillAeoCompetitors() {
  const compEl = document.getElementById('aeo-live-competitors');
  if (compEl && !compEl.value.trim() && Array.isArray(competitorsList) && competitorsList.length > 0) {
    const domains = competitorsList.map(c => getDomainFromUrl(c.website)).filter(Boolean);
    if (domains.length > 0) compEl.value = Array.from(new Set(domains)).slice(0, 4).join(', ');
  }
  renderAeoCompetitorChips();
}

function updateAuditDailyBadge(snapshot) {
  const badge = document.getElementById('audit-daily-badge');
  if (!badge) return;
  const today = getTodayDateKey();
  if (snapshot && snapshot.dateKey === today) {
    badge.textContent = 'Synced today · 1×/day cache';
    badge.className = 'px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80';
  } else {
    badge.textContent = 'Auto-sync: 1×/day';
    badge.className = 'px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200/70';
  }
}

async function runTechnicalSeoAudit(opts = {}) {
  const force = Boolean(opts.force);
  const primaryEl = document.getElementById('audit-primary-domain');
  const compEl = document.getElementById('audit-competitor-domains');
  const kwEl = document.getElementById('audit-keyword');
  const psiEl = document.getElementById('audit-include-psi');
  const statusEl = document.getElementById('audit-status-text');
  const btn = document.getElementById('audit-run-btn');

  const primaryDomain = (primaryEl?.value || '').trim();
  if (!primaryDomain) {
    if (!opts.autoDaily) primaryEl?.focus();
    if (statusEl && !opts.autoDaily) statusEl.textContent = 'Enter a primary domain first.';
    return;
  }

  const competitorDomains = (compEl?.value || '').split(',').map(s => s.trim()).filter(Boolean);
  syncCompetitorDomainsAcrossApps(competitorDomains, 'SEO');
  const keyword = (kwEl?.value || '').trim();
  const today = getTodayDateKey();

  // 1x/day cache check
  if (!force) {
    const cachedToday = [...searchReportRuns].reverse().find(r =>
      r.dateKey === today &&
      String(r.primaryDomain || '').toLowerCase() === primaryDomain.toLowerCase() &&
      String(r.keyword || '') === keyword
    );
    if (cachedToday) {
      renderSeoAuditResults(cachedToday);
      updateAuditDailyBadge(cachedToday);
      if (statusEl) statusEl.textContent = 'Loaded today’s cached audit (fetches 1×/day). Click Force Refresh to re-crawl.';
      return;
    }
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Auditing...';
  }
  if (statusEl) statusEl.textContent = 'Crawling primary domain & competitors...';
  document.getElementById('audit-loading-skeleton')?.classList.remove('hidden');

  try {
    const resp = await fetch('/api/seo-audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primaryDomain,
        competitorDomains,
        keyword,
        runPageSpeed: Boolean(psiEl?.checked)
      })
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      if (statusEl) statusEl.textContent = data.error || 'Audit failed';
      if (typeof showToast === 'function') showToast(data.error || 'SEO audit failed', 'error');
      return;
    }

    const snapshot = {
      dateKey: today,
      created_at: data.created_at,
      primaryDomain,
      keyword,
      seo_comparison: data.seo_comparison || [],
      missing_schemas: data.missing_schemas || [],
      content_gaps: data.content_gaps || [],
      keyword_suggestions: data.keyword_suggestions || [],
      serp_results: data.serp_results || []
    };

    // Keep one snapshot per day (replace today's entry for same primaryDomain)
    searchReportRuns = searchReportRuns.filter(r => !(r.dateKey === today && String(r.primaryDomain || '').toLowerCase() === primaryDomain.toLowerCase()));
    searchReportRuns.push(snapshot);
    saveStoredRuns(SEARCH_RUNS_STORAGE_KEY, searchReportRuns);

    renderSeoAuditResults(snapshot);
    updateAuditDailyBadge(snapshot);
    if (statusEl) statusEl.textContent = `Synced ${snapshot.seo_comparison.length} domain(s) · cached for today`;
    if (typeof showToast === 'function') showToast(`SEO audit complete (${snapshot.seo_comparison.length} domains)`, 'success');
  } catch (err) {
    if (statusEl) statusEl.textContent = err?.message || 'Network error';
    if (typeof showToast === 'function') showToast(err?.message || 'SEO audit failed', 'error');
  } finally {
    document.getElementById('audit-loading-skeleton')?.classList.add('hidden');
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<span>Run Live Audit</span>';
    }
  }
}

function renderSeoAuditResults(snapshot) {
  const wrap = document.getElementById('audit-results-container');
  if (!wrap || !snapshot) return;
  wrap.classList.remove('hidden');
  updateAuditDailyBadge(snapshot);

  const timeEl = document.getElementById('audit-snapshot-time');
  if (timeEl && snapshot.created_at) {
    timeEl.textContent = `Snapshot: ${new Date(snapshot.created_at).toLocaleString()}`;
  }

  const palette = ['#0f172a', '#7c3aed', '#10b981', '#0ea5e9', '#f59e0b', '#f43f5e'];
  const domains = snapshot.seo_comparison || [];
  const primaryDom = domains[0] || null;
  if (primaryDom && !primaryDom.error) {
    const pParts = computeDomainReadinessParts(primaryDom);
    const pOp = primaryDom.onPage || {};
    const kScore = document.getElementById('seo-kpi-score');
    const kSsr = document.getElementById('seo-kpi-ssr');
    const kSsrSub = document.getElementById('seo-kpi-ssr-sub');
    const kBots = document.getElementById('seo-kpi-bots');
    const kSm = document.getElementById('seo-kpi-sitemap');
    if (kScore) kScore.textContent = `${pParts.overall}/100`;
    if (kSsr) kSsr.textContent = pOp.isLikelyCSR ? 'CSR' : `${(pOp.ssrBodyWords || 0).toLocaleString()}w`;
    if (kSsrSub) kSsrSub.textContent = `${(pOp.ssrBodyChars || 0).toLocaleString()} chars`;
    const botsVals = Object.values(primaryDom.aiBots || {});
    const allowedBots = botsVals.filter(v => v === 'allowed').length;
    if (kBots) kBots.textContent = botsVals.length > 0 ? `${allowedBots}/${botsVals.length}` : '7/7';
    if (kSm) kSm.textContent = primaryDom.sitemap?.present ? primaryDom.sitemap.locCount.toLocaleString() : '0';
  }

  const rankBody = document.getElementById('seo-ranking-tbody');
  if (rankBody) {
    const sortedForRank = [...domains].sort((a, b) => computeDomainReadinessParts(b).overall - computeDomainReadinessParts(a).overall);
    rankBody.innerHTML = sortedForRank.map((d, i) => {
      const isPrimary = d.domain === domains[0]?.domain;
      const parts = computeDomainReadinessParts(d);
      const fav = getLogoUrl(`https://${d.domain}`);
      return `
        <tr class="hover:bg-slate-50/70">
          <td class="py-2.5 pr-2 tabular-nums text-slate-400 font-medium">${i + 1}</td>
          <td class="py-2.5 px-2">
            <div class="flex items-center gap-2 min-w-0">
              ${fav ? `<img src="${fav}" alt="" class="w-4 h-4 rounded-xs object-contain shrink-0" onerror="this.style.display='none'" />` : ''}
              <span class="font-semibold text-slate-900 truncate">${d.domain}</span>
              ${isPrimary ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[9px] font-medium shrink-0">You</span>` : ''}
            </div>
          </td>
          <td class="py-2.5 px-2 text-right tabular-nums text-slate-600">${d.onPage?.isLikelyCSR ? 'CSR' : `${(d.onPage?.ssrBodyWords || 0).toLocaleString()}w`}</td>
          <td class="py-2.5 pl-2 text-right tabular-nums font-bold text-slate-900">${parts.overall}/100</td>
        </tr>
      `;
    }).join('');
  }

  // 1. Competitor Readiness Comparison Line Graph
  const compareSeries = domains.map((d, idx) => {
    const p = computeDomainReadinessParts(d);
    return {
      label: d.domain,
      color: palette[idx % palette.length],
      values: [p.titleMeta, p.ssr, p.bots, p.llms, p.schemas, p.overall]
    };
  });
  const cmpLegendEl = document.getElementById('audit-compare-legend');
  if (cmpLegendEl) {
    cmpLegendEl.innerHTML = compareSeries.map(s => `<span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full" style="background:${s.color}"></span>${s.label}</span>`).join('');
  }
  drawMultiLineChart('auditCompareCanvas', ['Title/Meta', 'SSR', 'AI Bots', 'llms.txt', 'Schemas', 'Overall'], compareSeries, { maxVal: 100, suffix: '' });

  // 2. Daily Trend Line Graph across searchReportRuns
  const domainNames = domains.map(d => d.domain);
  const runsForTrend = searchReportRuns.slice(-14);
  const trendLabels = runsForTrend.map(r => (r.dateKey || (r.created_at || '').slice(0, 10)).slice(5));
  const trendSeries = domainNames.map((dom, idx) => ({
    label: dom,
    color: palette[idx % palette.length],
    values: runsForTrend.map(r => {
      const found = (r.seo_comparison || []).find(x => x.domain === dom);
      return found ? computeDomainReadinessParts(found).overall : 0;
    })
  }));
  const trLegendEl = document.getElementById('audit-trend-legend');
  if (trLegendEl) {
    trLegendEl.innerHTML = trendSeries.map(s => `<span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full" style="background:${s.color}"></span>${s.label}</span>`).join('');
  }
  drawMultiLineChart('auditTrendCanvas', trendLabels.length ? trendLabels : ['Today'], trendSeries, { maxVal: 100, suffix: '' });

  // 3. Domain Comparison Table (sorted highest readiness first, keeping Primary highlighted)
  const tbody = document.getElementById('audit-domains-tbody');
  if (tbody) {
    const sortedDomains = [...domains].sort((a, b) => computeDomainReadinessParts(b).overall - computeDomainReadinessParts(a).overall);
    tbody.innerHTML = sortedDomains.map(d => {
      if (d.error) {
        return `<tr><td class="py-3 px-4 font-semibold text-slate-900">${d.domain}</td><td colspan="7" class="py-3 px-4 text-rose-600">${d.error}</td></tr>`;
      }
      const isPrimary = d.domain === domains[0]?.domain;
      const op = d.onPage || {};
      const parts = computeDomainReadinessParts(d);
      const titleOk = op.titleLength >= 20 && op.titleLength <= 65;
      const ssrBadge = op.isLikelyCSR
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-100 text-rose-700">CSR (&lt;300 chars)</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">SSR (${op.ssrBodyChars.toLocaleString()} chars)</span>`;

      const llmsBadge = d.llmsTxt?.present
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">llms.txt ✓</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500">Missing</span>`;
      const llmsFull = d.llmsFullTxt?.present ? `<div class="text-[10px] text-emerald-600 mt-0.5">llms-full.txt ✓</div>` : '';

      const bots = d.aiBots || {};
      const blocked = Object.entries(bots).filter(([, st]) => st === 'disallowed').map(([b]) => b);
      const botsHtml = blocked.length === 0
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">All 7 AI bots allowed</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-100 text-rose-700">Blocked: ${blocked.join(', ')}</span>`;

      const psiHtml = d.pageSpeed
        ? `<div class="tabular-nums font-medium text-slate-800">SEO ${d.pageSpeed.seoScore ?? '—'} · Perf ${d.pageSpeed.perfScore ?? '—'}</div><div class="text-[10px] text-slate-400">LCP ${d.pageSpeed.lcp || '—'} · CLS ${d.pageSpeed.cls || '—'}</div>`
        : `<div class="text-[10px] text-slate-400">${d.wayback?.available ? `Wayback: ${d.wayback.timestamp.slice(0, 8)}` : 'No PSI / Wayback'}</div>`;

      return `
        <tr class="hover:bg-slate-50/70 align-top">
          <td class="py-3 px-4">
            <div class="font-semibold text-slate-900">${d.domain}${isPrimary ? ' <span class="ml-1 px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px]">Primary</span>' : ''}</div>
            <div class="text-[10px] text-slate-400 mt-0.5">HTTP ${op.status || '—'} · ${op.missingAltImages || 0}/${op.totalImages || 0} missing alt</div>
          </td>
          <td class="py-3 px-4 tabular-nums">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${parts.overall >= 75 ? 'bg-emerald-100 text-emerald-800' : parts.overall >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}">${parts.overall}/100</span>
          </td>
          <td class="py-3 px-4 max-w-[200px]">
            <div class="font-medium text-slate-800 truncate" title="${(op.title || '').replace(/"/g, '&quot;')}">${op.title || '—'}</div>
            <div class="text-[10px] ${titleOk ? 'text-emerald-600' : 'text-amber-600'}">Title: ${op.titleLength || 0} · Meta: ${op.descriptionLength || 0}</div>
          </td>
          <td class="py-3 px-4">${ssrBadge}<div class="text-[10px] text-slate-400 mt-0.5">${op.ssrBodyWords || 0} words</div></td>
          <td class="py-3 px-4">${llmsBadge}${llmsFull}</td>
          <td class="py-3 px-4 tabular-nums text-slate-700">${d.sitemap?.present ? `${d.sitemap.locCount.toLocaleString()} URLs` : 'Missing'}</td>
          <td class="py-3 px-4">${botsHtml}</td>
          <td class="py-3 px-4">${psiHtml}</td>
        </tr>
      `;
    }).join('');
  }

  // 4. Schema.org Matrix Table + Missing Types
  const schemasEl = document.getElementById('audit-schemas-body');
  if (schemasEl) {
    const missing = snapshot.missing_schemas || [];
    const allSchemaTypes = Array.from(new Set(domains.flatMap(d => d.onPage?.schemas || [])));
    const matrixHtml = allSchemaTypes.length > 0
      ? `<table class="w-full text-left border-collapse text-[11px]">
           <thead><tr class="border-b border-slate-200 text-slate-500"><th class="py-1.5 pr-3 font-medium">Domain</th>${allSchemaTypes.map(t => `<th class="py-1.5 px-2 font-medium text-center">${t}</th>`).join('')}</tr></thead>
           <tbody class="divide-y divide-slate-100">
             ${domains.map(d => `
               <tr>
                 <td class="py-2 pr-3 font-semibold text-slate-800 whitespace-nowrap">${d.domain}</td>
                 ${allSchemaTypes.map(t => {
                   const has = (d.onPage?.schemas || []).includes(t);
                   return `<td class="py-2 px-2 text-center">${has ? '<span class="text-emerald-600 font-bold">✓</span>' : '<span class="text-slate-300">—</span>'}</td>`;
                 }).join('')}
               </tr>
             `).join('')}
           </tbody>
         </table>`
      : `<p class="text-slate-400">No JSON-LD schemas detected yet.</p>`;

    const missingHtml = missing.length > 0
      ? `<div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-900">
           <div class="font-semibold text-[11px] mb-1">Missing on primary domain (used by competitors):</div>
           <div class="flex flex-wrap gap-1">${missing.map(m => `<span class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[10px] font-medium">${m.schema} (${m.usedBy.join(', ')})</span>`).join('')}</div>
         </div>`
      : `<div class="text-[11px] text-emerald-700">No missing Schema.org types vs. audited competitors.</div>`;
    schemasEl.innerHTML = missingHtml + matrixHtml;
  }

  const gapsEl = document.getElementById('audit-gaps-body');
  if (gapsEl) {
    const gaps = snapshot.content_gaps || [];
    gapsEl.innerHTML = gaps.length > 0
      ? gaps.slice(0, 10).map(g => `
          <div class="flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-0">
            <div class="min-w-0">
              <span class="font-semibold text-slate-800">${g.keyword}</span>
              ${g.exampleHeading ? `<span class="text-[10px] text-slate-400 ml-1.5 truncate">e.g. "${g.exampleHeading}"</span>` : ''}
            </div>
            <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] tabular-nums shrink-0">${g.frequency}×</span>
          </div>
        `).join('')
      : `<p class="text-slate-400">Add competitor domains to calculate H2/H3 content gaps.</p>`;
  }

  const sugEl = document.getElementById('audit-suggest-body');
  if (sugEl) {
    const sugs = snapshot.keyword_suggestions || [];
    sugEl.innerHTML = sugs.length > 0
      ? sugs.map(s => `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70 text-[11px]">${s}</span>`).join('')
      : `<p class="text-slate-400">Enter a keyword above to fetch Google Autocomplete prompts.</p>`;
  }

  const serpEl = document.getElementById('audit-serp-body');
  if (serpEl) {
    const serp = snapshot.serp_results || [];
    serpEl.innerHTML = serp.length > 0
      ? serp.map(r => `
          <div class="p-2 rounded-lg border border-slate-100 hover:bg-slate-50">
            <div class="flex items-center justify-between gap-2">
              <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="font-semibold text-slate-900 hover:underline truncate">#${r.rank} ${r.title}</a>
              <span class="text-[10px] text-slate-400 shrink-0">${r.domain}</span>
            </div>
            ${r.snippet ? `<p class="text-[11px] text-slate-500 mt-0.5 line-clamp-2">${r.snippet}</p>` : ''}
          </div>
        `).join('')
      : `<p class="text-slate-400">Enter a keyword above to fetch DuckDuckGo Top 10 organic results.</p>`;
  }
}

let aeoRecommendations = [];

function syncAeoRecommendationsFromData() {
  const existingTitles = new Set(aeoRecommendations.map(r => r.title));
  const latestSeo = getLatestSearchSnapshot();
  (latestSeo?.missing_schemas || []).forEach(m => {
    const title = `Add ${m.schema} JSON-LD schema`;
    if (!existingTitles.has(title)) {
      existingTitles.add(title);
      aeoRecommendations.push({
        id: `rec_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        type: 'TECHNICAL / SCHEMA',
        title,
        detail: `Used by ${m.usedBy.join(', ')}`,
        priority: 'High',
        status: 'new'
      });
    }
  });
  (latestSeo?.content_gaps || []).slice(0, 4).forEach(g => {
    const title = `Create content covering "${g.keyword}"`;
    if (!existingTitles.has(title)) {
      existingTitles.add(title);
      aeoRecommendations.push({
        id: `rec_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        type: 'NET NEW CONTENT',
        title,
        detail: g.exampleHeading ? `Competitor heading: "${g.exampleHeading}"` : `Found ${g.frequency}× on competitor pages`,
        priority: g.frequency >= 3 ? 'High' : 'Medium',
        status: 'new'
      });
    }
  });
  (aeoSeoEntries || []).filter(e => e.cited === 'Not Cited').slice(0, 4).forEach(e => {
    const title = `Optimize answer visibility for "${e.query}"`;
    if (!existingTitles.has(title)) {
      existingTitles.add(title);
      aeoRecommendations.push({
        id: `rec_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        type: 'AEO CITATION GAP',
        title,
        detail: `Currently Not Cited on ${e.engine || 'AI engines'}`,
        priority: 'High',
        status: 'new'
      });
    }
  });
}

function renderAeoDashboard() {
  const latestRun = aeoReportRuns.length > 0 ? aeoReportRuns[aeoReportRuns.length - 1] : null;
  const entries = aeoSeoEntries || [];
  const avgAeo = entries.length > 0 ? entries.reduce((a, e) => a + (e.aeoScore || 0), 0) / entries.length : 0;

  const sovList = latestRun?.share_of_voice || [];
  const primarySov = sovList.find(s => s.isPrimary) || sovList[0];
  const visPct = primarySov ? primarySov.shareOfVoicePct : Math.round(avgAeo * 10) / 10;

  const totalMentions = latestRun
    ? (latestRun.aeo_results || []).filter(r => r.primaryMentioned).length
    : entries.filter(e => e.cited === 'Cited' || e.cited === 'Mentioned').length;

  const citSum = latestRun?.citations_summary || { own: 0, competitor: 0, third_party: 0 };
  const totalPagesCited = citSum.own + citSum.competitor + citSum.third_party;
  const myPagesCited = latestRun ? citSum.own : entries.filter(e => e.cited === 'Cited').length;

  const ranks = (latestRun?.aeo_results || []).map(r => r.primaryRank).filter(Boolean);
  const avgPos = ranks.length > 0 ? (ranks.reduce((a, b) => a + b, 0) / ranks.length).toFixed(1) : '—';

  const kVis = document.getElementById('aeo-kpi-visibility');
  const kMen = document.getElementById('aeo-kpi-mentions');
  const kTot = document.getElementById('aeo-kpi-total-cited');
  const kMy = document.getElementById('aeo-kpi-my-cited');
  const kPos = document.getElementById('aeo-kpi-pos');
  const kHead = document.getElementById('aeo-score-headline');
  if (kVis) kVis.textContent = `${visPct}%`;
  if (kMen) kMen.textContent = String(totalMentions);
  if (kTot) kTot.textContent = String(totalPagesCited);
  if (kMy) kMy.textContent = String(myPagesCited);
  if (kPos) kPos.textContent = avgPos === '—' ? '—' : `#${avgPos}`;
  if (kHead) kHead.textContent = `${visPct}%`;

  const palette = ['#6366f1', '#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#f43f5e'];
  const runs = aeoReportRuns.slice(-14);
  const labels = runs.length > 0
    ? runs.map(r => (r.dateKey || (r.created_at || '').slice(0, 10)).slice(5))
    : ['Today'];

  // Primary AI Visibility line graph
  const primarySeriesValues = runs.length > 0
    ? runs.map(r => {
        const p = (r.share_of_voice || []).find(s => s.isPrimary) || r.share_of_voice?.[0];
        return p ? p.shareOfVoicePct : 0;
      })
    : [visPct];
  drawMultiLineChart('aeoTrendCanvas', labels, [{ label: primarySov?.label || 'Your Brand', color: '#6366f1', values: primarySeriesValues }], { maxVal: 100, suffix: '%' });

  // Build unified ranking list from latestRun + competitorsList
  const rankingMap = new Map();
  if (primarySov) {
    rankingMap.set(primarySov.label.toLowerCase(), {
      label: primarySov.label,
      domain: primarySov.domain,
      isPrimary: true,
      mentions: primarySov.mentionedCount || totalMentions,
      sov: primarySov.shareOfVoicePct
    });
  } else {
    rankingMap.set('your brand', {
      label: (document.getElementById('aeo-live-brand')?.value || '').trim() || 'Your Brand',
      domain: (document.getElementById('aeo-live-domain')?.value || '').trim(),
      isPrimary: true,
      mentions: totalMentions,
      sov: visPct
    });
  }
  sovList.forEach(s => {
    const key = s.label.toLowerCase();
    if (!rankingMap.has(key)) {
      rankingMap.set(key, { label: s.label, domain: s.domain, isPrimary: Boolean(s.isPrimary), mentions: s.mentionedCount || 0, sov: s.shareOfVoicePct });
    }
  });
  (competitorsList || []).forEach(c => {
    const dom = getDomainFromUrl(c.website);
    const key = (dom || c.name || '').toLowerCase();
    if (key && !rankingMap.has(key) && !rankingMap.has(c.name.toLowerCase())) {
      rankingMap.set(key, { label: c.name, domain: dom, isPrimary: false, mentions: 0, sov: 0 });
    }
  });

  const sortedRanking = Array.from(rankingMap.values()).sort((a, b) => (b.sov - a.sov) || (b.mentions - a.mentions));
  const rankTbody = document.getElementById('aeo-ranking-tbody');
  if (rankTbody) {
    rankTbody.innerHTML = sortedRanking.slice(0, 8).map((r, idx) => {
      const fav = r.domain ? getLogoUrl(`https://${r.domain}`) : '';
      return `
        <tr class="hover:bg-slate-50/70">
          <td class="py-2.5 pr-2 tabular-nums text-slate-400 font-medium">${idx + 1}</td>
          <td class="py-2.5 px-2">
            <div class="flex items-center gap-2 min-w-0">
              ${fav ? `<img src="${fav}" alt="" class="w-4 h-4 rounded-xs object-contain shrink-0" onerror="this.style.display='none'" />` : ''}
              <span class="font-semibold text-slate-900 truncate">${r.label}</span>
              ${r.isPrimary ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[9px] font-medium shrink-0">You</span>` : ''}
            </div>
          </td>
          <td class="py-2.5 px-2 text-right tabular-nums text-slate-600">${r.mentions}</td>
          <td class="py-2.5 pl-2 text-right tabular-nums font-bold text-slate-900">${r.sov}%</td>
        </tr>
      `;
    }).join('');
  }

  // Share of Voice segmented bar + list
  const sovHead = document.getElementById('aeo-sov-headline');
  if (sovHead) sovHead.textContent = `${visPct}%`;
  const sovBarEl = document.getElementById('aeo-sov-bar');
  const sovListEl = document.getElementById('aeo-sov-list');
  const totalSovSum = Math.max(1, sortedRanking.reduce((a, r) => a + (r.sov || 0), 0));
  if (sovBarEl) {
    const activeSegs = sortedRanking.filter(r => r.sov > 0);
    sovBarEl.innerHTML = activeSegs.length > 0
      ? activeSegs.map((r, i) => `<div class="h-full rounded-sm" style="width:${(r.sov / totalSovSum) * 100}%; background:${palette[i % palette.length]}" title="${r.label}: ${r.sov}%"></div>`).join('')
      : `<div class="h-full w-full bg-slate-200 rounded-sm"></div>`;
  }
  if (sovListEl) {
    sovListEl.innerHTML = sortedRanking.slice(0, 6).map((r, i) => `
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${palette[i % palette.length]}"></span>
          <span class="font-medium text-slate-800 truncate">${r.label}</span>
        </div>
        <span class="tabular-nums font-semibold text-slate-900">${r.sov}%</span>
      </div>
    `).join('');
  }

  // Competitor Visibility multi-line graph
  const legendEl = document.getElementById('aeo-trend-legend');
  const compSeries = sortedRanking.slice(0, 6).map((ent, idx) => ({
    label: ent.label,
    color: palette[idx % palette.length],
    values: runs.length > 0
      ? runs.map(r => {
          const f = (r.share_of_voice || []).find(s => s.label.toLowerCase() === ent.label.toLowerCase());
          return f ? f.shareOfVoicePct : 0;
        })
      : [ent.sov]
  }));
  if (legendEl) {
    legendEl.innerHTML = compSeries.map(s => `<span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full" style="background:${s.color}"></span>${s.label}</span>`).join('');
  }
  drawMultiLineChart('aeoCompTrendCanvas', labels, compSeries, { maxVal: 100, suffix: '%' });
}

function renderAeoTrendChart() {
  renderAeoDashboard();
}

function renderAeoCitationsTab() {
  const latestRun = aeoReportRuns.length > 0 ? aeoReportRuns[aeoReportRuns.length - 1] : null;
  const citSum = latestRun?.citations_summary || { own: 0, competitor: 0, third_party: 0 };
  const ownEl = document.getElementById('aeo-cit-own');
  const compEl = document.getElementById('aeo-cit-comp');
  const thirdEl = document.getElementById('aeo-cit-third');
  if (ownEl) ownEl.textContent = String(citSum.own);
  if (compEl) compEl.textContent = String(citSum.competitor);
  if (thirdEl) thirdEl.textContent = String(citSum.third_party);

  const tbody = document.getElementById('aeo-citations-tbody');
  if (!tbody) return;
  const rows = [];
  (latestRun?.aeo_results || []).forEach(r => {
    (r.citations || []).forEach(c => {
      rows.push({ ...c, prompt: r.prompt });
    });
  });

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="py-8 text-center text-slate-400">Run a Live Gemini Scan to see cited URLs and sources.</td></tr>`;
    return;
  }

  const catCls = {
    own: 'bg-emerald-100 text-emerald-800',
    competitor: 'bg-amber-100 text-amber-800',
    third_party: 'bg-slate-100 text-slate-700'
  };
  const catLbl = { own: 'Own Domain', competitor: 'Competitor', third_party: 'Third-Party' };

  tbody.innerHTML = rows.map(c => `
    <tr class="hover:bg-slate-50/70">
      <td class="py-3 px-4 font-medium text-slate-900 max-w-[260px] truncate">
        <a href="${c.uri}" target="_blank" rel="noopener noreferrer" class="hover:underline">${c.title || c.uri}</a>
      </td>
      <td class="py-3 px-4 text-slate-600">${c.domain}</td>
      <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${catCls[c.category] || catCls.third_party}">${catLbl[c.category] || 'Third-Party'}</span></td>
      <td class="py-3 px-4 text-slate-500 max-w-[240px] truncate">${c.prompt}</td>
    </tr>
  `).join('');
}

function moveAeoRecStatus(recId, nextStatus) {
  const item = aeoRecommendations.find(r => r.id === recId);
  if (!item) return;
  item.status = nextStatus;
  renderAeoRecommendationsTab();
}

function renderAeoRecommendationsTab() {
  syncAeoRecommendationsFromData();
  const board = document.getElementById('aeo-recommendations-board');
  if (!board) return;
  const cols = [
    { key: 'new', title: 'New' },
    { key: 'in_progress', title: 'In Progress' },
    { key: 'completed', title: 'Completed' }
  ];
  board.innerHTML = cols.map(col => {
    const items = aeoRecommendations.filter(r => r.status === col.key);
    const cardsHtml = items.length === 0
      ? `<div class="rounded-xl border border-dashed border-slate-200 bg-white/60 p-6 text-center text-[11px] text-slate-400">No recommendations</div>`
      : items.map(r => `
          <div class="rounded-xl border border-slate-200/80 bg-white p-3.5 card-shadow space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-semibold tracking-wider text-slate-400">${r.type}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${r.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}">${r.priority}</span>
            </div>
            <div class="text-xs font-semibold text-slate-900 leading-snug">${r.title}</div>
            ${r.detail ? `<div class="text-[11px] text-slate-500">${r.detail}</div>` : ''}
            <div class="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-100 text-[10px]">
              ${col.key !== 'in_progress' ? `<button type="button" onclick="moveAeoRecStatus('${r.id}', 'in_progress')" class="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium">Start</button>` : ''}
              ${col.key !== 'completed' ? `<button type="button" onclick="moveAeoRecStatus('${r.id}', 'completed')" class="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white font-medium">Complete</button>` : ''}
            </div>
          </div>
        `).join('');
    return `
      <div class="rounded-2xl border border-slate-200/80 bg-[#fbfcfd] p-3.5 space-y-3">
        <div class="flex items-center justify-between px-1">
          <span class="text-xs font-bold text-slate-900">${col.title}</span>
          <span class="px-2 py-0.5 rounded-full bg-slate-200/70 text-[10px] font-semibold text-slate-700 tabular-nums">${items.length}</span>
        </div>
        <div class="space-y-2.5">${cardsHtml}</div>
      </div>
    `;
  }).join('');
}

function sendSuggestedPromptsToAeo() {
  const snap = getLatestSearchSnapshot();
  const sugs = snap?.keyword_suggestions || [];
  openApp('aeo-seo');
  switchAeoTab('prompts');
  let added = 0;
  sugs.slice(0, 6).forEach(q => {
    const clean = String(q || '').trim();
    if (!clean) return;
    if (!aeoSeoEntries.some(e => String(e.query || '').toLowerCase() === clean.toLowerCase())) {
      aeoSeoEntries.push({
        id: Date.now() + Math.floor(Math.random() * 10000),
        query: clean,
        intent: 'Commercial',
        aeoScore: 0,
        seoScore: 0,
        seoPos: 0,
        engine: 'Gemini',
        cited: 'Not Cited'
      });
      added++;
    }
  });
  if (added > 0) {
    if (typeof renderAeoSeoView === 'function') renderAeoSeoView();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    if (typeof showToast === 'function') showToast(`Added ${added} suggested prompt${added === 1 ? '' : 's'} to AEO`, 'success');
  }
  const domEl = document.getElementById('aeo-live-domain');
  if (domEl && snap?.primaryDomain && !domEl.value.trim()) {
    domEl.value = snap.primaryDomain;
  }
}

function toggleLiveAeoPanel(force = null) {
  const panel = document.getElementById('live-aeo-panel');
  if (!panel) return;
  const show = force === null ? panel.classList.contains('hidden') : Boolean(force);
  panel.classList.toggle('hidden', !show);
  if (show) {
    const domEl = document.getElementById('aeo-live-domain');
    if (domEl && !domEl.value.trim()) {
      const seoDom = (document.getElementById('audit-primary-domain')?.value || '').trim();
      const snapDom = (typeof getLatestSearchSnapshot === 'function' ? getLatestSearchSnapshot()?.primaryDomain : '') || '';
      const aeoSnapDom = (typeof aeoReportRuns !== 'undefined' && aeoReportRuns.length ? aeoReportRuns[aeoReportRuns.length - 1]?.primaryDomain : '') || '';
      const fallbackDom = seoDom || snapDom || aeoSnapDom || (typeof activeTrafficDomain !== 'undefined' ? activeTrafficDomain : '') || workspaceSettings?.website || 'bxlogistics.no';
      if (fallbackDom) domEl.value = fallbackDom;
    }
    const brandEl = document.getElementById('aeo-live-brand');
    if (brandEl && !brandEl.value.trim() && workspaceSettings?.name) {
      brandEl.value = workspaceSettings.name;
    }
    const hintEl = document.getElementById('aeo-saved-prompts-hint');
    if (hintEl) {
      const cnt = (aeoSeoEntries || []).filter(e => String(e.query || '').trim()).length;
      hintEl.textContent = `Using ${cnt} saved prompt${cnt === 1 ? '' : 's'} from Prompts tab`;
    }
    if (typeof prefillAeoCompetitors === 'function') prefillAeoCompetitors();
  }
}

async function runLiveAeoScan() {
  const savedPrompts = (aeoSeoEntries || []).map(e => String(e.query || '').trim()).filter(Boolean);
  const statusEl = document.getElementById('aeo-live-status');
  const btn = document.getElementById('aeo-live-run-btn');
  const hdrBtn = document.getElementById('aeo-header-run-btn');
  const resEl = document.getElementById('aeo-live-results');

  if (savedPrompts.length === 0) {
    if (typeof switchAeoTab === 'function') switchAeoTab('prompts');
    if (typeof toggleAeoSeoForm === 'function') toggleAeoSeoForm(true);
    if (typeof showToast === 'function') showToast('Add at least one saved prompt in Prompts tab first', 'info');
    if (statusEl) statusEl.textContent = 'Add at least one saved prompt.';
    return;
  }

  toggleLiveAeoPanel(true);

  const domEl = document.getElementById('aeo-live-domain');
  const primaryDomain = (domEl?.value || '').trim()
    || (typeof activeTrafficDomain !== 'undefined' ? activeTrafficDomain : '')
    || workspaceSettings?.website
    || 'bxlogistics.no';
  const brandName = (document.getElementById('aeo-live-brand')?.value || '').trim()
    || workspaceSettings?.name
    || primaryDomain.split('.')[0];
  const competitorDomains = (document.getElementById('aeo-live-competitors')?.value || '').split(',').map(s => s.trim()).filter(Boolean);
  if (typeof syncCompetitorDomainsAcrossApps === 'function') syncCompetitorDomainsAcrossApps(competitorDomains, 'AEO');
  const geminiApiKey = (typeof getSavedGeminiKeyForAssist === 'function' ? getSavedGeminiKeyForAssist() : '')
    || (localStorage.getItem('modu_gemini_key') || '').trim();
  const prompts = savedPrompts.slice(0, 12);

  if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
  if (hdrBtn) { hdrBtn.disabled = true; hdrBtn.textContent = 'Scanning...'; }
  if (statusEl) statusEl.textContent = `Scanning ${prompts.length} saved prompt${prompts.length === 1 ? '' : 's'}...`;
  document.getElementById('aeo-loading-skeleton')?.classList.remove('hidden');

  try {
    const resp = await fetch('/api/aeo-check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ primaryDomain, brandName, competitorDomains, prompts, geminiApiKey })
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      if (statusEl) statusEl.textContent = data.error || 'AEO scan failed';
      if (typeof showToast === 'function') showToast(data.error || 'AEO scan failed', 'error');
      return;
    }

    const today = getTodayDateKey();
    const runSnap = {
      dateKey: today,
      primaryDomain,
      brandName,
      created_at: data.created_at,
      share_of_voice: data.share_of_voice || [],
      citations_summary: data.citations_summary || { own: 0, competitor: 0, third_party: 0 },
      aeo_results: data.aeo_results || []
    };
    aeoReportRuns = aeoReportRuns.filter(r => r.dateKey !== today);
    aeoReportRuns.push(runSnap);
    saveStoredRuns(AEO_RUNS_STORAGE_KEY, aeoReportRuns);

    (data.aeo_results || []).forEach(r => {
      const existing = aeoSeoEntries.find(e => e.query.toLowerCase() === r.prompt.toLowerCase());
      const citedLabel = r.primaryCited ? 'Cited' : r.primaryMentioned ? 'Mentioned' : 'Not Cited';
      if (existing) {
        existing.aeoScore = r.visibilityScore;
        existing.engine = 'Gemini';
        existing.cited = citedLabel;
      } else {
        aeoSeoEntries.push({
          id: Date.now() + Math.floor(Math.random() * 1000),
          query: r.prompt,
          intent: 'Commercial',
          aeoScore: r.visibilityScore,
          seoScore: 0,
          seoPos: 0,
          engine: 'Gemini',
          cited: citedLabel
        });
      }
    });

    renderAeoSeoView();
    renderAeoTrendChart();
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();

    const firstErr = (data.aeo_results || []).find(r => r.error)?.error || '';

    if (resEl) {
      resEl.classList.remove('hidden');
      const sovHtml = (data.share_of_voice || []).map(s => `
        <span class="px-2.5 py-1 rounded-full text-[11px] font-medium ${s.isPrimary ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}">
          ${s.label}: <strong class="tabular-nums">${s.shareOfVoicePct}%</strong> SoV
        </span>
      `).join('');
      const cit = data.citations_summary || { own: 0, competitor: 0, third_party: 0 };
      resEl.innerHTML = `
        <div class="flex flex-wrap items-center gap-2">${sovHtml}</div>
        <div class="text-[11px] text-slate-600">
          Citations: <strong>${cit.own}</strong> Own · <strong>${cit.competitor}</strong> Competitor · <strong>${cit.third_party}</strong> Third-party
        </div>
        <div class="space-y-2">
          ${(data.aeo_results || []).map(r => `
            <div class="p-3 rounded-xl bg-white border ${r.error ? 'border-rose-200' : 'border-slate-200/80'} text-xs space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="font-semibold text-slate-900">${r.prompt}</span>
                <span class="tabular-nums font-semibold ${r.error ? 'text-rose-600' : r.primaryCited ? 'text-emerald-600' : r.primaryMentioned ? 'text-amber-600' : 'text-slate-400'}">
                  ${r.error ? 'Error' : `${r.primaryRank ? `#${r.primaryRank} Mention` : 'Not mentioned'} · ${r.citations.length} sources`}
                </span>
              </div>
              ${r.error ? `<div class="text-[11px] text-rose-600">${r.error}</div>` : ''}
              ${r.webSearchQueries?.length ? `<div class="text-[10px] text-slate-400">Gemini Search Queries: ${r.webSearchQueries.join(' · ')}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }
    if (statusEl) statusEl.textContent = firstErr ? `Error: ${firstErr}` : `Completed (${data.aeo_results.length} prompts)`;
    if (typeof showToast === 'function') {
      if (firstErr) showToast(firstErr, 'error');
      else showToast(`AEO scan completed (${data.aeo_results.length} prompts)`, 'success');
    }
  } catch (err) {
    if (statusEl) statusEl.textContent = err?.message || 'Network error';
  } finally {
    document.getElementById('aeo-loading-skeleton')?.classList.add('hidden');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Run Scan';
    }
    if (hdrBtn) {
      hdrBtn.disabled = false;
      hdrBtn.textContent = 'Run Scan';
    }
  }
}

const TRAFFIC_CHANNEL_DEFS = [
  { key: 'direct', label: 'Direct', color: '#2563eb' },
  { key: 'ai', label: 'AI Traffic', color: '#fbbf24' },
  { key: 'referral', label: 'Referral', color: '#22c55e' },
  { key: 'paid', label: 'Paid', color: '#a78bfa' },
  { key: 'social', label: 'Social', color: '#d97706' },
  { key: 'search', label: 'Search', color: '#ef4444' }
];

let trafficDomains = [];
let activeTrafficDomain = '';
let activeTrafficRange = '30d';
let trafficDataByDomain = {};
let trafficHiddenChannels = new Set();

function normalizeTrafficDomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0];
}

function formatTrafficCompact(n) {
  const num = Number(n) || 0;
  if (num >= 1000000) {
    const m = num / 1000000;
    return (m >= 10 || Number.isInteger(m) ? m.toFixed(0) : m.toFixed(1).replace(/\.0$/, '')) + 'M';
  }
  if (num >= 1000) {
    const k = num / 1000;
    return (k >= 100 || Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, '')) + 'K';
  }
  return Math.round(num).toLocaleString();
}

function buildEmptyTrafficRecord() {
  return {
    hasEvents: false,
    setupRequired: false,
    totalVisits: 0,
    uniqueVisitors: 0,
    avgDurationSec: 0,
    pagesPerSession: 0,
    bounceRate: 0,
    channels: { direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 },
    trend: null,
    topPages: [],
    devices: [
      { label: 'Desktop', pct: 0, color: '#0f172a' },
      { label: 'Mobile', pct: 0, color: '#2563eb' },
      { label: 'Tablet', pct: 0, color: '#94a3b8' }
    ],
    countries: [],
    referrers: []
  };
}

let trafficLiveCache = {};
let trafficFetchInFlight = null;

function ensureTrafficDomainsInitialized() {
  const discovered = new Set();
  const curHost = normalizeTrafficDomain(typeof window !== 'undefined' ? window.location.hostname : '');
  if (curHost && curHost !== 'localhost' && curHost !== '127.0.0.1') discovered.add(curHost);

  (trafficDomains || []).forEach(d => {
    const norm = normalizeTrafficDomain(d);
    if (norm) discovered.add(norm);
  });
  (typeof searchReportRuns !== 'undefined' ? searchReportRuns : []).forEach(r => {
    const norm = normalizeTrafficDomain(r?.primaryDomain);
    if (norm) discovered.add(norm);
  });
  (typeof aeoReportRuns !== 'undefined' ? aeoReportRuns : []).forEach(r => {
    const norm = normalizeTrafficDomain(r?.primaryDomain);
    if (norm) discovered.add(norm);
  });
  const auditDom = normalizeTrafficDomain(document.getElementById('audit-primary-domain')?.value);
  if (auditDom) discovered.add(auditDom);
  const aeoDom = normalizeTrafficDomain(document.getElementById('aeo-live-domain')?.value);
  if (aeoDom) discovered.add(aeoDom);

  if (discovered.size === 0) {
    discovered.add('modu.team');
  }
  trafficDomains = Array.from(discovered);
  if (!activeTrafficDomain || !trafficDomains.includes(activeTrafficDomain)) {
    activeTrafficDomain = trafficDomains[0];
  }
}

function parseTrafficRowMetaClient(r) {
  if (r.meta && typeof r.meta === 'object') return r.meta;
  if (typeof r.title === 'string' && r.title.trim().startsWith('{')) {
    try { return JSON.parse(r.title); } catch {}
  }
  return {};
}

function createEmptyBehaviorClient() {
  return {
    totalClicks: 0,
    rageClicks: 0,
    deadClicks: 0,
    scrollValues: [],
    clickPoints: [],
    elementMap: {},
    deviceMap: { Desktop: { clicks: 0, scrolls: [] }, Mobile: { clicks: 0, scrolls: [] }, Tablet: { clicks: 0, scrolls: [] } },
    recentEvents: []
  };
}

function finalizeBehaviorClient(b) {
  const scrollCnt = b.scrollValues.length;
  const avgScrollDepth = scrollCnt ? Math.round(b.scrollValues.reduce((a, v) => a + v, 0) / scrollCnt) : 0;
  const pctAt = (threshold) => scrollCnt
    ? Math.round((b.scrollValues.filter(v => v >= threshold).length / scrollCnt) * 100)
    : 0;
  const deviceBehavior = ['Desktop', 'Mobile', 'Tablet'].map(dev => {
    const d = (b.deviceMap && b.deviceMap[dev]) || { clicks: 0, scrolls: [] };
    const avgSc = d.scrolls.length ? Math.round(d.scrolls.reduce((a, v) => a + v, 0) / d.scrolls.length) : 0;
    return { device: dev, clicks: d.clicks, avgScroll: avgSc, scrollSamples: d.scrolls.length };
  });
  return {
    totalClicks: b.totalClicks,
    rageClicks: b.rageClicks,
    deadClicks: b.deadClicks,
    avgScrollDepth,
    scrollSamples: scrollCnt,
    scrollFunnel: { p25: pctAt(25), p50: pctAt(50), p75: pctAt(75), p100: pctAt(95) },
    clickPoints: b.clickPoints.slice(-400),
    topElements: Object.values(b.elementMap).sort((a, b2) => b2.clicks - a.clicks).slice(0, 8),
    deviceBehavior,
    recentEvents: (b.recentEvents || []).slice(-20).reverse()
  };
}

function aggregateTrafficRowsClient(rows, range) {
  const allRows = rows || [];
  const pageviews = allRows.filter(r => !r.event_type || r.event_type === 'pageview');
  const durations = allRows.filter(r => r.event_type === 'duration' && r.duration_sec > 0);
  const clickEvents = allRows.filter(r => r.event_type === 'click' || r.event_type === 'rage_click' || r.event_type === 'dead_click');
  const scrollEvents = allRows.filter(r => r.event_type === 'scroll');

  const totalVisits = pageviews.length;
  const visitors = new Set(pageviews.map(r => r.visitor_id).filter(Boolean));
  const sessions = {};
  pageviews.forEach(r => {
    const sid = r.session_id || r.visitor_id || String(Math.random());
    if (!sessions[sid]) sessions[sid] = { count: 0, duration: 0 };
    sessions[sid].count += 1;
  });
  durations.forEach(r => {
    if (r.session_id && sessions[r.session_id]) {
      sessions[r.session_id].duration = Math.max(sessions[r.session_id].duration, Number(r.duration_sec) || 0);
    }
  });
  const sessionVals = Object.values(sessions);
  const sessionCount = sessionVals.length;
  const singlePage = sessionVals.filter(s => s.count <= 1).length;
  const bounceRate = sessionCount > 0 ? Number(((singlePage / sessionCount) * 100).toFixed(1)) : 0;
  const pagesPerSession = sessionCount > 0 ? Number((totalVisits / sessionCount).toFixed(1)) : 0;
  const durSessions = sessionVals.filter(s => s.duration > 0);
  const avgDurationSec = durSessions.length ? Math.round(durSessions.reduce((a, s) => a + s.duration, 0) / durSessions.length) : 0;

  const channels = { direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 };
  const pageMap = {};
  const deviceMap = { Desktop: 0, Mobile: 0, Tablet: 0 };
  const countryMap = {};
  const refMap = {};
  const siteBehavior = createEmptyBehaviorClient();

  const days = range === '7d' ? 7 : range === '90d' ? 90 : range === '12m' ? 365 : 30;
  const bucketCount = range === '7d' ? 7 : range === '12m' ? 12 : 8;
  const now = Date.now();
  const spanMs = days * 86400 * 1000;
  const startMs = now - spanMs;
  const stepMs = spanMs / bucketCount;
  const labels = [];
  const buckets = [];
  for (let i = 0; i < bucketCount; i++) {
    const t = new Date(startMs + (i + 0.5) * stepMs);
    labels.push(range === '12m' ? t.toLocaleDateString('en-US', { month: 'short' }) : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    buckets.push({ direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 });
  }

  function ensurePageClient(pKey, titleHint) {
    if (!pageMap[pKey]) {
      pageMap[pKey] = {
        path: pKey,
        title: titleHint || pKey,
        visits: 0,
        channels: { direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 },
        deviceMap: { Desktop: 0, Mobile: 0, Tablet: 0 },
        countryMap: {},
        refMap: {},
        buckets: Array.from({ length: bucketCount }, () => ({ direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 })),
        behavior: createEmptyBehaviorClient()
      };
    }
    return pageMap[pKey];
  }

  pageviews.forEach(r => {
    const ch = channels[r.channel] !== undefined ? r.channel : 'direct';
    channels[ch] += 1;
    const pKey = r.path || '/';
    const pm = ensurePageClient(pKey, r.title);
    pm.visits += 1;
    pm.channels[ch] += 1;
    if (r.title && (!pm.title || pm.title === pKey)) pm.title = r.title;

    const dev = deviceMap[r.device] !== undefined ? r.device : 'Desktop';
    deviceMap[dev] += 1;
    pm.deviceMap[dev] += 1;

    const cName = r.country && r.country !== 'Unknown' ? r.country : 'Unknown';
    countryMap[cName] = (countryMap[cName] || 0) + 1;
    pm.countryMap[cName] = (pm.countryMap[cName] || 0) + 1;

    if (r.referrer_host) {
      const rk = `${r.referrer_host}|${ch}`;
      if (!refMap[rk]) refMap[rk] = { source: r.referrer_host, type: ch, visits: 0 };
      refMap[rk].visits += 1;
      if (!pm.refMap[rk]) pm.refMap[rk] = { source: r.referrer_host, type: ch, visits: 0 };
      pm.refMap[rk].visits += 1;
    }

    const ts = new Date(r.created_at).getTime();
    if (!isNaN(ts)) {
      let bIdx = Math.floor((ts - startMs) / stepMs);
      if (bIdx < 0) bIdx = 0;
      if (bIdx >= bucketCount) bIdx = bucketCount - 1;
      buckets[bIdx][ch] += 1;
      pm.buckets[bIdx][ch] += 1;
    }
  });

  clickEvents.forEach(r => {
    const meta = parseTrafficRowMetaClient(r);
    const x = Math.max(0, Math.min(100, Number(meta.x) || 0));
    const y = Math.max(0, Math.min(100, Number(meta.y) || 0));
    const selector = String(meta.selector || 'unknown');
    const label = String(meta.label || '');
    const dev = ['Desktop', 'Mobile', 'Tablet'].includes(r.device) ? r.device : 'Desktop';
    const pKey = r.path || '/';
    const pm = ensurePageClient(pKey, pKey);

    [siteBehavior, pm.behavior].forEach(b => {
      b.totalClicks += 1;
      if (r.event_type === 'rage_click') b.rageClicks += 1;
      if (r.event_type === 'dead_click') b.deadClicks += 1;
      b.clickPoints.push({ x, y, type: r.event_type, selector, label, device: dev });
      if (b.deviceMap[dev]) b.deviceMap[dev].clicks += 1;
      b.recentEvents.push({ type: r.event_type, path: pKey, device: dev, selector, label, createdAt: r.created_at });
      if (!b.elementMap[selector]) {
        b.elementMap[selector] = { selector, label, clicks: 0, rageClicks: 0, deadClicks: 0 };
      }
      b.elementMap[selector].clicks += 1;
      if (!b.elementMap[selector].label && label) b.elementMap[selector].label = label;
      if (r.event_type === 'rage_click') b.elementMap[selector].rageClicks += 1;
      if (r.event_type === 'dead_click') b.elementMap[selector].deadClicks += 1;
    });
  });

  scrollEvents.forEach(r => {
    const meta = parseTrafficRowMetaClient(r);
    const pct = Math.max(0, Math.min(100, Number(meta.scrollPct ?? r.duration_sec) || 0));
    const dev = ['Desktop', 'Mobile', 'Tablet'].includes(r.device) ? r.device : 'Desktop';
    const pKey = r.path || '/';
    const pm = ensurePageClient(pKey, pKey);
    [siteBehavior, pm.behavior].forEach(b => {
      b.scrollValues.push(pct);
      if (b.deviceMap[dev]) b.deviceMap[dev].scrolls.push(pct);
      b.recentEvents.push({ type: 'scroll', path: pKey, device: dev, scrollPct: pct, createdAt: r.created_at });
    });
  });

  const chLabelMap = { direct: 'Direct', ai: 'AI Traffic', referral: 'Referral', paid: 'Paid', social: 'Social', search: 'Search' };
  const topPages = Object.values(pageMap).sort((a, b) => b.visits - a.visits).slice(0, 12).map(p => {
    const pTotal = Math.max(1, p.visits);
    return {
      path: p.path,
      title: p.title,
      visits: p.visits,
      avgSec: avgDurationSec,
      bounce: bounceRate,
      channels: p.channels,
      devices: [
        { label: 'Desktop', count: p.deviceMap.Desktop, color: '#0f172a' },
        { label: 'Mobile', count: p.deviceMap.Mobile, color: '#2563eb' },
        { label: 'Tablet', count: p.deviceMap.Tablet, color: '#94a3b8' }
      ].map(d => ({ label: d.label, pct: Math.round((d.count / pTotal) * 100), color: d.color })),
      countries: Object.entries(p.countryMap).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, cnt]) => ({
        name, pct: Math.round((cnt / pTotal) * 100)
      })),
      referrers: Object.values(p.refMap).sort((a, b) => b.visits - a.visits).slice(0, 6).map(r => ({
        source: r.source, type: chLabelMap[r.type] || 'Referral', visits: r.visits
      })),
      trend: { labels, buckets: p.buckets },
      behavior: finalizeBehaviorClient(p.behavior)
    };
  });
  const devices = [
    { label: 'Desktop', count: deviceMap.Desktop, color: '#0f172a' },
    { label: 'Mobile', count: deviceMap.Mobile, color: '#2563eb' },
    { label: 'Tablet', count: deviceMap.Tablet, color: '#94a3b8' }
  ].map(d => ({ label: d.label, pct: totalVisits > 0 ? Math.round((d.count / totalVisits) * 100) : 0, color: d.color }));
  const countries = Object.entries(countryMap).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, cnt]) => ({
    name, pct: totalVisits > 0 ? Math.round((cnt / totalVisits) * 100) : 0
  }));
  const referrers = Object.values(refMap).sort((a, b) => b.visits - a.visits).slice(0, 6).map(r => ({
    source: r.source, type: chLabelMap[r.type] || 'Referral', visits: r.visits
  }));

  return {
    ok: true,
    storage: 'supabase-client',
    setupRequired: false,
    hasEvents: totalVisits > 0,
    totalVisits,
    uniqueVisitors: visitors.size,
    avgDurationSec,
    pagesPerSession,
    bounceRate,
    channels,
    trend: { labels, buckets },
    topPages,
    devices,
    countries,
    referrers,
    behavior: finalizeBehaviorClient(siteBehavior)
  };
}

async function fetchTrafficForActiveDomain(opts = {}) {
  ensureTrafficDomainsInitialized();
  const domain = activeTrafficDomain;
  const range = activeTrafficRange || '30d';
  const cacheKey = `${domain}|${range}`;
  if (!opts.force && !opts.manual && trafficFetchInFlight === cacheKey) return;
  trafficFetchInFlight = cacheKey;
  const showSkeleton = !trafficLiveCache[cacheKey] || opts.manual;
  if (showSkeleton) {
    document.getElementById('traffic-loading-skeleton')?.classList.remove('hidden');
    document.getElementById('traffic-content-wrap')?.classList.add('hidden');
  }
  try {
    let resolvedData = null;
    try {
      const r = await fetch(`/api/traffic?domain=${encodeURIComponent(domain)}&range=${encodeURIComponent(range)}&_t=${Date.now()}`);
      if (r.ok) {
        const data = await r.json();
        if (data && data.ok) resolvedData = data;
      }
    } catch {}

    // Fallback to authenticated browser Supabase client if API route lacked server env vars
    if (!resolvedData || resolvedData.setupRequired) {
      const client = typeof initSupabaseClient === 'function' ? initSupabaseClient() : null;
      if (client) {
        const normDom = String(domain || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].split(':')[0];
        const days = range === '7d' ? 7 : range === '90d' ? 90 : range === '12m' ? 365 : 30;
        const sinceIso = new Date(Date.now() - days * 86400 * 1000).toISOString();
        let includeMeta = true;
        const runQuery = async (types, from, to) => {
          const cols = includeMeta
            ? 'event_type,path,title,channel,referrer_host,device,country,visitor_id,session_id,duration_sec,meta,created_at'
            : 'event_type,path,title,channel,referrer_host,device,country,visitor_id,session_id,duration_sec,created_at';
          let resSb = await client
            .from('traffic_events')
            .select(cols)
            .eq('domain', normDom)
            .in('event_type', types)
            .gte('created_at', sinceIso)
            .order('created_at', { ascending: false })
            .range(from, to);
          if (resSb.error && includeMeta && /meta/i.test(resSb.error.message || '')) {
            includeMeta = false;
            return runQuery(types, from, to);
          }
          return resSb;
        };

        const [pvRes0, behRes] = await Promise.all([
          runQuery(['pageview', 'duration'], 0, 999),
          runQuery(['click', 'rage_click', 'dead_click', 'scroll'], 0, 999)
        ]);

        if (pvRes0.error) {
          console.warn('Supabase traffic_events select error:', pvRes0.error);
          if (opts.manual && typeof showToast === 'function') {
            showToast(`Supabase error: ${pvRes0.error.message}`, 'error');
          }
        } else {
          const pvRows = Array.isArray(pvRes0.data) ? [...pvRes0.data] : [];
          if (pvRows.length === 1000) {
            const extra = await Promise.all(
              [[1000, 1999], [2000, 2999], [3000, 3999], [4000, 4999]].map(([f, t]) => runQuery(['pageview', 'duration'], f, t))
            );
            extra.forEach(r => { if (Array.isArray(r?.data)) pvRows.push(...r.data); });
          }
          const behRows = Array.isArray(behRes?.data) ? behRes.data : [];
          const ordered = [...pvRows, ...behRows].sort((a, b) => String(a.created_at || '').localeCompare(String(b.created_at || '')));
          resolvedData = aggregateTrafficRowsClient(ordered, range);
          resolvedData.lastEventAt = ordered.length ? (ordered[ordered.length - 1]?.created_at || null) : null;
        }
      }
    }

    if (resolvedData) {
      trafficLiveCache[cacheKey] = resolvedData;
      if (!document.getElementById('view-traffic')?.classList.contains('hidden')) {
        renderTrafficView({ skipFetch: true });
      }
      if (!document.getElementById('view-clarity')?.classList.contains('hidden') && typeof renderClarityView === 'function') {
        renderClarityView({ skipFetch: true });
      }
      if (!document.getElementById('view-home')?.classList.contains('hidden') && typeof renderHomeView === 'function') {
        renderHomeView();
      }
      if (opts.manual && typeof showToast === 'function') {
        showToast(`Traffic refreshed for ${domain} (${resolvedData.totalVisits || 0} visits)`, 'success');
      }
    }
  } catch (err) {
    console.warn('Failed to fetch live traffic:', err);
    if (opts.manual && typeof showToast === 'function') {
      showToast('Failed to refresh traffic', 'error');
    }
  } finally {
    document.getElementById('traffic-loading-skeleton')?.classList.add('hidden');
    document.getElementById('traffic-content-wrap')?.classList.remove('hidden');
    if (trafficFetchInFlight === cacheKey) trafficFetchInFlight = null;
  }
}

let pendingTrafficCsvEntries = [];

function openTrafficImportModal() {
  ensureTrafficDomainsInitialized();
  pendingTrafficCsvEntries = [];
  const modal = document.getElementById('traffic-import-modal');
  const sub = document.getElementById('traffic-import-domain-sub');
  const preview = document.getElementById('traffic-import-preview');
  const fileInp = document.getElementById('traffic-csv-file-input');
  const btn = document.getElementById('traffic-import-submit-btn');
  if (sub) sub.textContent = `Backfill historical visits for ${activeTrafficDomain} into Supabase`;
  if (preview) { preview.classList.add('hidden'); preview.innerHTML = ''; }
  if (fileInp) fileInp.value = '';
  if (btn) btn.disabled = true;
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }
}

function closeTrafficImportModal() {
  const modal = document.getElementById('traffic-import-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}

function parseTrafficCsvLine(line, delim) {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === delim && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function normalizeCsvDateStr(raw) {
  const s = String(raw || '').trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  if (/^\d{8}$/.test(s)) return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  const d = new Date(s);
  if (!isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  return '';
}

function parseTrafficCsvText(csvText) {
  const rawLines = String(csvText || '')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('#'));
  if (rawLines.length < 2) return [];

  const first = rawLines[0];
  const delim = first.includes(';') && !first.includes(',') ? ';' : (first.includes('\t') && !first.includes(',') ? '\t' : ',');
  const headers = parseTrafficCsvLine(first, delim).map(h => h.toLowerCase().replace(/\s+/g, ' ').trim());

  const findCol = (preds) => headers.findIndex(h => preds.some(p => h === p || h.includes(p)));
  const dateIdx = findCol(['date', 'day', 'dato']);
  const visitsIdx = findCol(['visits', 'sessions', 'visitors', 'clicks', 'views', 'pageviews', 'users', 'besøk']);
  const pathIdx = findCol(['page path', 'landing page', 'page', 'path', 'url']);
  const channelIdx = findCol(['channel', 'default channel', 'source / medium', 'source', 'medium', 'kanal']);
  const countryIdx = findCol(['country', 'land']);

  if (dateIdx === -1 || visitsIdx === -1) return [];

  const entries = [];
  for (let i = 1; i < rawLines.length; i++) {
    const cols = parseTrafficCsvLine(rawLines[i], delim);
    const date = normalizeCsvDateStr(cols[dateIdx]);
    if (!date) continue;
    const rawNum = String(cols[visitsIdx] || '').replace(/[^\d.-]/g, '');
    const visits = Math.round(Number(rawNum) || 0);
    if (visits <= 0) continue;

    let path = pathIdx !== -1 ? String(cols[pathIdx] || '/').trim() : '/';
    if (/^https?:\/\//i.test(path)) {
      try { path = new URL(path).pathname || '/'; } catch { path = '/'; }
    }
    if (!path.startsWith('/')) path = '/' + path;

    const channel = channelIdx !== -1 ? String(cols[channelIdx] || '').trim() : 'direct';
    const country = countryIdx !== -1 ? String(cols[countryIdx] || '').trim() : 'NO';
    entries.push({ date, visits, path, channel, country });
  }
  return entries;
}

function handleTrafficCsvSelected(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const entries = parseTrafficCsvText(reader.result);
    pendingTrafficCsvEntries = entries;
    const preview = document.getElementById('traffic-import-preview');
    const btn = document.getElementById('traffic-import-submit-btn');
    if (!entries.length) {
      if (preview) {
        preview.classList.remove('hidden');
        preview.innerHTML = `<div class="text-rose-600 font-medium">Could not find valid <code>date</code> and <code>visits / sessions / clicks / views</code> columns in this CSV.</div>`;
      }
      if (btn) btn.disabled = true;
      return;
    }
    const totalVisits = entries.reduce((s, e) => s + e.visits, 0);
    const dates = entries.map(e => e.date).sort();
    const cappedNote = totalVisits > 10000 ? ' (capped at 10,000 events per import)' : '';
    if (preview) {
      preview.classList.remove('hidden');
      preview.innerHTML = `
        <div class="font-semibold text-slate-900">Ready to import ${totalVisits.toLocaleString('en-US')} visits${cappedNote}</div>
        <div class="text-[11px] text-slate-600">${entries.length} CSV rows · Date range: <strong>${dates[0]}</strong> → <strong>${dates[dates.length - 1]}</strong> · Domain: <strong>${escHomeHtml(activeTrafficDomain)}</strong></div>
      `;
    }
    if (btn) btn.disabled = false;
  };
  reader.readAsText(file);
}

async function submitTrafficCsvImport() {
  if (!pendingTrafficCsvEntries.length) return;
  const btn = document.getElementById('traffic-import-submit-btn');
  const domain = activeTrafficDomain;
  if (btn) { btn.disabled = true; btn.textContent = 'Importing...'; }
  try {
    const r = await fetch('/api/traffic-import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain, entries: pendingTrafficCsvEntries })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data?.ok) {
      throw new Error(data?.error || 'Import failed');
    }

    let inserted = data.inserted || 0;
    if (data.setupRequired && Array.isArray(data.rows)) {
      const client = typeof initSupabaseClient === 'function' ? initSupabaseClient() : null;
      if (!client) throw new Error('Supabase is not configured');
      for (let i = 0; i < data.rows.length; i += 500) {
        const chunk = data.rows.slice(i, i + 500);
        const { error } = await client.from('traffic_events').insert(chunk);
        if (error) throw new Error(error.message);
        inserted += chunk.length;
      }
    }

    Object.keys(trafficLiveCache || {}).forEach(k => {
      if (k.startsWith(`${domain}|`)) delete trafficLiveCache[k];
    });
    closeTrafficImportModal();
    if (typeof showToast === 'function') showToast(`Imported ${inserted.toLocaleString('en-US')} historic visits for ${domain}`, 'success');
    await fetchTrafficForActiveDomain({ force: true, manual: true });
  } catch (err) {
    if (typeof showToast === 'function') showToast(err?.message || 'Traffic CSV import failed', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Import Historic Data'; }
  }
}

function buildTrafficTrendSeries(rec, range) {
  if (rec?.trend?.labels?.length && Array.isArray(rec.trend.buckets)) {
    const labels = rec.trend.labels;
    const seriesList = TRAFFIC_CHANNEL_DEFS.map(ch => ({
      key: ch.key,
      label: ch.label,
      color: ch.color,
      values: rec.trend.buckets.map(b => Number(b?.[ch.key]) || 0)
    }));
    return { labels, seriesList };
  }
  const points = range === '7d' ? 7 : range === '12m' ? 12 : 8;
  const labels = range === '7d'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : range === '12m'
      ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      : Array.from({ length: points }, (_, i) => `W${i + 1}`);
  const seriesList = TRAFFIC_CHANNEL_DEFS.map(ch => ({
    key: ch.key,
    label: ch.label,
    color: ch.color,
    values: labels.map(() => 0)
  }));
  return { labels, seriesList };
}

let trafficCompareMode = false;

function toggleTrafficCompare() {
  trafficCompareMode = !trafficCompareMode;
  renderTrafficView({ skipFetch: true });
}

function drillDownTrafficPageToSeo(pagePath) {
  const dom = activeTrafficDomain || '';
  const targetUrl = dom ? `${dom}${pagePath === '/' ? '' : pagePath}` : '';
  openApp('seo-audit');
  const primEl = document.getElementById('audit-primary-domain');
  if (primEl && targetUrl) primEl.value = targetUrl;
  if (typeof showToast === 'function' && targetUrl) {
    showToast(`Loaded ${targetUrl} in SEO — click Run Live Audit`, 'info');
  }
}

let activeTrafficPagePath = null;

function openTrafficPageDetail(pagePath) {
  const cacheKey = `${activeTrafficDomain}|${activeTrafficRange || '30d'}`;
  const rec = trafficLiveCache[cacheKey];
  const pageObj = (rec?.topPages || []).find(p => p.path === pagePath);
  if (!pageObj) {
    drillDownTrafficPageToSeo(pagePath);
    return;
  }
  activeTrafficPagePath = pagePath;
  document.getElementById('traffic-content-wrap')?.classList.add('hidden');
  document.getElementById('traffic-page-detail')?.classList.remove('hidden');

  const dom = activeTrafficDomain || '';
  const fullUrl = dom ? `https://${dom}${pageObj.path === '/' ? '' : pageObj.path}` : '#';
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('tp-detail-path', pageObj.path || '/');
  setTxt('tp-detail-title', pageObj.title || '');
  const extLink = document.getElementById('tp-detail-ext-link');
  if (extLink) extLink.href = fullUrl;
  const seoBtn = document.getElementById('tp-detail-seo-btn');
  if (seoBtn) seoBtn.onclick = () => drillDownTrafficPageToSeo(pageObj.path);

  const totalSiteVisits = Object.values(rec?.channels || {}).reduce((a, v) => a + (Number(v) || 0), 0);
  const share = totalSiteVisits > 0 ? Math.round(((pageObj.visits || 0) / totalSiteVisits) * 100) : 0;
  const durMin = Math.floor((pageObj.avgSec || 0) / 60);
  const durSec = String((pageObj.avgSec || 0) % 60).padStart(2, '0');

  setTxt('tp-kpi-visits', formatTrafficCompact(pageObj.visits || 0));
  setTxt('tp-kpi-share', `${share}%`);
  setTxt('tp-kpi-time', `${durMin}m ${durSec}s`);
  setTxt('tp-kpi-bounce', `${pageObj.bounce || 0}%`);

  const chMap = pageObj.channels || { direct: pageObj.visits || 0 };
  const pTotal = Math.max(1, pageObj.visits || 0);
  const chEl = document.getElementById('tp-channels-list');
  if (chEl) {
    chEl.innerHTML = TRAFFIC_CHANNEL_DEFS.map(ch => {
      const val = Number(chMap[ch.key]) || 0;
      const pct = Math.round((val / pTotal) * 100);
      return `
        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium text-slate-700">${ch.label}</span>
            <span class="tabular-nums text-slate-500">${val} (${pct}%)</span>
          </div>
          <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full rounded-full" style="width:${pct}%;background:${ch.color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const { labels, seriesList } = buildTrafficTrendSeries({ trend: pageObj.trend, channels: chMap }, activeTrafficRange);
  drawTrafficChannelTrendChart('trafficPageTrendCanvas', labels, seriesList, null);

  const devEl = document.getElementById('tp-devices-list');
  if (devEl) {
    const devs = pageObj.devices || [];
    devEl.innerHTML = devs.length ? devs.map(d => `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-slate-700">${d.label}</span>
          <span class="tabular-nums font-semibold text-slate-900">${d.pct}%</span>
        </div>
        <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div class="h-full rounded-full" style="width:${d.pct}%;background:${d.color}"></div>
        </div>
      </div>
    `).join('') : '<div class="text-xs text-slate-400">No device data</div>';
  }

  const cEl = document.getElementById('tp-countries-list');
  if (cEl) {
    const cs = pageObj.countries || [];
    cEl.innerHTML = cs.length ? cs.map(c => `
      <div class="flex items-center justify-between text-xs">
        <span class="text-slate-700">${c.name}</span>
        <span class="tabular-nums font-medium text-slate-900">${c.pct}%</span>
      </div>
    `).join('') : '<div class="text-xs text-slate-400">No country data</div>';
  }

  const rEl = document.getElementById('tp-referrers-list');
  if (rEl) {
    const refs = pageObj.referrers || [];
    rEl.innerHTML = refs.length ? refs.map(r => `
      <div class="flex items-center justify-between text-xs">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="font-medium text-slate-800 truncate">${r.source}</span>
          <span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] text-slate-500">${r.type}</span>
        </div>
        <span class="tabular-nums font-semibold text-slate-900">${r.visits}</span>
      </div>
    `).join('') : '<div class="text-xs text-slate-400">Direct / No referrers</div>';
  }

  renderTrafficPageBehavior(pageObj);
}

let activeTrafficHeatmapMode = 'clicks';
let activeTrafficPageObjRef = null;

function setTrafficHeatmapMode(mode) {
  activeTrafficHeatmapMode = ['clicks', 'frustration', 'scroll'].includes(mode) ? mode : 'clicks';
  document.querySelectorAll('[data-tp-hm-mode]').forEach(btn => {
    const isActive = btn.getAttribute('data-tp-hm-mode') === activeTrafficHeatmapMode;
    btn.className = isActive
      ? 'px-2.5 py-1 rounded-md font-medium bg-white text-slate-900 shadow-sm'
      : 'px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900';
  });
  const legendEl = document.getElementById('tp-heatmap-legend');
  if (legendEl) {
    if (activeTrafficHeatmapMode === 'clicks') {
      legendEl.innerHTML = '<span>Low density</span><div class="flex items-center gap-1.5"><span class="w-24 h-2 rounded-full" style="background:linear-gradient(90deg,#3b82f6,#10b981,#f59e0b,#ef4444)"></span><span>High click density</span></div>';
    } else if (activeTrafficHeatmapMode === 'frustration') {
      legendEl.innerHTML = '<span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>Rage click (≥3 rapid clicks)</span><span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Dead click (unresponsive)</span>';
    } else {
      legendEl.innerHTML = '<span>Top of page (100% reach)</span><span>Bottom of page (scroll drop-off)</span>';
    }
  }
  if (activeTrafficPageObjRef) {
    drawTrafficPageHeatmap(activeTrafficPageObjRef);
  }
}

function renderTrafficPageBehavior(pageObj) {
  activeTrafficPageObjRef = pageObj;
  const beh = pageObj?.behavior || {
    totalClicks: 0, rageClicks: 0, deadClicks: 0, avgScrollDepth: 0,
    scrollFunnel: { p25: 0, p50: 0, p75: 0, p100: 0 }, clickPoints: [], topElements: []
  };
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('tp-beh-clicks', formatTrafficCompact(beh.totalClicks || 0));
  setTxt('tp-beh-scroll', `${beh.avgScrollDepth || 0}%`);
  setTxt('tp-beh-rage', formatTrafficCompact(beh.rageClicks || 0));
  setTxt('tp-beh-dead', formatTrafficCompact(beh.deadClicks || 0));

  const elList = document.getElementById('tp-elements-list');
  if (elList) {
    const els = beh.topElements || [];
    elList.innerHTML = els.length ? els.map(el => `
      <div class="rounded-lg border border-slate-200/70 bg-slate-50/50 px-3 py-2 flex items-center justify-between gap-2 text-xs">
        <div class="min-w-0">
          <div class="font-mono text-[11px] font-medium text-slate-800 truncate">${el.selector || 'element'}</div>
          ${el.label ? `<div class="text-[11px] text-slate-500 truncate">"${el.label}"</div>` : ''}
        </div>
        <div class="flex items-center gap-1.5 shrink-0 tabular-nums">
          ${el.rageClicks ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-semibold">${el.rageClicks} rage</span>` : ''}
          ${el.deadClicks ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 text-[10px] font-semibold">${el.deadClicks} dead</span>` : ''}
          <span class="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-900">${el.clicks}</span>
        </div>
      </div>
    `).join('') : '<div class="text-xs text-slate-400 py-4 text-center border border-dashed border-slate-200 rounded-xl">No click events recorded for this page yet. Click "Preview Sample Data" to test the heatmap.</div>';
  }

  drawTrafficPageHeatmap(pageObj);
}

function drawTrafficPageHeatmap(pageObj) {
  const canvas = document.getElementById('tp-heatmap-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(320, canvas.parentElement?.clientWidth || 560);
  const height = Math.max(360, canvas.parentElement?.clientHeight || 640);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const isDark = typeof isDarkTheme === 'function' && isDarkTheme();
  const isLiveBg = typeof clarityState !== 'undefined' && clarityState.bgMode === 'live';

  if (!isLiveBg) {
    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(16, 14, width - 32, 28);
    ctx.strokeRect(16, 52, width - 32, 92);
    const colW = (width - 48) / 2;
    ctx.strokeRect(16, 156, colW, 88);
    ctx.strokeRect(32 + colW, 156, colW, 88);
    ctx.strokeRect(16, 256, width - 32, 84);
  }

  const beh = pageObj?.behavior || {};
  const fullH = (isLiveBg && typeof clarityState !== 'undefined' && clarityState.scrollHeight > height) ? clarityState.scrollHeight : height;
  const scrollOff = (isLiveBg && typeof clarityState !== 'undefined' && clarityState.scrollY) ? clarityState.scrollY : 0;
  if (typeof updateClarityScrollRail === 'function') updateClarityScrollRail(beh, height);

  // Horizontal fold lines aligned to full document depth
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = isLiveBg ? 'rgba(15,23,42,0.28)' : (isDark ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.35)');
  ctx.fillStyle = isLiveBg ? '#0f172a' : (isDark ? 'rgba(148,163,184,0.55)' : 'rgba(100,116,139,0.65)');
  ctx.font = '10px Inter, sans-serif';
  [25, 50, 75].forEach(pct => {
    const y = (pct / 100) * fullH - scrollOff;
    if (y < -12 || y > height + 12) return;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
    ctx.fillText(`${pct}%`, 6, y - 4);
  });
  ctx.setLineDash([]);

  const devFilter = typeof clarityState !== 'undefined' ? clarityState.device : 'all';
  const pts = (beh.clickPoints || []).filter(pt => devFilter === 'all' || !pt.device || pt.device === devFilter);

  canvas.onwheel = (ev) => {
    if (!isLiveBg) return;
    const iframe = document.getElementById('clarity-live-iframe');
    if (iframe && iframe.contentWindow) {
      ev.preventDefault();
      iframe.contentWindow.postMessage({ type: 'modu-clarity-scroll-by', deltaY: ev.deltaY }, '*');
    }
  };

  if (activeTrafficHeatmapMode === 'scroll') {
    const funnel = beh.scrollFunnel || { p25: 0, p50: 0, p75: 0, p100: 0 };
    const bands = [
      { label: 'Top (0–25%)', pct: 100, y: 0, h: height * 0.25, color: 'rgba(16,185,129,0.22)' },
      { label: '25–50% depth', pct: funnel.p25 || beh.avgScrollDepth || 0, y: height * 0.25, h: height * 0.25, color: 'rgba(59,130,246,0.20)' },
      { label: '50–75% depth', pct: funnel.p50 || 0, y: height * 0.50, h: height * 0.25, color: 'rgba(245,158,11,0.18)' },
      { label: '75–100% depth', pct: funnel.p75 || 0, y: height * 0.75, h: height * 0.25, color: 'rgba(239,68,68,0.16)' }
    ];
    bands.forEach(b => {
      ctx.fillStyle = b.color;
      ctx.fillRect(0, b.y, width, b.h);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = '600 12px Inter, sans-serif';
      ctx.fillText(`${b.label} — ${b.pct}% of visitors reached`, 24, b.y + b.h / 2 + 4);
    });
    return;
  }

  const filtered = activeTrafficHeatmapMode === 'frustration'
    ? pts.filter(p => p.type === 'rage_click' || p.type === 'dead_click')
    : pts;

  if (!filtered.length) {
    ctx.fillStyle = isDark ? 'rgba(148,163,184,0.7)' : 'rgba(100,116,139,0.75)';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      activeTrafficHeatmapMode === 'frustration' ? 'No rage or dead clicks recorded on this page' : 'No click coordinates recorded yet',
      width / 2,
      height / 2
    );
    ctx.textAlign = 'left';
    return;
  }

  if (activeTrafficHeatmapMode === 'clicks') {
    filtered.forEach(pt => {
      const px = (pt.x / 100) * width;
      const py = (pt.y / 100) * fullH - scrollOff;
      if (py < -40 || py > height + 40) return;
      const grad = ctx.createRadialGradient(px, py, 2, px, py, 26);
      if (pt.type === 'rage_click') {
        grad.addColorStop(0, 'rgba(239,68,68,0.65)');
        grad.addColorStop(0.5, 'rgba(245,158,11,0.35)');
        grad.addColorStop(1, 'rgba(245,158,11,0)');
      } else {
        grad.addColorStop(0, 'rgba(239,68,68,0.45)');
        grad.addColorStop(0.45, 'rgba(16,185,129,0.28)');
        grad.addColorStop(0.8, 'rgba(59,130,246,0.14)');
        grad.addColorStop(1, 'rgba(59,130,246,0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, 26, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    filtered.forEach(pt => {
      const px = (pt.x / 100) * width;
      const py = (pt.y / 100) * fullH - scrollOff;
      if (py < -30 || py > height + 30) return;
      const isRage = pt.type === 'rage_click';
      ctx.fillStyle = isRage ? 'rgba(239,68,68,0.22)' : 'rgba(245,158,11,0.22)';
      ctx.beginPath();
      ctx.arc(px, py, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isRage ? '#ef4444' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  canvas.onwheel = (ev) => {
    if (!isLiveBg) return;
    const iframe = document.getElementById('clarity-live-iframe');
    if (iframe && iframe.contentWindow) {
      ev.preventDefault();
      iframe.contentWindow.postMessage({ type: 'modu-clarity-scroll-by', deltaY: ev.deltaY }, '*');
    }
  };

  canvas.onmousemove = (ev) => {
    const tip = document.getElementById('tp-heatmap-tooltip');
    if (!tip) return;
    const rect = canvas.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const my = ev.clientY - rect.top;
    const hit = filtered.find(pt => Math.hypot((pt.x / 100) * width - mx, ((pt.y / 100) * fullH - scrollOff) - my) <= 18);
    if (!hit) {
      tip.classList.add('hidden');
      return;
    }
    tip.classList.remove('hidden');
    tip.style.left = `${Math.min(width - 180, Math.max(8, mx + 10))}px`;
    tip.style.top = `${Math.max(8, my - 36)}px`;
    const kind = hit.type === 'rage_click' ? 'Rage click' : hit.type === 'dead_click' ? 'Dead click' : 'Click';
    tip.innerHTML = `<div class="font-semibold">${kind} · ${hit.x}%, ${hit.y}%</div><div class="font-mono text-[10px] text-slate-300 truncate">${hit.selector || 'element'}</div>`;
  };
  canvas.onmouseleave = () => document.getElementById('tp-heatmap-tooltip')?.classList.add('hidden');
}

let clarityState = {
  domain: '',
  range: '30d',
  device: 'all',
  pagePath: '/',
  tab: 'overview', // 'overview' | 'insights' | 'events'
  heatmapOpen: false,
  interactMode: false,
  viewport: 'desktop', // 'desktop' | 'mobile'
  bgMode: 'live', // 'live' | 'wireframe'
  drawerOpen: false,
  scrollY: 0,
  scrollHeight: 0,
  clientHeight: 640
};

function updateClarityScrollRail(beh, fallbackHeight) {
  const rail = document.getElementById('clarity-scroll-rail');
  const thumb = document.getElementById('clarity-scroll-thumb');
  const badge = document.getElementById('clarity-scroll-badge');
  if (!rail || !thumb || !badge) return;

  const isLive = clarityState.heatmapOpen && clarityState.bgMode === 'live';
  rail.classList.toggle('hidden', !isLive);
  if (!isLive) return;

  const docH = Math.max(1, clarityState.scrollHeight || fallbackHeight || 640);
  const viewH = Math.max(1, clarityState.clientHeight || fallbackHeight || 640);
  const scrollY = Math.max(0, clarityState.scrollY || 0);
  const viewBottomPct = Math.max(0, Math.min(100, Math.round(((scrollY + viewH) / docH) * 100)));
  const maxScroll = Math.max(1, docH - viewH);
  const thumbPct = docH > viewH ? Math.max(0, Math.min(100, (scrollY / maxScroll) * 100)) : 0;

  const funnel = beh?.scrollFunnel || {};
  const p25 = Number(funnel.p25) || 0;
  const p50 = Number(funnel.p50) || 0;
  const p75 = Number(funnel.p75) || 0;
  const p100 = Number(funnel.p100) || 0;
  let reachPct = 100;
  if (p25 || p50 || p75 || p100) {
    if (viewBottomPct <= 25) reachPct = Math.round(100 - ((100 - p25) * (viewBottomPct / 25)));
    else if (viewBottomPct <= 50) reachPct = Math.round(p25 - ((p25 - p50) * ((viewBottomPct - 25) / 25)));
    else if (viewBottomPct <= 75) reachPct = Math.round(p50 - ((p50 - p75) * ((viewBottomPct - 50) / 25)));
    else reachPct = Math.round(p75 - ((p75 - p100) * ((viewBottomPct - 75) / 25)));
  }

  thumb.style.top = `${thumbPct}%`;
  badge.style.top = `${Math.max(5, Math.min(95, thumbPct))}%`;
  badge.textContent = (p25 || p50 || p75 || p100)
    ? `${viewBottomPct}% depth · ${Math.max(0, Math.min(100, reachPct))}% reach`
    : `${viewBottomPct}% depth`;

  if (!rail.__moduScrubBound) {
    rail.__moduScrubBound = true;
    const scrubTo = (ev) => {
      const rect = rail.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (ev.clientY - rect.top) / Math.max(1, rect.height)));
      const iframe = document.getElementById('clarity-live-iframe');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ type: 'modu-clarity-scroll-to', pct }, '*');
      }
    };
    let dragging = false;
    rail.addEventListener('mousedown', (ev) => { dragging = true; scrubTo(ev); });
    window.addEventListener('mousemove', (ev) => { if (dragging) scrubTo(ev); });
    window.addEventListener('mouseup', () => { dragging = false; });
  }
}

if (typeof window !== 'undefined' && !window.__moduClarityScrollBound) {
  window.__moduClarityScrollBound = true;
  window.addEventListener('message', (ev) => {
    if (ev?.data?.type === 'modu-clarity-scroll') {
      clarityState.scrollY = Number(ev.data.scrollY) || 0;
      clarityState.scrollHeight = Number(ev.data.scrollHeight) || 0;
      clarityState.clientHeight = Number(ev.data.clientHeight) || 640;
      if (clarityState.heatmapOpen && activeTrafficPageObjRef) {
        drawTrafficPageHeatmap(activeTrafficPageObjRef);
      }
    }
  });
}

function openClarityForCurrentPage() {
  clarityState.domain = activeTrafficDomain || '';
  clarityState.range = activeTrafficRange || '30d';
  clarityState.pagePath = activeTrafficPagePath || '/';
  clarityState.heatmapOpen = true;
  openApp('clarity');
}

function switchClarityTab(tab) {
  clarityState.tab = ['overview', 'insights', 'events'].includes(tab) ? tab : 'overview';
  document.querySelectorAll('[data-clarity-tab]').forEach(btn => {
    const isActive = btn.getAttribute('data-clarity-tab') === clarityState.tab;
    btn.className = isActive
      ? 'px-3.5 py-1.5 rounded-lg font-medium bg-[#0f172a] text-white'
      : 'px-3.5 py-1.5 rounded-lg font-medium text-slate-600 hover:text-slate-900';
  });
  ['overview', 'insights', 'events'].forEach(t => {
    document.getElementById(`clarity-sec-${t}`)?.classList.toggle('hidden', t !== clarityState.tab);
  });
}

function openClarityHeatmapPage(pagePath = null) {
  if (pagePath) clarityState.pagePath = pagePath;
  clarityState.heatmapOpen = true;
  renderClarityView({ skipFetch: true });
}

function closeClarityHeatmapPage() {
  clarityState.heatmapOpen = false;
  clarityState.interactMode = false;
  renderClarityView({ skipFetch: true });
}

function setClarityInteractMode(interact) {
  clarityState.interactMode = Boolean(interact);
  document.querySelectorAll('[data-clarity-interact]').forEach(btn => {
    const isActive = (btn.getAttribute('data-clarity-interact') === 'live') === clarityState.interactMode;
    btn.className = isActive
      ? 'px-2.5 py-1 rounded-md font-medium bg-white text-slate-900 shadow-sm'
      : 'px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900';
  });
  const canvas = document.getElementById('tp-heatmap-canvas');
  if (canvas) {
    canvas.classList.toggle('pointer-events-none', clarityState.interactMode);
    canvas.classList.toggle('opacity-20', clarityState.interactMode);
  }
}

function setClarityViewport(vp) {
  clarityState.viewport = vp === 'mobile' ? 'mobile' : 'desktop';
  document.querySelectorAll('[data-clarity-vp]').forEach(btn => {
    const isActive = btn.getAttribute('data-clarity-vp') === clarityState.viewport;
    btn.className = isActive
      ? 'px-2 py-1 rounded-md font-medium bg-white text-slate-900 shadow-sm'
      : 'px-2 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900';
  });
  const frame = document.getElementById('clarity-heatmap-frame');
  if (frame) {
    frame.style.maxWidth = clarityState.viewport === 'mobile' ? '390px' : '100%';
  }
  if (activeTrafficPageObjRef) setTimeout(() => drawTrafficPageHeatmap(activeTrafficPageObjRef), 220);
}

function toggleClarityElementsDrawer(force) {
  clarityState.drawerOpen = typeof force === 'boolean' ? force : !clarityState.drawerOpen;
  const drawer = document.getElementById('clarity-elements-drawer');
  const stage = document.getElementById('clarity-heatmap-stage-col');
  if (drawer && stage) {
    drawer.classList.toggle('hidden', !clarityState.drawerOpen);
    stage.className = clarityState.drawerOpen ? 'lg:col-span-8 space-y-2' : 'lg:col-span-12 space-y-2';
    if (activeTrafficPageObjRef) setTimeout(() => drawTrafficPageHeatmap(activeTrafficPageObjRef), 50);
  }
}

function setClarityDomain(dom) {
  clarityState.domain = dom;
  activeTrafficDomain = dom;
  renderClarityView();
}

function setClarityRange(r) {
  clarityState.range = r || '30d';
  activeTrafficRange = clarityState.range;
  renderClarityView();
}

function setClarityDevice(dev) {
  clarityState.device = dev || 'all';
  renderClarityView({ skipFetch: true });
}

function setClarityPage(p) {
  clarityState.pagePath = p || '/';
  renderClarityView({ skipFetch: true });
}

function setClarityBgMode(mode) {
  clarityState.bgMode = mode === 'wireframe' ? 'wireframe' : 'live';
  document.querySelectorAll('[data-clarity-bg-mode]').forEach(btn => {
    const isActive = btn.getAttribute('data-clarity-bg-mode') === clarityState.bgMode;
    btn.className = isActive
      ? 'px-2 py-1 rounded-md font-medium bg-white text-slate-900 shadow-sm'
      : 'px-2 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900';
  });
  syncClarityLiveIframe();
  if (activeTrafficPageObjRef) drawTrafficPageHeatmap(activeTrafficPageObjRef);
}

function syncClarityLiveIframe() {
  const iframe = document.getElementById('clarity-live-iframe');
  if (!iframe) return;
  if (clarityState.heatmapOpen && clarityState.bgMode === 'live' && clarityState.domain) {
    const p = clarityState.pagePath && clarityState.pagePath.startsWith('/') ? clarityState.pagePath : `/${clarityState.pagePath || ''}`;
    const targetUrl = `/api/clarity-preview?domain=${encodeURIComponent(clarityState.domain)}&path=${encodeURIComponent(p)}`;
    if (iframe.getAttribute('data-loaded-url') !== targetUrl) {
      clarityState.scrollY = 0;
      clarityState.scrollHeight = 0;
      iframe.src = targetUrl;
      iframe.setAttribute('data-loaded-url', targetUrl);
    }
    iframe.classList.remove('hidden');
  } else {
    iframe.classList.add('hidden');
  }
}

function setClarityHeatmapMode(mode) {
  activeTrafficHeatmapMode = ['clicks', 'frustration', 'scroll'].includes(mode) ? mode : 'clicks';
  document.querySelectorAll('[data-clarity-hm-mode]').forEach(btn => {
    const isActive = btn.getAttribute('data-clarity-hm-mode') === activeTrafficHeatmapMode;
    btn.className = isActive
      ? 'px-2.5 py-1 rounded-md font-medium bg-white text-slate-900 shadow-sm'
      : 'px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900';
  });
  const legendEl = document.getElementById('tp-heatmap-legend');
  if (legendEl) {
    if (activeTrafficHeatmapMode === 'clicks') {
      legendEl.innerHTML = '<span>Low density</span><div class="flex items-center gap-1.5"><span class="w-24 h-2 rounded-full" style="background:linear-gradient(90deg,#3b82f6,#10b981,#f59e0b,#ef4444)"></span><span>High click density</span></div>';
    } else if (activeTrafficHeatmapMode === 'frustration') {
      legendEl.innerHTML = '<span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>Rage click (≥3 rapid clicks)</span><span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Dead click (unresponsive)</span>';
    } else {
      legendEl.innerHTML = '<span>Top of page (100% reach)</span><span>Bottom of page (scroll drop-off)</span>';
    }
  }
  if (activeTrafficPageObjRef) drawTrafficPageHeatmap(activeTrafficPageObjRef);
}

function refreshClarityData() {
  if (typeof fetchTrafficForActiveDomain === 'function') {
    fetchTrafficForActiveDomain({ force: true, manual: true });
  }
}

function renderClarityInsightsAndDetails(rec, pageObj) {
  const beh = pageObj?.behavior || {};
  const siteBeh = rec?.behavior || {};
  const insightsEl = document.getElementById('clarity-insights-list');
  if (insightsEl) {
    const items = [];
    const rage = beh.rageClicks || 0;
    const dead = beh.deadClicks || 0;
    const clicks = beh.totalClicks || 0;
    const scroll = beh.avgScrollDepth || 0;
    const topEl = (beh.topElements || [])[0];
    const rageEl = (beh.topElements || []).find(e => e.rageClicks > 0);
    const deadEl = (beh.topElements || []).find(e => e.deadClicks > 0);

    if (rage > 0) {
      items.push({
        sev: 'high',
        title: `${rage} Rage Click${rage === 1 ? '' : 's'} detected${rageEl ? ` on ${rageEl.selector}` : ''}`,
        desc: 'Visitors clicked repeatedly in frustration. Verify click responsiveness, loading state, or broken handler.'
      });
    }
    if (dead > 0) {
      items.push({
        sev: 'med',
        title: `${dead} Dead Click${dead === 1 ? '' : 's'}${deadEl ? ` on ${deadEl.selector}` : ''}`,
        desc: 'Users expect this element to be clickable. Add a link/action or remove pointer-like styling.'
      });
    }
    if (scroll > 0 && scroll < 45) {
      items.push({
        sev: 'med',
        title: `Low scroll depth (${scroll}% average)`,
        desc: 'Most visitors leave before reaching the middle of the page. Move your primary value prop and CTA higher above the fold.'
      });
    } else if (scroll >= 70) {
      items.push({
        sev: 'good',
        title: `Strong scroll engagement (${scroll}% average)`,
        desc: 'Visitors are reading deep into this page. Consider adding a secondary CTA near 60–75% depth.'
      });
    }
    if (topEl && topEl.clicks > 0) {
      items.push({
        sev: 'good',
        title: `Top element: ${topEl.selector} (${topEl.clicks} clicks)`,
        desc: topEl.label ? `CTA "${topEl.label}" captures the highest interaction on ${pageObj.path}.` : `Highest-clicked element on ${pageObj.path}.`
      });
    }
    const mobileShare = (rec?.devices || []).find(d => d.label === 'Mobile')?.pct || 0;
    if (mobileShare >= 65 && clicks === 0) {
      items.push({
        sev: 'med',
        title: `${mobileShare}% Mobile traffic with 0 clicks`,
        desc: 'Mobile visitors are scrolling without tapping. Check mobile above-the-fold CTA visibility and tap target size.'
      });
    }
    if (!items.length) {
      items.push({
        sev: 'info',
        title: 'Waiting for behavior signals',
        desc: 'As visitors scroll and click with t.js installed, rage clicks, dead clicks, and scroll drop-offs will appear here — or click Sample to preview.'
      });
    }

    const badgeMap = {
      high: 'bg-rose-50 border-rose-200/80 text-rose-800',
      med: 'bg-amber-50 border-amber-200/80 text-amber-800',
      good: 'bg-emerald-50 border-emerald-200/80 text-emerald-800',
      info: 'bg-slate-50 border-slate-200/80 text-slate-700'
    };
    insightsEl.innerHTML = items.map(it => `
      <div class="rounded-xl border p-3 ${badgeMap[it.sev] || badgeMap.info}">
        <div class="text-xs font-semibold">${it.title}</div>
        <div class="text-[11px] opacity-85 mt-0.5 leading-relaxed">${it.desc}</div>
      </div>
    `).join('');
  }

  const funnelEl = document.getElementById('clarity-scroll-funnel');
  if (funnelEl) {
    const f = beh.scrollFunnel || { p25: 0, p50: 0, p75: 0, p100: 0 };
    const steps = [
      { lbl: '25% Depth', pct: f.p25 || 0, color: '#10b981' },
      { lbl: '50% Depth', pct: f.p50 || 0, color: '#3b82f6' },
      { lbl: '75% Depth', pct: f.p75 || 0, color: '#f59e0b' },
      { lbl: 'Bottom (95%+)', pct: f.p100 || 0, color: '#ef4444' }
    ];
    funnelEl.innerHTML = steps.map(s => `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-600 font-medium">${s.lbl}</span>
          <span class="tabular-nums font-semibold text-slate-900">${s.pct}%</span>
        </div>
        <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div class="h-full rounded-full" style="width:${s.pct}%;background:${s.color}"></div>
        </div>
      </div>
    `).join('');
  }

  const devEl = document.getElementById('clarity-device-behavior');
  if (devEl) {
    const devs = beh.deviceBehavior || siteBeh.deviceBehavior || [
      { device: 'Desktop', clicks: 0, avgScroll: 0 },
      { device: 'Mobile', clicks: 0, avgScroll: 0 },
      { device: 'Tablet', clicks: 0, avgScroll: 0 }
    ];
    devEl.innerHTML = devs.map(d => `
      <div class="rounded-xl border border-slate-200/70 bg-slate-50/50 px-3 py-2 flex items-center justify-between text-xs">
        <span class="font-medium text-slate-800">${d.device}</span>
        <span class="tabular-nums text-slate-500">${d.clicks} clicks · ${d.avgScroll}% scroll</span>
      </div>
    `).join('');
  }

  const evBody = document.getElementById('clarity-recent-events');
  if (evBody) {
    const evs = (beh.recentEvents && beh.recentEvents.length) ? beh.recentEvents : (siteBeh.recentEvents || []);
    const tagCls = {
      click: 'bg-blue-50 text-blue-700',
      rage_click: 'bg-rose-100 text-rose-700',
      dead_click: 'bg-amber-100 text-amber-700',
      scroll: 'bg-emerald-50 text-emerald-700'
    };
    const tagLbl = { click: 'Click', rage_click: 'Rage Click', dead_click: 'Dead Click', scroll: 'Scroll' };
    evBody.innerHTML = evs.length ? evs.slice(0, 12).map(ev => {
      const ts = ev.createdAt ? new Date(ev.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';
      const detail = ev.type === 'scroll' ? `${ev.scrollPct || 0}% max depth` : `${ev.selector || 'element'}${ev.label ? ` · "${ev.label}"` : ''}`;
      return `
        <tr>
          <td class="py-2.5 px-4"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${tagCls[ev.type] || 'bg-slate-100 text-slate-600'}">${tagLbl[ev.type] || ev.type}</span></td>
          <td class="py-2.5 px-4 font-mono text-[11px] text-slate-700">${ev.path || '/'}</td>
          <td class="py-2.5 px-4 font-mono text-[11px] text-slate-600 truncate max-w-[240px]">${detail}</td>
          <td class="py-2.5 px-4 text-slate-500">${ev.device || 'Desktop'}</td>
          <td class="py-2.5 px-4 text-right tabular-nums text-slate-400">${ts}</td>
        </tr>
      `;
    }).join('') : `<tr><td colspan="5" class="py-6 text-center text-xs text-slate-400">No recent behavior events recorded yet.</td></tr>`;
  }
}

function renderClarityView(opts = {}) {
  if (typeof ensureTrafficDomainsInitialized === 'function') ensureTrafficDomainsInitialized();
  const dom = clarityState.domain || activeTrafficDomain || (typeof trafficDomains !== 'undefined' && trafficDomains[0]) || 'modu.team';
  clarityState.domain = dom;
  activeTrafficDomain = dom;
  const range = clarityState.range || activeTrafficRange || '30d';
  activeTrafficRange = range;

  const domSel = document.getElementById('clarity-domain-select');
  if (domSel && typeof trafficDomains !== 'undefined') {
    domSel.innerHTML = trafficDomains.map(d => `<option value="${d}" ${d === dom ? 'selected' : ''}>${d}</option>`).join('');
  }
  const rngSel = document.getElementById('clarity-range-select');
  if (rngSel) rngSel.value = range;
  const devSel = document.getElementById('clarity-device-select');
  if (devSel) devSel.value = clarityState.device || 'all';

  const cacheKey = `${dom}|${range}`;
  const cached = trafficLiveCache[cacheKey];
  if (!opts.skipFetch && !cached && typeof fetchTrafficForActiveDomain === 'function') {
    fetchTrafficForActiveDomain();
  }
  const rec = cached || (typeof buildEmptyTrafficRecord === 'function' ? buildEmptyTrafficRecord() : { topPages: [], behavior: {} });
  const siteBeh = rec.behavior || { totalClicks: 0, avgScrollDepth: 0, rageClicks: 0, deadClicks: 0 };
  const frictionRate = siteBeh.totalClicks > 0
    ? Math.round((((siteBeh.rageClicks || 0) + (siteBeh.deadClicks || 0)) / siteBeh.totalClicks) * 100)
    : 0;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('clarity-kpi-clicks', formatTrafficCompact(siteBeh.totalClicks || 0));
  setTxt('clarity-kpi-scroll', `${siteBeh.avgScrollDepth || 0}%`);
  setTxt('clarity-kpi-rage', formatTrafficCompact(siteBeh.rageClicks || 0));
  setTxt('clarity-kpi-dead', formatTrafficCompact(siteBeh.deadClicks || 0));
  setTxt('clarity-kpi-friction', `${frictionRate}%`);

  const pages = rec.topPages || [];
  const pageSel = document.getElementById('clarity-page-select');
  if (pageSel) {
    const optsList = pages.length ? pages.map(p => p.path) : ['/'];
    if (!optsList.includes(clarityState.pagePath)) clarityState.pagePath = optsList[0];
    pageSel.innerHTML = optsList.map(p => `<option value="${p}" ${p === clarityState.pagePath ? 'selected' : ''}>${p}</option>`).join('');
  }

  let pageObj = pages.find(p => p.path === clarityState.pagePath) || pages[0] || {
    path: clarityState.pagePath || '/',
    behavior: { totalClicks: 0, rageClicks: 0, deadClicks: 0, avgScrollDepth: 0, scrollFunnel: { p25: 0, p50: 0, p75: 0, p100: 0 }, clickPoints: [], topElements: [], deviceBehavior: [], recentEvents: [] }
  };

  const mainWrap = document.getElementById('clarity-main-wrap');
  const hmPage = document.getElementById('clarity-heatmap-page');
  if (mainWrap && hmPage) {
    mainWrap.classList.toggle('hidden', clarityState.heatmapOpen);
    hmPage.classList.toggle('hidden', !clarityState.heatmapOpen);
  }
  switchClarityTab(clarityState.tab);
  setClarityInteractMode(clarityState.interactMode);

  syncClarityLiveIframe();
  renderTrafficPageBehavior(pageObj);
  renderClarityInsightsAndDetails(rec, pageObj);

  const previewEl = document.getElementById('clarity-top-insight-preview');
  const firstInsight = document.querySelector('#clarity-insights-list > div');
  if (previewEl) {
    previewEl.innerHTML = firstInsight ? firstInsight.outerHTML : '<div class="text-xs text-slate-400">No insights yet.</div>';
  }

  const globalElsEl = document.getElementById('clarity-global-elements');
  if (globalElsEl) {
    const els = siteBeh.topElements || pageObj?.behavior?.topElements || [];
    globalElsEl.innerHTML = els.length ? els.map(el => `
      <div class="rounded-lg border border-slate-200/70 bg-slate-50/50 px-3 py-2 flex items-center justify-between gap-2 text-xs">
        <div class="min-w-0">
          <div class="font-mono text-[11px] font-medium text-slate-800 truncate">${el.selector || 'element'}</div>
          ${el.label ? `<div class="text-[11px] text-slate-500 truncate">"${el.label}"</div>` : ''}
        </div>
        <span class="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-900 tabular-nums">${el.clicks}</span>
      </div>
    `).join('') : '<div class="text-xs text-slate-400">No clicked elements yet.</div>';
  }

  const pagesBody = document.getElementById('clarity-pages-table-body');
  if (pagesBody) {
    const ranked = [...pages].map(p => ({
      path: p.path,
      clicks: p.behavior?.totalClicks || 0,
      scroll: p.behavior?.avgScrollDepth || 0,
      rage: p.behavior?.rageClicks || 0,
      dead: p.behavior?.deadClicks || 0
    })).sort((a, b) => ((b.rage + b.dead) - (a.rage + a.dead)) || (b.clicks - a.clicks));
    pagesBody.innerHTML = ranked.length ? ranked.map(r => `
      <tr onclick="openClarityHeatmapPage('${r.path}')" class="cursor-pointer hover:bg-slate-50/80 transition-colors">
        <td class="py-3 px-4 font-mono font-medium text-slate-900">${r.path}</td>
        <td class="py-3 px-4 text-right tabular-nums text-slate-700">${r.clicks}</td>
        <td class="py-3 px-4 text-right tabular-nums text-slate-700">${r.scroll}%</td>
        <td class="py-3 px-4 text-right tabular-nums">
          ${(r.rage + r.dead) > 0 ? `<span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold">${r.rage} rage · ${r.dead} dead</span>` : '<span class="text-slate-400">0</span>'}
        </td>
        <td class="py-3 px-4 text-right">
          <span class="text-[11px] font-medium text-slate-600 hover:text-slate-900">Heatmap →</span>
        </td>
      </tr>
    `).join('') : `<tr><td colspan="5" class="py-8 text-center text-xs text-slate-400">No pages recorded yet. Click Sample to preview.</td></tr>`;
  }
}

function seedSampleHeatmapForClarity() {
  if (!activeTrafficPageObjRef) {
    activeTrafficPageObjRef = { path: clarityState.pagePath || '/', behavior: {} };
  }
  seedSampleHeatmapForPage();
  activeTrafficPageObjRef.behavior.deviceBehavior = [
    { device: 'Desktop', clicks: 26, avgScroll: 74 },
    { device: 'Mobile', clicks: 19, avgScroll: 61 },
    { device: 'Tablet', clicks: 3, avgScroll: 65 }
  ];
  activeTrafficPageObjRef.behavior.recentEvents = [
    { type: 'rage_click', path: activeTrafficPageObjRef.path || '/', device: 'Mobile', selector: 'div.pricing-toggle', label: 'Annual billing', createdAt: new Date().toISOString() },
    { type: 'dead_click', path: activeTrafficPageObjRef.path || '/', device: 'Desktop', selector: 'span.feature-badge', label: 'Included', createdAt: new Date().toISOString() },
    { type: 'click', path: activeTrafficPageObjRef.path || '/', device: 'Desktop', selector: 'button.hero-primary', label: 'Get Started', createdAt: new Date().toISOString() },
    { type: 'scroll', path: activeTrafficPageObjRef.path || '/', device: 'Mobile', scrollPct: 68, createdAt: new Date().toISOString() }
  ];
  renderClarityInsightsAndDetails({ behavior: activeTrafficPageObjRef.behavior, devices: [{ label: 'Mobile', pct: 40 }] }, activeTrafficPageObjRef);
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('clarity-kpi-clicks', '48');
  setTxt('clarity-kpi-scroll', '68%');
  setTxt('clarity-kpi-rage', '4');
  setTxt('clarity-kpi-dead', '9');
  setTxt('clarity-kpi-friction', '27%');
}

function seedSampleHeatmapForPage() {
  if (!activeTrafficPageObjRef) return;
  activeTrafficPageObjRef.behavior = {
    totalClicks: 48,
    rageClicks: 4,
    deadClicks: 9,
    avgScrollDepth: 68,
    scrollSamples: 12,
    scrollFunnel: { p25: 92, p50: 74, p75: 46, p100: 21 },
    clickPoints: [
      { x: 78, y: 8, type: 'click', selector: 'a.nav-cta', label: 'Book Demo' },
      { x: 79, y: 9, type: 'click', selector: 'a.nav-cta', label: 'Book Demo' },
      { x: 32, y: 29, type: 'click', selector: 'button.hero-primary', label: 'Get Started' },
      { x: 33, y: 28, type: 'click', selector: 'button.hero-primary', label: 'Get Started' },
      { x: 31, y: 30, type: 'click', selector: 'button.hero-primary', label: 'Get Started' },
      { x: 64, y: 54, type: 'rage_click', selector: 'div.pricing-toggle', label: 'Annual billing' },
      { x: 65, y: 55, type: 'rage_click', selector: 'div.pricing-toggle', label: 'Annual billing' },
      { x: 24, y: 61, type: 'dead_click', selector: 'span.feature-badge', label: 'Included' },
      { x: 48, y: 82, type: 'dead_click', selector: 'img.partner-logo', label: '' }
    ],
    topElements: [
      { selector: 'button.hero-primary', label: 'Get Started', clicks: 22, rageClicks: 0, deadClicks: 0 },
      { selector: 'a.nav-cta', label: 'Book Demo', clicks: 13, rageClicks: 0, deadClicks: 0 },
      { selector: 'div.pricing-toggle', label: 'Annual billing', clicks: 7, rageClicks: 4, deadClicks: 0 },
      { selector: 'span.feature-badge', label: 'Included', clicks: 6, rageClicks: 0, deadClicks: 6 }
    ]
  };
  renderTrafficPageBehavior(activeTrafficPageObjRef);
  if (typeof showToast === 'function') showToast('Sample heatmap & frustration signals loaded', 'success');
}

function closeTrafficPageDetail() {
  activeTrafficPagePath = null;
  document.getElementById('traffic-page-detail')?.classList.add('hidden');
  document.getElementById('traffic-content-wrap')?.classList.remove('hidden');
}

function drillDownCompetitorTo(appId, domain) {
  openApp(appId);
  const inputId = appId === 'aeo-seo' ? 'aeo-live-competitors' : 'audit-competitor-domains';
  const el = document.getElementById(inputId);
  if (el && domain) {
    const cur = el.value.split(',').map(s => s.trim()).filter(Boolean);
    if (!cur.some(d => d.toLowerCase() === domain.toLowerCase())) {
      cur.push(domain);
      el.value = cur.join(', ');
    }
    if (appId === 'aeo-seo') {
      if (typeof toggleLiveAeoPanel === 'function') toggleLiveAeoPanel(true);
      if (typeof renderAeoCompetitorChips === 'function') renderAeoCompetitorChips();
    } else if (typeof renderAuditCompetitorChips === 'function') {
      renderAuditCompetitorChips();
    }
  }
  if (typeof showToast === 'function') showToast(`Focused ${domain} in ${appId === 'aeo-seo' ? 'AEO' : 'SEO'}`, 'info');
}

function drawTrafficChannelTrendChart(canvasId, labels, seriesList, prevTotals = null) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  if (!canvas.dataset.baseHeight) {
    canvas.dataset.baseHeight = String(Number(canvas.getAttribute('height')) || 230);
  }
  const baseHeight = Number(canvas.dataset.baseHeight) || 230;

  const visibleSeries = seriesList.filter(s => !trafficHiddenChannels.has(s.key));
  const hasPrev = trafficCompareMode && Array.isArray(prevTotals) && prevTotals.length > 0;
  const allVals = [
    ...visibleSeries.flatMap(s => s.values || []),
    ...(hasPrev ? prevTotals : [])
  ];
  const rawMax = Math.max(10, ...allVals);
  const mag = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const niceMax = Math.ceil((rawMax * 1.12) / mag) * mag;

  canvas._trafficMeta = { labels, visibleSeries, prevTotals: hasPrev ? prevTotals : null, maxVal: niceMax, hoverIdx: -1 };

  const renderTrend = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width || 620));
    const height = baseHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const padL = 42, padR = 24, padT = 14, padB = 22;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';
    canvas._trafficMeta.padL = padL;
    canvas._trafficMeta.plotW = plotW;

    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 0.25, 0.5, 0.75, 1].forEach(frac => {
      const y = padT + plotH - frac * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      const lbl = frac === 0 ? '0' : formatTrafficCompact(niceMax * frac);
      ctx.fillText(lbl, 4, y + 3);
    });
    ctx.setLineDash([]);

    const n = Math.max(1, labels.length);
    const getX = i => (n === 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW);
    const getY = v => padT + plotH - (Math.min(niceMax, Math.max(0, v)) / niceMax) * plotH;

    if (hoverIdx >= 0 && hoverIdx < n) {
      const hx = getX(hoverIdx);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hx, padT);
      ctx.lineTo(hx, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (hasPrev) {
      const prevPts = prevTotals.map((v, i) => ({ x: getX(i), y: getY(v), v }));
      ctx.save();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      prevPts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else {
          const prev = prevPts[i - 1];
          const cx = (prev.x + p.x) / 2;
          ctx.bezierCurveTo(cx, prev.y, cx, p.y, p.x, p.y);
        }
      });
      ctx.stroke();
      ctx.restore();
    }

    const traceCurve = pts => {
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else {
          const prev = pts[i - 1];
          const cx = (prev.x + p.x) / 2;
          ctx.bezierCurveTo(cx, prev.y, cx, p.y, p.x, p.y);
        }
      });
    };

    visibleSeries.forEach(s => {
      const pts = (s.values || []).map((v, i) => ({ x: getX(i), y: getY(v), v }));
      if (pts.length === 0) return;

      if (pts.length > 1) {
        ctx.save();
        traceCurve(pts);
        ctx.lineTo(pts[pts.length - 1].x, padT + plotH);
        ctx.lineTo(pts[0].x, padT + plotH);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
        grad.addColorStop(0, s.color);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 0.11;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = s.color;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      traceCurve(pts);
      ctx.stroke();

      if (hoverIdx >= 0 && hoverIdx < pts.length) {
        const hp = pts[hoverIdx];
        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    ctx.textAlign = 'center';
    labels.forEach((lbl, i) => {
      ctx.fillText(String(lbl), getX(i), height - 6);
    });
    ctx.textAlign = 'left';
  };

  canvas._renderTrafficTrend = renderTrend;
  renderTrend(-1);

  if (!canvas._hasTrafficHover) {
    canvas._hasTrafficHover = true;
    canvas.style.cursor = 'crosshair';
    canvas.addEventListener('mousemove', e => {
      const meta = canvas._trafficMeta;
      if (!meta || !meta.labels?.length) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const n = meta.labels.length;
      let idx = 0;
      if (n > 1) {
        const rel = Math.max(0, Math.min(1, (x - meta.padL) / Math.max(1, meta.plotW)));
        idx = Math.round(rel * (n - 1));
      }
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        canvas._renderTrafficTrend?.(idx);
      }
      let html = `<div class="font-semibold text-slate-900 mb-1">${meta.labels[idx]}</div>`;
      meta.visibleSeries.forEach(s => {
        const v = s.values?.[idx] ?? 0;
        html += `<div class="flex items-center justify-between gap-4"><span style="color:${s.color}">${s.label}</span><span class="tabular-nums font-medium">${formatTrafficCompact(v)}</span></div>`;
      });
      if (meta.prevTotals) {
        html += `<div class="flex items-center justify-between gap-4 pt-1 mt-1 border-t border-slate-100 text-slate-500"><span>Previous Period</span><span class="tabular-nums font-medium">${formatTrafficCompact(meta.prevTotals[idx] ?? 0)}</span></div>`;
      }
      showChartTooltip(e.clientX, e.clientY, html);
    });
    canvas.addEventListener('mouseleave', () => {
      if (canvas._trafficMeta && canvas._trafficMeta.hoverIdx !== -1) {
        canvas._trafficMeta.hoverIdx = -1;
        canvas._renderTrafficTrend?.(-1);
      }
      hideChartTooltip();
    });
  }
}

function toggleTrafficLegendChannel(key) {
  if (trafficHiddenChannels.has(key)) trafficHiddenChannels.delete(key);
  else if (trafficHiddenChannels.size < TRAFFIC_CHANNEL_DEFS.length - 1) trafficHiddenChannels.add(key);
  renderTrafficView();
}

function onTrafficDomainChange(domain) {
  activeTrafficDomain = normalizeTrafficDomain(domain) || trafficDomains[0];
  renderTrafficView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function setTrafficRange(range) {
  activeTrafficRange = range || '30d';
  renderTrafficView();
}

function toggleTrafficDomainForm(forceState) {
  const panel = document.getElementById('traffic-domain-form-panel');
  if (!panel) return;
  const shouldShow = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !shouldShow);
  if (shouldShow) document.getElementById('traffic-new-domain-input')?.focus();
}

function addTrafficDomain() {
  const input = document.getElementById('traffic-new-domain-input');
  const norm = normalizeTrafficDomain(input?.value);
  if (!norm) return;
  if (!trafficDomains.includes(norm)) trafficDomains.push(norm);
  activeTrafficDomain = norm;
  if (input) input.value = '';
  toggleTrafficDomainForm(false);
  renderTrafficView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function removeSelectedTrafficDomain() {
  if (trafficDomains.length <= 1) return;
  trafficDomains = trafficDomains.filter(d => d !== activeTrafficDomain);
  activeTrafficDomain = trafficDomains[0];
  toggleTrafficDomainForm(false);
  renderTrafficView();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function getTrafficSnippetHtml(domain) {
  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://modu.team';
  return `<script defer src="${origin}/t.js" data-domain="${domain}"><\/script>`;
}

function toggleTrafficInstallPanel(forceState) {
  const panel = document.getElementById('traffic-install-panel');
  if (!panel) return;
  const shouldShow = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !shouldShow);
  if (shouldShow) {
    ensureTrafficDomainsInitialized();
    const lbl = document.getElementById('traffic-install-domain-label');
    if (lbl) lbl.textContent = activeTrafficDomain;
    const codeEl = document.getElementById('traffic-snippet-code');
    if (codeEl) codeEl.textContent = getTrafficSnippetHtml(activeTrafficDomain);
  }
}

function copyTrafficSnippet(btn) {
  const txt = getTrafficSnippetHtml(activeTrafficDomain);
  navigator.clipboard?.writeText(txt).catch(() => {});
  if (btn) {
    const prev = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = prev; }, 1400);
  }
}

function copyTrafficSql(btn) {
  const sql = document.getElementById('traffic-sql-code')?.textContent || '';
  navigator.clipboard?.writeText(sql).catch(() => {});
  if (btn) {
    const prev = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = prev; }, 1400);
  }
}

async function sendTestTrafficPing(btn) {
  ensureTrafficDomainsInitialized();
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Sending...';
  }
  try {
    const sid = `test_${Date.now()}`;
    let stored = false;
    let errMsg = '';
    try {
      const r = await fetch('/api/collect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'pageview',
          domain: activeTrafficDomain,
          path: '/',
          title: `${activeTrafficDomain} — Home`,
          referrer: 'https://www.google.com/',
          device: 'Desktop',
          sid
        })
      });
      if (r.ok) {
        const res = await r.json();
        if (res?.stored === 'supabase' || res?.stored === 'memory') {
          if (res.stored === 'supabase') stored = true;
          else if (res.detail) errMsg = res.detail;
        }
      }
    } catch (e) {
      errMsg = e?.message || '';
    }

    if (!stored) {
      const client = typeof initSupabaseClient === 'function' ? initSupabaseClient() : null;
      if (client) {
        const { error: insErr } = await client.from('traffic_events').insert({
          domain: activeTrafficDomain,
          event_type: 'pageview',
          path: '/',
          title: `${activeTrafficDomain} — Home`,
          channel: 'search',
          referrer_host: 'google.com',
          device: 'Desktop',
          country: 'NO',
          visitor_id: `v_${Date.now()}`,
          session_id: sid,
          duration_sec: 45
        });
        if (insErr) {
          errMsg = insErr.message;
        } else {
          stored = true;
        }
      }
    }

    await fetchTrafficForActiveDomain({ force: true });
    if (!stored) {
      if (btn) btn.textContent = 'Error';
      if (typeof showToast === 'function') showToast(errMsg || 'Could not save visit to Supabase', 'error');
    } else {
      if (btn) btn.textContent = 'Sent!';
      if (typeof showToast === 'function') showToast(`Test visit recorded for ${activeTrafficDomain}`, 'success');
    }
  } catch (err) {
    console.warn('Test ping failed:', err);
    if (btn) btn.textContent = 'Failed';
    if (typeof showToast === 'function') showToast('Failed to send test visit', 'error');
  } finally {
    setTimeout(() => {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Send Test Visit';
      }
    }, 1000);
  }
}

function renderTrafficView(opts = {}) {
  ensureTrafficDomainsInitialized();
  const sel = document.getElementById('traffic-domain-select');
  if (sel) {
    sel.innerHTML = trafficDomains.map(d => `<option value="${d}" ${d === activeTrafficDomain ? 'selected' : ''}>${d}</option>`).join('');
  }
  const rmBtn = document.getElementById('traffic-remove-domain-btn');
  if (rmBtn) rmBtn.disabled = trafficDomains.length <= 1;

  document.querySelectorAll('.traffic-range-btn').forEach(btn => {
    const active = btn.dataset.range === activeTrafficRange;
    btn.className = active
      ? 'traffic-range-btn px-2.5 py-1 rounded-md text-[11px] font-medium bg-white text-slate-900 shadow-xs transition-colors'
      : 'traffic-range-btn px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-500 hover:text-slate-900 transition-colors';
  });

  const cacheKey = `${activeTrafficDomain}|${activeTrafficRange}`;
  const cached = trafficLiveCache[cacheKey];
  const rec = cached || buildEmptyTrafficRecord();

  if (!opts.skipFetch) {
    fetchTrafficForActiveDomain();
  }

  const pillEl = document.getElementById('traffic-status-pill');
  if (pillEl) {
    if (!cached) {
      pillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/70 transition-colors';
      pillEl.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span><span>Checking...</span>';
    } else if (cached.hasEvents) {
      let lastLabel = 'Live';
      if (cached.lastEventAt) {
        const d = new Date(cached.lastEventAt);
        if (!isNaN(d.getTime())) {
          lastLabel = `Live · Last ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
          pillEl.title = `Last event received: ${d.toLocaleString()}`;
        }
      }
      pillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100/70 transition-colors';
      pillEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>${lastLabel}</span>`;
    } else {
      pillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200/80 hover:bg-amber-100/70 transition-colors';
      pillEl.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span><span>No visits yet · Setup →</span>';
    }
  }

  const lbl = document.getElementById('traffic-install-domain-label');
  if (lbl) lbl.textContent = activeTrafficDomain;
  const codeEl = document.getElementById('traffic-snippet-code');
  if (codeEl) codeEl.textContent = getTrafficSnippetHtml(activeTrafficDomain);

  const sqlBox = document.getElementById('traffic-sql-setup-box');
  if (sqlBox) {
    sqlBox.classList.toggle('hidden', !(cached && cached.setupRequired));
  }

  const chTotals = TRAFFIC_CHANNEL_DEFS.map(ch => ({
    ...ch,
    value: Number(rec.channels?.[ch.key]) || 0
  }));
  const grandTotal = chTotals.reduce((a, c) => a + c.value, 0);
  const uniqueTotal = Number(rec.uniqueVisitors) || 0;
  const uniqueRatio = grandTotal > 0 ? Math.round((uniqueTotal / grandTotal) * 100) : 0;
  const aiItem = chTotals.find(c => c.key === 'ai');
  const aiShare = grandTotal > 0 && aiItem ? ((aiItem.value / grandTotal) * 100).toFixed(1) : '0.0';
  const durMin = Math.floor((rec.avgDurationSec || 0) / 60);
  const durSec = String((rec.avgDurationSec || 0) % 60).padStart(2, '0');

  const cmpBtn = document.getElementById('traffic-compare-btn');
  if (cmpBtn) {
    cmpBtn.className = trafficCompareMode
      ? 'h-8 px-2.5 rounded-lg border border-[#0f172a] bg-[#0f172a] text-white text-xs font-medium transition-colors'
      : 'h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-600 transition-colors';
  }

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('traffic-kpi-visits', formatTrafficCompact(grandTotal));
  const deltaEl = document.getElementById('traffic-kpi-visits-delta');
  if (deltaEl) {
    const prevVisits = rec.previous?.totalVisits;
    if (cached && typeof prevVisits === 'number' && prevVisits > 0) {
      const pct = ((grandTotal - prevVisits) / prevVisits) * 100;
      const sign = pct >= 0 ? '+' : '';
      deltaEl.textContent = `${sign}${pct.toFixed(1)}% vs prev`;
      deltaEl.className = `text-[11px] font-semibold tabular-nums ${pct >= 0 ? 'text-emerald-600' : 'text-rose-500'}`;
    } else {
      deltaEl.textContent = cached ? (cached.hasEvents ? 'Live' : 'No visits yet') : 'Loading...';
      deltaEl.className = `text-[11px] font-semibold tabular-nums ${cached?.hasEvents ? 'text-emerald-600' : 'text-slate-400'}`;
    }
  }
  setTxt('traffic-kpi-unique', formatTrafficCompact(uniqueTotal));
  setTxt('traffic-kpi-unique-ratio', `${uniqueRatio}% of visits`);
  setTxt('traffic-kpi-duration', `${durMin}m ${durSec}s`);
  setTxt('traffic-kpi-pages-session', `${(rec.pagesPerSession || 0).toFixed(1)} pages/visit`);
  setTxt('traffic-kpi-bounce', `${(rec.bounceRate || 0).toFixed(1)}%`);
  setTxt('traffic-kpi-ai-share', `${aiShare}% AI traffic`);
  setTxt('traffic-beh-clicks', formatTrafficCompact(rec.behavior?.totalClicks || 0));
  setTxt('traffic-beh-scroll', `${rec.behavior?.avgScrollDepth || 0}%`);
  setTxt('traffic-beh-rage', formatTrafficCompact(rec.behavior?.rageClicks || 0));
  setTxt('traffic-beh-dead', formatTrafficCompact(rec.behavior?.deadClicks || 0));
  setTxt('traffic-trend-domain-badge', activeTrafficDomain);
  setTxt('traffic-hero-total', formatTrafficCompact(grandTotal));
  setTxt('traffic-hero-sub', `${activeTrafficRange} total visits`);

  const legendEl = document.getElementById('traffic-channel-legend');
  if (legendEl) {
    legendEl.innerHTML = TRAFFIC_CHANNEL_DEFS.map(ch => {
      const hidden = trafficHiddenChannels.has(ch.key);
      return `
        <button type="button" onclick="toggleTrafficLegendChannel('${ch.key}')" class="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity ${hidden ? 'opacity-35 line-through' : 'text-slate-700 hover:text-slate-900'}">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${ch.color}"></span>
          <span>${ch.label}</span>
        </button>
      `;
    }).join('') + (trafficCompareMode ? `<span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400"><span class="w-3 border-t-2 border-dashed border-slate-400"></span>Previous Period</span>` : '');
  }

  const barsEl = document.getElementById('traffic-channel-bars');
  if (barsEl) {
    barsEl.innerHTML = chTotals.map(ch => {
      const pct = grandTotal > 0 ? Math.round((ch.value / grandTotal) * 100) : 0;
      return `
        <div class="space-y-1.5">
          <div class="grid grid-cols-3 items-center text-xs">
            <span class="font-medium text-slate-700">${ch.label}</span>
            <span class="text-center text-slate-400 tabular-nums">${pct}%</span>
            <span class="text-right font-semibold text-slate-800 tabular-nums">${formatTrafficCompact(ch.value)}</span>
          </div>
          <div class="h-2.5 w-full rounded-md bg-slate-100 overflow-hidden">
            <div class="h-full rounded-md transition-all duration-300" style="width:${Math.max(pct, ch.value > 0 ? 2 : 0)}%; background:${ch.color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const { labels, seriesList } = buildTrafficTrendSeries(rec, activeTrafficRange);
  drawTrafficChannelTrendChart('trafficChannelTrendCanvas', labels, seriesList, rec.previous?.bucketTotals || null);

  const pagesBody = document.getElementById('traffic-top-pages-body');
  if (pagesBody) {
    const pages = rec.topPages || [];
    if (pages.length === 0) {
      pagesBody.innerHTML = `<tr><td colspan="5" class="py-8 px-4 text-center text-xs text-slate-400">No tracked pageviews yet for ${activeTrafficDomain}.</td></tr>`;
    } else {
      const maxP = Math.max(1, ...pages.map(p => p.visits || 0));
      pagesBody.innerHTML = pages.map(p => {
        const m = Math.floor((p.avgSec || 0) / 60);
        const s = String((p.avgSec || 0) % 60).padStart(2, '0');
        const share = grandTotal > 0 ? Math.round(((p.visits || 0) / grandTotal) * 100) : 0;
        const barW = Math.round(((p.visits || 0) / maxP) * 100);
        const safePath = String(p.path || '/').replace(/'/g, "\\'");
        return `
          <tr onclick="openTrafficPageDetail('${safePath}')" title="View page analytics" class="group cursor-pointer hover:bg-slate-50/90 transition-colors">
            <td class="py-3 px-4">
              <div class="flex items-center gap-1.5">
                <span class="font-medium text-slate-900 group-hover:text-indigo-600">${p.path}</span>
                <span class="opacity-0 group-hover:opacity-100 text-[10px] text-indigo-500 transition-opacity">Details →</span>
                <button type="button" onclick="event.stopPropagation(); openApp('clarity', 'heatmap');" title="View heatmap in Clarity" class="opacity-0 group-hover:opacity-100 px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-[10px] font-medium text-slate-600 transition-opacity">Heatmap</button>
              </div>
              <div class="text-[11px] text-slate-400">${p.title || ''}</div>
            </td>
            <td class="py-3 px-4 text-right font-semibold text-slate-800 tabular-nums">${formatTrafficCompact(p.visits || 0)}</td>
            <td class="py-3 px-4 text-right text-slate-600 tabular-nums">${m}m ${s}s</td>
            <td class="py-3 px-4 text-right text-slate-600 tabular-nums">${p.bounce || 0}%</td>
            <td class="py-3 px-4">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-full bg-[#0f172a]" style="width:${barW}%"></div>
                </div>
                <span class="text-[10px] text-slate-400 tabular-nums w-7 text-right">${share}%</span>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  const devicesEl = document.getElementById('traffic-devices-list');
  if (devicesEl) {
    devicesEl.innerHTML = (rec.devices || []).map(d => `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-slate-700">${d.label}</span>
          <span class="font-semibold text-slate-900 tabular-nums">${d.pct}%</span>
        </div>
        <div class="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div class="h-full rounded-full" style="width:${d.pct}%; background:${d.color}"></div>
        </div>
      </div>
    `).join('');
  }

  const countriesEl = document.getElementById('traffic-countries-list');
  if (countriesEl) {
    const countries = rec.countries || [];
    countriesEl.innerHTML = countries.length === 0
      ? `<div class="text-xs text-slate-400">No country data yet.</div>`
      : countries.map(c => `
        <div class="flex items-center justify-between gap-3 text-xs">
          <span class="text-slate-700 font-medium">${c.name}</span>
          <div class="flex items-center gap-2 w-36">
            <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full rounded-full bg-blue-500" style="width:${c.pct}%"></div>
            </div>
            <span class="text-[11px] text-slate-500 tabular-nums w-8 text-right">${c.pct}%</span>
          </div>
        </div>
      `).join('');
  }

  const refEl = document.getElementById('traffic-referrers-list');
  if (refEl) {
    const refs = rec.referrers || [];
    refEl.innerHTML = refs.length === 0
      ? `<div class="text-xs text-slate-400">No external referrers yet.</div>`
      : refs.map(r => `
        <div class="flex items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <span class="font-medium text-slate-800 truncate">${r.source}</span>
            <span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500">${r.type}</span>
          </div>
          <span class="font-semibold text-slate-900 tabular-nums">${formatTrafficCompact(r.visits || 0)}</span>
        </div>
      `).join('');
  }
}

let reportsYear = '2026';
let reportsMetric = 'cost';
let reportsChannelMetric = 'cost';
let activeReportChannel = null;
let reportsMetricsByYear = {};

function ensureReportsChannelMetrics(year, channel) {
  if (!reportsMetricsByYear[year]) reportsMetricsByYear[year] = {};
  if (!reportsMetricsByYear[year][channel]) reportsMetricsByYear[year][channel] = {};
  CHANNEL_GOAL_DEFS.forEach(g => {
    if (!Array.isArray(reportsMetricsByYear[year][channel][g.key]) || reportsMetricsByYear[year][channel][g.key].length !== 12) {
      reportsMetricsByYear[year][channel][g.key] = Array(12).fill(0);
    }
  });
  if (!Array.isArray(reportsMetricsByYear[year][channel].cpc) || reportsMetricsByYear[year][channel].cpc.length !== 12) {
    reportsMetricsByYear[year][channel].cpc = Array(12).fill(0);
  }
  return reportsMetricsByYear[year][channel];
}

function ensureReportsBudgetRow(year, channel) {
  if (!budgetData[year]) budgetData[year] = {};
  if (!budgetData[year][channel]) {
    budgetData[year][channel] = {
      planned: Array(12).fill(0),
      actual: Array(12).fill(0)
    };
  }
  return budgetData[year][channel];
}

function formatGoalValue(goalDef, val) {
  const num = Number(val) || 0;
  if (goalDef.format === 'pct') return `${num.toFixed(2)}%`;
  if (goalDef.format === 'dec') return `${num.toFixed(2)}x`;
  return Math.round(num).toLocaleString();
}

function aggregateChannelGoalValue(channelName, mRow, goalKey) {
  const def = getGoalDef(goalKey);
  const arr = (mRow && Array.isArray(mRow[goalKey])) ? mRow[goalKey] : Array(12).fill(0);
  if (def.agg === 'avg') {
    const nonZero = arr.filter(v => v > 0);
    return nonZero.length > 0 ? nonZero.reduce((a, b) => a + b, 0) / nonZero.length : 0;
  }
  let total = arr.reduce((a, b) => a + b, 0);
  if (goalKey === 'leads') {
    total += (leadEntries || []).filter(l => String(l.source || l.channel || '').toLowerCase() === channelName.toLowerCase()).length;
  }
  return total;
}

function handleReportsYearChange() {
  const sel = document.getElementById('reports-year-select');
  if (sel) requestYearChange(sel.value, sel);
}

let reportsViewMode = 'monthly';
let reportsSelectedMonth = new Date().getMonth();
let reportsCompareYear = '';
let reportsChartType = 'bar';
let reportsCompareMode = '';
let reportsCompareMetric = 'pipeline';

function toggleReportsFilterPanel(force) {
  const panel = document.getElementById('mr-filter-panel');
  const btn = document.getElementById('mr-filter-btn');
  if (!panel) return;
  const show = typeof force === 'boolean' ? force : panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !show);
  if (btn) {
    btn.className = show
      ? 'h-8 w-8 rounded-lg bg-[#0f172a] text-white inline-flex items-center justify-center transition-colors'
      : 'h-8 w-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 inline-flex items-center justify-center transition-colors';
  }
}

function setReportsChartType(type) {
  reportsChartType = type === 'line' ? 'line' : 'bar';
  const bBtn = document.getElementById('mr-chart-type-bar');
  const lBtn = document.getElementById('mr-chart-type-line');
  if (bBtn && lBtn) {
    bBtn.className = reportsChartType === 'bar'
      ? 'px-2.5 py-1 rounded-md text-[11px] font-medium bg-white text-slate-900 shadow-xs transition-colors'
      : 'px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-500 hover:text-slate-900 transition-colors';
    lBtn.className = reportsChartType === 'line'
      ? 'px-2.5 py-1 rounded-md text-[11px] font-medium bg-white text-slate-900 shadow-xs transition-colors'
      : 'px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-500 hover:text-slate-900 transition-colors';
  }
  renderMarketingReportsView();
}

function handleReportsCompareModeChange() {
  const sel = document.getElementById('mr-compare-mode');
  reportsCompareMode = sel ? (sel.value || '') : '';
  document.getElementById('mr-compare-year')?.classList.toggle('hidden', reportsCompareMode !== 'year');
  document.getElementById('mr-compare-metric')?.classList.toggle('hidden', reportsCompareMode !== 'metric');
  if (reportsCompareMode !== 'year') reportsCompareYear = '';
  renderMarketingReportsView();
}

function handleReportsCompareMetricChange() {
  const sel = document.getElementById('mr-compare-metric');
  if (sel) reportsCompareMetric = sel.value || 'pipeline';
  renderMarketingReportsView();
}

function applyReportsPreset(preset) {
  const metricSel = document.getElementById('mr-chart-metric');
  const modeSel = document.getElementById('mr-compare-mode');
  const cmpMetricSel = document.getElementById('mr-compare-metric');
  const cmpYearSel = document.getElementById('mr-compare-year');

  if (preset === 'planned_actual') {
    reportsMetric = 'cost';
    reportsCompareMode = '';
    reportsCompareYear = '';
  } else if (preset === 'cost_pipeline') {
    reportsMetric = 'cost';
    reportsCompareMode = 'metric';
    reportsCompareMetric = 'pipeline';
  } else if (preset === 'cost_leads') {
    reportsMetric = 'cost';
    reportsCompareMode = 'metric';
    reportsCompareMetric = 'leads';
  } else if (preset === 'year_vs_year') {
    reportsCompareMode = 'year';
    if (!reportsCompareYear || reportsCompareYear === reportsYear) {
      reportsCompareYear = reportsYear === '2026' ? '2025' : '2026';
    }
  }

  if (metricSel) metricSel.value = reportsMetric;
  if (modeSel) modeSel.value = reportsCompareMode;
  if (cmpMetricSel) cmpMetricSel.value = reportsCompareMetric;
  if (cmpYearSel) cmpYearSel.value = reportsCompareYear;
  document.getElementById('mr-compare-year')?.classList.toggle('hidden', reportsCompareMode !== 'year');
  document.getElementById('mr-compare-metric')?.classList.toggle('hidden', reportsCompareMode !== 'metric');
  renderMarketingReportsView();
}

function handleReportsMetricChange() {
  const sel = document.getElementById('mr-chart-metric');
  if (sel) reportsMetric = sel.value || 'cost';
  renderMarketingReportsView();
}

function handleReportsViewModeChange() {
  const sel = document.getElementById('mr-view-mode');
  if (sel) reportsViewMode = sel.value || 'monthly';
  const mSel = document.getElementById('mr-month-select');
  if (mSel) mSel.classList.toggle('hidden', reportsViewMode !== 'month_channels');
  renderMarketingReportsView();
}

function handleReportsMonthChange() {
  const sel = document.getElementById('mr-month-select');
  if (sel) reportsSelectedMonth = parseInt(sel.value, 10) || 0;
  renderMarketingReportsView();
}

function handleReportsCompareYearChange() {
  const sel = document.getElementById('mr-compare-year');
  if (sel) reportsCompareYear = sel.value || '';
  renderMarketingReportsView();
}

function handleReportsChannelMetricChange() {
  const sel = document.getElementById('mr-ch-chart-metric');
  if (sel) reportsChannelMetric = sel.value || 'cost';
  renderMarketingReportsView();
}

function openChannelReportSubpage(channelName) {
  reportsYear = budgetYear || reportsYear || '2026';
  const sel = document.getElementById('reports-year-select');
  if (sel) sel.value = reportsYear;
  switchChannelsHubTab('reports');
  activeReportChannel = channelName;
  renderMarketingReportsView();
  syncRouteUrl(`/marketing-reports/${slugifyRouteSegment(channelName)}`);
}

function openReportChannelDetail(channelName) {
  activeReportChannel = channelName;
  reportsChannelMetric = 'cost';
  renderMarketingReportsView();
  syncRouteUrl(`/marketing-reports/${slugifyRouteSegment(channelName)}`);
}

function closeReportChannelDetail() {
  activeReportChannel = null;
  renderMarketingReportsView();
  syncRouteUrl('/marketing-reports');
}

function updateReportChannelValue(channelName, monthIdx, field, rawVal) {
  const num = parseFloat(rawVal);
  const val = isNaN(num) || num < 0 ? 0 : num;
  if (field === 'planned' || field === 'actual') {
    const row = ensureReportsBudgetRow(reportsYear, channelName);
    row[field][monthIdx] = val;
  } else {
    const mRow = ensureReportsChannelMetrics(reportsYear, channelName);
    if (!Array.isArray(mRow[field])) mRow[field] = Array(12).fill(0);
    mRow[field][monthIdx] = val;
  }
  renderReportChannelDetail();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function drawReportsBarChart(canvasId, mode, seriesA, seriesB = null, chartHeight = 220, opts = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const labels = Array.isArray(opts.labels) && opts.labels.length > 0 ? opts.labels : monthNames;
  const n = Math.max(1, labels.length);
  const colorA = opts.colorA || (mode === 'cost' ? '#10b981' : (getGoalDef(mode)?.color || '#0ea5e9'));
  const colorB = opts.colorB || (mode === 'cost' ? '#7c3aed' : '#94a3b8');
  const seriesALabel = opts.seriesALabel || (mode === 'cost' ? 'Planned' : (getGoalDef(mode)?.label || mode));
  const seriesBLabel = opts.seriesBLabel || (mode === 'cost' ? 'Actual' : 'Compare');
  canvas._barMeta = { mode, seriesA, seriesB, chartHeight, labels, colorA, colorB, seriesALabel, seriesBLabel, hoverIdx: -1 };

  const isCurrencyMode = mode === 'cost' || mode === 'pipeline' || mode === 'cpl';
  const goalDef = (mode === 'cost' || mode === 'pipeline' || mode === 'cpl') ? null : getGoalDef(mode);

  const renderBars = (hoverIdx = -1) => {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(320, Math.floor(rect.width || 680));
    const height = chartHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const allVals = seriesB ? [...seriesA, ...seriesB] : [...seriesA];
    const minPeak = goalDef ? (goalDef.format === 'pct' || goalDef.format === 'dec' ? 5 : 10) : 100;
    const maxVal = Math.max(minPeak, ...allVals) * 1.15;
    const padL = 52, padR = 14, padT = 14, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const uiFont = '"Google Sans Flex", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';

    canvas._barMeta.padL = padL;
    canvas._barMeta.padR = padR;
    canvas._barMeta.width = width;
    canvas._barMeta.plotW = plotW;

    ctx.strokeStyle = isDarkTheme() ? 'rgba(148, 163, 184, 0.14)' : '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px ${uiFont}`;
    [0, 0.5, 1].forEach(frac => {
      const val = maxVal * frac;
      const y = padT + plotH - frac * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      let label = '';
      if (goalDef?.format === 'pct') label = val.toFixed(1) + '%';
      else if (goalDef?.format === 'dec') label = val.toFixed(1) + 'x';
      else label = val >= 1000 ? Math.round(val / 1000) + 'k' : String(Math.round(val));
      ctx.fillText(label, 4, y + 3);
    });
    ctx.setLineDash([]);

    const groupW = plotW / n;
    const isDual = Boolean(seriesB);
    const barW = isDual
      ? Math.min(18, Math.max(5, (groupW - 12) / 2))
      : Math.min(28, Math.max(8, groupW - 16));
    const pillR = Math.min(6, barW / 2);

    labels.forEach((mLbl, idx) => {
      const colX = padL + idx * groupW;
      const centerX = colX + groupW / 2;
      const isHovered = idx === hoverIdx;

      ctx.fillStyle = isDarkTheme() ? (isHovered ? 'rgba(30, 41, 59, 0.9)' : 'rgba(30, 41, 59, 0.45)') : (isHovered ? 'rgba(241, 245, 249, 0.95)' : 'rgba(248, 250, 252, 0.95)');
      ctx.beginPath();
      ctx.roundRect(colX + 3, padT, Math.max(4, groupW - 6), plotH, 7);
      ctx.fill();

      ctx.globalAlpha = hoverIdx !== -1 && !isHovered ? 0.55 : 1;
      if (isDual) {
        const pH = ((seriesA[idx] || 0) / maxVal) * plotH;
        const aH = ((seriesB[idx] || 0) / maxVal) * plotH;
        if (pH > 0) {
          ctx.fillStyle = colorA;
          ctx.beginPath();
          ctx.roundRect(centerX - barW - 1.5, padT + plotH - pH, barW, pH, [pillR, pillR, pillR, pillR]);
          ctx.fill();
        }
        if (aH > 0) {
          ctx.fillStyle = colorB;
          ctx.beginPath();
          ctx.roundRect(centerX + 1.5, padT + plotH - aH, barW, aH, [pillR, pillR, pillR, pillR]);
          ctx.fill();
        }
      } else {
        const h = ((seriesA[idx] || 0) / maxVal) * plotH;
        if (h > 0) {
          ctx.fillStyle = colorA;
          ctx.beginPath();
          ctx.roundRect(centerX - barW / 2, padT + plotH - h, barW, h, [pillR, pillR, pillR, pillR]);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = isHovered ? (isDarkTheme() ? '#f1f5f9' : '#0f172a') : '#64748b';
      ctx.font = `${isHovered ? '600' : '400'} 10px ${uiFont}`;
      ctx.textAlign = 'center';
      const shortLbl = String(mLbl).length > 12 ? String(mLbl).slice(0, 11) + '…' : String(mLbl);
      ctx.fillText(shortLbl, centerX, height - 8);
      ctx.textAlign = 'left';
    });
  };

  canvas._activeChartKind = 'bar';
  canvas._renderBars = renderBars;
  renderBars(-1);

  if (!canvas._hasHoverListeners) {
    canvas._hasHoverListeners = true;
    canvas.addEventListener('mousemove', e => {
      if (canvas._activeChartKind !== 'bar') return;
      const meta = canvas._barMeta;
      if (!meta || !meta.plotW || !meta.labels?.length) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const count = meta.labels.length;
      const groupW = meta.plotW / count;
      const idx = Math.floor((x - meta.padL) / groupW);
      if (idx < 0 || idx >= count) {
        if (meta.hoverIdx !== -1) {
          meta.hoverIdx = -1;
          canvas._renderBars?.(-1);
        }
        hideChartTooltip();
        return;
      }
      if (meta.hoverIdx !== idx) {
        meta.hoverIdx = idx;
        canvas._renderBars?.(idx);
      }
      const vA = meta.seriesA[idx] || 0;
      const vB = meta.seriesB ? (meta.seriesB[idx] || 0) : 0;
      const fmtVal = v => {
        if (meta.mode === 'cost' || meta.mode === 'pipeline' || meta.mode === 'cpl') return `${Math.round(v).toLocaleString('en-US')} kr`;
        const gDef = getGoalDef(meta.mode);
        return gDef ? formatGoalValue(gDef, v) : String(Math.round(v));
      };
      let html = `<div class="font-semibold text-slate-900 mb-1">${meta.labels[idx]}</div>`;
      html += `<div class="flex items-center justify-between gap-4"><span style="color:${meta.colorA}">${meta.seriesALabel}</span><span class="tabular-nums font-medium">${fmtVal(vA)}</span></div>`;
      if (meta.seriesB) {
        html += `<div class="flex items-center justify-between gap-4"><span style="color:${meta.colorB}">${meta.seriesBLabel}</span><span class="tabular-nums font-medium">${fmtVal(vB)}</span></div>`;
      }
      showChartTooltip(e.clientX, e.clientY, html);
    });
    canvas.addEventListener('mouseleave', () => {
      if (canvas._activeChartKind !== 'bar') return;
      if (canvas._barMeta && canvas._barMeta.hoverIdx !== -1) {
        canvas._barMeta.hoverIdx = -1;
        canvas._renderBars?.(-1);
      }
      hideChartTooltip();
    });
  }
}

function renderReportChannelDetail() {
  if (!activeReportChannel) return;
  const channelName = activeReportChannel;
  const chObj = channelsList.find(c => c.name.toLowerCase() === channelName.toLowerCase());
  const color = getChannelColor(channelName, 0);
  const goals = getChannelGoals(channelName);
  const measuredKeys = getChannelMeasuredGoalKeys(channelName);

  document.getElementById('mr-crumb-sep')?.classList.remove('hidden');
  const crumbCh = document.getElementById('mr-crumb-channel');
  if (crumbCh) {
    crumbCh.textContent = channelName;
    crumbCh.classList.remove('hidden');
  }
  document.getElementById('mr-back-btn')?.classList.remove('hidden');

  const dotEl = document.getElementById('mr-ch-dot');
  if (dotEl) dotEl.style.background = color;
  document.getElementById('mr-ch-title').textContent = channelName;
  const primaryDef = getGoalDef(goals.primary);
  document.getElementById('mr-ch-subtitle').textContent = `${chObj?.type || 'Channel'} · Main goal: ${primaryDef.label}${goals.secondary.length ? ` · Secondary: ${goals.secondary.map(k => getGoalDef(k).label).join(', ')}` : ''}`;
  document.getElementById('mr-ch-chart-year').textContent = reportsYear;
  document.getElementById('mr-ch-table-year').textContent = reportsYear;

  const metricSel = document.getElementById('mr-ch-chart-metric');
  if (metricSel) {
    const validMetrics = ['cost', ...measuredKeys];
    if (!validMetrics.includes(reportsChannelMetric)) {
      reportsChannelMetric = 'cost';
    }
    metricSel.innerHTML = [
      `<option value="cost" ${reportsChannelMetric === 'cost' ? 'selected' : ''}>Cost (kr)</option>`,
      ...measuredKeys.map(k => {
        const gd = getGoalDef(k);
        const tag = k === goals.primary ? ' (Main)' : '';
        return `<option value="${k}" ${reportsChannelMetric === k ? 'selected' : ''}>${gd.label}${tag}</option>`;
      })
    ].join('');
  }

  const row = (budgetData[reportsYear] && budgetData[reportsYear][channelName]) || {
    planned: Array(12).fill(0),
    actual: Array(12).fill(0)
  };
  const mRow = ensureReportsChannelMetrics(reportsYear, channelName);

  const chartLegend = document.getElementById('mr-ch-chart-legend');
  const chartTitle = document.getElementById('mr-ch-chart-title');
  if (reportsChannelMetric === 'cost') {
    if (chartTitle) chartTitle.textContent = `${channelName} Cost (kr)`;
    if (chartLegend) {
      chartLegend.innerHTML = `
        <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#10b981] inline-block"></span><span>Planned</span></span>
        <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#7c3aed] inline-block"></span><span>Actual</span></span>
      `;
    }
    drawReportsBarChart('mrChannelChart', 'cost', row.planned, row.actual, 200);
  } else {
    const gd = getGoalDef(reportsChannelMetric);
    if (chartTitle) chartTitle.textContent = `${channelName} ${gd.label}`;
    if (chartLegend) chartLegend.innerHTML = `<span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${gd.color}"></span><span>${gd.label}</span></span>`;
    drawReportsBarChart('mrChannelChart', gd.key, mRow[gd.key] || Array(12).fill(0), null, 200);
  }

  const escCh = channelName.replace(/'/g, "\\'");
  const thead = document.getElementById('mr-ch-table-head');
  if (thead) {
    thead.innerHTML = `
      <tr class="border-b border-slate-200/80 bg-[#fbfcfd] text-slate-500">
        <th class="py-3 px-4 font-medium">Month</th>
        <th class="py-3 px-4 font-medium text-right">Planned (kr)</th>
        <th class="py-3 px-4 font-medium text-right">Actual Cost (kr)</th>
        ${measuredKeys.map(k => {
          const gd = getGoalDef(k);
          const badge = k === goals.primary
            ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px] font-semibold">Main</span>'
            : '<span class="ml-1 px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-600 text-[9px] font-medium">2nd</span>';
          return `<th class="py-3 px-4 font-medium text-right whitespace-nowrap">${gd.label}${badge}</th>`;
        }).join('')}
      </tr>
    `;
  }

  const tbody = document.getElementById('mr-ch-table-body');
  if (!tbody) return;

  const totalPlanned = row.planned.reduce((a, b) => a + b, 0);
  const totalActual = row.actual.reduce((a, b) => a + b, 0);

  const rowsHtml = monthNames.map((mName, mIdx) => `
    <tr class="hover:bg-slate-50/70 transition-colors">
      <td class="py-2.5 px-4 font-medium text-slate-900 whitespace-nowrap">${mName} ${reportsYear}</td>
      <td class="py-2 px-4 text-right tabular-nums">
        <input type="number" min="0" step="any" value="${row.planned[mIdx] || ''}" placeholder="0" onchange="updateReportChannelValue('${escCh}', ${mIdx}, 'planned', this.value)" class="w-24 text-right bg-white border border-slate-200 rounded-md px-2 py-1 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 tabular-nums" />
      </td>
      <td class="py-2 px-4 text-right tabular-nums">
        <input type="number" min="0" step="any" value="${row.actual[mIdx] || ''}" placeholder="0" onchange="updateReportChannelValue('${escCh}', ${mIdx}, 'actual', this.value)" class="w-24 text-right bg-white border border-slate-200 rounded-md px-2 py-1 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 tabular-nums" />
      </td>
      ${measuredKeys.map(k => {
        const gd = getGoalDef(k);
        const val = (mRow[k] && mRow[k][mIdx]) || '';
        return `
          <td class="py-2 px-4 text-right tabular-nums">
            <input type="number" min="0" step="${gd.step}" value="${val}" placeholder="0" onchange="updateReportChannelValue('${escCh}', ${mIdx}, '${k}', this.value)" class="w-20 text-right bg-white border border-slate-200 rounded-md px-2 py-1 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 tabular-nums" />
          </td>
        `;
      }).join('')}
    </tr>
  `).join('');

  const totalRowHtml = `
    <tr class="bg-[#fbfcfd] font-semibold text-slate-900 border-t border-slate-200">
      <td class="py-3 px-4">Total / Avg</td>
      <td class="py-3 px-4 text-right tabular-nums">${Math.round(totalPlanned).toLocaleString('en-US')} kr</td>
      <td class="py-3 px-4 text-right tabular-nums">${Math.round(totalActual).toLocaleString('en-US')} kr</td>
      ${measuredKeys.map(k => {
        const gd = getGoalDef(k);
        const aggVal = aggregateChannelGoalValue(channelName, mRow, k);
        return `<td class="py-3 px-4 text-right tabular-nums">${formatGoalValue(gd, aggVal)}</td>`;
      }).join('')}
    </tr>
  `;

  tbody.innerHTML = rowsHtml + totalRowHtml;
}

function computeReportsYearDataset(yr) {
  const yearObj = budgetData[yr] || {};
  const metricsYearObj = reportsMetricsByYear[yr] || {};
  const knownNames = getChannelNames();
  const budgetNames = Object.keys(yearObj);
  const allChannelNames = [...knownNames];
  budgetNames.forEach(name => {
    if (!allChannelNames.some(n => n.toLowerCase() === name.toLowerCase())) {
      allChannelNames.push(name);
    }
  });

  const monthlyPlanned = Array(12).fill(0);
  const monthlyActual = Array(12).fill(0);
  const monthlyPipeline = Array(12).fill(0);
  const monthlyMetricSum = {};
  const monthlyMetricCount = {};
  CHANNEL_GOAL_DEFS.forEach(g => {
    monthlyMetricSum[g.key] = Array(12).fill(0);
    monthlyMetricCount[g.key] = Array(12).fill(0);
  });

  const byChannel = {};
  let totalPlanned = 0;
  let totalActual = 0;

  allChannelNames.forEach(name => {
    const row = yearObj[name];
    const mRow = metricsYearObj[name];
    const chPlannedArr = Array(12).fill(0);
    const chActualArr = Array(12).fill(0);
    const chLeadsArr = Array(12).fill(0);
    const chPipelineArr = Array(12).fill(0);

    if (row) {
      for (let m = 0; m < 12; m++) {
        const p = row.planned[m] || 0;
        const a = row.actual[m] || 0;
        chPlannedArr[m] = p;
        chActualArr[m] = a;
        monthlyPlanned[m] += p;
        monthlyActual[m] += a;
        totalPlanned += p;
        totalActual += a;
      }
    }
    if (mRow) {
      CHANNEL_GOAL_DEFS.forEach(g => {
        const arr = mRow[g.key];
        if (!Array.isArray(arr)) return;
        for (let m = 0; m < 12; m++) {
          const val = arr[m] || 0;
          monthlyMetricSum[g.key][m] += val;
          if (val > 0) monthlyMetricCount[g.key][m] += 1;
          if (g.key === 'leads') chLeadsArr[m] += val;
        }
      });
    }
    byChannel[name] = { planned: chPlannedArr, actual: chActualArr, leads: chLeadsArr, pipeline: chPipelineArr, mRow };
  });

  let connectedLeadCount = 0;
  let connectedPipelineVal = 0;
  const leadsByChannelCount = {};
  const pipelineByChannelVal = {};

  (leadEntries || []).forEach(l => {
    const d = l.createdAt ? new Date(l.createdAt) : null;
    const hasValidDate = d && !isNaN(d.getTime());
    const matchesYear = hasValidDate ? String(d.getFullYear()) === String(yr) : String(yr) === String(budgetYear);
    if (!matchesYear) return;

    const mIdx = hasValidDate ? d.getMonth() : new Date().getMonth();
    const chName = l.channel || '';
    const val = l.value || 0;
    connectedLeadCount += 1;
    connectedPipelineVal += val;
    monthlyMetricSum.leads[mIdx] += 1;
    monthlyPipeline[mIdx] += val;

    if (chName) {
      leadsByChannelCount[chName] = (leadsByChannelCount[chName] || 0) + 1;
      pipelineByChannelVal[chName] = (pipelineByChannelVal[chName] || 0) + val;
      if (byChannel[chName]) {
        byChannel[chName].leads[mIdx] += 1;
        byChannel[chName].pipeline[mIdx] += val;
      }
    }
  });

  const totalLeadsSum = Math.max(
    connectedLeadCount,
    monthlyMetricSum.leads.reduce((a, b) => a + b, 0)
  );

  return {
    allChannelNames,
    yearObj,
    metricsYearObj,
    monthlyPlanned,
    monthlyActual,
    monthlyPipeline,
    monthlyMetricSum,
    monthlyMetricCount,
    byChannel,
    totalPlanned,
    totalActual,
    totalLeads: totalLeadsSum,
    totalPipeline: connectedPipelineVal,
    leadsByChannelCount,
    pipelineByChannelVal
  };
}

function getMetricSeries12(ds, metric) {
  if (metric === 'cost') return ds.monthlyActual;
  if (metric === 'pipeline') return ds.monthlyPipeline;
  if (metric === 'cpl') {
    return ds.monthlyActual.map((act, m) => {
      const lds = ds.monthlyMetricSum.leads[m] || 0;
      return lds > 0 ? act / lds : 0;
    });
  }
  if (metric === 'roas') {
    return ds.monthlyActual.map((act, m) => {
      const manualSum = ds.monthlyMetricSum.roas?.[m] || 0;
      const manualCnt = ds.monthlyMetricCount.roas?.[m] || 0;
      if (manualCnt > 0 && manualSum > 0) return manualSum / manualCnt;
      const pipe = ds.monthlyPipeline[m] || 0;
      return act > 0 && pipe > 0 ? pipe / act : 0;
    });
  }
  const gd = getGoalDef(metric);
  if (gd.agg === 'avg') {
    return ds.monthlyMetricSum[gd.key].map((sum, m) => (ds.monthlyMetricCount[gd.key][m] > 0 ? sum / ds.monthlyMetricCount[gd.key][m] : 0));
  }
  return ds.monthlyMetricSum[gd.key] || Array(12).fill(0);
}

function getChannelMetricValue(ds, chName, metric, monthIdx = null) {
  const chData = ds.byChannel[chName];
  if (!chData) return 0;
  const pick = arr => (monthIdx !== null ? (arr[monthIdx] || 0) : arr.reduce((a, b) => a + b, 0));
  if (metric === 'cost') return pick(chData.actual);
  if (metric === 'pipeline') return pick(chData.pipeline);
  if (metric === 'leads') return pick(chData.leads);
  if (metric === 'cpl') {
    const act = pick(chData.actual);
    const lds = pick(chData.leads);
    return lds > 0 ? act / lds : 0;
  }
  if (metric === 'roas') {
    const arr = (chData.mRow && chData.mRow.roas) || Array(12).fill(0);
    if (monthIdx !== null) {
      if ((arr[monthIdx] || 0) > 0) return arr[monthIdx];
      const act = chData.actual[monthIdx] || 0;
      const pipe = chData.pipeline[monthIdx] || 0;
      return act > 0 && pipe > 0 ? pipe / act : 0;
    }
    const manualAgg = aggregateChannelGoalValue(chName, chData.mRow, 'roas');
    if (manualAgg > 0) return manualAgg;
    const act = pick(chData.actual);
    const pipe = pick(chData.pipeline);
    return act > 0 && pipe > 0 ? pipe / act : 0;
  }
  const gd = getGoalDef(metric);
  const arr = (chData.mRow && chData.mRow[gd.key]) || Array(12).fill(0);
  if (monthIdx !== null) return arr[monthIdx] || 0;
  return aggregateChannelGoalValue(chName, chData.mRow, gd.key);
}

function renderMarketingReportsView() {
  const sel = document.getElementById('reports-year-select');
  if (sel && sel.value !== reportsYear) {
    reportsYear = sel.value || budgetYear || '2026';
  }
  const metricSel = document.getElementById('mr-chart-metric');
  if (metricSel && metricSel.value !== reportsMetric) metricSel.value = reportsMetric;
  const viewSel = document.getElementById('mr-view-mode');
  if (viewSel && viewSel.value !== reportsViewMode) viewSel.value = reportsViewMode;
  const mSel = document.getElementById('mr-month-select');
  if (mSel) {
    mSel.value = String(reportsSelectedMonth);
    mSel.classList.toggle('hidden', reportsViewMode !== 'month_channels');
  }
  const cmpSel = document.getElementById('mr-compare-year');
  if (cmpSel && cmpSel.value !== reportsCompareYear) cmpSel.value = reportsCompareYear;

  const overviewEl = document.getElementById('mr-overview');
  const detailEl = document.getElementById('mr-channel-detail');
  if (activeReportChannel) {
    overviewEl?.classList.add('hidden');
    detailEl?.classList.remove('hidden');
    renderReportChannelDetail();
    return;
  }

  detailEl?.classList.add('hidden');
  overviewEl?.classList.remove('hidden');
  document.getElementById('mr-crumb-sep')?.classList.add('hidden');
  document.getElementById('mr-crumb-channel')?.classList.add('hidden');
  document.getElementById('mr-back-btn')?.classList.add('hidden');

  const ds = computeReportsYearDataset(reportsYear);
  const compareActive = reportsCompareMode === 'year' && Boolean(reportsCompareYear && reportsCompareYear !== reportsYear);
  const compareMetricActive = reportsCompareMode === 'metric' && Boolean(reportsCompareMetric);
  const cmpDs = compareActive ? computeReportsYearDataset(reportsCompareYear) : null;

  // Update connected KPI strip
  const utilPct = ds.totalPlanned > 0 ? ((ds.totalActual / ds.totalPlanned) * 100).toFixed(1) : '0.0';
  const cpl = ds.totalLeads > 0 ? Math.round(ds.totalActual / ds.totalLeads) : 0;
  const kPlan = document.getElementById('mr-kpi-planned');
  const kPlanSub = document.getElementById('mr-kpi-planned-sub');
  const kAct = document.getElementById('mr-kpi-actual');
  const kActSub = document.getElementById('mr-kpi-actual-sub');
  const kLeads = document.getElementById('mr-kpi-leads');
  const kLeadsSub = document.getElementById('mr-kpi-leads-sub');
  const kPipe = document.getElementById('mr-kpi-pipeline');
  const kPipeSub = document.getElementById('mr-kpi-pipeline-sub');

  if (kPlan) kPlan.textContent = `${Math.round(ds.totalPlanned).toLocaleString('en-US')} kr`;
  if (kPlanSub) kPlanSub.textContent = `${ds.allChannelNames.length} channel${ds.allChannelNames.length === 1 ? '' : 's'}`;
  if (kAct) kAct.textContent = `${Math.round(ds.totalActual).toLocaleString('en-US')} kr`;
  if (kActSub) kActSub.textContent = `${utilPct}% of planned budget`;
  if (kLeads) kLeads.textContent = String(ds.totalLeads);
  if (kLeadsSub) kLeadsSub.textContent = ds.totalLeads > 0 && ds.totalActual > 0 ? `CPL: ${cpl.toLocaleString('en-US')} kr` : `Connected with Leads`;
  const roasRatio = ds.totalActual > 0 && ds.totalPipeline > 0 ? (ds.totalPipeline / ds.totalActual) : 0;
  if (kPipe) kPipe.textContent = `${Math.round(ds.totalPipeline).toLocaleString('en-US')} kr`;
  if (kPipeSub) kPipeSub.textContent = `${integrationsList.length} integration${integrationsList.length === 1 ? '' : 's'} active${roasRatio > 0 ? ` · ROAS: ${roasRatio.toFixed(2)}x` : ''}`;

  const chartYearEl = document.getElementById('mr-chart-year');
  if (chartYearEl) chartYearEl.textContent = compareActive ? `${reportsYear} vs ${reportsCompareYear}` : reportsYear;
  const subtitleEl = document.getElementById('mr-chart-subtitle');
  const legendEl = document.getElementById('mr-chart-legend');

  const metricLabelMap = {
    cost: 'Cost (kr)',
    pipeline: 'Pipeline Value (kr)',
    cpl: 'CPL (kr / Lead)'
  };
  const metricLabel = metricLabelMap[reportsMetric] || getGoalDef(reportsMetric)?.label || reportsMetric;
  const compareMetricLabel = metricLabelMap[reportsCompareMetric] || getGoalDef(reportsCompareMetric)?.label || reportsCompareMetric;
  const gd = (reportsMetric === 'cost' || reportsMetric === 'pipeline' || reportsMetric === 'cpl') ? null : getGoalDef(reportsMetric);
  const primaryColor = gd ? gd.color : (reportsMetric === 'pipeline' ? '#10b981' : '#7c3aed');
  const compareColor = '#10b981';

  let labels = monthNames;
  let seriesA = [];
  let seriesB = null;
  let chartOpts = { labels };

  if (reportsViewMode === 'monthly') {
    labels = monthNames;
    if (compareActive) {
      seriesA = getMetricSeries12(ds, reportsMetric);
      seriesB = getMetricSeries12(cmpDs, reportsMetric);
      chartOpts = { labels, seriesALabel: `${reportsYear} ${metricLabel}`, seriesBLabel: `${reportsCompareYear} ${metricLabel}`, colorA: primaryColor, colorB: '#94a3b8' };
      if (subtitleEl) subtitleEl.textContent = `${metricLabel} · ${reportsYear} vs ${reportsCompareYear}`;
    } else if (compareMetricActive) {
      seriesA = getMetricSeries12(ds, reportsMetric);
      seriesB = getMetricSeries12(ds, reportsCompareMetric);
      chartOpts = { labels, seriesALabel: metricLabel, seriesBLabel: compareMetricLabel, colorA: primaryColor, colorB: compareColor };
      if (subtitleEl) subtitleEl.textContent = `${metricLabel} vs ${compareMetricLabel}`;
    } else if (reportsMetric === 'cost') {
      seriesA = ds.monthlyPlanned;
      seriesB = ds.monthlyActual;
      chartOpts = { labels, seriesALabel: 'Planned', seriesBLabel: 'Actual', colorA: '#10b981', colorB: '#7c3aed' };
      if (subtitleEl) subtitleEl.textContent = 'Planned vs. actual spend';
    } else {
      seriesA = getMetricSeries12(ds, reportsMetric);
      chartOpts = { labels, seriesALabel: metricLabel, colorA: primaryColor };
      if (subtitleEl) subtitleEl.textContent = `Monthly ${metricLabel}`;
    }
  } else if (reportsViewMode === 'quarterly') {
    labels = ['Q1', 'Q2', 'Q3', 'Q4'];
    const toQ = arr12 => [0, 1, 2, 3].map(q => {
      const slice = arr12.slice(q * 3, q * 3 + 3);
      return gd?.agg === 'avg' ? (slice.filter(v => v > 0).reduce((a, b) => a + b, 0) / Math.max(1, slice.filter(v => v > 0).length)) : slice.reduce((a, b) => a + b, 0);
    });
    const toQMetric = (dset, mKey) => {
      if (mKey === 'roas') {
        const manualQ = toQ(getMetricSeries12(dset, 'roas'));
        return [0, 1, 2, 3].map(q => {
          const qAct = dset.monthlyActual.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0);
          const qPipe = dset.monthlyPipeline.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0);
          return qAct > 0 && qPipe > 0 ? (qPipe / qAct) : manualQ[q];
        });
      }
      if (mKey === 'cpl') {
        return [0, 1, 2, 3].map(q => {
          const qAct = dset.monthlyActual.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0);
          const qLds = dset.monthlyMetricSum.leads.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0);
          return qLds > 0 ? (qAct / qLds) : 0;
        });
      }
      return toQ(getMetricSeries12(dset, mKey));
    };
    if (compareActive) {
      seriesA = toQMetric(ds, reportsMetric);
      seriesB = toQMetric(cmpDs, reportsMetric);
      chartOpts = { labels, seriesALabel: `${reportsYear} ${metricLabel}`, seriesBLabel: `${reportsCompareYear} ${metricLabel}`, colorA: primaryColor, colorB: '#94a3b8' };
      if (subtitleEl) subtitleEl.textContent = `Quarterly ${metricLabel} · ${reportsYear} vs ${reportsCompareYear}`;
    } else if (compareMetricActive) {
      seriesA = toQMetric(ds, reportsMetric);
      seriesB = toQMetric(ds, reportsCompareMetric);
      chartOpts = { labels, seriesALabel: metricLabel, seriesBLabel: compareMetricLabel, colorA: primaryColor, colorB: compareColor };
      if (subtitleEl) subtitleEl.textContent = `Quarterly ${metricLabel} vs ${compareMetricLabel}`;
    } else if (reportsMetric === 'cost') {
      seriesA = toQ(ds.monthlyPlanned);
      seriesB = toQ(ds.monthlyActual);
      chartOpts = { labels, seriesALabel: 'Planned', seriesBLabel: 'Actual', colorA: '#10b981', colorB: '#7c3aed' };
      if (subtitleEl) subtitleEl.textContent = 'Quarterly planned vs. actual';
    } else {
      seriesA = toQMetric(ds, reportsMetric);
      chartOpts = { labels, seriesALabel: metricLabel, colorA: primaryColor };
      if (subtitleEl) subtitleEl.textContent = `Quarterly ${metricLabel}`;
    }
  } else {
    const isSingleMonth = reportsViewMode === 'month_channels';
    const mIdx = isSingleMonth ? reportsSelectedMonth : null;
    const rawChannels = ds.allChannelNames.length > 0 ? ds.allChannelNames : [];
    const items = rawChannels.map(ch => {
      if (compareActive) {
        const a = getChannelMetricValue(ds, ch, reportsMetric, mIdx);
        const b = getChannelMetricValue(cmpDs, ch, reportsMetric, mIdx);
        return { ch, a, b, score: Math.max(a, b) };
      } else if (compareMetricActive) {
        const a = getChannelMetricValue(ds, ch, reportsMetric, mIdx);
        const b = getChannelMetricValue(ds, ch, reportsCompareMetric, mIdx);
        return { ch, a, b, score: Math.max(a, b) };
      } else if (reportsMetric === 'cost') {
        const a = ds.byChannel[ch] ? (mIdx !== null ? ds.byChannel[ch].planned[mIdx] : ds.byChannel[ch].planned.reduce((x, y) => x + y, 0)) : 0;
        const b = ds.byChannel[ch] ? (mIdx !== null ? ds.byChannel[ch].actual[mIdx] : ds.byChannel[ch].actual.reduce((x, y) => x + y, 0)) : 0;
        return { ch, a, b, score: Math.max(b, a) };
      } else {
        const a = getChannelMetricValue(ds, ch, reportsMetric, mIdx);
        return { ch, a, b: null, score: a };
      }
    }).sort((x, y) => y.score - x.score);

    labels = items.length > 0 ? items.map(i => i.ch) : ['No Channels'];
    if (compareActive) {
      seriesA = items.length > 0 ? items.map(i => i.a) : [0];
      seriesB = items.length > 0 ? items.map(i => i.b) : [0];
      chartOpts = { labels, seriesALabel: `${reportsYear}`, seriesBLabel: `${reportsCompareYear}`, colorA: primaryColor, colorB: '#94a3b8' };
      if (subtitleEl) subtitleEl.textContent = `${isSingleMonth ? monthNames[mIdx] + ' · ' : ''}${metricLabel} by channel (${reportsYear} vs ${reportsCompareYear})`;
    } else if (compareMetricActive) {
      seriesA = items.length > 0 ? items.map(i => i.a) : [0];
      seriesB = items.length > 0 ? items.map(i => i.b) : [0];
      chartOpts = { labels, seriesALabel: metricLabel, seriesBLabel: compareMetricLabel, colorA: primaryColor, colorB: compareColor };
      if (subtitleEl) subtitleEl.textContent = `${isSingleMonth ? monthNames[mIdx] + ' · ' : ''}${metricLabel} vs ${compareMetricLabel}`;
    } else if (reportsMetric === 'cost') {
      seriesA = items.length > 0 ? items.map(i => i.a) : [0];
      seriesB = items.length > 0 ? items.map(i => i.b) : [0];
      chartOpts = { labels, seriesALabel: 'Planned', seriesBLabel: 'Actual', colorA: '#10b981', colorB: '#7c3aed' };
      if (subtitleEl) subtitleEl.textContent = `${isSingleMonth ? monthNames[mIdx] + ' · ' : ''}Planned vs. actual by channel`;
    } else {
      seriesA = items.length > 0 ? items.map(i => i.a) : [0];
      chartOpts = { labels, seriesALabel: metricLabel, colorA: primaryColor };
      if (subtitleEl) subtitleEl.textContent = `${isSingleMonth ? monthNames[mIdx] + ' · ' : ''}${metricLabel} by channel`;
    }
  }

  if (legendEl) {
    legendEl.innerHTML = seriesB
      ? `<span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${chartOpts.colorA}"></span><span>${chartOpts.seriesALabel}</span></span>
         <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${chartOpts.colorB}"></span><span>${chartOpts.seriesBLabel}</span></span>`
      : `<span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${chartOpts.colorA}"></span><span>${chartOpts.seriesALabel}</span></span>`;
  }

  const hasChartData = seriesA.some(v => v > 0) || (seriesB ? seriesB.some(v => v > 0) : false);
  if (reportsChartType === 'line') {
    const lineSeries = [{ label: chartOpts.seriesALabel || metricLabel, color: chartOpts.colorA || primaryColor, values: seriesA }];
    if (seriesB) {
      lineSeries.push({ label: chartOpts.seriesBLabel || 'Compare', color: chartOpts.colorB || compareColor, values: seriesB });
    }
    const maxVal = Math.max(10, ...seriesA, ...(seriesB || [])) * 1.15;
    drawMultiLineChart('marketingReportsChart', labels, lineSeries, { maxVal, suffix: '' });
  } else {
    drawReportsBarChart('marketingReportsChart', reportsMetric, seriesA, seriesB, 220, chartOpts);
  }
  document.getElementById('mr-chart-empty-note')?.classList.toggle('hidden', hasChartData);

  const { allChannelNames, yearObj, metricsYearObj, totalPlanned } = ds;

  const cardsContainer = document.getElementById('marketing-reports-channel-cards');
  if (!cardsContainer) return;

  if (allChannelNames.length === 0) {
    cardsContainer.innerHTML = `<div class="col-span-full p-8 rounded-2xl border border-dashed border-slate-200 bg-[#fbfcfd] text-center text-xs text-slate-500">No channels configured yet. Add channels in Channels or Budget to see cards here.</div>`;
    return;
  }

  const shareDenom = Math.max(1, totalPlanned);
  const sortedReportChannels = [...allChannelNames].sort((a, b) => {
    const aRow = yearObj[a], bRow = yearObj[b];
    const aAct = aRow ? aRow.actual.reduce((x, y) => x + y, 0) : 0;
    const bAct = bRow ? bRow.actual.reduce((x, y) => x + y, 0) : 0;
    if (bAct !== aAct) return bAct - aAct;
    const aPlan = aRow ? aRow.planned.reduce((x, y) => x + y, 0) : 0;
    const bPlan = bRow ? bRow.planned.reduce((x, y) => x + y, 0) : 0;
    return bPlan - aPlan;
  });
  cardsContainer.innerHTML = sortedReportChannels.map((name, idx) => {
    const chObj = channelsList.find(c => c.name.toLowerCase() === name.toLowerCase());
    const color = getChannelColor(name, idx);
    const typeLabel = chObj?.type || 'Channel';
    const row = yearObj[name];
    const mRow = metricsYearObj[name];
    const chPlanned = row ? row.planned.reduce((a, b) => a + b, 0) : 0;
    const chActual = row ? row.actual.reduce((a, b) => a + b, 0) : 0;
    const sharePct = totalPlanned > 0 ? ((chPlanned / shareDenom) * 100).toFixed(1) : '0.0';
    const chUtilPct = chPlanned > 0 ? Math.min(100, (chActual / chPlanned) * 100) : 0;
    const escName = name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

    const goals = getChannelGoals(name);
    const measuredKeys = getChannelMeasuredGoalKeys(name).slice(0, 2);
    const goalCellsHtml = measuredKeys.map(k => {
      const gd = getGoalDef(k);
      const val = aggregateChannelGoalValue(name, mRow, k);
      const isMain = k === goals.primary;
      return `
        <div>
          <div class="text-[10px] ${isMain ? 'text-slate-700 font-semibold' : 'text-slate-400'} truncate">${gd.label}${isMain ? ' ★' : ''}</div>
          <div class="text-xs font-semibold tabular-nums text-slate-900">${formatGoalValue(gd, val)}</div>
        </div>
      `;
    }).join('');

    return `
      <div onclick="if(window.getSelection&&window.getSelection().toString())return;openReportChannelDetail('${escName}')" class="cursor-pointer select-text rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow flex flex-col justify-between gap-4 hover:border-slate-300 hover:shadow-md transition-all">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            ${renderChannelIconHtml(name, 'w-7 h-7', color)}
            <div class="min-w-0">
              <h4 class="text-sm font-semibold text-slate-900 truncate">${name}</h4>
              <div class="text-[11px] text-slate-400">${typeLabel}</div>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 tabular-nums shrink-0">${sharePct}% share</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
          <div>
            <div class="text-[10px] text-slate-400">Planned</div>
            <div class="text-xs font-semibold tabular-nums text-slate-900">${Math.round(chPlanned).toLocaleString()}</div>
          </div>
          <div>
            <div class="text-[10px] text-slate-400">Actual</div>
            <div class="text-xs font-semibold tabular-nums text-slate-900">${Math.round(chActual).toLocaleString()}</div>
          </div>
          ${goalCellsHtml}
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-[11px] text-slate-500">
            <span>Spend vs. Planned</span>
            <span class="tabular-nums font-medium text-slate-700">${chPlanned > 0 ? ((chActual / chPlanned) * 100).toFixed(0) : 0}%</span>
          </div>
          <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300" style="width:${chUtilPct}%; background:${color}"></div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
          <span class="text-slate-400">${reportsYear} · kr</span>
          <span class="font-medium text-slate-700">Open &amp; add data →</span>
        </div>
      </div>
    `;
  }).join('');
}

window.addEventListener('resize', () => {
  if (!document.getElementById('view-channels')?.classList.contains('hidden')) renderChannelsView();
  if (!document.getElementById('view-leads')?.classList.contains('hidden')) renderLeadsView();
  if (!document.getElementById('view-competitors')?.classList.contains('hidden')) renderCompetitorsView();
  if (!document.getElementById('view-aeo-seo')?.classList.contains('hidden')) renderAeoSeoView();
  if (!document.getElementById('view-marketing-reports')?.classList.contains('hidden')) renderMarketingReportsView();
  if (budgetSubView === 'summary' && Object.keys(budgetData[budgetYear] || {}).length > 0) renderBudgetView();
});

const AUTH_USERNAME = 'marcus.saltvik@bxsoftware.no';
const AUTH_PASSWORD = 'SvenToreBowling123@';
const AUTH_STORAGE_KEY = 'modu_auth_session';
let isAuthenticated = false;
let authMode = 'signin';
let currentAuthUser = null;
let authStateListenerRegistered = false;

function clearAllBrowserCookies() {
  try {
    if (!document.cookie) return;
    document.cookie.split(';').forEach(c => {
      const name = c.split('=')[0].trim();
      if (!name) return;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      const host = window.location.hostname;
      if (host) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}`;
        const parts = host.split('.');
        if (parts.length >= 2) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${parts.slice(-2).join('.')}`;
        }
      }
    });
  } catch {}
}
clearAllBrowserCookies();

function initSupabaseClient() {
  if (supabaseClient) return supabaseClient;
  const cfg = window.__MODU_SUPABASE__;
  if (cfg && cfg.url && cfg.anonKey && window.supabase && typeof window.supabase.createClient === 'function') {
    try {
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: {
          storage: window.localStorage,
          persistSession: true,
          autoRefreshToken: true
        }
      });
    } catch (err) {
      console.warn('Supabase client init failed:', err);
    }
  }
  return supabaseClient;
}

function readAuthSession() {
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === AUTH_USERNAME;
  } catch {
    return isAuthenticated;
  }
}

function writeAuthSession(val) {
  isAuthenticated = Boolean(val);
  try {
    if (val) window.localStorage.setItem(AUTH_STORAGE_KEY, AUTH_USERNAME);
    else window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Sandboxed iframe or restricted storage; in-memory state still works
  }
}

function updateSidebarUserLabel(email) {
  const label = document.querySelector('#sidebar-footer-row .sidebar-label');
  if (label) {
    label.textContent = email || 'Modu Workspace';
  }
}

function setAuthModeUI(mode, { clearMessages = true } = {}) {
  authMode = mode === 'signup' ? 'signup' : 'signin';
  const titleEl = document.getElementById('auth-title');
  const subtitleEl = document.getElementById('auth-subtitle');
  const submitBtn = document.getElementById('login-submit-btn');
  const toggleBtn = document.getElementById('auth-mode-toggle');
  const errEl = document.getElementById('login-error');
  const infoEl = document.getElementById('login-info');

  if (authMode === 'signup') {
    if (titleEl) titleEl.textContent = 'Create account';
    if (subtitleEl) subtitleEl.textContent = 'Sign up with your email to save your workspace';
    if (submitBtn) submitBtn.textContent = 'Create account';
    if (toggleBtn) toggleBtn.textContent = 'Already have an account? Sign in';
  } else {
    if (titleEl) titleEl.textContent = 'Sign in';
    if (subtitleEl) subtitleEl.textContent = 'Enter your credentials to access Modu';
    if (submitBtn) submitBtn.textContent = 'Sign in';
    if (toggleBtn) toggleBtn.textContent = 'Need an account? Create one';
  }

  if (clearMessages) {
    if (errEl) errEl.classList.add('hidden');
    if (infoEl) infoEl.classList.add('hidden');
  }
}

function toggleAuthMode() {
  setAuthModeUI(authMode === 'signin' ? 'signup' : 'signin', { clearMessages: true });
}

function syncAuthState() {
  const hasSupabase = Boolean(initSupabaseClient());
  const authed = hasSupabase ? Boolean(currentAuthUser) : (isAuthenticated || readAuthSession());
  isAuthenticated = authed;
  updateSidebarUserLabel(currentAuthUser?.email || (authed && !hasSupabase ? AUTH_USERNAME : ''));
  const authScreen = document.getElementById('auth-screen');
  const appShell = document.getElementById('app-shell');
  if (!authScreen || !appShell) return;
  if (authed) {
    authScreen.classList.add('hidden');
    authScreen.style.display = 'none';
    appShell.classList.remove('hidden');
    appShell.style.display = 'flex';
    window.dispatchEvent(new Event('resize'));
  } else {
    appShell.classList.add('hidden');
    appShell.style.display = 'none';
    authScreen.classList.remove('hidden');
    authScreen.style.display = 'flex';
  }
}

function toggleLoginPasswordVisibility() {
  const pwInput = document.getElementById('login-password');
  const btn = document.getElementById('login-pw-toggle');
  if (!pwInput || !btn) return;
  const isPw = pwInput.type === 'password';
  pwInput.type = isPw ? 'text' : 'password';
  btn.textContent = isPw ? 'Hide' : 'Show';
}

async function handleLogin(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  const email = (document.getElementById('login-username')?.value || '').trim().toLowerCase();
  const password = document.getElementById('login-password')?.value || '';
  const errEl = document.getElementById('login-error');
  const infoEl = document.getElementById('login-info');
  const submitBtn = document.getElementById('login-submit-btn');

  if (errEl) errEl.classList.add('hidden');
  if (infoEl) infoEl.classList.add('hidden');

  const client = initSupabaseClient();
  if (client) {
    if (!email || !password) {
      if (errEl) {
        errEl.textContent = 'Please enter both email and password.';
        errEl.classList.remove('hidden');
      }
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    try {
      if (authMode === 'signup') {
        const { data, error } = await client.auth.signUp({ email, password });
        if (error) {
          if (errEl) {
            errEl.textContent = error.message || 'Unable to create account.';
            errEl.classList.remove('hidden');
          }
          return;
        }
        if (data?.session?.user) {
          currentAuthUser = data.session.user;
          if (document.getElementById('login-password')) document.getElementById('login-password').value = '';
          syncAuthState();
          await loadWorkspaceForUser(currentAuthUser.id);
        } else {
          if (infoEl) {
            infoEl.textContent = 'Account created. Check your email to confirm your address, then sign in.';
            infoEl.classList.remove('hidden');
          }
          setAuthModeUI('signin', { clearMessages: false });
        }
      } else {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) {
          if (errEl) {
            errEl.textContent = error.message || 'Incorrect email or password.';
            errEl.classList.remove('hidden');
          }
          document.getElementById('login-password')?.focus();
          return;
        }
        if (data?.user) {
          currentAuthUser = data.user;
          if (document.getElementById('login-password')) document.getElementById('login-password').value = '';
          syncAuthState();
          await loadWorkspaceForUser(currentAuthUser.id);
        }
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
    return;
  }

  if (email === AUTH_USERNAME.toLowerCase() && password === AUTH_PASSWORD) {
    writeAuthSession(true);
    if (document.getElementById('login-password')) document.getElementById('login-password').value = '';
    syncAuthState();
    await loadWorkspaceForUser('local');
  } else {
    if (errEl) {
      errEl.textContent = 'Incorrect email or password.';
      errEl.classList.remove('hidden');
    }
    document.getElementById('login-password')?.focus();
  }
}

async function handleLogout() {
  clearTimeout(saveWorkspaceTimer);
  const client = initSupabaseClient();
  if (client) {
    try {
      await client.auth.signOut();
    } catch (err) {
      console.warn('Supabase signOut failed:', err);
    }
  }
  currentAuthUser = null;
  hasHydratedOnce = false;
  writeAuthSession(false);
  syncAuthState();
}

const WORKSPACE_STORAGE_PREFIX = 'modu_workspace_state_';
let supabaseClient = null;
let isHydratingState = false;
let hasHydratedOnce = false;
let saveWorkspaceTimer = null;

function getWorkspaceStorageKey(userId) {
  return `${WORKSPACE_STORAGE_PREFIX}${userId || 'local'}`;
}

function getWorkspaceSnapshot() {
  const appGroupMap = {};
  apps.forEach(a => {
    if (a.groupId) appGroupMap[a.id] = a.groupId;
  });
  return {
    channelsList,
    channelAccountsByName,
    channelGoalsByName,
    budgetData,
    budgetTotalByYear,
    budgetMonthlyCapByYear,
    budgetTotalLockByYear,
    budgetMonthLocksByYear,
    reportsMetricsByYear,
    budgetYear,
    contactGroups,
    availableCountries,
    leadStages,
    leadEntries,
    integrationsList,
    competitorsList,
    aeoSeoEntries,
    seoKeywordCatcher,
    trafficDomains,
    activeTrafficDomain,
    trafficDataByDomain,
    wishlistItems,
    homeDashboardLayout,
    appGroups,
    appGroupMap,
    customApps: typeof getCustomAppsList === 'function' ? getCustomAppsList() : [],
    campaignsList: typeof campaignsList !== 'undefined' ? campaignsList : [],
    appGroupsMigratedV2,
    buyerIntentAccounts,
    buyerIntentConfig,
    buyerIntentLiveV1,
    buyerIntentBizV2
  };
}

function applyWorkspaceSnapshot(snap) {
  if (!snap || typeof snap !== 'object') return;
  isHydratingState = true;
  try {
    if (Array.isArray(snap.channelsList)) channelsList = snap.channelsList;
    if (snap.channelAccountsByName && typeof snap.channelAccountsByName === 'object') channelAccountsByName = snap.channelAccountsByName;
    if (snap.channelGoalsByName && typeof snap.channelGoalsByName === 'object') channelGoalsByName = snap.channelGoalsByName;
    if (snap.budgetData && typeof snap.budgetData === 'object') budgetData = snap.budgetData;
    if (snap.budgetTotalByYear && typeof snap.budgetTotalByYear === 'object') budgetTotalByYear = snap.budgetTotalByYear;
    if (snap.budgetMonthlyCapByYear && typeof snap.budgetMonthlyCapByYear === 'object') budgetMonthlyCapByYear = snap.budgetMonthlyCapByYear;
    if (snap.budgetTotalLockByYear && typeof snap.budgetTotalLockByYear === 'object') budgetTotalLockByYear = snap.budgetTotalLockByYear;
    if (snap.budgetMonthLocksByYear && typeof snap.budgetMonthLocksByYear === 'object') budgetMonthLocksByYear = snap.budgetMonthLocksByYear;
    if (snap.reportsMetricsByYear && typeof snap.reportsMetricsByYear === 'object') reportsMetricsByYear = snap.reportsMetricsByYear;
    if (snap.budgetYear) {
      budgetYear = String(snap.budgetYear);
      syncAllYearSelects(budgetYear);
      writeSavedWorkspaceYear(budgetYear);
    }
    if (Array.isArray(snap.contactGroups)) contactGroups = snap.contactGroups;
    if (Array.isArray(snap.availableCountries)) availableCountries = snap.availableCountries;
    if (Array.isArray(snap.leadStages)) leadStages = snap.leadStages;
    if (Array.isArray(snap.leadEntries)) leadEntries = snap.leadEntries;
    if (Array.isArray(snap.integrationsList)) integrationsList = snap.integrationsList;
    if (Array.isArray(snap.competitorsList)) competitorsList = snap.competitorsList;
    if (Array.isArray(snap.aeoSeoEntries)) aeoSeoEntries = snap.aeoSeoEntries;
    if (Array.isArray(snap.seoKeywordCatcher)) seoKeywordCatcher = snap.seoKeywordCatcher;
    if (Array.isArray(snap.trafficDomains)) trafficDomains = snap.trafficDomains;
    if (snap.activeTrafficDomain) activeTrafficDomain = snap.activeTrafficDomain;
    if (snap.trafficDataByDomain && typeof snap.trafficDataByDomain === 'object') trafficDataByDomain = snap.trafficDataByDomain;
    if (Array.isArray(snap.wishlistItems)) wishlistItems = snap.wishlistItems;
    if (snap.homeDashboardLayout && Array.isArray(snap.homeDashboardLayout.widgets)) homeDashboardLayout = snap.homeDashboardLayout;
    buyerIntentLiveV1 = Boolean(snap.buyerIntentLiveV1);
    buyerIntentBizV2 = Boolean(snap.buyerIntentBizV2);
    if (Array.isArray(snap.buyerIntentAccounts)) {
      buyerIntentAccounts = buyerIntentBizV2
        ? snap.buyerIntentAccounts
        : snap.buyerIntentAccounts.filter(a => {
            const id = String(a.id || '');
            return !['int_1', 'int_2', 'int_3', 'int_4'].includes(id) && !id.startsWith('live_') && !id.startsWith('int_sig_');
          });
    }
    buyerIntentLiveV1 = true;
    buyerIntentBizV2 = true;
    if (snap.buyerIntentConfig && typeof snap.buyerIntentConfig === 'object') buyerIntentConfig = { ...buyerIntentConfig, ...snap.buyerIntentConfig };

    appGroupsMigratedV2 = Boolean(snap.appGroupsMigratedV2);
    const snapGrpNames = Array.isArray(snap.appGroups) ? snap.appGroups.map(g => String(g.name || '').trim()) : [];
    const isLegacyDefault = !appGroupsMigratedV2 && (
      snapGrpNames.length === 0 ||
      (snapGrpNames.length === 2 && snapGrpNames.includes('Reports') && snapGrpNames.includes('Analysis'))
    );
    if (isLegacyDefault) {
      appGroups = [
        { id: 1, name: 'Marketing', collapsed: false },
        { id: 2, name: 'Pipeline & CRM', collapsed: false },
        { id: 3, name: 'Web & Behavior', collapsed: false }
      ];
      const v2Map = { channels: 1, budget: 1, 'marketing-reports': 1, campaigns: 1, competitors: 1, leads: 2, intent: 2, contacts: 2, integrations: 2, traffic: 3, clarity: 3 };
      apps.forEach(a => { a.groupId = v2Map[a.id] || null; });
      appGroupsMigratedV2 = true;
    } else {
      if (Array.isArray(snap.appGroups)) {
        appGroups = snap.appGroups.map(g => (g && g.id === 1 && g.name === 'Growth & Budget') ? { ...g, name: 'Marketing' } : g);
      }
      if (snap.appGroupMap && typeof snap.appGroupMap === 'object') {
        apps.forEach(a => {
          if (a.id === 'intent' && snap.appGroupMap[a.id] === undefined) {
            a.groupId = 2;
          } else if (['budget', 'marketing-reports', 'campaigns'].includes(a.id) && snap.appGroupMap[a.id] === undefined) {
            a.groupId = 1;
          } else {
            a.groupId = snap.appGroupMap[a.id] || null;
          }
        });
      }
    }
    if (Array.isArray(snap.customApps)) {
      for (let i = apps.length - 1; i >= 0; i--) {
        if (apps[i].isCustom) apps.splice(i, 1);
      }
      snap.customApps.forEach(ca => {
        if (ca && ca.id && !apps.some(a => a.id === ca.id)) {
          apps.push({
            ...ca,
            isCustom: true,
            illustration: ca.illustration || illustrations.channels,
            actionType: 'open'
          });
        }
      });
    }
    if (Array.isArray(snap.campaignsList)) campaignsList = snap.campaignsList;
    renderSidebarApps();
    renderCards();
    const currentPath = getCurrentRoutePath();
    if (currentPath && currentPath !== '/') {
      navigateToRoute(currentPath, { push: false });
    } else {
      if (!document.getElementById('view-channels')?.classList.contains('hidden')) renderChannelsView();
      if (!document.getElementById('view-budget')?.classList.contains('hidden')) renderBudgetView();
      if (!document.getElementById('view-contacts')?.classList.contains('hidden')) renderContactsView();
      if (!document.getElementById('view-leads')?.classList.contains('hidden')) renderLeadsView();
      if (!document.getElementById('view-integrations')?.classList.contains('hidden')) renderIntegrationsView();
      if (!document.getElementById('view-competitors')?.classList.contains('hidden')) renderCompetitorsView();
      if (!document.getElementById('view-aeo-seo')?.classList.contains('hidden')) renderAeoSeoView();
      if (!document.getElementById('view-traffic')?.classList.contains('hidden')) renderTrafficView();
      if (!document.getElementById('view-marketing-reports')?.classList.contains('hidden')) renderMarketingReportsView();
      if (!document.getElementById('view-settings')?.classList.contains('hidden')) renderSettingsView();
      if (!document.getElementById('view-intent')?.classList.contains('hidden') && typeof renderIntentView === 'function') renderIntentView();
    }
  } finally {
    isHydratingState = false;
  }
}

function scheduleWorkspaceSave() {
  if (isHydratingState || !hasHydratedOnce) return;
  const client = initSupabaseClient();
  const userId = currentAuthUser?.id || (client ? null : 'local');
  if (!userId) return;

  const snapshot = getWorkspaceSnapshot();
  try {
    window.localStorage.setItem(getWorkspaceStorageKey(userId), JSON.stringify(snapshot));
  } catch {
    // Ignore storage errors in restricted contexts
  }

  if (!client || !currentAuthUser?.id) return;
  clearTimeout(saveWorkspaceTimer);
  saveWorkspaceTimer = setTimeout(async () => {
    try {
      await client
        .from('workspace_state')
        .upsert(
          { user_id: currentAuthUser.id, data: snapshot, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
    } catch (err) {
      console.warn('Supabase sync failed:', err);
    }
  }, 350);
}

async function loadWorkspaceForUser(userId) {
  if (!userId) return;
  hasHydratedOnce = false;
  try {
    const cached = window.localStorage.getItem(getWorkspaceStorageKey(userId));
    if (cached) applyWorkspaceSnapshot(JSON.parse(cached));
  } catch {
    // Ignore storage errors
  }

  const client = initSupabaseClient();
  if (client && userId !== 'local') {
    try {
      const { data, error } = await client
        .from('workspace_state')
        .select('data')
        .eq('user_id', userId)
        .maybeSingle();
      if (!error && data && data.data) {
        applyWorkspaceSnapshot(data.data);
        try {
          window.localStorage.setItem(getWorkspaceStorageKey(userId), JSON.stringify(data.data));
        } catch {
          // Ignore storage errors
        }
      }
    } catch (err) {
      console.warn('Supabase load failed:', err);
    }
  }
  hasHydratedOnce = true;
}

async function initWorkspacePersistence() {
  const client = initSupabaseClient();
  if (client) {
    try {
      const { data } = await client.auth.getSession();
      if (data?.session?.user) {
        currentAuthUser = data.session.user;
        syncAuthState();
        await loadWorkspaceForUser(currentAuthUser.id);
      } else {
        currentAuthUser = null;
        syncAuthState();
      }
    } catch (err) {
      console.warn('Supabase getSession failed:', err);
      syncAuthState();
    }

    if (!authStateListenerRegistered) {
      authStateListenerRegistered = true;
      client.auth.onAuthStateChange(async (_event, session) => {
        const nextUser = session?.user || null;
        const sameUser = nextUser && currentAuthUser && nextUser.id === currentAuthUser.id;
        currentAuthUser = nextUser;
        syncAuthState();
        if (nextUser) {
          if (!sameUser || !hasHydratedOnce) {
            await loadWorkspaceForUser(nextUser.id);
          }
        } else {
          hasHydratedOnce = false;
        }
      });
    }
    return;
  }

  syncAuthState();
  await loadWorkspaceForUser('local');
}

[
  'renderChannelsView',
  'renderBudgetView',
  'renderContactsView',
  'renderLeadsView',
  'renderCompetitorsView',
  'renderAeoSeoView',
  'saveAppGroup',
  'deleteAppGroup',
  'assignAppGroup',
  'toggleAppGroupCollapse'
].forEach(fnName => {
  const orig = window[fnName];
  if (typeof orig === 'function') {
    window[fnName] = function (...args) {
      const res = orig.apply(this, args);
      scheduleWorkspaceSave();
      return res;
    };
  }
});

let pendingCsvImportState = null;
let activeCsvImportTarget = null;

function triggerCsvImport(target) {
  activeCsvImportTarget = target;
  const input = document.getElementById('csv-file-input');
  if (!input) return;
  input.value = '';
  input.click();
}

function parseCsvText(text) {
  const clean = String(text || '').replace(/^\uFEFF/, '');
  const firstLine = clean.split(/\r?\n/)[0] || '';
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const delimiter = semiCount > commaCount ? ';' : ',';

  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field.trim());
        if (row.some(c => c !== '')) rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field.trim());
        if (row.some(c => c !== '')) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field.trim());
    if (row.some(c => c !== '')) rows.push(row);
  }

  if (rows.length === 0) return { headers: [], records: [], delimiter };
  const headers = rows[0].map(h => h.trim());
  const records = rows.slice(1).map(r => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (r[idx] || '').trim();
    });
    return obj;
  });
  return { headers, records, delimiter };
}

function getCsvField(rec, aliases, fallbackFirstCol = false) {
  const keys = Object.keys(rec || {});
  for (const alias of aliases) {
    const normAlias = alias.toLowerCase().replace(/[^a-z0-9]/g, '');
    const foundKey = keys.find(k => k.toLowerCase().replace(/[^a-z0-9]/g, '') === normAlias);
    if (foundKey !== undefined && rec[foundKey] !== '') return rec[foundKey];
  }
  if (fallbackFirstCol && keys.length > 0 && rec[keys[0]] !== '') {
    return rec[keys[0]];
  }
  return '';
}

function parseCsvNumber(val) {
  if (typeof val === 'number') return isFinite(val) ? val : 0;
  let s = String(val || '').replace(/[^\d.,-]/g, '');
  if (!s) return 0;
  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');
  if (lastComma !== -1 && lastDot !== -1) {
    if (lastComma > lastDot) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (lastComma !== -1) {
    const afterComma = s.slice(lastComma + 1);
    if (afterComma.length === 3 && /^\d{3}$/.test(afterComma)) {
      s = s.replace(/,/g, '');
    } else {
      s = s.replace(',', '.');
    }
  } else if (lastDot !== -1) {
    const afterDot = s.slice(lastDot + 1);
    if (afterDot.length === 3 && /^\d{3}$/.test(afterDot) && (s.match(/\./g) || []).length >= 1 && s.length > 4) {
      s = s.replace(/\./g, '');
    }
  }
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

function parseCsvMonth(val) {
  const s = String(val || '').trim().toLowerCase();
  if (!s) return null;
  if (s === 'all' || s === 'full year') return 'all';
  const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const fullNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  const noNames = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
  const fullIdx = fullNames.indexOf(s);
  if (fullIdx !== -1) return fullIdx;
  const noIdx = noNames.indexOf(s);
  if (noIdx !== -1) return noIdx;
  const shortIdx = monthNames.findIndex(m => s.startsWith(m));
  if (shortIdx !== -1) return shortIdx;
  const noShortIdx = noNames.findIndex(m => s.startsWith(m.slice(0, 3)));
  if (noShortIdx !== -1) return noShortIdx;
  const num = parseInt(s, 10);
  if (/^\d{1,2}$/.test(s) && num >= 1 && num <= 12) return num - 1;
  return null;
}

function buildCsvSyncPlan(target, fileName, parsed) {
  const { headers, records, delimiter } = parsed;
  const plan = {
    target,
    targetLabel: target,
    fileName,
    delimiter,
    headers,
    totalRows: records.length,
    newCount: 0,
    updateCount: 0,
    skipCount: 0,
    syncEntities: [],
    previewHeaders: [],
    previewRows: [],
    ops: []
  };

  if (target === 'leads') {
    plan.targetLabel = 'Leads';
    plan.previewHeaders = ['Company', 'ERP / Integration', 'Channel', 'Stage', 'Value', 'Action'];
    const newChannels = new Set();
    const newIntegrations = new Set();
    const newStages = new Set();

    records.forEach(rec => {
      const company = getCsvField(rec, ['company', 'name', 'lead', 'account', 'organization']);
      if (!company) {
        plan.skipCount++;
        return;
      }
      const erp = getCsvField(rec, ['erp', 'erpsystem']);
      const integration = getCsvField(rec, ['integration', 'otherintegration', 'ta']);
      const channel = getCsvField(rec, ['channel', 'source', 'acquisitionchannel']);
      const stageName = getCsvField(rec, ['stage', 'status', 'pipeline']);
      const value = Math.max(0, parseCsvNumber(getCsvField(rec, ['value', 'amount', 'dealvalue', 'arr', 'mrr'])));

      if (channel && !channelsList.some(c => (typeof c === 'string' ? c : c.name).toLowerCase() === channel.toLowerCase())) {
        newChannels.add(channel);
      }
      if (erp && !integrationsList.some(i => i.name.toLowerCase() === erp.toLowerCase())) {
        newIntegrations.add(`${erp} (ERP)`);
      }
      if (integration && !integrationsList.some(i => i.name.toLowerCase() === integration.toLowerCase())) {
        newIntegrations.add(`${integration} (Other Integration)`);
      }
      if (stageName && !leadStages.some(s => s.name.toLowerCase() === stageName.toLowerCase())) {
        newStages.add(stageName);
      }

      const existing = leadEntries.find(l => String(l.company || '').toLowerCase() === company.toLowerCase());
      const action = existing ? 'Update' : 'New';
      if (existing) plan.updateCount++;
      else plan.newCount++;

      plan.ops.push({ action, company, erp, integration, channel, stageName, value });
      if (plan.previewRows.length < 10) {
        plan.previewRows.push([company, [erp, integration].filter(Boolean).join(' / ') || '—', channel || '—', stageName || (leadStages[0]?.name || 'Default'), value.toLocaleString('en-US'), action]);
      }
    });

    if (newChannels.size) plan.syncEntities.push(`Auto-create ${newChannels.size} channel(s): ${Array.from(newChannels).join(', ')}`);
    if (newIntegrations.size) plan.syncEntities.push(`Auto-create ${newIntegrations.size} integration(s): ${Array.from(newIntegrations).join(', ')}`);
    if (newStages.size) plan.syncEntities.push(`Auto-create ${newStages.size} lead stage(s): ${Array.from(newStages).join(', ')}`);
  } else if (target === 'integrations') {
    plan.targetLabel = 'Integrations';
    plan.previewHeaders = ['Name', 'Type', 'Action'];
    records.forEach(rec => {
      const name = getCsvField(rec, ['name', 'integration', 'system', 'title']);
      if (!name) {
        plan.skipCount++;
        return;
      }
      const rawType = getCsvField(rec, ['type', 'category', 'kind']).toLowerCase();
      let type = 'Other Integration';
      if (rawType.includes('erp')) type = 'ERP';
      else if (rawType === 'ta' || rawType.includes('time') || rawType.includes('attendance')) type = 'TA';
      const existing = integrationsList.find(i => i.name.toLowerCase() === name.toLowerCase());
      const action = existing ? 'Update' : 'New';
      if (existing) plan.updateCount++;
      else plan.newCount++;
      plan.ops.push({ action, name, type });
      if (plan.previewRows.length < 10) plan.previewRows.push([name, type, action]);
    });
    plan.syncEntities.push('Updates Integration Distribution & Lead Share per Integration charts');
  } else if (target === 'budget') {
    plan.targetLabel = `Budget (${budgetYear})`;
    const newChannels = new Set();
    const monthColumns = headers
      .map(h => ({ header: h, monthIdx: parseCsvMonth(h) }))
      .filter(m => m.monthIdx !== null && m.monthIdx !== 'all');

    if (monthColumns.length >= 2) {
      plan.matrixMode = true;
      plan.budgetField = /plan|budget|budsjett/i.test(fileName) ? 'planned' : 'actual';
      plan.previewHeaders = ['Channel', 'Months w/ Data', 'Annual Total', 'Action'];

      records.forEach(rec => {
        const channel = getCsvField(rec, ['channel', 'source', 'name', 'kanal', 'platform', 'media'], true);
        if (!channel || /^(total|totalt|sum|grand total)$/i.test(channel.trim())) {
          plan.skipCount++;
          return;
        }
        const monthlyValues = Array(12).fill(0);
        let activeMonths = 0;
        monthColumns.forEach(mc => {
          const val = Math.round(parseCsvNumber(rec[mc.header]) * 100) / 100;
          monthlyValues[mc.monthIdx] = val;
          if (val !== 0) activeMonths++;
        });
        const totalVal = monthlyValues.reduce((a, b) => a + b, 0);
        if (!channelsList.some(c => (typeof c === 'string' ? c : c.name).toLowerCase() === channel.toLowerCase())) {
          newChannels.add(channel);
        }
        const exists = Boolean(budgetData[budgetYear]?.[channel]);
        const action = exists ? 'Update' : 'New';
        if (exists) plan.updateCount++;
        else plan.newCount++;
        plan.ops.push({ action, channel, monthlyValues });
        if (plan.previewRows.length < 10) {
          plan.previewRows.push([channel, `${activeMonths} / ${monthColumns.length}`, totalVal.toLocaleString('en-US'), action]);
        }
      });

      plan.syncEntities.push(`Detected monthly matrix (${monthColumns.length} month columns) — importing into ${plan.budgetField === 'planned' ? 'Planned Budget' : 'Actual Spend'} for ${budgetYear}`);
    } else {
      plan.previewHeaders = ['Channel', 'Month', 'Planned', 'Actual', 'Action'];
      records.forEach(rec => {
        const channel = getCsvField(rec, ['channel', 'source', 'name', 'kanal', 'platform', 'media'], true);
        if (!channel || /^(total|totalt|sum|grand total)$/i.test(channel.trim())) {
          plan.skipCount++;
          return;
        }
        const monthIdx = parseCsvMonth(getCsvField(rec, ['month', 'period', 'date', 'maned', 'måned']));
        const planned = parseCsvNumber(getCsvField(rec, ['planned', 'budget', 'plan', 'budsjett']));
        const actual = parseCsvNumber(getCsvField(rec, ['actual', 'cost', 'spend', 'spent', 'kostnad', 'forbruk']));
        if (!channelsList.some(c => (typeof c === 'string' ? c : c.name).toLowerCase() === channel.toLowerCase())) {
          newChannels.add(channel);
        }
        const exists = Boolean(budgetData[budgetYear]?.[channel]);
        const action = exists ? 'Update' : 'New';
        if (exists) plan.updateCount++;
        else plan.newCount++;
        const monthLabel = monthIdx === 'all' ? 'All months' : (monthIdx !== null ? ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][monthIdx] : 'All months');
        plan.ops.push({ action, channel, monthIdx: monthIdx === null ? 'all' : monthIdx, planned, actual });
        if (plan.previewRows.length < 10) {
          plan.previewRows.push([channel, monthLabel, planned.toLocaleString('en-US'), actual.toLocaleString('en-US'), action]);
        }
      });
    }
    if (newChannels.size) plan.syncEntities.push(`Auto-create ${newChannels.size} channel(s): ${Array.from(newChannels).join(', ')}`);
    plan.syncEntities.push(`Syncs entries into Budget year ${budgetYear} and channel charts`);
  } else if (target === 'contacts') {
    plan.targetLabel = 'Contacts & Partners';
    plan.previewHeaders = ['Partner / Company', 'Contact Name', 'Email / Phone', 'Country', 'Action'];
    const grp = contactGroups.find(g => g.id === selectedGroupId) || contactGroups[0];
    const newPartners = new Set();
    records.forEach(rec => {
      const partnerName = getCsvField(rec, ['partner', 'company', 'organization', 'account']);
      const contactName = getCsvField(rec, ['name', 'contact', 'fullname', 'person']);
      if (!partnerName && !contactName) {
        plan.skipCount++;
        return;
      }
      const resolvedPartner = partnerName || contactName;
      const website = normalizeWebsiteUrl(getCsvField(rec, ['website', 'url', 'domain']));
      const country = getCsvField(rec, ['country', 'market', 'region']);
      const fn = getCsvField(rec, ['function', 'role', 'title', 'position']);
      const email = getCsvField(rec, ['email', 'mail']);
      const phone = getCsvField(rec, ['phone', 'tel', 'mobile']);
      const location = getCsvField(rec, ['location', 'city', 'office']);
      const linkedin = normalizeWebsiteUrl(getCsvField(rec, ['linkedin', 'linkedinurl']));

      const existingPartner = grp?.partners?.find(p => p.name.toLowerCase() === resolvedPartner.toLowerCase());
      if (!existingPartner) newPartners.add(resolvedPartner);
      const existingContact = existingPartner?.contacts?.find(c => contactName && c.name.toLowerCase() === contactName.toLowerCase());
      const action = existingContact ? 'Update' : 'New';
      if (existingContact) plan.updateCount++;
      else plan.newCount++;

      plan.ops.push({ action, partnerName: resolvedPartner, contactName, website, country, fn, email, phone, location, linkedin });
      if (plan.previewRows.length < 10) {
        plan.previewRows.push([resolvedPartner, contactName || '—', [email, phone].filter(Boolean).join(' · ') || '—', country || '—', action]);
      }
    });
    if (grp) plan.syncEntities.push(`Target group: ${grp.name}`);
    if (newPartners.size) plan.syncEntities.push(`Auto-create ${newPartners.size} partner(s): ${Array.from(newPartners).slice(0, 6).join(', ')}${newPartners.size > 6 ? '...' : ''}`);
  } else if (target === 'competitors') {
    plan.targetLabel = 'Competitor Analysis';
    plan.previewHeaders = ['Name', 'Website', 'Social URL', 'Score', 'Action'];
    records.forEach(rec => {
      const name = getCsvField(rec, ['name', 'competitor', 'company']);
      if (!name) {
        plan.skipCount++;
        return;
      }
      const website = normalizeWebsiteUrl(getCsvField(rec, ['website', 'url', 'domain']));
      const socialUrl = normalizeWebsiteUrl(getCsvField(rec, ['socialurl', 'social', 'sociallink']));
      const positioning = getCsvField(rec, ['positioning', 'tagline', 'summary']);
      const pricing = getCsvField(rec, ['pricing', 'price']);
      const score = Math.min(10, Math.max(1, parseInt(getCsvField(rec, ['score', 'rating']), 10) || 7));
      const strengths = getCsvField(rec, ['strengths', 'pros']);
      const weaknesses = getCsvField(rec, ['weaknesses', 'cons']);
      const rawChannels = getCsvField(rec, ['channels', 'channel']);
      const channels = rawChannels ? rawChannels.split(/[|,]/).map(s => s.trim()).filter(Boolean) : [];
      const existing = competitorsList.find(c => c.name.toLowerCase() === name.toLowerCase());
      const action = existing ? 'Update' : 'New';
      if (existing) plan.updateCount++;
      else plan.newCount++;
      plan.ops.push({ action, name, website, socialUrl, positioning, pricing, score, channels, strengths, weaknesses });
      if (plan.previewRows.length < 10) {
        plan.previewRows.push([name, website || '—', socialUrl || '—', `${score}/10`, action]);
      }
    });
  }

  return plan;
}

function handleCsvFileSelected(event) {
  const file = event?.target?.files?.[0];
  if (!file || !activeCsvImportTarget) return;
  const reader = new FileReader();
  reader.onload = e => {
    const parsed = parseCsvText(e.target?.result || '');
    const plan = buildCsvSyncPlan(activeCsvImportTarget, file.name, parsed);
    openCsvImportConfirmationModal(plan);
  };
  reader.readAsText(file);
}

function openCsvImportConfirmationModal(plan) {
  pendingCsvImportState = plan;
  const modal = document.getElementById('csv-import-modal');
  if (!modal) return;

  document.getElementById('csv-modal-target-badge').textContent = plan.targetLabel;
  document.getElementById('csv-modal-file-meta').textContent = `${plan.fileName} · ${plan.totalRows} row${plan.totalRows === 1 ? '' : 's'} detected (${plan.delimiter === ';' ? 'semicolon' : 'comma'}-separated)`;

  document.getElementById('csv-sync-summary').innerHTML = [
    { label: 'Total Rows', val: plan.totalRows, cls: 'bg-slate-50 text-slate-800 border-slate-200/80' },
    { label: 'New Records', val: plan.newCount, cls: 'bg-[#ecfdf5] text-[#047857] border-[#a7f3d0]' },
    { label: 'Updates', val: plan.updateCount, cls: 'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]' },
    { label: 'Skipped', val: plan.skipCount, cls: 'bg-slate-50 text-slate-500 border-slate-200/80' }
  ].map(s => `
    <div class="rounded-xl border px-3 py-2.5 ${s.cls}">
      <div class="text-[10px] font-medium opacity-80">${s.label}</div>
      <div class="text-base font-bold tabular-nums mt-0.5">${s.val}</div>
    </div>
  `).join('');

  const notesEl = document.getElementById('csv-sync-notes');
  const displayHeaders = plan.headers.map((h, i) => (h === '' && i === 0 ? '(First column)' : h)).filter(Boolean);
  const notes = [
    `Detected columns: ${displayHeaders.join(', ') || 'None'}`,
    ...plan.syncEntities
  ];
  notesEl.innerHTML = notes.map(n => `<div class="flex items-start gap-1.5"><span class="text-slate-400">•</span><span>${n}</span></div>`).join('');

  document.getElementById('csv-preview-count').textContent = `Showing ${plan.previewRows.length} of ${plan.ops.length} valid row(s)`;
  document.getElementById('csv-preview-head').innerHTML = `<tr>${plan.previewHeaders.map(h => `<th class="py-2 px-3 font-medium">${h}</th>`).join('')}</tr>`;
  document.getElementById('csv-preview-body').innerHTML = plan.previewRows.length > 0
    ? plan.previewRows.map(r => `<tr>${r.map((cell, idx) => {
        if (idx === r.length - 1) {
          const badgeCls = cell === 'Update' ? 'bg-[#eff6ff] text-[#1d4ed8]' : 'bg-[#ecfdf5] text-[#047857]';
          return `<td class="py-2 px-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeCls}">${cell}</span></td>`;
        }
        return `<td class="py-2 px-3 text-slate-700">${cell}</td>`;
      }).join('')}</tr>`).join('')
    : `<tr><td colspan="${plan.previewHeaders.length || 1}" class="py-6 text-center text-slate-400">No valid rows found in this CSV file.</td></tr>`;

  const acceptBtn = document.getElementById('csv-accept-btn');
  if (acceptBtn) acceptBtn.disabled = plan.ops.length === 0;

  modal.classList.remove('hidden');
}

function declineCsvImport() {
  pendingCsvImportState = null;
  document.getElementById('csv-import-modal')?.classList.add('hidden');
}

function acceptCsvImport() {
  const plan = pendingCsvImportState;
  if (!plan || !plan.ops.length) {
    declineCsvImport();
    return;
  }

  if (plan.target === 'leads') {
    plan.ops.forEach((op, idx) => {
      if (op.channel) ensureChannelExists(op.channel);
      if (op.erp) ensureIntegrationExists(op.erp, 'ERP');
      if (op.integration) ensureIntegrationExists(op.integration, 'Other Integration');
      let stageId = leadStages[0]?.id || Date.now();
      if (op.stageName) {
        let stage = leadStages.find(s => s.name.toLowerCase() === op.stageName.toLowerCase());
        if (!stage) {
          stage = { id: Date.now() + idx + 100, name: op.stageName, color: '#6366f1' };
          leadStages.push(stage);
        }
        stageId = stage.id;
      }
      const existing = leadEntries.find(l => String(l.company || '').toLowerCase() === op.company.toLowerCase());
      if (existing) {
        if (op.erp) existing.erp = op.erp;
        if (op.integration) existing.integration = op.integration;
        if (op.channel) existing.channel = op.channel;
        if (op.stageName) existing.stageId = stageId;
        if (op.value) existing.value = op.value;
      } else {
        leadEntries.push({
          id: Date.now() + idx,
          company: op.company,
          erp: op.erp,
          integration: op.integration,
          channel: op.channel || (channelsList[0]?.name || 'Direct'),
          stageId,
          value: op.value
        });
      }
    });
    syncLeadsToCustomersGroup();
    renderLeadsView();
  } else if (plan.target === 'integrations') {
    plan.ops.forEach(op => ensureIntegrationExists(op.name, op.type));
    renderIntegrationsView();
  } else if (plan.target === 'budget') {
    if (!budgetData[budgetYear]) budgetData[budgetYear] = {};
    const targetField = plan.budgetField === 'planned' ? 'planned' : 'actual';
    plan.ops.forEach(op => {
      ensureChannelExists(op.channel);
      if (!budgetData[budgetYear][op.channel]) {
        budgetData[budgetYear][op.channel] = { planned: Array(12).fill(0), actual: Array(12).fill(0) };
      }
      if (Array.isArray(op.monthlyValues)) {
        for (let m = 0; m < 12; m++) {
          budgetData[budgetYear][op.channel][targetField][m] = op.monthlyValues[m] || 0;
        }
      } else if (op.monthIdx === 'all') {
        const pM = Math.round((op.planned / 12) * 100) / 100;
        const aM = Math.round((op.actual / 12) * 100) / 100;
        for (let m = 0; m < 12; m++) {
          budgetData[budgetYear][op.channel].planned[m] = pM;
          budgetData[budgetYear][op.channel].actual[m] = aM;
        }
      } else {
        budgetData[budgetYear][op.channel].planned[op.monthIdx] = Math.round(op.planned * 100) / 100;
        budgetData[budgetYear][op.channel].actual[op.monthIdx] = Math.round(op.actual * 100) / 100;
      }
    });
    syncAnnualBudgetWithChannels(budgetYear);
    renderBudgetView();
    syncBudgetDependents();
  } else if (plan.target === 'contacts') {
    let grp = contactGroups.find(g => g.id === selectedGroupId) || contactGroups[0];
    if (!grp) {
      grp = { id: Date.now(), name: 'Imported Contacts', partners: [] };
      contactGroups.push(grp);
      selectedGroupId = grp.id;
    }
    plan.ops.forEach((op, idx) => {
      let partner = grp.partners.find(p => p.name.toLowerCase() === op.partnerName.toLowerCase());
      if (!partner) {
        partner = {
          id: Date.now() + idx * 10,
          name: op.partnerName,
          website: op.website || '',
          countries: op.country ? [op.country] : [],
          countryWebsites: {},
          contacts: []
        };
        grp.partners.push(partner);
      } else {
        if (op.website && !partner.website) partner.website = op.website;
        if (op.country && !partner.countries.includes(op.country)) partner.countries.push(op.country);
      }
      if (op.contactName) {
        const existingContact = partner.contacts.find(c => c.name.toLowerCase() === op.contactName.toLowerCase());
        const contactData = {
          id: existingContact ? existingContact.id : (Date.now() + idx * 10 + 1),
          name: op.contactName,
          function: op.fn,
          phone: op.phone,
          email: op.email,
          location: op.location,
          linkedin: op.linkedin
        };
        if (existingContact) Object.assign(existingContact, contactData);
        else partner.contacts.push(contactData);
      }
    });
    renderContactsView();
  } else if (plan.target === 'competitors') {
    plan.ops.forEach((op, idx) => {
      const existing = competitorsList.find(c => c.name.toLowerCase() === op.name.toLowerCase());
      const data = {
        id: existing ? existing.id : (Date.now() + idx),
        name: op.name,
        website: op.website,
        socialUrl: op.socialUrl,
        logo: existing?.logo || '',
        followers: existing?.followers || '',
        posts: existing?.posts || '',
        positioning: op.positioning,
        pricing: op.pricing,
        score: op.score,
        channels: op.channels,
        strengths: op.strengths,
        weaknesses: op.weaknesses
      };
      if (existing) Object.assign(existing, data);
      else competitorsList.push(data);
    });
    renderCompetitorsView();
  }

  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  pendingCsvImportState = null;
  document.getElementById('csv-import-modal')?.classList.add('hidden');
}

const exportTargetRegistry = new Map();
let exportTargetCounter = 1;
let activePdfExportTargetId = null;
let exportPdfBgMode = 'white';
let exportPdfCustomColor = '#0f172a';
let exportToastTimer = null;

function showExportToast(msg) {
  const el = document.getElementById('export-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(exportToastTimer);
  exportToastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function isDarkHexColor(hex) {
  const clean = String(hex || '#ffffff').replace('#', '');
  if (clean.length !== 6 && clean.length !== 3) return false;
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.5;
}

function getExportTargetTitle(cardEl, kind) {
  const h = cardEl?.querySelector('h2, h3, h4');
  const t = (h?.textContent || '').trim();
  if (t) return t;
  return kind === 'chart' ? 'Chart Export' : 'Table Export';
}

function attachExportMenus() {
  const main = document.getElementById('app-main');
  if (!main) return;

  const candidates = [];
  main.querySelectorAll('canvas').forEach(cv => {
    if (cv.closest('#csv-import-modal')) return;
    const card = cv.closest('.rounded-2xl, .rounded-xl') || cv.parentElement;
    if (card) candidates.push({ card, el: cv, kind: 'chart' });
  });
  main.querySelectorAll('table').forEach(tbl => {
    if (tbl.closest('#csv-import-modal')) return;
    const card = tbl.closest('.rounded-2xl, .rounded-xl') || tbl.parentElement;
    if (card) candidates.push({ card, el: tbl, kind: 'table' });
  });

  const seenCards = new Set();
  candidates.forEach(({ card, el, kind }) => {
    if (!card || seenCards.has(card)) return;
    seenCards.add(card);
    if (card.querySelector('[data-export-menu-wrap]')) return;

    const targetId = `exp_${exportTargetCounter++}`;
    const title = getExportTargetTitle(card, kind);
    exportTargetRegistry.set(targetId, { card, el, kind, title });

    if (getComputedStyle(card).position === 'static') {
      card.style.position = 'relative';
    }
    card.setAttribute('data-export-card', '1');

    const wrap = document.createElement('div');
    wrap.setAttribute('data-export-menu-wrap', targetId);
    wrap.className = 'absolute top-3.5 right-3.5 z-20';
    wrap.innerHTML = `
      <button
        type="button"
        data-export-btn="${targetId}"
        onclick="event.stopPropagation(); toggleExportDropdown('${targetId}')"
        title="Copy or export"
        class="w-7 h-7 rounded-lg border border-slate-200/80 bg-white/95 hover:bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors shadow-xs"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
      </button>
      <div
        id="export-dd-${targetId}"
        onclick="event.stopPropagation()"
        class="hidden absolute right-0 mt-1.5 w-56 rounded-xl border border-slate-200 bg-white shadow-lg py-1.5 z-30 text-xs"
      >
        <button type="button" onclick="exportTargetAsPng('${targetId}', true)" class="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Copy PNG (4x Transparent)</span>
        </button>
        <button type="button" onclick="exportTargetAsPng('${targetId}', false)" class="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-sky-500"></span>
          <span>Download PNG (4x)</span>
        </button>
        <div class="my-1 border-t border-slate-100"></div>
        <button type="button" onclick="exportTargetAsSvg('${targetId}', true)" class="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-amber-500"></span>
          <span>Copy SVG</span>
        </button>
        <button type="button" onclick="exportTargetAsSvg('${targetId}', false)" class="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-orange-500"></span>
          <span>Download SVG</span>
        </button>
        <div class="my-1 border-t border-slate-100"></div>
        <button type="button" onclick="openExportPdfModal('${targetId}')" class="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-violet-500"></span>
          <span>Export as PDF...</span>
        </button>
      </div>
    `;
    card.appendChild(wrap);
  });
}

function closeAllExportDropdowns() {
  document.querySelectorAll('[id^="export-dd-"]').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('[data-export-menu-wrap].is-open').forEach(el => el.classList.remove('is-open'));
}

function toggleExportDropdown(targetId) {
  const dd = document.getElementById(`export-dd-${targetId}`);
  if (!dd) return;
  const wasHidden = dd.classList.contains('hidden');
  closeAllExportDropdowns();
  if (wasHidden) {
    dd.classList.remove('hidden');
    dd.closest('[data-export-menu-wrap]')?.classList.add('is-open');
  }
}

document.addEventListener('click', () => closeAllExportDropdowns());

function extractTableCellText(td) {
  const input = td.querySelector('input');
  if (input) {
    const val = (input.value || '').trim();
    const siblingSpan = td.querySelector('span');
    return siblingSpan && siblingSpan.textContent.trim() === '%' && val ? `${val}%` : (val || '0');
  }
  return (td.innerText || td.textContent || '').replace(/\s+/g, ' ').trim();
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function loadSvgElementAsImage(svgEl) {
  return new Promise(resolve => {
    try {
      const clone = svgEl.cloneNode(true);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      if (!clone.getAttribute('width')) clone.setAttribute('width', '24');
      if (!clone.getAttribute('height')) clone.setAttribute('height', '24');
      // Resolve Tailwind fill-white / stroke-white classes for standalone SVG serialization
      clone.querySelectorAll('*').forEach(el => {
        const cls = el.getAttribute('class') || '';
        if (cls.includes('fill-white')) el.setAttribute('fill', '#ffffff');
        if (cls.includes('stroke-white')) el.setAttribute('stroke', '#ffffff');
        if (cls.includes('fill-none')) el.setAttribute('fill', 'none');
        if (cls.includes('stroke-none')) el.setAttribute('stroke', 'none');
      });
      const clsRoot = clone.getAttribute('class') || '';
      if (clsRoot.includes('fill-white')) clone.setAttribute('fill', '#ffffff');
      if (clsRoot.includes('stroke-white')) clone.setAttribute('stroke', '#ffffff');
      if (clsRoot.includes('fill-none')) clone.setAttribute('fill', 'none');

      const xml = new XMLSerializer().serializeToString(clone);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    } catch (e) {
      resolve(null);
    }
  });
}

function loadSafeImg(src) {
  return new Promise(resolve => {
    if (!src) return resolve(null);
    const img = new Image();
    if (!src.startsWith('data:')) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function drawBadgeAt(ctx, badgeEl, x, y, w, h) {
  const cs = getComputedStyle(badgeEl);
  const bg = cs.backgroundColor;
  const br = parseFloat(cs.borderRadius) || 6;
  if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
    ctx.save();
    ctx.fillStyle = bg;
    drawRoundedRectPath(ctx, x, y, w, h, br);
    ctx.fill();
    if (cs.borderWidth && parseFloat(cs.borderWidth) > 0 && cs.borderColor && cs.borderColor !== 'transparent') {
      ctx.strokeStyle = cs.borderColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }
  const svg = badgeEl.querySelector('svg');
  if (svg) {
    const svgImg = await loadSvgElementAsImage(svg);
    if (svgImg) {
      const pad = Math.max(2, w * 0.18);
      ctx.drawImage(svgImg, x + pad, y + pad, w - pad * 2, h - pad * 2);
    }
    return;
  }
  const imgEl = badgeEl.querySelector('img');
  if (imgEl) {
    const loaded = await loadSafeImg(imgEl.src);
    if (loaded) {
      const pad = Math.max(2, w * 0.15);
      ctx.drawImage(loaded, x + pad, y + pad, w - pad * 2, h - pad * 2);
      return;
    }
  }
  const txt = (badgeEl.textContent || '').trim();
  if (txt) {
    ctx.save();
    ctx.fillStyle = cs.color || '#ffffff';
    ctx.font = `700 ${Math.max(9, Math.round(h * 0.45))}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, x + w / 2, y + h / 2);
    ctx.restore();
  }
}

async function renderExportCanvas(entry, { transparent = true, bgColor = '#ffffff' } = {}) {
  const dpr = 4;
  const isDark = !transparent && isDarkHexColor(bgColor);
  const titleColor = isDark ? '#f8fafc' : '#0f172a';
  const mutedColor = isDark ? '#cbd5e1' : '#64748b';
  const borderColor = isDark ? 'rgba(255,255,255,0.16)' : '#e2e8f0';
  const headerBg = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(248,250,252,0.85)';

  if (entry.kind === 'chart') {
    const card = entry.card;
    const cardRect = card.getBoundingClientRect();
    const cw = Math.max(320, Math.round(cardRect.width || 600));
    const ch = Math.max(180, Math.round(cardRect.height || 300));

    const out = document.createElement('canvas');
    out._exportDpr = dpr;
    out.width = cw * dpr;
    out.height = ch * dpr;
    const ctx = out.getContext('2d');
    ctx.scale(dpr, dpr);

    if (!transparent) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, cw, ch);
    }

    // 1. Draw border dividers inside card (e.g., header bottom border)
    card.querySelectorAll('.border-b').forEach(divEl => {
      if (divEl.closest('[data-export-menu-wrap]')) return;
      const r = divEl.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(r.left - cardRect.left, r.bottom - cardRect.top);
      ctx.lineTo(r.right - cardRect.left, r.bottom - cardRect.top);
      ctx.stroke();
    });

    // 2. Draw all canvases inside the card
    card.querySelectorAll('canvas').forEach(cv => {
      const r = cv.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      ctx.drawImage(cv, r.left - cardRect.left, r.top - cardRect.top, r.width, r.height);
    });

    // 3. Draw colored legend dots and channel icon badges
    const drawnBadges = new Set();
    const badgeEls = Array.from(card.querySelectorAll('span')).filter(sp => {
      if (sp.closest('[data-export-menu-wrap]')) return false;
      const r = sp.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return false;
      if (sp.querySelector('svg') || sp.querySelector('img')) return true;
      const cs = getComputedStyle(sp);
      const hasBg = cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
      return hasBg && r.width <= 18 && r.height <= 18 && (sp.textContent || '').trim() === '';
    });

    for (const sp of badgeEls) {
      if (drawnBadges.has(sp)) continue;
      drawnBadges.add(sp);
      const r = sp.getBoundingClientRect();
      await drawBadgeAt(ctx, sp, r.left - cardRect.left, r.top - cardRect.top, r.width, r.height);
    }

    // 4. Draw selected <select> labels (if any in header)
    card.querySelectorAll('select').forEach(sel => {
      if (sel.closest('[data-export-menu-wrap]')) return;
      const r = sel.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const label = sel.options?.[sel.selectedIndex]?.text || sel.value || '';
      if (!label) return;
      ctx.save();
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      drawRoundedRectPath(ctx, r.left - cardRect.left, r.top - cardRect.top, r.width, r.height, 8);
      ctx.stroke();
      ctx.fillStyle = titleColor;
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, r.left - cardRect.left + 10, r.top - cardRect.top + r.height / 2);
      ctx.restore();
    });

    // 5. Draw all visible text nodes at their exact positions
    const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue;
      if (!text || !text.trim()) continue;
      const parentEl = node.parentElement;
      if (!parentEl) continue;
      if (parentEl.closest('[data-export-menu-wrap], select, svg')) continue;
      if (drawnBadges.has(parentEl)) continue;

      const range = document.createRange();
      range.selectNodeContents(node);
      const rect = range.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;

      const cs = getComputedStyle(parentEl);
      if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      const fontSize = parseFloat(cs.fontSize) || 12;
      const fontWeight = cs.fontWeight || '400';

      let textColor = cs.color || titleColor;
      if (isDark) {
        textColor = parseInt(fontWeight, 10) >= 600 || fontSize >= 13 ? titleColor : mutedColor;
      }

      ctx.save();
      ctx.font = `${fontWeight} ${fontSize}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textBaseline = 'top';
      ctx.fillText(text.replace(/\s+/g, ' ').trim(), rect.left - cardRect.left, rect.top - cardRect.top);
      ctx.restore();
    }

    return out;
  }

  // Table renderer with logos & progress bars
  const tbl = entry.el;
  const headCells = Array.from(tbl.querySelectorAll('thead th')).map(th => (th.innerText || th.textContent || '').trim());
  const trEls = Array.from(tbl.querySelectorAll('tbody tr'));
  const bodyRowsMeta = trEls.map(tr =>
    Array.from(tr.querySelectorAll('td')).map(td => {
      const badgeEl = td.querySelector('span svg, span img')?.closest('span') || null;
      const imgEl = !badgeEl ? td.querySelector('img') : null;
      const barInner = td.querySelector('div.rounded-full > div.h-full.rounded-full');
      const barPct = barInner ? (parseFloat(barInner.style.width) || 0) : null;
      const barColor = barInner ? (barInner.style.backgroundColor || barInner.style.background || '#0f172a') : null;
      return {
        text: extractTableCellText(td),
        badgeEl,
        imgEl,
        barPct,
        barColor
      };
    })
  );

  // Drop trailing empty action column if present
  const keepCols = headCells.map((h, i) => {
    const allEmpty = h === '' && bodyRowsMeta.every(r => !r[i] || !r[i].text || r[i].text === '•••');
    return !allEmpty;
  });
  const headers = headCells.filter((_, i) => keepCols[i]);
  const rows = bodyRowsMeta.map(r => r.filter((_, i) => keepCols[i]));

  const tmp = document.createElement('canvas').getContext('2d');
  tmp.font = '500 12px Inter, system-ui, sans-serif';
  const colWidths = headers.map((h, colIdx) => {
    let maxW = tmp.measureText(h).width;
    rows.forEach(r => {
      const cell = r[colIdx];
      let w = tmp.measureText(cell?.text || '').width;
      if (cell?.badgeEl || cell?.imgEl) w += 30;
      if (cell?.barPct !== null) w += 76;
      if (w > maxW) maxW = w;
    });
    return Math.min(280, Math.max(72, Math.ceil(maxW) + 28));
  });

  const pad = 28;
  const titleH = entry.title ? 34 : 0;
  const rowH = 38;
  const headH = 36;
  const tableW = Math.max(360, colWidths.reduce((a, b) => a + b, 0));
  const tableH = headH + Math.max(1, rows.length) * rowH;

  const out = document.createElement('canvas');
  out._exportDpr = dpr;
  out.width = (tableW + pad * 2) * dpr;
  out.height = (tableH + pad * 2 + titleH) * dpr;
  const ctx = out.getContext('2d');
  ctx.scale(dpr, dpr);

  if (!transparent) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, tableW + pad * 2, tableH + pad * 2 + titleH);
  }

  if (entry.title) {
    ctx.fillStyle = titleColor;
    ctx.font = '600 15px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(entry.title, pad, pad);
  }

  const startY = pad + titleH;
  if (!transparent) {
    ctx.fillStyle = headerBg;
    ctx.fillRect(pad, startY, tableW, headH);
  }
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, startY + headH);
  ctx.lineTo(pad + tableW, startY + headH);
  ctx.stroke();

  ctx.font = '600 11px Inter, system-ui, sans-serif';
  ctx.fillStyle = mutedColor;
  ctx.textBaseline = 'middle';
  let curX = pad;
  headers.forEach((h, i) => {
    ctx.fillText(h, curX + 12, startY + headH / 2);
    curX += colWidths[i];
  });

  ctx.font = '500 12px Inter, system-ui, sans-serif';
  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const r = rows[rIdx];
    const y = startY + headH + rIdx * rowH;
    let cx = pad;

    for (let cIdx = 0; cIdx < r.length; cIdx++) {
      const cell = r[cIdx];
      let textX = cx + 12;

      if (cell.badgeEl) {
        await drawBadgeAt(ctx, cell.badgeEl, cx + 12, y + (rowH - 20) / 2, 20, 20);
        textX += 28;
      } else if (cell.imgEl) {
        const loaded = await loadSafeImg(cell.imgEl.src);
        if (loaded) {
          ctx.drawImage(loaded, cx + 12, y + (rowH - 18) / 2, 18, 18);
          textX += 26;
        }
      }

      if (cell.barPct !== null) {
        const barW = 58;
        const barH = 6;
        const barX = cx + 12;
        const barY = y + (rowH - barH) / 2;
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.14)' : '#f1f5f9';
        drawRoundedRectPath(ctx, barX, barY, barW, barH, 3);
        ctx.fill();
        if (cell.barPct > 0) {
          ctx.fillStyle = cell.barColor || '#0f172a';
          drawRoundedRectPath(ctx, barX, barY, Math.max(4, (Math.min(100, cell.barPct) / 100) * barW), barH, 3);
          ctx.fill();
        }
        ctx.restore();
        textX = barX + barW + 8;
      }

      ctx.fillStyle = cIdx === 0 ? titleColor : mutedColor;
      ctx.fillText(cell.text || '—', textX, y + rowH / 2, Math.max(24, colWidths[cIdx] - (textX - cx) - 10));
      cx += colWidths[cIdx];
    }

    if (rIdx < rows.length - 1) {
      ctx.strokeStyle = borderColor;
      ctx.beginPath();
      ctx.moveTo(pad, y + rowH);
      ctx.lineTo(pad + tableW, y + rowH);
      ctx.stroke();
    }
  }

  return out;
}

async function exportTargetAsPng(targetId, copyToClipboard = true) {
  closeAllExportDropdowns();
  const entry = exportTargetRegistry.get(targetId);
  if (!entry) return;
  const canvas = await renderExportCanvas(entry, { transparent: true });
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return;

  if (copyToClipboard && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showExportToast('Copied transparent PNG to clipboard');
      return;
    } catch (e) {
      // Fallback to download if clipboard permission denied
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slugifyRouteSegment(entry.title || 'export') || 'export'}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showExportToast('Downloaded transparent PNG');
}

async function exportTargetAsSvg(targetId, copyToClipboard = true) {
  closeAllExportDropdowns();
  const entry = exportTargetRegistry.get(targetId);
  if (!entry) return;
  const canvas = await renderExportCanvas(entry, { transparent: true });
  const dpr = canvas._exportDpr || 4;
  const logicalW = Math.round(canvas.width / dpr);
  const logicalH = Math.round(canvas.height / dpr);
  const pngDataUrl = canvas.toDataURL('image/png');
  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${logicalW}" height="${logicalH}" viewBox="0 0 ${logicalW} ${logicalH}">\n  <image width="${logicalW}" height="${logicalH}" href="${pngDataUrl}" xlink:href="${pngDataUrl}" />\n</svg>`;

  if (copyToClipboard && navigator.clipboard) {
    try {
      if (typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(svgStr);
        showExportToast('Copied SVG to clipboard');
        return;
      }
    } catch (e) {}
  }

  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slugifyRouteSegment(entry.title || 'export') || 'export'}.svg`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showExportToast('Downloaded SVG');
}

function buildPdfBlobFromCanvas(canvas) {
  const dataUrl = canvas.toDataURL('image/jpeg', 0.96);
  const base64 = dataUrl.split(',')[1] || '';
  const binStr = atob(base64);
  const imgBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) imgBytes[i] = binStr.charCodeAt(i);

  const pxW = canvas.width;
  const pxH = canvas.height;
  const dpr = canvas._exportDpr || 2;
  const ptW = Math.round((pxW / dpr) * 0.75);
  const ptH = Math.round((pxH / dpr) * 0.75);

  const enc = new TextEncoder();
  const parts = [];
  const offsets = [0];
  let byteLen = 0;
  const pushStr = s => {
    const b = enc.encode(s);
    parts.push(b);
    byteLen += b.length;
  };
  const pushBytes = b => {
    parts.push(b);
    byteLen += b.length;
  };

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  offsets.push(byteLen);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets.push(byteLen);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets.push(byteLen);
  pushStr(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);

  offsets.push(byteLen);
  pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pxW} /Height ${pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`);
  pushBytes(imgBytes);
  pushStr('\nendstream\nendobj\n');

  const content = `q\n${ptW} 0 0 ${ptH} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(byteLen);
  pushStr(`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);

  const xrefStart = byteLen;
  pushStr(`xref\n0 6\n0000000000 65535 f \n`);
  for (let i = 1; i <= 5; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  return new Blob(parts, { type: 'application/pdf' });
}

function openExportPdfModal(targetId) {
  closeAllExportDropdowns();
  const entry = exportTargetRegistry.get(targetId);
  if (!entry) return;
  activePdfExportTargetId = targetId;
  const lbl = document.getElementById('export-pdf-target-label');
  if (lbl) lbl.textContent = entry.title;
  setExportPdfBgMode(exportPdfBgMode);
  document.getElementById('export-pdf-modal')?.classList.remove('hidden');
}

function closeExportPdfModal() {
  document.getElementById('export-pdf-modal')?.classList.add('hidden');
}

function setExportPdfBgMode(mode) {
  exportPdfBgMode = mode === 'custom' ? 'custom' : 'white';
  const whiteBtn = document.getElementById('export-pdf-mode-white');
  const customBtn = document.getElementById('export-pdf-mode-custom');
  const customControls = document.getElementById('export-pdf-custom-controls');
  if (whiteBtn && customBtn) {
    whiteBtn.className = exportPdfBgMode === 'white'
      ? 'flex items-center gap-2.5 p-3 rounded-xl border-2 border-[#0f172a] bg-white text-left transition-colors'
      : 'flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-[#fbfcfd] text-left transition-colors';
    customBtn.className = exportPdfBgMode === 'custom'
      ? 'flex items-center gap-2.5 p-3 rounded-xl border-2 border-[#0f172a] bg-white text-left transition-colors'
      : 'flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-[#fbfcfd] text-left transition-colors';
  }
  if (customControls) {
    if (exportPdfBgMode === 'custom') customControls.classList.remove('hidden');
    else customControls.classList.add('hidden');
  }
}

function syncExportPdfCustomColor(val) {
  const s = String(val || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(s)) {
    exportPdfCustomColor = s;
    const picker = document.getElementById('export-pdf-color-picker');
    const hex = document.getElementById('export-pdf-color-hex');
    const swatch = document.getElementById('export-pdf-custom-swatch');
    if (picker) picker.value = s;
    if (hex) hex.value = s;
    if (swatch) swatch.style.background = s;
  }
}

async function copyCurrentExportWithBg() {
  const entry = exportTargetRegistry.get(activePdfExportTargetId);
  if (!entry) return;
  const bg = exportPdfBgMode === 'custom' ? exportPdfCustomColor : '#ffffff';
  const canvas = await renderExportCanvas(entry, { transparent: false, bgColor: bg });
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return;
  if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      closeExportPdfModal();
      showExportToast(`Copied slide image (${bg}) to clipboard`);
      return;
    } catch (e) {}
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slugifyRouteSegment(entry.title || 'export') || 'export'}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  closeExportPdfModal();
  showExportToast('Downloaded slide image');
}

async function downloadCurrentExportPdf() {
  const entry = exportTargetRegistry.get(activePdfExportTargetId);
  if (!entry) return;
  const bg = exportPdfBgMode === 'custom' ? exportPdfCustomColor : '#ffffff';
  const canvas = await renderExportCanvas(entry, { transparent: false, bgColor: bg });
  const pdfBlob = buildPdfBlobFromCanvas(canvas);
  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slugifyRouteSegment(entry.title || 'export') || 'export'}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  closeExportPdfModal();
  showExportToast(`Exported PDF (${bg} background)`);
}

function showToast(message, type = 'success') {
  const container = document.getElementById('modu-toast-container');
  if (!container) return;
  const dotCls = type === 'error' ? 'bg-rose-500' : type === 'info' ? 'bg-blue-500' : 'bg-emerald-500';
  const el = document.createElement('div');
  el.className = 'pointer-events-auto flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-lg text-xs font-medium text-slate-900 animate-fade';
  el.innerHTML = `<span class="w-2 h-2 rounded-full shrink-0 ${dotCls}"></span><span>${String(message || '')}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2800);
}

function toggleQuickJump(forceState) {
  const modal = document.getElementById('modu-quick-jump');
  if (!modal) return;
  const show = typeof forceState === 'boolean' ? forceState : modal.classList.contains('hidden');
  modal.classList.toggle('hidden', !show);
  if (show) {
    const inp = document.getElementById('modu-quick-jump-input');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
    renderQuickJumpResults('');
  }
}

function renderQuickJumpResults(query = '') {
  const list = document.getElementById('modu-quick-jump-list');
  if (!list) return;
  const q = String(query || '').trim().toLowerCase();
  const items = [
    { label: 'Home', sub: 'Workspace overview', action: () => openHome() },
    { label: 'Apps Hub', sub: 'All workspace apps', action: () => openHub() },
    ...apps.filter(a => a.status === 'Active').map(a => ({
      label: a.title,
      sub: 'App',
      action: () => openApp(a.id)
    })),
    ...(trafficDomains || []).map(d => ({
      label: d,
      sub: 'Traffic domain',
      action: () => {
        activeTrafficDomain = d;
        openApp('traffic');
      }
    }))
  ].filter(it => !q || it.label.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q));

  if (items.length === 0) {
    list.innerHTML = `<div class="px-3 py-6 text-center text-xs text-slate-400">No matches found</div>`;
    return;
  }
  window.__quickJumpActions = items;
  list.innerHTML = items.slice(0, 10).map((it, i) => `
    <button type="button" onclick="window.__quickJumpActions[${i}]?.action(); toggleQuickJump(false)" class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-slate-100/80 transition-colors">
      <span class="text-xs font-medium text-slate-900">${it.label}</span>
      <span class="text-[10px] text-slate-400">${it.sub}</span>
    </button>
  `).join('');
}

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    toggleQuickJump();
  } else if (e.key === 'Escape') {
    toggleQuickJump(false);
    if (typeof toggleTrafficInstallPanel === 'function') toggleTrafficInstallPanel(false);
    if (typeof closeExportPdfModal === 'function') closeExportPdfModal();
  }
});

const MODU_MODAL_PANEL_IDS = [
  'home-widget-picker',
  'app-group-form',
  'channel-form-panel',
  'ch-account-form-panel',
  'budget-form-panel',
  'contact-group-form',
  'partner-form-panel',
  'contact-person-form',
  'lead-stage-form',
  'lead-form-panel',
  'competitor-form-panel',
  'live-aeo-panel',
  'aeo-seo-form-panel',
  'traffic-domain-form-panel',
  'integration-form-panel',
  'wishlist-form-panel'
];

function initModuModals() {
  if (typeof document === 'undefined') return;
  MODU_MODAL_PANEL_IDS.forEach(id => {
    const panel = document.getElementById(id);
    if (!panel || panel.dataset.modalized === '1') return;
    panel.dataset.modalized = '1';

    const backdrop = document.createElement('div');
    backdrop.id = `${id}__modal`;
    backdrop.className = 'fixed inset-0 z-50 hidden flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto';

    // Append to document.body so CSS transforms on views (animate-fade) never trap position:fixed
    document.body.appendChild(backdrop);
    backdrop.appendChild(panel);

    const maxW = id === 'home-widget-picker' ? 'max-w-4xl' : 'max-w-2xl';
    panel.classList.remove('bg-[#fbfcfd]');
    panel.classList.add('bg-white', 'w-full', maxW, 'max-h-[88vh]', 'overflow-y-auto', 'my-auto', 'shadow-2xl', 'p-6');

    const sync = () => {
      const isHidden = panel.classList.contains('hidden');
      backdrop.classList.toggle('hidden', isHidden);
    };
    sync();

    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
    }

    backdrop.addEventListener('click', ev => {
      if (ev.target === backdrop) {
        panel.classList.add('hidden');
      }
    });
  });

  // Also ensure existing full-screen modals live directly under document.body
  ['traffic-install-panel', 'export-pdf-modal', 'custom-report-modal'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.parentElement !== document.body) {
      document.body.appendChild(el);
    }
  });

  if (!window._moduModalEscBound) {
    window._moduModalEscBound = true;
    document.addEventListener('keydown', ev => {
      if (ev.key !== 'Escape') return;
      MODU_MODAL_PANEL_IDS.forEach(id => {
        const panel = document.getElementById(id);
        if (panel && !panel.classList.contains('hidden')) {
          panel.classList.add('hidden');
        }
      });
      closeCustomReportModal();
    });
  }
}

function isDarkTheme() {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
}

function applyTheme(mode) {
  if (typeof document === 'undefined') return;
  const isDark = mode === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.classList.toggle('light', !isDark);
  try { window.localStorage.setItem('modu_theme', isDark ? 'dark' : 'light'); } catch {}

  const iconEl = document.getElementById('theme-toggle-icon');
  if (iconEl) {
    iconEl.innerHTML = isDark
      ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>'
      : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
  }
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  if (!document.getElementById('view-home')?.classList.contains('hidden') && typeof renderHomeView === 'function') renderHomeView();
  if (!document.getElementById('view-traffic')?.classList.contains('hidden') && typeof renderTrafficView === 'function') renderTrafficView({ skipFetch: true });
  if (!document.getElementById('view-budget')?.classList.contains('hidden') && typeof renderBudgetView === 'function') renderBudgetView();
  if (!document.getElementById('view-channels')?.classList.contains('hidden') && typeof renderChannelsView === 'function') renderChannelsView();
  if (!document.getElementById('view-competitors')?.classList.contains('hidden') && typeof renderCompetitorsView === 'function') renderCompetitorsView();
  if (!document.getElementById('view-aeo-seo')?.classList.contains('hidden') && typeof renderAeoSeoView === 'function') renderAeoSeoView();
  if (!document.getElementById('view-leads')?.classList.contains('hidden') && typeof renderLeadsView === 'function') renderLeadsView();
  if (!document.getElementById('view-integrations')?.classList.contains('hidden') && typeof renderIntegrationsView === 'function') renderIntegrationsView();
  if (!document.getElementById('view-marketing-reports')?.classList.contains('hidden') && typeof renderReportsView === 'function') renderReportsView();
}

function toggleDarkMode() {
  applyTheme(isDarkTheme() ? 'light' : 'dark');
}

let customReportTheme = 'light';

function openCustomReportModal() {
  const modal = document.getElementById('custom-report-modal');
  if (!modal) return;
  customReportTheme = isDarkTheme() ? 'dark' : 'light';
  setCustomReportTheme(customReportTheme);
  modal.classList.remove('hidden');
  renderCustomReportPreview();
}

function closeCustomReportModal() {
  document.getElementById('custom-report-modal')?.classList.add('hidden');
}

function setCustomReportTheme(mode) {
  customReportTheme = mode === 'dark' ? 'dark' : 'light';
  const lBtn = document.getElementById('report-theme-light-btn');
  const dBtn = document.getElementById('report-theme-dark-btn');
  if (lBtn && dBtn) {
    lBtn.className = customReportTheme === 'light'
      ? 'px-3 py-1 rounded-md text-[11px] font-medium bg-white text-slate-900 shadow-xs'
      : 'px-3 py-1 rounded-md text-[11px] font-medium text-slate-500 hover:text-slate-900';
    dBtn.className = customReportTheme === 'dark'
      ? 'px-3 py-1 rounded-md text-[11px] font-medium bg-slate-900 text-white shadow-xs'
      : 'px-3 py-1 rounded-md text-[11px] font-medium text-slate-500 hover:text-slate-900';
  }
  renderCustomReportPreview();
}

function getSelectedReportSections() {
  return Array.from(document.querySelectorAll('#custom-report-sections input[type="checkbox"]:checked')).map(el => el.value);
}

function buildCustomReportHtml() {
  const sections = new Set(getSelectedReportSections());
  const title = (document.getElementById('custom-report-title')?.value || 'Modu Marketing Report').trim();
  const isDark = customReportTheme === 'dark';
  const bg = isDark ? '#090d16' : '#f7f8fa';
  const cardBg = isDark ? '#111827' : '#ffffff';
  const border = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(226,232,240,0.85)';
  const txt = isDark ? '#f1f5f9' : '#0f172a';
  const muted = isDark ? '#94a3b8' : '#64748b';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const yearObj = typeof getBudgetYearObj === 'function' ? getBudgetYearObj(budgetYear) : {};
  const channels = Array.isArray(channelsList) ? channelsList : [];
  let totalPlanned = 0, totalActual = 0;
  channels.forEach(ch => {
    const r = yearObj[ch.name];
    if (r) {
      totalPlanned += (r.planned || []).reduce((a, b) => a + b, 0);
      totalActual += (r.actual || []).reduce((a, b) => a + b, 0);
    }
  });
  const leads = Array.isArray(leadEntries) ? leadEntries : [];
  const pipelineVal = leads.reduce((a, l) => a + (Number(l.value) || 0), 0);
  const trafficRec = typeof getTrafficRecord === 'function' ? getTrafficRecord(activeTrafficDomain, activeTrafficRange) : null;
  const trafficVisits = trafficRec
    ? Object.values(trafficRec.channels || {}).reduce((a, v) => a + (Number(v) || 0), 0)
    : 0;
  const seoSnap = typeof getLatestSearchSnapshot === 'function' ? getLatestSearchSnapshot() : null;
  const seoScore = seoSnap?.domains?.[0] && typeof computeDomainReadinessParts === 'function'
    ? computeDomainReadinessParts(seoSnap.domains[0]).overall
    : null;
  const aeoLatest = Array.isArray(aeoReportRuns) && aeoReportRuns.length > 0 ? aeoReportRuns[aeoReportRuns.length - 1] : null;

  let blocks = '';

  if (sections.has('kpis')) {
    blocks += `
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;">
        <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:18px;">
          <div style="font-size:12px;color:${muted};font-weight:500;">Total Budget</div>
          <div style="font-size:22px;font-weight:700;margin-top:6px;">${Math.round(totalPlanned).toLocaleString('en-US')} kr</div>
        </div>
        <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:18px;">
          <div style="font-size:12px;color:${muted};font-weight:500;">Actual Spend</div>
          <div style="font-size:22px;font-weight:700;margin-top:6px;">${Math.round(totalActual).toLocaleString('en-US')} kr</div>
        </div>
        <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:18px;">
          <div style="font-size:12px;color:${muted};font-weight:500;">Total Leads</div>
          <div style="font-size:22px;font-weight:700;color:#7c3aed;margin-top:6px;">${leads.length}</div>
        </div>
        <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:18px;">
          <div style="font-size:12px;color:${muted};font-weight:500;">Pipeline Value</div>
          <div style="font-size:22px;font-weight:700;color:#10b981;margin-top:6px;">${Math.round(pipelineVal).toLocaleString('en-US')} kr</div>
        </div>
      </div>`;
  }

  if (sections.has('traffic')) {
    const chRows = TRAFFIC_CHANNEL_DEFS.map(ch => {
      const val = Number(trafficRec?.channels?.[ch.key]) || 0;
      const pct = trafficVisits > 0 ? ((val / trafficVisits) * 100).toFixed(0) : '0';
      return `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid ${border};font-size:12px;"><span>${esc(ch.label)}</span><span style="font-weight:600;">${val} (${pct}%)</span></div>`;
    }).join('');
    blocks += `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div style="font-size:14px;font-weight:700;">Traffic (${esc(activeTrafficDomain || 'Workspace')} · ${esc(activeTrafficRange)})</div>
          <div style="font-size:16px;font-weight:700;">${trafficVisits.toLocaleString()} visits</div>
        </div>
        ${chRows}
      </div>`;
  }

  if (sections.has('budget')) {
    const bRows = channels.map(ch => {
      const r = yearObj[ch.name] || { planned: [], actual: [] };
      const p = (r.planned || []).reduce((a, b) => a + b, 0);
      const a = (r.actual || []).reduce((a, b) => a + b, 0);
      const pct = p > 0 ? ((a / p) * 100).toFixed(1) : '0.0';
      return `<tr><td style="padding:8px 0;border-bottom:1px solid ${border};font-weight:600;">${esc(ch.name)}</td><td style="padding:8px 0;border-bottom:1px solid ${border};text-align:right;">${Math.round(p).toLocaleString('en-US')} kr</td><td style="padding:8px 0;border-bottom:1px solid ${border};text-align:right;">${Math.round(a).toLocaleString('en-US')} kr</td><td style="padding:8px 0;border-bottom:1px solid ${border};text-align:right;">${pct}%</td></tr>`;
    }).join('');
    blocks += `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:20px;">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">Budget vs. Actual (${budgetYear})</div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead><tr style="color:${muted};text-align:left;"><th style="padding-bottom:8px;border-bottom:1px solid ${border};">Channel</th><th style="padding-bottom:8px;border-bottom:1px solid ${border};text-align:right;">Budget</th><th style="padding-bottom:8px;border-bottom:1px solid ${border};text-align:right;">Spend</th><th style="padding-bottom:8px;border-bottom:1px solid ${border};text-align:right;">Used</th></tr></thead>
          <tbody>${bRows || `<tr><td colspan="4" style="padding:10px 0;color:${muted};">No channel budgets recorded</td></tr>`}</tbody>
        </table>
      </div>`;
  }

  if (sections.has('leads')) {
    const byStage = {};
    leads.forEach(l => {
      const st = l.stage || 'New';
      if (!byStage[st]) byStage[st] = { count: 0, val: 0 };
      byStage[st].count += 1;
      byStage[st].val += Number(l.value) || 0;
    });
    const lRows = Object.entries(byStage).map(([st, d]) =>
      `<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid ${border};font-size:12px;"><span>${esc(st)} (${d.count})</span><span style="font-weight:600;">${Math.round(d.val).toLocaleString('en-US')} kr</span></div>`
    ).join('');
    blocks += `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:20px;">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">Leads Pipeline (${leads.length} leads)</div>
        ${lRows || `<div style="font-size:12px;color:${muted};">No leads yet</div>`}
      </div>`;
  }

  if (sections.has('competitors')) {
    const comps = Array.isArray(competitorsList) ? competitorsList : [];
    const cRows = comps.map(c =>
      `<div style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid ${border};font-size:12px;"><div><strong>${esc(c.name)}</strong> <span style="color:${muted};">${esc(c.positioning || '')}</span></div><span style="font-weight:600;color:#7c3aed;">${c.score || 5}/10</span></div>`
    ).join('');
    blocks += `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:20px;">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">Competitors (${comps.length})</div>
        ${cRows || `<div style="font-size:12px;color:${muted};">No competitors added</div>`}
      </div>`;
  }

  if (sections.has('seo_aeo')) {
    blocks += `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:20px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;">
        <div>
          <div style="font-size:12px;color:${muted};">SEO Readiness Score</div>
          <div style="font-size:20px;font-weight:700;margin-top:4px;">${seoScore !== null ? `${seoScore}%` : 'Not audited yet'}</div>
        </div>
        <div>
          <div style="font-size:12px;color:${muted};">AEO Visibility</div>
          <div style="font-size:20px;font-weight:700;color:#7c3aed;margin-top:4px;">${aeoLatest ? `${aeoLatest.visibilityPct ?? 0}%` : 'No scan yet'}</div>
        </div>
      </div>`;
  }

  return `
    <div style="background:${bg};color:${txt};padding:28px;font-family:'Google Sans Flex',-apple-system,BlinkMacSystemFont,'Inter',sans-serif;">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:20px;">
        <div style="font-size:20px;font-weight:700;letter-spacing:-0.02em;">${esc(title)}</div>
        <div style="font-size:11px;color:${muted};">${new Date().toLocaleDateString()} · Modu Workspace</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${blocks || `<div style="padding:24px;text-align:center;color:${muted};font-size:12px;">Select at least one section above.</div>`}
      </div>
    </div>`;
}

function renderCustomReportPreview() {
  const el = document.getElementById('custom-report-preview');
  if (el) el.innerHTML = buildCustomReportHtml();
}

function downloadCustomReportHtml() {
  const title = (document.getElementById('custom-report-title')?.value || 'modu-report').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,400..700&display=swap" rel="stylesheet"></head><body style="margin:0;">${buildCustomReportHtml()}</body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${title || 'modu-report'}.html`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportCustomReportPdf() {
  const w = window.open('', '_blank', 'width=980,height=800');
  if (!w) return;
  const title = (document.getElementById('custom-report-title')?.value || 'Modu Marketing Report').trim();
  w.document.open();
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,400..700&display=swap" rel="stylesheet"><style>@page{margin:12mm;}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style></head><body>${buildCustomReportHtml()}</body></html>`);
  w.document.close();
  setTimeout(() => { w.focus(); w.print(); }, 350);
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    const savedTheme = window.localStorage.getItem('modu_theme');
    if (savedTheme === 'dark') applyTheme('dark');
  } catch {}
  initModuModals();
  const savedYear = readSavedWorkspaceYear();
  if (savedYear) syncAllYearSelects(savedYear);
  else syncAllYearSelects(budgetYear);

  document.getElementById('sidebar-app-count').textContent = String(apps.length);
  renderSidebarApps();
  renderCards();
  syncAuthState();
  navigateToRoute(getCurrentRoutePath(), { push: false });
  initWorkspacePersistence();
  attachExportMenus();
  setTimeout(() => {
    if (!isAuthenticated || !Array.isArray(workspaceApis)) return;
    const pending = workspaceApis.filter(a => a.enabled !== false && a.key && !a.lastSyncedAt && (a.provider === 'Meta Ads' || a.provider === 'Google Ads' || String(a.key).startsWith('EAA')));
    pending.forEach(a => { syncApiConnection(a.id); });
  }, 1500);

  const mainEl = document.getElementById('app-main');
  if (mainEl && typeof MutationObserver !== 'undefined') {
    let obsTimer = null;
    new MutationObserver(() => {
      clearTimeout(obsTimer);
      obsTimer = setTimeout(attachExportMenus, 80);
    }).observe(mainEl, { childList: true, subtree: true });
  }
});

let geminiChatHistory = [];
let geminiChatBusy = false;

function toggleGeminiChat(forceState) {
  const panel = document.getElementById('gemini-chat-panel');
  if (!panel) return;
  const show = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !show);
  if (show) {
    renderGeminiChatMessages();
    setTimeout(() => document.getElementById('gemini-chat-input')?.focus(), 50);
  }
}

function clearGeminiChat() {
  geminiChatHistory = [];
  renderGeminiChatMessages();
}

function getGeminiChatApiKey() {
  try {
    if (Array.isArray(workspaceApis)) {
      const found = workspaceApis.find(a => a.enabled !== false && a.key && (/gemini/i.test(a.provider || '') || /gemini/i.test(a.name || '')));
      if (found?.key) return found.key;
    }
    const aeoKey = document.getElementById('aeo-gemini-api-key')?.value?.trim() || localStorage.getItem('modu_gemini_api_key') || '';
    if (aeoKey) return aeoKey;
  } catch {}
  return '';
}

function buildGeminiWorkspaceContext() {
  const yearObj = budgetData[budgetYear] || {};
  let totalPlanned = 0, totalActual = 0;
  Object.values(yearObj).forEach(r => {
    for (let m = 0; m < 12; m++) {
      totalPlanned += r.planned?.[m] || 0;
      totalActual += r.actual?.[m] || 0;
    }
  });
  const channels = (channelsList || []).map(ch => {
    const r = yearObj[ch.name];
    const budget = r ? r.planned.reduce((a, b) => a + b, 0) : 0;
    const spend = r ? r.actual.reduce((a, b) => a + b, 0) : 0;
    const chLeads = (leadEntries || []).filter(l => l.channel === ch.name);
    return {
      name: ch.name,
      category: ch.type,
      budget,
      spend,
      leads: chLeads.length,
      dealValue: chLeads.reduce((a, l) => a + (Number(l.value) || 0), 0)
    };
  });
  const activeTraffic = (typeof activeTrafficDomain !== 'undefined' && typeof trafficLiveCache === 'object')
    ? trafficLiveCache[`${activeTrafficDomain}|${activeTrafficRange || '30d'}`]
    : null;
  return {
    workspace: typeof workspaceSettings !== 'undefined' ? workspaceSettings : {},
    user: typeof userAccountSettings !== 'undefined' ? userAccountSettings : {},
    budgetYear,
    currency,
    annualBudget: budgetTotalByYear[budgetYear] || totalPlanned || 0,
    totalPlanned,
    totalActual,
    channels,
    totalLeads: (leadEntries || []).length,
    pipelineValue: (leadEntries || []).reduce((a, l) => a + (Number(l.value) || 0), 0),
    leads: (leadEntries || []).slice(0, 40).map(l => ({
      id: l.id,
      company: l.company,
      website: l.website || '',
      country: l.country || '',
      quality: l.quality || '',
      summary: l.summary || '',
      value: Number(l.value) || 0,
      channel: l.channel || '',
      stageId: l.stageId || ''
    })),
    leadStages: (leadStages || []).map(s => ({ id: s.id, name: s.name })),
    competitors: (typeof competitorsList !== 'undefined' && Array.isArray(competitorsList) ? competitorsList : []).slice(0, 20).map(c => ({
      id: c.id,
      name: c.name,
      website: c.website || c.url || '',
      summary: c.summary || c.description || ''
    })),
    activeTrafficDomain: typeof activeTrafficDomain !== 'undefined' ? activeTrafficDomain : '',
    trafficSummary: activeTraffic ? {
      totalVisits: activeTraffic.totalVisits,
      uniqueVisitors: activeTraffic.uniqueVisitors,
      bounceRate: activeTraffic.bounceRate,
      behavior: activeTraffic.behavior ? {
        totalClicks: activeTraffic.behavior.totalClicks,
        avgScrollDepth: activeTraffic.behavior.avgScrollDepth,
        rageClicks: activeTraffic.behavior.rageClicks,
        deadClicks: activeTraffic.behavior.deadClicks
      } : null
    } : null
  };
}

async function applyGeminiWorkspaceActions(actions) {
  const applied = [];
  const findLead = (act) => {
    const compNeedle = String(act.company || '').trim().toLowerCase();
    const webNeedle = String(act.website || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    return (leadEntries || []).find(l => {
      if (act.id && String(l.id) === String(act.id)) return true;
      if (compNeedle && String(l.company || '').trim().toLowerCase() === compNeedle) return true;
      if (webNeedle && String(l.website || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '') === webNeedle) return true;
      return false;
    });
  };
  for (const act of (actions || [])) {
    if (!act || !act.type) continue;
    if (act.type === 'navigate' && act.target) {
      if (act.target === 'home') openHome();
      else if (act.target === 'settings') openSection('settings');
      else openApp(act.target);
      applied.push(`Opened ${act.target}`);
    } else if (act.type === 'set_theme') {
      if (typeof applyTheme === 'function') applyTheme(act.dark ? 'dark' : 'light');
      applied.push(`Theme → ${act.dark ? 'Dark' : 'Light'}`);
    } else if (act.type === 'set_budget' && !isNaN(Number(act.amount))) {
      const yr = String(act.year || budgetYear);
      budgetTotalByYear[yr] = Math.max(0, Number(act.amount));
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof renderHomeView === 'function') renderHomeView();
      if (typeof renderChannelsView === 'function') renderChannelsView();
      applied.push(`Budget ${yr} → ${Math.round(Number(act.amount)).toLocaleString('en-US')} ${currency}`);
    } else if (act.type === 'set_channel_budget' && act.channel && !isNaN(Number(act.amount))) {
      const yr = String(act.year || budgetYear);
      if (typeof ensureChannelExists === 'function') ensureChannelExists(act.channel);
      const ch = (channelsList || []).find(c => String(c.name || '').toLowerCase() === String(act.channel).trim().toLowerCase());
      const chName = ch ? ch.name : act.channel.trim();
      if (typeof ensureReportsBudgetRow === 'function') {
        const row = ensureReportsBudgetRow(yr, chName);
        const total = Math.max(0, Math.round(Number(act.amount)));
        const base = Math.floor(total / 12);
        const rem = total - base * 12;
        row.planned = Array.from({ length: 12 }, (_, idx) => base + (idx < rem ? 1 : 0));
      }
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof renderHomeView === 'function') renderHomeView();
      if (typeof renderChannelsView === 'function') renderChannelsView();
      applied.push(`${chName} (${yr}) → ${Math.round(Number(act.amount)).toLocaleString('en-US')} ${currency}`);
    } else if ((act.type === 'set_channel_data' || act.type === 'add_channel_data') && act.channel) {
      const yr = String(act.year || budgetYear);
      if (typeof ensureChannelExists === 'function') ensureChannelExists(act.channel);
      const ch = (channelsList || []).find(c => String(c.name || '').toLowerCase() === String(act.channel).trim().toLowerCase());
      const chName = ch ? ch.name : act.channel.trim();
      const bRow = typeof ensureReportsBudgetRow === 'function' ? ensureReportsBudgetRow(yr, chName) : null;
      const mRow = typeof ensureReportsChannelMetrics === 'function' ? ensureReportsChannelMetrics(yr, chName) : null;
      const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
      const rawMonth = String(act.month ?? '').trim().toLowerCase();
      let targetMonths = [];
      let isAll = rawMonth === 'all';
      if (isAll) {
        targetMonths = Array.from({ length: 12 }, (_, i) => i);
      } else if (rawMonth) {
        const numM = Number(rawMonth);
        if (!isNaN(numM) && numM >= 1 && numM <= 12) {
          targetMonths = [Math.round(numM) - 1];
        } else {
          const foundM = monthNames.findIndex(m => rawMonth.startsWith(m));
          targetMonths = [foundM >= 0 ? foundM : new Date().getMonth()];
        }
      } else {
        targetMonths = [new Date().getMonth()];
      }
      const n = targetMonths.length;
      const setSplit = (arr, raw) => {
        if (!arr || raw === undefined || isNaN(Number(raw))) return;
        const total = Math.max(0, Number(raw));
        if (n === 1) {
          arr[targetMonths[0]] = total;
        } else {
          const base = Math.floor(total / n);
          const rem = Math.round(total - base * n);
          targetMonths.forEach((mIdx, idx) => { arr[mIdx] = base + (idx < rem ? 1 : 0); });
        }
      };
      const setRate = (arr, raw) => {
        if (!arr || raw === undefined || isNaN(Number(raw))) return;
        const val = Math.max(0, Number(raw));
        targetMonths.forEach(mIdx => { arr[mIdx] = val; });
      };
      if (bRow) {
        setSplit(bRow.planned, act.planned);
        setSplit(bRow.actual, act.actual ?? act.spend);
      }
      if (mRow) {
        setSplit(mRow.impressions, act.impressions);
        setSplit(mRow.clicks, act.clicks);
        setSplit(mRow.leads, act.leads);
        setSplit(mRow.conversions, act.conversions);
        setRate(mRow.ctr, act.ctr);
        setRate(mRow.cpc, act.cpc);
        setRate(mRow.roas, act.roas);
        targetMonths.forEach(mIdx => {
          if (act.ctr === undefined && mRow.impressions[mIdx] > 0 && mRow.clicks[mIdx] > 0) {
            mRow.ctr[mIdx] = Number(((mRow.clicks[mIdx] / mRow.impressions[mIdx]) * 100).toFixed(2));
          }
          if (act.cpc === undefined && bRow && bRow.actual[mIdx] > 0 && mRow.clicks[mIdx] > 0) {
            mRow.cpc[mIdx] = Number((bRow.actual[mIdx] / mRow.clicks[mIdx]).toFixed(2));
          }
        });
      }
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof renderChannelDetailView === 'function') renderChannelDetailView();
      if (typeof renderChannelsView === 'function') renderChannelsView();
      if (typeof renderBudgetView === 'function') renderBudgetView();
      if (typeof renderHomeView === 'function') renderHomeView();
      const mLabel = isAll ? yr : `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][targetMonths[0]]} ${yr}`;
      applied.push(`Updated ${chName} (${mLabel})`);
    } else if (act.type === 'set_currency' && act.currency) {
      currency = act.currency;
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof renderHomeView === 'function') renderHomeView();
      applied.push(`Currency → ${currency}`);
    } else if (act.type === 'add_channel' && act.name) {
      if (typeof ensureChannelExists === 'function') ensureChannelExists(act.name);
      const ch = channelsList.find(c => c.name === act.name);
      if (ch && act.category) ch.type = act.category;
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof renderChannelsView === 'function') renderChannelsView();
      if (typeof renderSettingsChannelsSection === 'function') renderSettingsChannelsSection();
      applied.push(`Added channel ${act.name}`);
    } else if (act.type === 'rename_channel' && act.oldName && act.newName) {
      const oldNeedle = String(act.oldName).trim().toLowerCase();
      const ch = (channelsList || []).find(c => String(c.name || '').trim().toLowerCase() === oldNeedle);
      if (ch) {
        const prev = ch.name;
        const next = String(act.newName).trim();
        ch.name = next;
        (leadEntries || []).forEach(l => { if (l.channel === prev) l.channel = next; });
        Object.keys(budgetData || {}).forEach(yr => {
          if (budgetData[yr] && budgetData[yr][prev]) {
            budgetData[yr][next] = budgetData[yr][prev];
            delete budgetData[yr][prev];
          }
        });
        if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
        if (typeof renderChannelsView === 'function') renderChannelsView();
        if (typeof renderSettingsChannelsSection === 'function') renderSettingsChannelsSection();
        applied.push(`Renamed ${prev} → ${next}`);
      }
    } else if (act.type === 'delete_channel' && act.name) {
      const needle = String(act.name).trim().toLowerCase();
      const ch = (channelsList || []).find(c => String(c.name || '').trim().toLowerCase() === needle);
      if (ch && typeof deleteSettingsChannel === 'function') {
        deleteSettingsChannel(ch.id);
        applied.push(`Deleted channel ${ch.name}`);
      }
    } else if (act.type === 'add_lead' && act.company) {
      const site = act.website ? (typeof normalizeWebsiteUrl === 'function' ? normalizeWebsiteUrl(act.website) : act.website) : '';
      const q = ['high', 'medium', 'low'].includes(String(act.quality || '').toLowerCase()) ? String(act.quality).toLowerCase() : '';
      leadEntries.unshift({
        id: Date.now(),
        company: act.company,
        website: site,
        country: act.country || '',
        quality: q,
        summary: act.summary || '',
        channel: act.channel || (channelsList[0]?.name || 'Direct'),
        value: Number(act.value) || 0,
        stageId: leadStages[0]?.id || 'new',
        createdAt: new Date().toISOString()
      });
      if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
      if (typeof renderLeadsView === 'function') renderLeadsView();
      applied.push(`Added lead ${act.company}`);
    } else if (act.type === 'update_lead') {
      const lead = findLead(act);
      if (lead) {
        if (act.website) lead.website = typeof normalizeWebsiteUrl === 'function' ? normalizeWebsiteUrl(act.website) : act.website;
        if (act.country !== undefined) lead.country = String(act.country || '').trim();
        if (act.summary !== undefined) lead.summary = String(act.summary || '').trim();
        if (act.quality && ['high', 'medium', 'low'].includes(String(act.quality).toLowerCase())) {
          lead.quality = String(act.quality).toLowerCase();
        }
        if (act.value !== undefined && !isNaN(Number(act.value))) lead.value = Number(act.value);
        if (act.stage) {
          const stNeedle = String(act.stage).trim().toLowerCase();
          const st = (leadStages || []).find(s => String(s.id).toLowerCase() === stNeedle || String(s.name || '').trim().toLowerCase() === stNeedle);
          if (st) lead.stageId = st.id;
        }
        if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
        if (typeof renderLeadsView === 'function') renderLeadsView();
        applied.push(`Updated ${lead.company}`);
      }
    } else if (act.type === 'enrich_lead') {
      const lead = findLead(act);
      if (lead && typeof runLeadGeminiEnrich === 'function') {
        try {
          const enriched = await runLeadGeminiEnrich({
            website: lead.website || act.website || '',
            company: lead.company || act.company || '',
            value: lead.value || 0,
            channel: lead.channel || ''
          });
          if (enriched) {
            if (enriched.company) lead.company = enriched.company;
            if (enriched.website) lead.website = enriched.website;
            if (enriched.summary) lead.summary = enriched.summary;
            if (enriched.country) lead.country = enriched.country;
            if (enriched.quality) lead.quality = enriched.quality;
            if (lead.website && typeof getLogoUrl === 'function') lead.logoUrl = getLogoUrl(lead.website);
            if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
            if (typeof renderLeadsView === 'function') renderLeadsView();
            applied.push(`Enriched ${lead.company}`);
          }
        } catch (err) {
          console.warn('enrich_lead action failed:', err);
        }
      }
    } else if (act.type === 'enrich_all_leads') {
      if (typeof runLeadGeminiEnrich === 'function') {
        const onlyMissing = act.onlyMissing !== false;
        const targets = (leadEntries || [])
          .filter(l => !onlyMissing || !l.summary || !l.country || !l.quality)
          .slice(0, 10);
        let count = 0;
        for (const lead of targets) {
          try {
            const enriched = await runLeadGeminiEnrich({
              website: lead.website || '',
              company: lead.company || '',
              value: lead.value || 0,
              channel: lead.channel || ''
            });
            if (enriched) {
              if (enriched.company) lead.company = enriched.company;
              if (enriched.website) lead.website = enriched.website;
              if (enriched.summary) lead.summary = enriched.summary;
              if (enriched.country) lead.country = enriched.country;
              if (enriched.quality) lead.quality = enriched.quality;
              if (lead.website && typeof getLogoUrl === 'function') lead.logoUrl = getLogoUrl(lead.website);
              count++;
            }
          } catch (err) {
            console.warn('enrich_all_leads item failed:', err);
          }
        }
        if (count > 0) {
          if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
          if (typeof renderLeadsView === 'function') renderLeadsView();
          applied.push(`Enriched ${count} lead${count === 1 ? '' : 's'}`);
        }
      }
    } else if (act.type === 'enrich_competitor' && (act.name || act.website)) {
      const list = typeof competitorsList !== 'undefined' && Array.isArray(competitorsList) ? competitorsList : [];
      const needle = String(act.name || '').trim().toLowerCase();
      const webNeedle = String(act.website || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      const comp = list.find(c =>
        (needle && String(c.name || '').trim().toLowerCase() === needle) ||
        (webNeedle && String(c.website || c.url || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '') === webNeedle)
      );
      try {
        const r = await fetch('/api/gemini-assist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'enrich_competitor',
            name: comp?.name || act.name || '',
            website: comp?.website || comp?.url || act.website || '',
            geminiApiKey: getGeminiChatApiKey()
          })
        });
        const data = await r.json();
        if (r.ok && data?.ok && data.competitor && comp) {
          Object.assign(comp, data.competitor);
          if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
          if (typeof renderCompetitorsView === 'function') renderCompetitorsView();
          applied.push(`Enriched ${comp.name || act.name}`);
        }
      } catch (err) {
        console.warn('enrich_competitor action failed:', err);
      }
    } else if (act.type === 'set_workspace') {
      if (typeof workspaceSettings === 'object') {
        if (act.name) workspaceSettings.name = act.name;
        if (act.website) workspaceSettings.website = act.website;
        if (typeof persistWorkspaceSettings === 'function') persistWorkspaceSettings();
        if (typeof applyWorkspaceBranding === 'function') applyWorkspaceBranding();
        applied.push('Updated workspace settings');
      }
    }
  }
  return applied;
}

function renderGeminiChatMessages() {
  const el = document.getElementById('gemini-chat-messages');
  if (!el) return;
  if (!geminiChatHistory.length) {
    const prompts = [
      'Enrich my leads with Gemini',
      'Summarize my budget & ROI',
      'Which channel has best CPL?',
      'Open Clarity & Heatmaps'
    ];
    el.innerHTML = `
      <div class="space-y-2.5 py-2">
        <div class="text-slate-500 leading-relaxed">Ask me about your budgets, channels, leads, or traffic — or tell me to enrich records, update settings, and navigate.</div>
        <div class="flex flex-wrap gap-1.5">
          ${prompts.map(p => `<button type="button" onclick="sendGeminiWorkspaceChat('${p.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700 transition-colors">${p}</button>`).join('')}
        </div>
      </div>
    `;
    return;
  }
  el.innerHTML = geminiChatHistory.map(m => {
    if (m.role === 'user') {
      return `<div class="flex justify-end"><div class="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0f172a] text-white px-3 py-2 leading-relaxed">${String(m.text || '').replace(/</g, '&lt;')}</div></div>`;
    }
    const actionsHtml = Array.isArray(m.applied) && m.applied.length
      ? `<div class="mt-1.5 flex flex-wrap gap-1">${m.applied.map(a => `<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-medium">✓ ${a}</span>`).join('')}</div>`
      : '';
    return `<div class="flex justify-start"><div class="max-w-[90%] rounded-2xl rounded-bl-sm bg-slate-100 text-slate-800 px-3 py-2 leading-relaxed">${String(m.text || '').replace(/</g, '&lt;').replace(/\n/g, '<br/>')}${actionsHtml}</div></div>`;
  }).join('') + (geminiChatBusy ? `<div class="text-[11px] text-slate-400 italic">Gemini is thinking...</div>` : '');
  el.scrollTop = el.scrollHeight;
}

async function sendGeminiWorkspaceChat(prefillText = null) {
  if (geminiChatBusy) return;
  const inp = document.getElementById('gemini-chat-input');
  const text = (prefillText !== null ? prefillText : (inp?.value || '')).trim();
  if (!text) return;
  if (inp && prefillText === null) inp.value = '';

  geminiChatHistory.push({ role: 'user', text });
  geminiChatBusy = true;
  renderGeminiChatMessages();

  try {
    const r = await fetch('/api/gemini-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'workspace_chat',
        message: text,
        history: geminiChatHistory.slice(-6),
        context: buildGeminiWorkspaceContext(),
        geminiApiKey: getGeminiChatApiKey()
      })
    });
    const data = await r.json();
    if (!r.ok || !data.ok) {
      geminiChatHistory.push({ role: 'assistant', text: data?.error || 'Could not reach Gemini. Add your Gemini API key in Settings → APIs & Keys.' });
    } else {
      const applied = await applyGeminiWorkspaceActions(data.actions || []);
      geminiChatHistory.push({ role: 'assistant', text: data.reply || 'Done.', applied });
    }
  } catch (err) {
    geminiChatHistory.push({ role: 'assistant', text: `Request failed: ${err?.message || 'network error'}` });
  } finally {
    geminiChatBusy = false;
    renderGeminiChatMessages();
  }
}

// ==========================================
// BUYER INTENT APP (HubSpot-style)
// ==========================================
let buyerIntentConfig = {
  highIntentPaths: ['/pricing', '/demo', '/contact', '/integrations', '/case-studies'],
  minVisits: 2,
  targetCountries: ['Norway', 'Sweden', 'Denmark']
};

let buyerIntentAccounts = [];
let buyerIntentLiveV1 = true;
let buyerIntentBizV2 = true;
let intentSyncedDomains = new Set();
let intentSyncBusy = false;

let intentStageFilter = 'All';
let intentSearchQuery = '';
let intentRulesOpen = false;
let intentAddOpen = false;

function getIntentStageFromScore(score) {
  const s = Number(score) || 0;
  if (s >= 75) return 'High Intent';
  if (s >= 50) return 'Researching';
  return 'Awareness';
}

function toggleIntentRules(forceState) {
  intentRulesOpen = typeof forceState === 'boolean' ? forceState : !intentRulesOpen;
  if (intentRulesOpen) intentAddOpen = false;
  renderIntentView();
}

function toggleIntentAddForm(forceState) {
  intentAddOpen = typeof forceState === 'boolean' ? forceState : !intentAddOpen;
  if (intentAddOpen) intentRulesOpen = false;
  renderIntentView();
}

function saveIntentRules() {
  const pathsRaw = document.getElementById('intent-rule-paths')?.value || '';
  const minVisits = Math.max(1, Number(document.getElementById('intent-rule-minvisits')?.value) || 2);
  const countriesRaw = document.getElementById('intent-rule-countries')?.value || '';
  buyerIntentConfig = {
    highIntentPaths: pathsRaw.split(',').map(s => s.trim()).filter(Boolean),
    minVisits,
    targetCountries: countriesRaw.split(',').map(s => s.trim()).filter(Boolean)
  };
  intentRulesOpen = false;
  intentSyncedDomains.clear();
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderIntentView();
  if (typeof showToast === 'function') showToast('Intent rules updated', 'success');
}

function saveIntentCompany() {
  const company = (document.getElementById('intent-add-company')?.value || '').trim();
  const domain = (document.getElementById('intent-add-domain')?.value || '').trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0];
  const country = (document.getElementById('intent-add-country')?.value || 'Norway').trim();
  const source = (document.getElementById('intent-add-source')?.value || 'Organic Search').trim();
  const visits = Math.max(1, Number(document.getElementById('intent-add-visits')?.value) || 3);
  const pagesRaw = (document.getElementById('intent-add-pages')?.value || '/pricing').trim();
  if (!company) {
    if (typeof showToast === 'function') showToast('Company name is required', 'error');
    return;
  }
  const topPages = pagesRaw.split(',').map(s => s.trim()).filter(Boolean);
  const highHits = topPages.filter(p => buyerIntentConfig.highIntentPaths.some(hp => p.toLowerCase().includes(hp.toLowerCase()))).length;
  const score = Math.min(99, 30 + visits * 5 + highHits * 15);
  buyerIntentAccounts.unshift({
    id: `int_${Date.now()}`,
    company,
    domain: domain || `${company.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
    country,
    industry: 'Target Account',
    score,
    stage: getIntentStageFromScore(score),
    visits,
    lastSeen: 'Just now',
    topPages: topPages.length ? topPages : ['/'],
    source,
    addedToLeads: false
  });
  intentAddOpen = false;
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderIntentView();
  if (typeof showToast === 'function') showToast(`Tracking ${company} (score ${score})`, 'success');
}

function setIntentDomain(dom) {
  if (typeof activeTrafficDomain !== 'undefined') activeTrafficDomain = dom;
  syncBuyerIntentFromTraffic({ silent: false, forceFetch: false });
}

async function syncBuyerIntentFromTraffic({ silent = false, forceFetch = false } = {}) {
  const dom = (typeof activeTrafficDomain !== 'undefined' && activeTrafficDomain)
    || (Array.isArray(trafficDomains) && trafficDomains[0])
    || '';
  if (!dom || intentSyncBusy) return;
  intentSyncBusy = true;
  if (!silent) renderIntentView();

  try {
    let rec = (typeof trafficDataByDomain === 'object') ? trafficDataByDomain[dom] : null;
    if (forceFetch || !rec || !Array.isArray(rec.visitingCompanies)) {
      const res = await fetch(`/api/traffic?domain=${encodeURIComponent(dom)}&range=30d`);
      const json = await res.json().catch(() => ({}));
      if (res.ok && json && Array.isArray(json.visitingCompanies)) {
        rec = json;
        if (typeof trafficDataByDomain === 'object') trafficDataByDomain[dom] = json;
      }
    }

    const ispPattern = /(telenor|telia|altibox|nextgentel|globalconnect|ice\b|lyse|get\b|bredband|bahnhof|comcast|verizon|at&t|vodafone|hetzner|digitalocean|amazon|aws\b|google|cloudflare|ovh|linode|microsoft|fastly|akamai|broadband|telecom|fibernet|mobile|hosting|isp\b)/i;

    // Remove legacy page-cohort rows and any consumer ISP rows
    buyerIntentAccounts = buyerIntentAccounts.filter(a => {
      const id = String(a.id || '');
      if (id.startsWith('live_') || id.startsWith('int_sig_')) return false;
      if (a.industry === 'ISP / Network') return false;
      if (id.startsWith('biz_') && ispPattern.test(a.company || '')) return false;
      return true;
    });

    const visitingCompanies = (Array.isArray(rec?.visitingCompanies) ? rec.visitingCompanies : [])
      .filter(vc => !vc.isIsp && !ispPattern.test(vc.company || ''));
    let addedOrUpdated = 0;

    visitingCompanies.forEach(vc => {
      const pages = Array.isArray(vc.pages) && vc.pages.length ? vc.pages : ['/'];
      const highHits = pages.filter(pg =>
        buyerIntentConfig.highIntentPaths.some(hp => String(pg).toLowerCase().includes(hp.toLowerCase()))
      ).length;
      const visits = Number(vc.visits) || 1;
      const uniq = Number(vc.uniqueVisitors) || 1;
      const score = Math.min(
        99,
        35 + Math.min(30, visits * 4) + Math.min(30, highHits * 15)
      );
      const sigId = `biz_${dom}_${String(vc.company).toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
      const countryOnly = vc.country || '';
      const lastSeenStr = vc.lastSeen ? new Date(vc.lastSeen).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Live';
      const existing = buyerIntentAccounts.find(a => a.id === sigId);
      if (existing) {
        existing.company = vc.company;
        existing.domain = vc.domain || dom;
        existing.country = countryOnly;
        existing.industry = vc.industry || existing.industry || '';
        existing.employees = vc.employees || existing.employees || '';
        existing.score = score;
        existing.stage = getIntentStageFromScore(score);
        existing.visits = visits;
        existing.uniqueVisitors = uniq;
        existing.lastSeen = lastSeenStr;
        existing.topPages = pages;
        existing.source = vc.source || 'Direct';
      } else {
        buyerIntentAccounts.push({
          id: sigId,
          company: vc.company,
          domain: vc.domain || dom,
          country: countryOnly,
          industry: vc.industry || '',
          employees: vc.employees || '',
          score,
          stage: getIntentStageFromScore(score),
          visits,
          uniqueVisitors: uniq,
          lastSeen: lastSeenStr,
          topPages: pages,
          source: vc.source || 'Direct',
          addedToLeads: false
        });
      }
      addedOrUpdated++;
    });

    intentSyncedDomains.add(dom);
    if (addedOrUpdated > 0 && typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    if (!silent && typeof showToast === 'function') {
      showToast(
        addedOrUpdated > 0 ? `Synced ${addedOrUpdated} live intent signal(s) from ${dom}` : `No high-intent visits recorded yet on ${dom}`,
        addedOrUpdated > 0 ? 'success' : 'info'
      );
    }
  } catch (err) {
    if (!silent && typeof showToast === 'function') showToast('Could not fetch live traffic signals', 'error');
  } finally {
    intentSyncBusy = false;
    renderIntentView();
  }
}

function scanTrafficForBuyerIntent() {
  return syncBuyerIntentFromTraffic({ silent: false, forceFetch: true });
}

function pushIntentToLeads(id) {
  const acc = buyerIntentAccounts.find(a => String(a.id) === String(id));
  if (!acc) return;
  if (typeof leadEntries !== 'undefined' && Array.isArray(leadEntries)) {
    const firstStage = (Array.isArray(leadStages) && leadStages[0]?.id) || 'new';
    leadEntries.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      company: acc.company,
      contact: acc.domain || '',
      email: '',
      value: 0,
      stage: firstStage,
      channel: acc.source || 'Organic Search',
      notes: `Buyer Intent Score ${acc.score}/100 · Visited ${acc.topPages.join(', ')} (${acc.visits} visits)`,
      createdAt: new Date().toISOString()
    });
    acc.addedToLeads = true;
    if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
    if (typeof renderLeadsView === 'function') renderLeadsView();
    if (typeof renderChannelsView === 'function') renderChannelsView();
    renderIntentView();
    if (typeof showToast === 'function') showToast(`${acc.company} added to Leads`, 'success');
  }
}

function deleteIntentAccount(id) {
  buyerIntentAccounts = buyerIntentAccounts.filter(a => String(a.id) !== String(id));
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
  renderIntentView();
}

function setIntentStageFilter(stage) {
  intentStageFilter = stage;
  renderIntentView();
}

function setIntentSearch(q) {
  intentSearchQuery = q;
  renderIntentView();
}

function renderIntentView() {
  const actionsEl = document.getElementById('intent-header-actions');
  const bodyEl = document.getElementById('intent-body');
  if (!bodyEl) return;

  const dom = (typeof activeTrafficDomain !== 'undefined' && activeTrafficDomain)
    || (Array.isArray(trafficDomains) && trafficDomains[0])
    || '';
  if (dom && !intentSyncedDomains.has(dom) && !intentSyncBusy) {
    intentSyncedDomains.add(dom);
    syncBuyerIntentFromTraffic({ silent: true, forceFetch: false });
  }

  const domList = Array.isArray(trafficDomains) && trafficDomains.length ? trafficDomains : (dom ? [dom] : []);

  if (actionsEl) {
    actionsEl.innerHTML = `
      ${domList.length ? `
        <select onchange="setIntentDomain(this.value)" class="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800">
          ${domList.map(d => `<option value="${d}" ${d === dom ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
      ` : ''}
      <button type="button" onclick="toggleIntentRules()" title="Intent Rules" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5">
        <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
        <span>Intent Rules</span>
      </button>
      <button type="button" onclick="scanTrafficForBuyerIntent()" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5">
        <span>${intentSyncBusy ? 'Syncing...' : '↻ Sync Traffic'}</span>
      </button>
      <button type="button" onclick="toggleIntentAddForm()" class="h-8 px-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium inline-flex items-center gap-1.5">
        <span>+ Track Company</span>
      </button>
    `;
  }

  const highCount = buyerIntentAccounts.filter(a => (a.score || 0) >= 75).length;
  const totalSignals = buyerIntentAccounts.length;
  const totalHighVisits = buyerIntentAccounts.reduce((s, a) => s + (a.visits || 0), 0);
  const convertedCount = buyerIntentAccounts.filter(a => a.addedToLeads).length;

  const filtered = buyerIntentAccounts.filter(a => {
    if (intentStageFilter !== 'All' && a.stage !== intentStageFilter) return false;
    if (intentSearchQuery) {
      const q = intentSearchQuery.toLowerCase();
      return (a.company || '').toLowerCase().includes(q) || (a.domain || '').toLowerCase().includes(q) || (a.country || '').toLowerCase().includes(q);
    }
    return true;
  }).sort((a, b) => (b.score || 0) - (a.score || 0));

  const stageBadge = (stage) => {
    if (stage === 'High Intent') return 'bg-emerald-50 text-emerald-700 border-emerald-200/70';
    if (stage === 'Researching') return 'bg-amber-50 text-amber-700 border-amber-200/70';
    return 'bg-slate-100 text-slate-600 border-slate-200/70';
  };

  const scoreColor = (s) => (s >= 75 ? '#10b981' : s >= 50 ? '#f59e0b' : '#94a3b8');

  bodyEl.innerHTML = `
    <!-- KPI Row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
        <div>
          <div class="text-xs font-medium text-slate-500">High-Intent Companies</div>
          <div class="text-2xl font-bold text-slate-900 tabular-nums tracking-tight mt-1.5">${highCount}</div>
          <div class="text-[11px] font-medium text-emerald-600 mt-1.5">Score 75+</div>
        </div>
        <svg class="w-14 h-8 shrink-0" viewBox="0 0 64 36" fill="none"><path d="M2 28 C16 24, 24 18, 36 14 C46 10, 54 12, 62 6" stroke="#10b981" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div class="rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
        <div>
          <div class="text-xs font-medium text-slate-500">Tracked Accounts</div>
          <div class="text-2xl font-bold text-slate-900 tabular-nums tracking-tight mt-1.5">${totalSignals}</div>
          <div class="text-[11px] text-slate-400 mt-1.5">Active buyer signals</div>
        </div>
        <svg class="w-14 h-8 shrink-0" viewBox="0 0 64 36" fill="none"><path d="M2 24 C16 20, 26 22, 38 16 C48 12, 54 14, 62 10" stroke="#0f172a" stroke-width="2" stroke-linecap="round" stroke-opacity="0.35"/></svg>
      </div>
      <div class="rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
        <div>
          <div class="text-xs font-medium text-slate-500">High-Intent Visits</div>
          <div class="text-2xl font-bold text-slate-900 tabular-nums tracking-tight mt-1.5">${totalHighVisits}</div>
          <div class="text-[11px] font-medium text-indigo-600 mt-1.5">${buyerIntentConfig.highIntentPaths.slice(0, 2).join(', ')}</div>
        </div>
        <svg class="w-14 h-8 shrink-0" viewBox="0 0 64 36" fill="none"><path d="M2 26 C14 18, 24 22, 36 14 C46 10, 54 12, 62 8" stroke="#6366f1" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div class="rounded-2xl border border-slate-200/75 bg-white p-5 card-shadow flex items-end justify-between gap-3">
        <div>
          <div class="text-xs font-medium text-slate-500">Pushed to Leads</div>
          <div class="text-2xl font-bold text-slate-900 tabular-nums tracking-tight mt-1.5">${convertedCount}</div>
          <div class="text-[11px] font-medium text-sky-600 mt-1.5">Synced with Pipeline</div>
        </div>
        <svg class="w-14 h-8 shrink-0" viewBox="0 0 64 36" fill="none"><path d="M2 26 C16 24, 28 20, 40 16 C50 12, 56 10, 62 8" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
    </div>

    ${intentRulesOpen ? `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-4 animate-fade">
        <div class="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h3 class="text-sm font-semibold text-slate-900">Buyer Intent Scoring Rules</h3>
            <p class="text-[11px] text-slate-500">Configure which pages and markets signal purchase intent.</p>
          </div>
          <button type="button" onclick="toggleIntentRules(false)" class="text-xs text-slate-400 hover:text-slate-700">✕</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">High-Intent URL Paths</label>
            <input id="intent-rule-paths" type="text" value="${buyerIntentConfig.highIntentPaths.join(', ')}" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Min Visits Threshold</label>
            <input id="intent-rule-minvisits" type="number" min="1" value="${buyerIntentConfig.minVisits}" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Target Markets</label>
            <input id="intent-rule-countries" type="text" value="${buyerIntentConfig.targetCountries.join(', ')}" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" onclick="toggleIntentRules(false)" class="h-8 px-3 rounded-lg border border-slate-200 text-xs text-slate-600">Cancel</button>
          <button type="button" onclick="saveIntentRules()" class="h-8 px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-medium">Save Rules</button>
        </div>
      </div>
    ` : ''}

    ${intentAddOpen ? `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow space-y-4 animate-fade">
        <div class="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 class="text-sm font-semibold text-slate-900">Track Target Company</h3>
          <button type="button" onclick="toggleIntentAddForm(false)" class="text-xs text-slate-400 hover:text-slate-700">✕</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Company Name</label>
            <input id="intent-add-company" type="text" placeholder="e.g. Acme AS" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Domain</label>
            <input id="intent-add-domain" type="text" placeholder="acme.no" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Country</label>
            <input id="intent-add-country" type="text" value="Norway" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Source Channel</label>
            <input id="intent-add-source" type="text" value="Organic Search" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Visits</label>
            <input id="intent-add-visits" type="number" min="1" value="5" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Pages Visited</label>
            <input id="intent-add-pages" type="text" value="/pricing, /demo" class="w-full h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" onclick="toggleIntentAddForm(false)" class="h-8 px-3 rounded-lg border border-slate-200 text-xs text-slate-600">Cancel</button>
          <button type="button" onclick="saveIntentCompany()" class="h-8 px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-medium">Add Company</button>
        </div>
      </div>
    ` : ''}

    <!-- Accounts & Signals Table -->
    <div class="rounded-2xl border border-slate-200/80 bg-white overflow-hidden card-shadow">
      <div class="px-5 py-4 border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-1.5">
          ${['All', 'High Intent', 'Researching', 'Awareness'].map(st => `
            <button type="button" onclick="setIntentStageFilter('${st}')" class="h-7 px-3 rounded-lg text-xs font-medium transition-colors ${intentStageFilter === st ? 'bg-[#0f172a] text-white' : 'bg-slate-100 text-slate-600 hover:text-slate-900'}">${st}</button>
          `).join('')}
        </div>
        <input type="text" value="${intentSearchQuery}" oninput="setIntentSearch(this.value)" placeholder="Search company or domain..." class="h-8 w-56 px-3 rounded-lg border border-slate-200 bg-[#fbfcfd] text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200/70 text-[11px] text-slate-500 bg-[#fbfcfd]">
              <th class="py-2.5 pl-4 pr-2 w-9">
                <input type="checkbox" onchange="document.querySelectorAll('.intent-row-chk').forEach(c=>{c.checked=this.checked;})" class="w-4 h-4 rounded border-slate-300 accent-[#0f172a] cursor-pointer" />
              </th>
              <th class="py-2.5 px-3 font-medium">Company</th>
              <th class="py-2.5 px-3 font-medium">Country</th>
              <th class="py-2.5 px-3 font-medium">Industry</th>
              <th class="py-2.5 px-3 font-medium">Employees</th>
              <th class="py-2.5 px-3 font-medium text-right">Page views</th>
              <th class="py-2.5 px-3 font-medium text-right">Unique visitors</th>
              <th class="py-2.5 px-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-xs">
            ${filtered.length ? filtered.map(a => {
              const initials = String(a.company || '?').slice(0, 2).toUpperCase();
              const logoUrl = a.domain ? (typeof getLogoUrl === 'function' ? getLogoUrl(a.domain) : `https://www.google.com/s2/favicons?domain=${encodeURIComponent(a.domain)}&sz=64`) : '';
              return `
              <tr class="hover:bg-slate-50/70 transition-colors">
                <td class="py-3 pl-4 pr-2">
                  <input type="checkbox" value="${a.id}" class="intent-row-chk w-4 h-4 rounded border-slate-300 accent-[#0f172a] cursor-pointer" />
                </td>
                <td class="py-3 px-3">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0">
                      ${logoUrl ? `<img src="${logoUrl}" alt="${a.company}" class="w-5 h-5 object-contain" onerror="this.parentElement.innerHTML='<span class=\\'text-[10px] font-bold text-slate-600\\'>${initials}</span>'" />` : `<span class="text-[10px] font-bold text-slate-600">${initials}</span>`}
                    </div>
                    <div class="min-w-0">
                      <div class="font-semibold text-teal-700 hover:underline truncate cursor-pointer" onclick="pushIntentToLeads('${a.id}')">${a.company}</div>
                      ${a.topPages?.length ? `<div class="text-[10px] text-slate-400 truncate">${a.topPages.slice(0, 2).join(', ')}</div>` : ''}
                    </div>
                  </div>
                </td>
                <td class="py-3 px-3 text-slate-700">${a.country || '--'}</td>
                <td class="py-3 px-3 text-slate-600 max-w-[140px] truncate" title="${a.industry || ''}">${a.industry || '--'}</td>
                <td class="py-3 px-3 text-slate-600 tabular-nums whitespace-nowrap">${a.employees || '--'}</td>
                <td class="py-3 px-3 text-right font-semibold text-slate-900 tabular-nums">${a.visits || 0}</td>
                <td class="py-3 px-3 text-right font-medium text-slate-700 tabular-nums">${a.uniqueVisitors || 1}</td>
                <td class="py-3 px-4 text-right">
                  <div class="inline-flex items-center gap-1.5 whitespace-nowrap">
                    ${a.addedToLeads
                      ? `<span class="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-medium whitespace-nowrap">✓ In Leads</span>`
                      : `<button type="button" onclick="pushIntentToLeads('${a.id}')" class="h-7 px-2.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-[11px] font-medium whitespace-nowrap">+ Lead</button>`
                    }
                    <button type="button" onclick="deleteIntentAccount('${a.id}')" class="h-7 px-2 rounded-lg text-[11px] text-rose-500 hover:bg-rose-50">✕</button>
                  </div>
                </td>
              </tr>
              `;
            }).join('') : `<tr><td colspan="8" class="py-10 px-4 text-center text-xs text-slate-400">No visiting B2B companies identified on <strong>${dom || 'your site'}</strong> yet (consumer ISPs like Telenor/Altibox are filtered out). Corporate IPs &amp; reverse-DNS visits appear here automatically, or add <code class="px-1 py-0.5 bg-slate-100 rounded text-slate-600">IPINFO_TOKEN</code> in Vercel for full firmographics.</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}


const CAMPAIGNS_STORAGE_KEY = 'modu_campaigns_v1';
let campaignsList = (() => {
  try {
    const raw = window.localStorage.getItem(CAMPAIGNS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
})();
let activeCampaignId = null;
let activeCampaignAssetId = null;
let campaignSafeGuards = true;
let campaignFormatFilter = 'all';
const CAMPAIGN_CHANNEL_CATALOG = ['Meta Ads', 'LinkedIn Ads', 'Google Ads', 'TikTok Ads', 'YouTube Ads'];
let campaignModalChannelsTemp = ['Meta Ads'];

function normalizeCampaignChannels(camp) {
  if (!camp) return [];
  if (Array.isArray(camp.channels) && camp.channels.length) {
    return camp.channels
      .filter(ch => ch && ch.name)
      .map(ch => ({ name: String(ch.name), open: ch.open !== false }));
  }
  const fallback = camp.channel ? String(camp.channel) : 'Meta Ads';
  return [{ name: fallback, open: true }];
}

function toggleCampaignChannelOpen(campId, channelName) {
  const camp = campaignsList.find(c => String(c.id) === String(campId));
  if (!camp) return;
  camp.channels = normalizeCampaignChannels(camp);
  const target = camp.channels.find(ch => ch.name === channelName);
  if (!target) return;
  target.open = !target.open;
  persistCampaignsLocal();
  renderCampaignsView();
}

function addCampaignChannel(campId, channelName) {
  const camp = campaignsList.find(c => String(c.id) === String(campId));
  if (!camp || !channelName) return;
  camp.channels = normalizeCampaignChannels(camp);
  if (camp.channels.some(ch => ch.name === channelName)) {
    const existing = camp.channels.find(ch => ch.name === channelName);
    if (existing) existing.open = true;
  } else {
    camp.channels.push({ name: channelName, open: true });
  }
  camp.channel = camp.channels[0]?.name || 'Meta Ads';
  persistCampaignsLocal();
  renderCampaignsView();
}

function removeCampaignChannel(campId, channelName) {
  const camp = campaignsList.find(c => String(c.id) === String(campId));
  if (!camp) return;
  camp.channels = normalizeCampaignChannels(camp).filter(ch => ch.name !== channelName);
  camp.channel = camp.channels[0]?.name || '';
  persistCampaignsLocal();
  renderCampaignsView();
}

function renderCampaignModalChannelsPicker() {
  const wrap = document.getElementById('camp-input-channels-picker');
  if (!wrap) return;
  wrap.innerHTML = CAMPAIGN_CHANNEL_CATALOG.map(ch => {
    const active = campaignModalChannelsTemp.includes(ch);
    return `
      <button
        type="button"
        onclick="toggleCampaignModalChannelTemp('${ch}')"
        class="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors inline-flex items-center gap-1.5 ${
          active
            ? 'bg-[#0f172a] text-white border-[#0f172a]'
            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
        }"
      >
        <span>${active ? '✓' : '+'}</span>
        <span>${escHomeHtml(ch)}</span>
      </button>
    `;
  }).join('');
}

function toggleCampaignModalChannelTemp(ch) {
  if (campaignModalChannelsTemp.includes(ch)) {
    if (campaignModalChannelsTemp.length > 1) {
      campaignModalChannelsTemp = campaignModalChannelsTemp.filter(x => x !== ch);
    }
  } else {
    campaignModalChannelsTemp.push(ch);
  }
  renderCampaignModalChannelsPicker();
}

function persistCampaignsLocal() {
  try {
    window.localStorage.setItem(CAMPAIGNS_STORAGE_KEY, JSON.stringify(campaignsList || []));
  } catch {}
  if (typeof scheduleWorkspaceSave === 'function') scheduleWorkspaceSave();
}

function toggleCampaignSafeGuards(enabled) {
  campaignSafeGuards = Boolean(enabled);
  const el = document.getElementById('camp-safeguard-toggle');
  if (el) el.checked = campaignSafeGuards;
  renderCampaignsView();
}

function openCampaignFormModal(editId = null) {
  const modal = document.getElementById('campaign-form-modal');
  if (!modal) return;
  const item = editId ? campaignsList.find(c => String(c.id) === String(editId)) : null;
  document.getElementById('camp-modal-title').textContent = item ? `Edit ${item.name}` : 'New Campaign';
  document.getElementById('camp-edit-id').value = item ? String(item.id) : '';
  document.getElementById('camp-input-name').value = item ? (item.name || '') : '';
  campaignModalChannelsTemp = item ? normalizeCampaignChannels(item).map(ch => ch.name) : ['Meta Ads'];
  if (!campaignModalChannelsTemp.length) campaignModalChannelsTemp = ['Meta Ads'];
  renderCampaignModalChannelsPicker();
  document.getElementById('camp-input-objective').value = item ? (item.objective || 'Leads') : 'Leads';
  document.getElementById('camp-input-status').value = item ? (item.status || 'Draft') : 'Draft';
  document.getElementById('camp-input-budget').value = item && item.budget ? String(item.budget) : '';
  document.getElementById('camp-input-primary-text').value = item ? (item.primaryText || '') : '';
  document.getElementById('camp-input-headline').value = item ? (item.headline || '') : '';
  document.getElementById('camp-input-cta').value = item ? (item.cta || 'Learn More') : 'Learn More';
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  setTimeout(() => document.getElementById('camp-input-name')?.focus(), 40);
}

function closeCampaignFormModal() {
  const modal = document.getElementById('campaign-form-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}

function saveCampaignFromModal() {
  const editId = (document.getElementById('camp-edit-id')?.value || '').trim();
  const name = (document.getElementById('camp-input-name')?.value || '').trim();
  if (!name) {
    if (typeof showToast === 'function') showToast('Enter a campaign name', 'info');
    document.getElementById('camp-input-name')?.focus();
    return;
  }
  const selectedNames = campaignModalChannelsTemp.length ? [...campaignModalChannelsTemp] : ['Meta Ads'];
  const channel = selectedNames[0];
  const objective = document.getElementById('camp-input-objective')?.value || 'Leads';
  const status = document.getElementById('camp-input-status')?.value || 'Draft';
  const budget = Number(document.getElementById('camp-input-budget')?.value) || 0;
  const primaryText = (document.getElementById('camp-input-primary-text')?.value || '').trim();
  const headline = (document.getElementById('camp-input-headline')?.value || '').trim();
  const cta = document.getElementById('camp-input-cta')?.value || 'Learn More';

  if (editId) {
    const existing = campaignsList.find(c => String(c.id) === String(editId));
    if (existing) {
      const prevMap = new Map(normalizeCampaignChannels(existing).map(ch => [ch.name, ch.open]));
      const channels = selectedNames.map(n => ({ name: n, open: prevMap.has(n) ? prevMap.get(n) : true }));
      Object.assign(existing, { name, channel, channels, objective, status, budget, primaryText, headline, cta });
      activeCampaignId = existing.id;
    }
  } else {
    const created = {
      id: `camp_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name,
      channel,
      channels: selectedNames.map(n => ({ name: n, open: true })),
      objective,
      status,
      budget,
      primaryText: primaryText || `Discover how ${workspaceSettings?.name || 'we'} help teams scale faster.`,
      headline: headline || name,
      cta,
      assets: [],
      createdAt: new Date().toISOString()
    };
    campaignsList.unshift(created);
    activeCampaignId = created.id;
    activeCampaignAssetId = null;
  }

  persistCampaignsLocal();
  closeCampaignFormModal();
  if (!editId && activeCampaignId && typeof openCampaignDetail === 'function') {
    openCampaignDetail(activeCampaignId);
  } else {
    renderCampaignsView();
  }
  if (typeof showToast === 'function') showToast(editId ? 'Campaign updated' : 'Campaign created', 'success');
}

function deleteCampaign(id) {
  const idx = campaignsList.findIndex(c => String(c.id) === String(id));
  if (idx === -1) return;
  const name = campaignsList[idx].name;
  const wasActive = String(activeCampaignId) === String(id);
  campaignsList.splice(idx, 1);
  if (wasActive) {
    activeCampaignId = null;
    activeCampaignAssetId = null;
  }
  persistCampaignsLocal();
  if (wasActive && typeof closeCampaignDetail === 'function') {
    closeCampaignDetail();
  } else {
    renderCampaignsView();
  }
  if (typeof showToast === 'function') showToast(`Deleted ${name}`, 'success');
}

function selectCampaign(id) {
  if (typeof openCampaignDetail === 'function') {
    openCampaignDetail(id);
  } else {
    activeCampaignId = id;
    activeCampaignAssetId = null;
    renderCampaignsView();
  }
}

function selectCampaignAsset(assetId) {
  activeCampaignAssetId = assetId;
  renderCampaignsView();
}

function deleteCampaignAsset(campId, assetId) {
  const camp = campaignsList.find(c => String(c.id) === String(campId));
  if (!camp) return;
  camp.assets = (camp.assets || []).filter(a => String(a.id) !== String(assetId));
  if (String(activeCampaignAssetId) === String(assetId)) {
    activeCampaignAssetId = camp.assets[0]?.id || null;
  }
  persistCampaignsLocal();
  renderCampaignsView();
}

function handleCampaignAssetUpload(campId, inputEl) {
  const camp = campaignsList.find(c => String(c.id) === String(campId));
  const files = Array.from(inputEl?.files || []);
  if (!camp || !files.length) return;
  camp.assets = Array.isArray(camp.assets) ? camp.assets : [];

  let remaining = files.length;
  const finishOne = () => {
    remaining -= 1;
    if (remaining <= 0) {
      persistCampaignsLocal();
      renderCampaignsView();
      if (inputEl) inputEl.value = '';
      if (typeof showToast === 'function') showToast(`Uploaded ${files.length} asset${files.length === 1 ? '' : 's'}`, 'success');
    }
  };

  files.forEach(file => {
    const isVideo = /^video\//i.test(file.type);
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (isVideo) {
        const asset = {
          id: `ast_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          name: file.name,
          kind: 'video',
          src: rawUrl,
          width: 0,
          height: 0
        };
        camp.assets.push(asset);
        activeCampaignAssetId = asset.id;
        finishOne();
        return;
      }
      const img = new Image();
      img.onload = () => {
        let finalSrc = rawUrl;
        try {
          const maxDim = 1080;
          let w = img.naturalWidth || 1080;
          let h = img.naturalHeight || 1080;
          if (w > maxDim || h > maxDim) {
            const scale = Math.min(maxDim / w, maxDim / h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
            const cv = document.createElement('canvas');
            cv.width = w;
            cv.height = h;
            cv.getContext('2d').drawImage(img, 0, 0, w, h);
            finalSrc = cv.toDataURL('image/jpeg', 0.85);
          }
        } catch {}
        const asset = {
          id: `ast_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          name: file.name,
          kind: 'image',
          src: finalSrc,
          width: img.naturalWidth || 0,
          height: img.naturalHeight || 0
        };
        camp.assets.push(asset);
        activeCampaignAssetId = asset.id;
        finishOne();
      };
      img.onerror = () => finishOne();
      img.src = rawUrl;
    };
    reader.onerror = () => finishOne();
    reader.readAsDataURL(file);
  });
}

function renderCampaignMediaTag(asset, aspectClass) {
  if (!asset) {
    return `<div class="${aspectClass} w-full bg-slate-100 flex flex-col items-center justify-center text-slate-400 text-[11px] p-4 text-center">Upload an image or video to preview</div>`;
  }
  if (asset.kind === 'video') {
    return `<div class="${aspectClass} w-full bg-slate-900 overflow-hidden"><video src="${asset.src}" controls muted playsinline class="w-full h-full object-cover"></video></div>`;
  }
  return `<div class="${aspectClass} w-full bg-slate-100 overflow-hidden"><img src="${asset.src}" alt="${escHomeHtml(asset.name || 'Ad creative')}" class="w-full h-full object-cover" /></div>`;
}

function buildChannelFormatsFor(channelName, camp, asset, brand, primaryText, headline, cta, siteHost) {
  const sg = campaignSafeGuards;
  const feedSafeOverlay = sg ? `
    <div class="pointer-events-none absolute inset-0 z-10 border-[10px] border-amber-400/25">
      <div class="absolute inset-0 border border-dashed border-amber-500/80"></div>
      <span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-amber-500/90 text-white text-[9px] font-bold">Safe Margin 5%</span>
    </div>
  ` : '';
  const storySafeOverlay = sg ? `
    <div class="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between">
      <div class="h-[14%] bg-rose-500/30 border-b border-dashed border-rose-400 flex items-end justify-center pb-1">
        <span class="px-1.5 py-0.5 rounded bg-rose-600/90 text-white text-[9px] font-bold">Keep Clear (Top 14% UI)</span>
      </div>
      <div class="h-[20%] bg-rose-500/30 border-t border-dashed border-rose-400 flex items-start justify-center pt-1">
        <span class="px-1.5 py-0.5 rounded bg-rose-600/90 text-white text-[9px] font-bold">Keep Clear (Bottom 20% CTA)</span>
      </div>
    </div>
  ` : '';

  if (channelName === 'LinkedIn Ads') {
    return [
      {
        id: 'landscape-1-91',
        label: 'LinkedIn Single Image (1.91:1)',
        dim: '1200 × 627',
        html: `
          <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow">
            <div class="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded bg-[#0a66c2] text-white text-[10px] font-bold flex items-center justify-center">in</div>
                <div>
                  <div class="text-xs font-semibold text-slate-900">${brand}</div>
                  <div class="text-[10px] text-slate-400">Promoted · LinkedIn</div>
                </div>
              </div>
              <span class="text-[10px] text-slate-400 font-mono">1.91:1</span>
            </div>
            <div class="px-3.5 py-2 text-[11px] text-slate-700 leading-snug">${primaryText}</div>
            <div class="relative">
              ${renderCampaignMediaTag(asset, 'aspect-[1.91/1]')}
              ${feedSafeOverlay}
            </div>
            <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-900 truncate">${headline}</div>
                <div class="text-[10px] text-slate-400 truncate">${siteHost}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full border border-[#0a66c2] text-[#0a66c2] text-[11px] font-semibold shrink-0">${cta}</span>
            </div>
          </div>
        `
      },
      {
        id: 'feed-1-1',
        label: 'LinkedIn Square Feed (1:1)',
        dim: '1080 × 1080',
        html: `
          <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow">
            <div class="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded bg-[#0a66c2] text-white text-[10px] font-bold flex items-center justify-center">in</div>
                <div>
                  <div class="text-xs font-semibold text-slate-900">${brand}</div>
                  <div class="text-[10px] text-slate-400">Promoted · LinkedIn</div>
                </div>
              </div>
              <span class="text-[10px] text-slate-400 font-mono">1:1</span>
            </div>
            <div class="px-3.5 py-2 text-[11px] text-slate-700 leading-snug">${primaryText}</div>
            <div class="relative">
              ${renderCampaignMediaTag(asset, 'aspect-square')}
              ${feedSafeOverlay}
            </div>
            <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-900 truncate">${headline}</div>
                <div class="text-[10px] text-slate-400 truncate">${siteHost}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full border border-[#0a66c2] text-[#0a66c2] text-[11px] font-semibold shrink-0">${cta}</span>
            </div>
          </div>
        `
      }
    ];
  }

  if (channelName === 'Google Ads') {
    return [
      {
        id: 'landscape-1-91',
        label: 'Google Display Landscape (1.91:1)',
        dim: '1200 × 628',
        html: `
          <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow">
            <div class="relative">
              ${renderCampaignMediaTag(asset, 'aspect-[1.91/1]')}
              ${feedSafeOverlay}
              <span class="absolute top-2 right-2 z-20 px-1.5 py-0.5 rounded bg-slate-900/75 text-white text-[9px] font-semibold">Ad</span>
            </div>
            <div class="px-3.5 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-900 truncate">${headline}</div>
                <div class="text-[11px] text-slate-500 truncate">${primaryText}</div>
                <div class="text-[10px] text-slate-400 mt-0.5">${brand} · ${siteHost}</div>
              </div>
              <span class="px-3 py-1.5 rounded-full bg-blue-600 text-white text-[11px] font-semibold shrink-0">${cta}</span>
            </div>
          </div>
        `
      },
      {
        id: 'feed-1-1',
        label: 'Google Search & Square Display (1:1)',
        dim: '1200 × 1200',
        html: `
          <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow p-4 space-y-3">
            <div class="flex items-center justify-between text-[10px] text-slate-400">
              <span class="font-semibold text-slate-700">Sponsored · Google Search</span>
              <span class="font-mono">${siteHost}</span>
            </div>
            <div class="space-y-1">
              <div class="text-sm font-semibold text-blue-700 leading-snug">${headline} | ${brand}</div>
              <div class="text-[11px] text-slate-600 leading-relaxed">${primaryText}</div>
            </div>
            <div class="relative rounded-xl overflow-hidden border border-slate-100">
              ${renderCampaignMediaTag(asset, 'aspect-square')}
              ${feedSafeOverlay}
            </div>
          </div>
        `
      }
    ];
  }

  if (channelName === 'TikTok Ads') {
    return [
      {
        id: 'stories-9-16',
        label: 'TikTok In-Feed Vertical (9:16)',
        dim: '1080 × 1920',
        html: `
          <div class="rounded-2xl border border-slate-200 bg-slate-950 overflow-hidden card-shadow relative max-w-[270px] mx-auto w-full">
            <div class="relative">
              ${renderCampaignMediaTag(asset, 'aspect-[9/16]')}
              ${storySafeOverlay}
              <div class="pointer-events-none absolute bottom-3 left-3 right-10 z-20 space-y-1.5">
                <div class="text-white text-xs font-semibold drop-shadow">@${brand.toLowerCase().replace(/\s+/g, '')}</div>
                <div class="text-white/90 text-[10px] leading-snug line-clamp-2 drop-shadow">${primaryText}</div>
                <span class="inline-block px-3 py-1 rounded bg-[#fe2c55] text-white text-[10px] font-bold shadow">${cta}</span>
              </div>
            </div>
          </div>
        `
      }
    ];
  }

  if (channelName === 'YouTube Ads') {
    return [
      {
        id: 'landscape-1-91',
        label: 'YouTube In-Stream (16:9)',
        dim: '1920 × 1080',
        html: `
          <div class="rounded-2xl border border-slate-200 bg-slate-950 overflow-hidden card-shadow">
            <div class="relative">
              ${renderCampaignMediaTag(asset, 'aspect-video')}
              ${feedSafeOverlay}
              <div class="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex items-end justify-between gap-2">
                <div class="bg-slate-900/85 backdrop-blur-xs rounded-lg px-2.5 py-1.5 border border-white/10 max-w-[65%]">
                  <div class="text-white text-[11px] font-semibold truncate">${headline}</div>
                  <div class="text-slate-300 text-[10px] truncate">${siteHost}</div>
                </div>
                <span class="px-2.5 py-1 rounded bg-slate-900/90 text-white text-[10px] font-medium border border-white/20">Skip Ad ▸|</span>
              </div>
            </div>
            <div class="px-3.5 py-2.5 bg-white flex items-center justify-between gap-2">
              <div class="text-xs font-semibold text-slate-900 truncate">${brand} · Sponsored</div>
              <span class="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-semibold shrink-0">${cta}</span>
            </div>
          </div>
        `
      }
    ];
  }

  // Default: Meta Ads
  return [
    {
      id: 'feed-1-1',
      label: 'Meta Feed Square (1:1)',
      dim: '1080 × 1080',
      html: `
        <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow">
          <div class="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">${brand.slice(0, 2).toUpperCase()}</div>
              <div>
                <div class="text-xs font-semibold text-slate-900">${brand}</div>
                <div class="text-[10px] text-slate-400">Sponsored</div>
              </div>
            </div>
            <span class="text-[10px] text-slate-400 font-mono">1:1</span>
          </div>
          <div class="px-3.5 py-2 text-[11px] text-slate-700 leading-snug">${primaryText}</div>
          <div class="relative">
            ${renderCampaignMediaTag(asset, 'aspect-square')}
            ${feedSafeOverlay}
          </div>
          <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-[10px] text-slate-400 uppercase truncate">${siteHost}</div>
              <div class="text-xs font-semibold text-slate-900 truncate">${headline}</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-slate-200/80 text-slate-800 text-[11px] font-semibold shrink-0">${cta}</span>
          </div>
        </div>
      `
    },
    {
      id: 'feed-4-5',
      label: 'Meta Feed Portrait (4:5)',
      dim: '1080 × 1350',
      html: `
        <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow">
          <div class="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">${brand.slice(0, 2).toUpperCase()}</div>
              <div>
                <div class="text-xs font-semibold text-slate-900">${brand}</div>
                <div class="text-[10px] text-slate-400">Sponsored</div>
              </div>
            </div>
            <span class="text-[10px] text-slate-400 font-mono">4:5</span>
          </div>
          <div class="px-3.5 py-2 text-[11px] text-slate-700 leading-snug">${primaryText}</div>
          <div class="relative">
            ${renderCampaignMediaTag(asset, 'aspect-[4/5]')}
            ${feedSafeOverlay}
          </div>
          <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-[10px] text-slate-400 uppercase truncate">${siteHost}</div>
              <div class="text-xs font-semibold text-slate-900 truncate">${headline}</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-slate-200/80 text-slate-800 text-[11px] font-semibold shrink-0">${cta}</span>
          </div>
        </div>
      `
    },
    {
      id: 'stories-9-16',
      label: 'Meta Stories & Reels (9:16)',
      dim: '1080 × 1920',
      html: `
        <div class="rounded-2xl border border-slate-200 bg-slate-950 overflow-hidden card-shadow relative max-w-[270px] mx-auto w-full">
          <div class="relative">
            ${renderCampaignMediaTag(asset, 'aspect-[9/16]')}
            ${storySafeOverlay}
            <div class="pointer-events-none absolute top-2.5 left-3 right-3 z-20 space-y-2">
              <div class="h-0.5 w-full bg-white/30 rounded-full overflow-hidden"><div class="h-full w-1/2 bg-white"></div></div>
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 rounded-full bg-white text-slate-900 text-[9px] font-bold flex items-center justify-center">${brand.slice(0, 2).toUpperCase()}</div>
                <div class="text-white text-[11px] font-semibold drop-shadow">${brand} <span class="font-normal opacity-80">Sponsored</span></div>
              </div>
            </div>
            <div class="pointer-events-none absolute bottom-4 left-3 right-3 z-20 flex flex-col items-center gap-1.5">
              <span class="px-4 py-1.5 rounded-full bg-white text-slate-900 text-[11px] font-bold shadow-lg">${cta} ↗</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'landscape-1-91',
      label: 'Meta Landscape / Link Ad (1.91:1)',
      dim: '1200 × 628',
      html: `
        <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden card-shadow">
          <div class="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">${brand.slice(0, 2).toUpperCase()}</div>
              <div>
                <div class="text-xs font-semibold text-slate-900">${brand}</div>
                <div class="text-[10px] text-slate-400">Promoted · Meta Ads</div>
              </div>
            </div>
            <span class="text-[10px] text-slate-400 font-mono">1.91:1</span>
          </div>
          <div class="px-3.5 py-2 text-[11px] text-slate-700 leading-snug">${primaryText}</div>
          <div class="relative">
            ${renderCampaignMediaTag(asset, 'aspect-[1.91/1]')}
            ${feedSafeOverlay}
          </div>
          <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-xs font-semibold text-slate-900 truncate">${headline}</div>
              <div class="text-[10px] text-slate-400 truncate">${siteHost}</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-[#0f172a] text-white text-[11px] font-semibold shrink-0">${cta}</span>
          </div>
        </div>
      `
    }
  ];
}

function buildCampaignFormatPreviews(camp, asset) {
  const brand = escHomeHtml(workspaceSettings?.name || 'Your Brand');
  const primaryText = escHomeHtml(camp.primaryText || 'Automate workflows and scale faster with our platform.');
  const headline = escHomeHtml(camp.headline || camp.name || 'Learn More');
  const cta = escHomeHtml(camp.cta || 'Learn More');
  const siteHost = escHomeHtml(workspaceSettings?.website || 'bxlogistics.no');

  const channels = normalizeCampaignChannels(camp);
  const openChannels = channels.filter(ch => ch.open);

  if (!channels.length) {
    return `
      <div class="rounded-2xl border border-dashed border-slate-200 bg-[#fbfcfd] p-10 text-center space-y-2">
        <div class="text-xs font-semibold text-slate-900">No channels added to this campaign</div>
        <p class="text-[11px] text-slate-500">Add a channel on the left to start previewing ad formats.</p>
      </div>
    `;
  }

  if (!openChannels.length) {
    return `
      <div class="rounded-2xl border border-dashed border-slate-200 bg-[#fbfcfd] p-10 text-center space-y-2">
        <div class="text-xs font-semibold text-slate-900">All channels are closed</div>
        <p class="text-[11px] text-slate-500">Open one or more channels on the left to preview their ad formats here.</p>
      </div>
    `;
  }

  return openChannels.map(ch => {
    const formats = buildChannelFormatsFor(ch.name, camp, asset, brand, primaryText, headline, cta, siteHost);
    const visible = campaignFormatFilter === 'all' ? formats : formats.filter(f => f.id === campaignFormatFilter);
    return `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow space-y-4">
        <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <h3 class="text-xs font-bold text-slate-900">${escHomeHtml(ch.name)}</h3>
            <span class="text-[11px] text-slate-400">${visible.length} format${visible.length === 1 ? '' : 's'}</span>
          </div>
          <button type="button" onclick="toggleCampaignChannelOpen('${camp.id}', '${escHomeHtml(ch.name)}')" class="h-6 px-2 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[10px] font-medium text-slate-600">
            Close preview
          </button>
        </div>
        ${visible.length ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            ${visible.map(f => `
              <div class="space-y-2">
                <div class="flex items-center justify-between px-1">
                  <span class="text-xs font-semibold text-slate-800">${f.label}</span>
                  <span class="text-[11px] text-slate-400 font-mono">${f.dim}</span>
                </div>
                ${f.html}
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="text-[11px] text-slate-400 py-4 text-center">No ${escHomeHtml(ch.name)} formats match the selected aspect-ratio filter.</div>
        `}
      </div>
    `;
  }).join('');
}

function openCampaignDetail(id) {
  const camp = (campaignsList || []).find(c => String(c.id) === String(id));
  if (!camp) return;
  activeCampaignId = camp.id;
  activeCampaignAssetId = (camp.assets || [])[0]?.id || null;

  document.getElementById('campaigns-overview-wrap')?.classList.add('hidden');
  document.getElementById('campaign-detail-view')?.classList.remove('hidden');
  const crumb = document.getElementById('camp-detail-crumb-name');
  if (crumb) crumb.textContent = camp.name || 'Campaign';

  renderCampaignDetailView();
  if (typeof syncRouteUrl === 'function' && camp.name) {
    syncRouteUrl(`/campaigns/${slugifyRouteSegment(camp.name)}`);
  }
}

function closeCampaignDetail(skipRoute = false) {
  activeCampaignId = null;
  activeCampaignAssetId = null;
  document.getElementById('campaign-detail-view')?.classList.add('hidden');
  document.getElementById('campaigns-overview-wrap')?.classList.remove('hidden');
  renderCampaignsView();
  if (!skipRoute && typeof syncRouteUrl === 'function') {
    syncRouteUrl('/campaigns');
  }
}

function renderCampaignsView() {
  const detailView = document.getElementById('campaign-detail-view');
  const overviewWrap = document.getElementById('campaigns-overview-wrap');
  const sgToggle = document.getElementById('camp-safeguard-toggle');
  if (sgToggle) sgToggle.checked = campaignSafeGuards;

  const list = Array.isArray(campaignsList) ? campaignsList : [];
  if (activeCampaignId && list.some(c => String(c.id) === String(activeCampaignId))) {
    overviewWrap?.classList.add('hidden');
    detailView?.classList.remove('hidden');
    renderCampaignDetailView();
    return;
  }

  activeCampaignId = null;
  detailView?.classList.add('hidden');
  overviewWrap?.classList.remove('hidden');

  const kpiEl = document.getElementById('campaigns-kpis');
  const gridEl = document.getElementById('campaigns-overview-grid');
  const totalAssets = list.reduce((s, c) => s + ((c.assets || []).length), 0);
  const activeCount = list.filter(c => c.status === 'Active').length;
  const totalBudget = list.reduce((s, c) => s + (Number(c.budget) || 0), 0);
  const curLabel = typeof currency !== 'undefined' && currency ? currency : 'NOK';

  if (kpiEl) {
    kpiEl.innerHTML = `
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Campaigns</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${list.length}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${activeCount} active</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Uploaded Assets</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${totalAssets}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">Images &amp; videos</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Planned Budget</div>
        <div class="text-2xl font-bold text-slate-900 tabular-nums mt-1">${Math.round(totalBudget).toLocaleString('en-US')} ${curLabel}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">Across all campaigns</div>
      </div>
      <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
        <div class="text-[11px] font-medium text-slate-500">Ad Safe Guards</div>
        <div class="text-2xl font-bold ${campaignSafeGuards ? 'text-emerald-600' : 'text-slate-400'} mt-1">${campaignSafeGuards ? 'ON' : 'OFF'}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${campaignSafeGuards ? 'Safe zones & margins shown' : 'Clean creative preview'}</div>
      </div>
    `;
  }

  if (!gridEl) return;

  if (!list.length) {
    gridEl.innerHTML = `
      <div class="rounded-2xl border border-dashed border-slate-200 bg-[#fbfcfd] p-12 text-center space-y-3">
        <div class="text-sm font-semibold text-slate-900">No campaigns yet</div>
        <p class="text-xs text-slate-500 max-w-md mx-auto">Create a campaign, add one or more channels, and upload ad creatives to preview open channels with Ad Safe Guards.</p>
        <button type="button" onclick="openCampaignFormModal()" class="h-8 px-4 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium">+ New Campaign</button>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      ${list.map(c => {
        const chList = normalizeCampaignChannels(c);
        const openCh = chList.filter(x => x.open);
        const assets = Array.isArray(c.assets) ? c.assets : [];
        const thumb = assets.find(a => a.kind !== 'video') || assets[0] || null;
        const badgeClass = c.status === 'Active'
          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
          : c.status === 'Paused'
            ? 'bg-amber-50 text-amber-700 border border-amber-200/60'
            : 'bg-slate-100 text-slate-700';

        const previewBanner = thumb
          ? (thumb.kind === 'video'
              ? `<div class="w-full h-full bg-slate-900 flex items-center justify-center text-white text-xs font-semibold">MP4 · ${escHomeHtml(thumb.name || 'Video')}</div>`
              : `<img src="${thumb.src}" alt="${escHomeHtml(c.name)}" class="w-full h-full object-cover" />`)
          : `<div class="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center">
               <div class="flex flex-wrap items-center justify-center gap-1.5">
                 ${chList.map(ch => `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${ch.open ? 'bg-white text-slate-800 border-slate-200 shadow-2xs' : 'bg-slate-100 text-slate-400 border-slate-200/60'}">${escHomeHtml(ch.name)}</span>`).join('') || '<span class="text-[11px] text-slate-400">No channels</span>'}
               </div>
               <span class="text-[11px] text-slate-400">${assets.length ? `${assets.length} asset${assets.length === 1 ? '' : 's'}` : 'No creative assets yet'}</span>
             </div>`;

        return `
          <article class="rounded-2xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between card-shadow transition-all">
            <div>
              <div onclick="openCampaignDetail('${c.id}')" class="h-40 bg-[#f5f7fa] border-b border-slate-200/60 overflow-hidden cursor-pointer">
                ${previewBanner}
              </div>

              <div class="p-5 space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                  <h3 onclick="openCampaignDetail('${c.id}')" class="text-[15px] font-bold text-slate-900 cursor-pointer hover:underline underline-offset-2 truncate">
                    ${escHomeHtml(c.name)}
                  </h3>
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${badgeClass}">
                    ${escHomeHtml(c.status || 'Draft')}
                  </span>
                </div>

                <p class="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  ${escHomeHtml(c.primaryText || c.headline || 'No primary ad copy added yet.')}
                </p>

                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                  ${chList.map(ch => `
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium ${ch.open ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">
                      <span class="w-1.5 h-1.5 rounded-full ${ch.open ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                      ${escHomeHtml(ch.name.replace(' Ads', ''))}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="px-5 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="text-[11px] text-slate-500 tabular-nums">
                ${Number(c.budget || 0).toLocaleString('en-US')} ${curLabel} · ${openCh.length}/${chList.length} open · ${assets.length} asset${assets.length === 1 ? '' : 's'}
              </div>
              <button type="button" onclick="openCampaignDetail('${c.id}')" class="h-8 px-3.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0">
                <span>Open</span>
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M7 17L17 7M9 7h8v8"/>
                </svg>
              </button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function renderCampaignDetailView() {
  const root = document.getElementById('campaigns-detail-root');
  const sgToggle = document.getElementById('camp-safeguard-toggle');
  if (sgToggle) sgToggle.checked = campaignSafeGuards;
  if (!root) return;

  const list = Array.isArray(campaignsList) ? campaignsList : [];
  const activeCamp = list.find(c => String(c.id) === String(activeCampaignId)) || null;
  if (!activeCamp) {
    closeCampaignDetail(true);
    return;
  }

  const crumb = document.getElementById('camp-detail-crumb-name');
  if (crumb) crumb.textContent = activeCamp.name || 'Campaign';

  const curLabel = typeof currency !== 'undefined' && currency ? currency : 'NOK';
  const assets = Array.isArray(activeCamp.assets) ? activeCamp.assets : [];
  if (!activeCampaignAssetId || !assets.some(a => String(a.id) === String(activeCampaignAssetId))) {
    activeCampaignAssetId = assets[0]?.id || null;
  }
  const activeAsset = assets.find(a => String(a.id) === String(activeCampaignAssetId)) || null;
  const campChannels = normalizeCampaignChannels(activeCamp);
  const openCount = campChannels.filter(ch => ch.open).length;
  const availableToAdd = CAMPAIGN_CHANNEL_CATALOG.filter(n => !campChannels.some(ch => ch.name === n));
  const badgeClass = activeCamp.status === 'Active'
    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
    : activeCamp.status === 'Paused'
      ? 'bg-amber-50 text-amber-700 border border-amber-200/60'
      : 'bg-slate-100 text-slate-700';

  root.innerHTML = `
    <!-- Campaign Header -->
    <div class="rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="space-y-1 min-w-0">
        <div class="flex items-center gap-2.5 flex-wrap">
          <h2 class="text-xl font-bold tracking-tight text-slate-900 truncate">${escHomeHtml(activeCamp.name)}</h2>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badgeClass}">${escHomeHtml(activeCamp.status || 'Draft')}</span>
        </div>
        <p class="text-xs text-slate-500">
          Objective: <span class="font-medium text-slate-700">${escHomeHtml(activeCamp.objective || 'Leads')}</span>
          · Budget: <span class="font-medium text-slate-700 tabular-nums">${Number(activeCamp.budget || 0).toLocaleString('en-US')} ${curLabel}</span>
          · CTA: <span class="font-medium text-slate-700">${escHomeHtml(activeCamp.cta || 'Learn More')}</span>
        </p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" onclick="openCampaignFormModal('${activeCamp.id}')" class="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700">Edit Campaign</button>
        <button type="button" onclick="deleteCampaign('${activeCamp.id}')" class="h-8 px-3 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-xs font-medium text-rose-600">Delete</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-4 space-y-4">
        <!-- Campaign Channels (Open = Previewed) -->
        <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-semibold text-slate-900">Campaign Channels</div>
              <div class="text-[11px] text-slate-400">Open channels are previewed on the right</div>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold tabular-nums">${openCount}/${campChannels.length} open</span>
          </div>

          <div class="space-y-1.5">
            ${campChannels.map(ch => `
              <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition-colors ${ch.open ? 'border-slate-900/20 bg-slate-50' : 'border-slate-200 bg-white opacity-75'}">
                <button type="button" onclick="toggleCampaignChannelOpen('${activeCamp.id}', '${escHomeHtml(ch.name)}')" class="flex items-center gap-2 flex-1 text-left min-w-0">
                  <span class="w-2 h-2 rounded-full shrink-0 ${ch.open ? 'bg-emerald-500' : 'bg-slate-300'}"></span>
                  <span class="text-xs font-semibold text-slate-900 truncate">${escHomeHtml(ch.name)}</span>
                  <span class="ml-auto px-2 py-0.5 rounded-full text-[10px] font-semibold ${ch.open ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">${ch.open ? 'Open' : 'Closed'}</span>
                </button>
                <button type="button" onclick="removeCampaignChannel('${activeCamp.id}', '${escHomeHtml(ch.name)}')" title="Remove channel" class="text-[11px] text-slate-400 hover:text-rose-600 px-1 shrink-0">✕</button>
              </div>
            `).join('') || `<div class="text-[11px] text-slate-400 text-center py-2">No channels added yet.</div>`}
          </div>

          ${availableToAdd.length ? `
            <div class="pt-2 border-t border-slate-100 space-y-1.5">
              <div class="text-[10px] font-medium uppercase tracking-wider text-slate-400">Add Channel</div>
              <div class="flex flex-wrap gap-1.5">
                ${availableToAdd.map(chName => `
                  <button type="button" onclick="addCampaignChannel('${activeCamp.id}', '${escHomeHtml(chName)}')" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 transition-colors">
                    + ${escHomeHtml(chName)}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Creative Assets -->
        <div class="rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow space-y-3">
          <div class="text-xs font-semibold text-slate-900">Creative Assets</div>

          <label class="block rounded-xl border-2 border-dashed border-slate-200 hover:border-slate-300 bg-[#fbfcfd] p-4 text-center cursor-pointer transition-colors">
            <input id="camp-asset-upload-input" type="file" accept="image/*,video/*" multiple class="hidden" onchange="handleCampaignAssetUpload('${activeCamp.id}', this)" />
            <div class="text-xs font-semibold text-slate-800">+ Upload Creative Assets</div>
            <div class="text-[11px] text-slate-400 mt-0.5">PNG, JPG, WebP or MP4</div>
          </label>

          ${assets.length ? `
            <div class="space-y-1.5">
              <div class="text-[11px] font-medium text-slate-500">Uploaded Assets (${assets.length})</div>
              <div class="space-y-1.5 max-h-60 overflow-y-auto">
                ${assets.map(a => {
                  const isSel = String(a.id) === String(activeAsset?.id);
                  return `
                    <div onclick="selectCampaignAsset('${a.id}')" class="flex items-center justify-between gap-2 p-2 rounded-xl border cursor-pointer ${isSel ? 'border-[#0f172a] bg-slate-50' : 'border-slate-200 bg-white hover:bg-slate-50'}">
                      <div class="flex items-center gap-2 min-w-0">
                        <div class="w-9 h-9 rounded-lg bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
                          ${a.kind === 'video' ? `<span class="text-[10px] font-bold text-slate-500">MP4</span>` : `<img src="${a.src}" class="w-full h-full object-cover" />`}
                        </div>
                        <div class="min-w-0">
                          <div class="text-[11px] font-semibold text-slate-900 truncate">${escHomeHtml(a.name || 'Creative')}</div>
                          <div class="text-[10px] text-slate-400">${a.width && a.height ? `${a.width}×${a.height}` : a.kind}</div>
                        </div>
                      </div>
                      <button type="button" onclick="event.stopPropagation();deleteCampaignAsset('${activeCamp.id}', '${a.id}')" class="text-[11px] text-slate-400 hover:text-rose-600 px-1">✕</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : `<div class="text-[11px] text-slate-400 text-center py-2">No assets uploaded for this campaign yet.</div>`}
        </div>
      </div>

      <div class="lg:col-span-8 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 card-shadow">
          <div class="flex flex-wrap items-center gap-1.5">
            ${[
              ['all', 'All Formats'],
              ['feed-1-1', '1:1 Feed'],
              ['feed-4-5', '4:5 Feed'],
              ['stories-9-16', '9:16 Stories / Reels'],
              ['landscape-1-91', '1.91:1 Landscape']
            ].map(([id, lbl]) => `
              <button type="button" onclick="campaignFormatFilter='${id}';renderCampaignsView()" class="h-7 px-2.5 rounded-lg text-[11px] font-medium transition-colors ${campaignFormatFilter === id ? 'bg-[#0f172a] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${lbl}</button>
            `).join('')}
          </div>
          <span class="text-[11px] font-medium ${campaignSafeGuards ? 'text-emerald-700' : 'text-slate-400'}">
            Previewing ${openCount} open channel${openCount === 1 ? '' : 's'} · ${campaignSafeGuards ? '● Safe Guards Active' : '○ Safe Guards Off'}
          </span>
        </div>

        ${buildCampaignFormatPreviews(activeCamp, activeAsset)}
      </div>
    </div>
  `;
}
