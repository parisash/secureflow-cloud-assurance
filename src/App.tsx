import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

type IconName =
  | 'activity'
  | 'alert'
  | 'arrow'
  | 'bell'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'close'
  | 'doc'
  | 'download'
  | 'grid'
  | 'menu'
  | 'search'
  | 'settings'
  | 'shield'
  | 'users';

const iconPaths: Record<IconName, ReactNode> = {
  activity: <><path d="M3 12h4l2.5-6 5 12 2.5-6H21" /></>,
  alert: <><path d="M12 3 2.8 19a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
  doc: <><path d="M6 2h9l4 4v16H6z" /><path d="M14 2v5h5" /><path d="M9 13h7M9 17h7" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.16.38.4.72.72 1 .3.25.68.4 1.08.4h.1v4h-.1a1.7 1.7 0 0 0-1.8.6Z" /></>,
  shield: <><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z" /><path d="m9 12 2 2 4-5" /></>,
  users: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-4 2.4-6 6-6s6 2 6 6" /><path d="M15 14c3.6 0 6 2 6 6" /></>,
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
type FindingStatus = 'Overdue' | 'In progress' | 'Ready to verify' | 'Risk accepted';
type Finding = {
  id: string;
  title: string;
  resource: string;
  service: string;
  owner: string;
  age: number;
  severity: Severity;
  status: FindingStatus;
  due: string;
  summary: string;
  recommendation: string;
  evidence: string[];
};

const initialFindings: Finding[] = [
  {
    id: 'SEC-482',
    title: 'Public S3 bucket exposure',
    resource: 'customer-export-prod',
    service: 'Amazon S3',
    owner: 'Platform',
    age: 9,
    severity: 'Critical',
    status: 'Overdue',
    due: '28 Jul 2026',
    summary: 'A production bucket permits public object listing. The bucket contains sanitised reporting exports but the policy exceeds the approved access model.',
    recommendation: 'Block public access, review the bucket policy and attach an owner-approved validation screenshot.',
    evidence: ['Inspector finding', 'Bucket policy snapshot', 'Remediation ticket'],
  },
  {
    id: 'SEC-476',
    title: 'IAM access key older than 90 days',
    resource: 'svc-reporting-prod',
    service: 'AWS IAM',
    owner: 'Identity',
    age: 6,
    severity: 'High',
    status: 'In progress',
    due: '2 Aug 2026',
    summary: 'A service account key exceeds the approved rotation window and is used by a scheduled reporting workload.',
    recommendation: 'Rotate the key using a staged cutover and record the old-key revocation timestamp.',
    evidence: ['Access review', 'Rotation ticket'],
  },
  {
    id: 'SEC-471',
    title: 'CloudTrail log validation disabled',
    resource: 'organisation-trail',
    service: 'AWS CloudTrail',
    owner: 'Cloud Ops',
    age: 5,
    severity: 'High',
    status: 'Ready to verify',
    due: '3 Aug 2026',
    summary: 'Log file integrity validation was disabled during an earlier migration and has now been re-enabled.',
    recommendation: 'Verify digest delivery and attach the validation output to the control record.',
    evidence: ['Change record', 'CloudTrail configuration'],
  },
  {
    id: 'SEC-463',
    title: 'Unencrypted EBS snapshot',
    resource: 'snap-08391d7a',
    service: 'Amazon EBS',
    owner: 'Cloud Ops',
    age: 4,
    severity: 'Medium',
    status: 'In progress',
    due: '6 Aug 2026',
    summary: 'A legacy test snapshot is not encrypted with the organisation-managed key.',
    recommendation: 'Copy the snapshot with encryption enabled, validate restoration and remove the unencrypted copy.',
    evidence: ['Snapshot inventory', 'Remediation ticket'],
  },
  {
    id: 'SEC-452',
    title: 'Security group allows broad ingress',
    resource: 'sg-ops-bastion',
    service: 'Amazon EC2',
    owner: 'Networking',
    age: 13,
    severity: 'High',
    status: 'Risk accepted',
    due: '15 Aug 2026',
    summary: 'A temporary operational rule permits broad ingress during a managed migration window.',
    recommendation: 'Restrict the CIDR range when the migration closes and review the acceptance before expiry.',
    evidence: ['Risk acceptance', 'Migration plan', 'Expiry reminder'],
  },
  {
    id: 'SEC-448',
    title: 'Database backup retention below policy',
    resource: 'reporting-cluster',
    service: 'Amazon RDS',
    owner: 'Data Platform',
    age: 3,
    severity: 'Medium',
    status: 'Ready to verify',
    due: '7 Aug 2026',
    summary: 'Automated backup retention was increased from seven to fourteen days to meet the current policy.',
    recommendation: 'Verify the next automated backup and attach the configuration export.',
    evidence: ['RDS configuration', 'Control mapping'],
  },
];

const severityOptions = ['All', 'Critical', 'High', 'Medium', 'Low'] as const;
const statusOptions: Array<'All' | FindingStatus> = ['All', 'Overdue', 'In progress', 'Ready to verify', 'Risk accepted'];
const ownerOptions = ['Platform', 'Identity', 'Cloud Ops', 'Networking', 'Data Platform', 'Security Engineering'];

const controlDomains = [
  { name: 'Access control', value: 98, tone: 'success' },
  { name: 'Data protection', value: 96, tone: 'success' },
  { name: 'Vulnerability management', value: 91, tone: 'warning' },
  { name: 'Logging and monitoring', value: 89, tone: 'warning' },
  { name: 'Third-party risk', value: 84, tone: 'danger' },
];

function severityTone(severity: Severity) {
  if (severity === 'Critical' || severity === 'High') return 'danger';
  if (severity === 'Medium') return 'warning';
  return 'success';
}

function statusTone(status: FindingStatus) {
  if (status === 'Overdue') return 'danger';
  if (status === 'Risk accepted') return 'neutral';
  if (status === 'Ready to verify') return 'info';
  return 'warning';
}

function downloadFile(filename: string, content: string, type = 'text/plain') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [findings, setFindings] = useState(initialFindings);
  const [severity, setSeverity] = useState<(typeof severityOptions)[number]>('All');
  const [status, setStatus] = useState<(typeof statusOptions)[number]>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Finding | null>(null);
  const [draftOwner, setDraftOwner] = useState('');
  const [draftStatus, setDraftStatus] = useState<FindingStatus>('In progress');
  const [evidenceOpen, setEvidenceOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [lastSynced, setLastSynced] = useState('Today, 8:42 pm');
  const dialogRef = useRef<HTMLElement | null>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const filteredFindings = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();
    return findings.filter((finding) => {
      const matchesSeverity = severity === 'All' || finding.severity === severity;
      const matchesStatus = status === 'All' || finding.status === status;
      const searchable = `${finding.id} ${finding.title} ${finding.resource} ${finding.service} ${finding.owner}`.toLowerCase();
      return matchesSeverity && matchesStatus && (!normalisedQuery || searchable.includes(normalisedQuery));
    });
  }, [findings, query, severity, status]);

  const activeOverlay = Boolean(selected || evidenceOpen || mobileOpen);

  useEffect(() => {
    if (!activeOverlay) return;
    previousFocus.current = document.activeElement as HTMLElement;
    document.body.classList.add('noScroll');
    const timer = window.setTimeout(() => dialogRef.current?.focus(), 20);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
        setEvidenceOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove('noScroll');
      document.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus();
    };
  }, [activeOverlay]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  }

  function openFinding(finding: Finding) {
    setSelected(finding);
    setDraftOwner(finding.owner);
    setDraftStatus(finding.status);
  }

  function saveFinding() {
    if (!selected) return;
    setFindings((current) => current.map((finding) => (
      finding.id === selected.id ? { ...finding, owner: draftOwner, status: draftStatus } : finding
    )));
    setSelected(null);
    showToast(`${selected.id} updated and audit trail recorded`);
  }

  function syncFindings() {
    const now = new Intl.DateTimeFormat('en-AU', { hour: 'numeric', minute: '2-digit' }).format(new Date());
    setLastSynced(`Today, ${now}`);
    showToast('AWS Security Hub findings synchronised');
  }

  function exportCsv() {
    const header = ['ID', 'Finding', 'Resource', 'Service', 'Owner', 'Age (days)', 'Severity', 'Status', 'Due'];
    const rows = filteredFindings.map((finding) => [
      finding.id,
      finding.title,
      finding.resource,
      finding.service,
      finding.owner,
      String(finding.age),
      finding.severity,
      finding.status,
      finding.due,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(','))
      .join('\n');
    downloadFile('secureflow-findings.csv', csv, 'text/csv');
    showToast('Filtered findings exported as CSV');
  }

  function generateEvidencePack() {
    const pack = [
      'SECUREFLOW — ASSURANCE EVIDENCE PACK',
      'Portfolio demonstration · fictional data',
      '',
      'Snapshot: 30 Jul 2026',
      'Control coverage: 94.8%',
      'Evidence freshness: 97%',
      '',
      ...findings.map((finding) => `${finding.id} | ${finding.severity} | ${finding.status} | ${finding.owner} | ${finding.title}`),
    ].join('\n');
    downloadFile('secureflow-evidence-pack.txt', pack);
    setEvidenceOpen(false);
    showToast('Evidence pack generated');
  }

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  }

  const navigation = [
    { label: 'Executive overview', icon: 'grid' as const, target: 'overview' },
    { label: 'Control posture', icon: 'shield' as const, target: 'controls' },
    { label: 'Prioritised findings', icon: 'activity' as const, target: 'findings' },
    { label: 'Evidence readiness', icon: 'doc' as const, target: 'evidence' },
  ];

  const SidebarContent = () => (
    <>
      <div className="brand">
        <span className="brandMark"><Icon name="shield" /></span>
        <span>SecureFlow</span>
      </div>
      <div className="workspaceSwitcher">
        <span className="workspaceInitial">A</span>
        <span><strong>Acme Cloud</strong><small>Production workspace</small></span>
        <Icon name="chevron" size={15} />
      </div>
      <p className="navLabel">Assurance workspace</p>
      <nav aria-label="Dashboard sections">
        {navigation.map((item) => (
          <button className="navButton" key={item.target} onClick={() => scrollToSection(item.target)}>
            <span className="navIcon"><Icon name={item.icon} /></span>
            {item.label}
          </button>
        ))}
      </nav>
      <p className="navLabel">Operations</p>
      <button className="navButton" onClick={() => showToast('Owner directory opened in this prototype')}>
        <span className="navIcon"><Icon name="users" /></span>Owners
      </button>
      <button className="navButton" onClick={() => showToast('Integration health is operational')}>
        <span className="navIcon"><Icon name="settings" /></span>Integrations
        <span className="navStatus" aria-label="Operational" />
      </button>
      <div className="sidebarFooter">
        <div className="sideNote">
          <span className="sideNoteIcon"><Icon name="shield" size={16} /></span>
          <div><strong>Sanitised portfolio concept</strong><p>Fictional data based on enterprise cloud-assurance workflows.</p></div>
        </div>
        <div className="profileCompact">
          <span className="avatar">PS</span>
          <span><strong>Parisa Shojaei</strong><small>Product design · Front end</small></span>
        </div>
      </div>
    </>
  );

  return (
    <div className="appShell">
      <a className="skipLink" href="#main-content">Skip to main content</a>

      <aside className="sidebar" aria-label="Primary navigation">
        <SidebarContent />
      </aside>

      <main className="main" id="main-content">
        <header className="topbar">
          <button className="mobileMenuButton" onClick={() => setMobileOpen(true)} aria-label="Open navigation menu">
            <Icon name="menu" />
          </button>
          <label className="globalSearch">
            <Icon name="search" size={17} />
            <span className="srOnly">Search findings</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search finding, resource, service or owner" />
            <kbd>/</kbd>
          </label>
          <div className="topbarMeta">
            <span className="liveStatus"><i />All integrations operational</span>
            <button className="iconButton" aria-label="Notifications" onClick={() => showToast('No new notifications')}>
              <Icon name="bell" size={17} /><span className="notificationDot" />
            </button>
            <span className="avatar">PS</span>
          </div>
        </header>

        <section className="hero" id="overview">
          <div className="heroCopy">
            <div className="eyebrowRow">
              <span className="eyebrow">Cloud assurance workspace</span>
              <span className="portfolioTag">Portfolio concept</span>
            </div>
            <h1>Security posture, translated into action.</h1>
            <p>Connect technical findings with accountable owners, remediation SLAs and audit-ready evidence—without losing executive clarity.</p>
            <div className="snapshotMeta">
              <span><Icon name="clock" size={15} /> Last synced {lastSynced}</span>
              <span>•</span>
              <span>Reporting period: Jul 2026</span>
            </div>
          </div>
          <div className="heroActions">
            <button className="button secondary" onClick={() => setEvidenceOpen(true)}><Icon name="doc" size={16} />Evidence pack</button>
            <button className="button primary" onClick={syncFindings}><Icon name="shield" size={16} />Sync findings</button>
          </div>
        </section>

        <section className="kpiGrid" aria-label="Assurance summary">
          {[
            { label: 'Control coverage', value: '94.8%', note: '+2.6% this quarter', trend: 'up', icon: 'shield' as const },
            { label: 'Open findings', value: '28', note: '9 due within seven days', trend: 'neutral', icon: 'alert' as const },
            { label: 'Mean remediation', value: '6.4 days', note: '30% faster than baseline', trend: 'up', icon: 'activity' as const },
            { label: 'Evidence freshness', value: '97%', note: '42 controls refreshed today', trend: 'up', icon: 'doc' as const },
          ].map((item) => (
            <article className="kpiCard" key={item.label}>
              <div className="kpiHeader"><span>{item.label}</span><span className="iconTile"><Icon name={item.icon} /></span></div>
              <strong className="kpiValue">{item.value}</strong>
              <p className={item.trend === 'up' ? 'positive' : ''}>{item.trend === 'up' ? '↗ ' : ''}{item.note}</p>
              <div className="microBars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
          ))}
        </section>

        <section className="dashboardGrid" id="controls">
          <article className="panel trendPanel">
            <div className="panelHeader">
              <div><span className="sectionLabel">Performance</span><h2>Assurance posture trend</h2><p>Control coverage and evidence freshness over six months.</p></div>
              <span className="pill success"><i />Healthy trajectory</span>
            </div>
            <div className="chartLegend"><span><i className="coverageLegend" />Control coverage</span><span><i className="evidenceLegend" />Evidence freshness</span></div>
            <div className="chart" role="img" aria-label="Control coverage rose from 84 to 95 percent and evidence freshness rose from 81 to 97 percent between February and July 2026.">
              <div className="chartScale" aria-hidden="true"><span>100%</span><span>90%</span><span>80%</span><span>70%</span></div>
              <svg viewBox="0 0 720 260" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5b67f1" stopOpacity=".20" /><stop offset="100%" stopColor="#5b67f1" stopOpacity="0" /></linearGradient></defs>
                <g stroke="#e8edf3"><line x1="36" y1="35" x2="700" y2="35" /><line x1="36" y1="95" x2="700" y2="95" /><line x1="36" y1="155" x2="700" y2="155" /><line x1="36" y1="215" x2="700" y2="215" /></g>
                <path d="M36 187 C112 181 151 156 205 159 S306 129 365 131 S477 95 538 97 S642 65 700 62 L700 236 L36 236Z" fill="url(#areaFill)" />
                <path d="M36 187 C112 181 151 156 205 159 S306 129 365 131 S477 95 538 97 S642 65 700 62" fill="none" stroke="#5b67f1" strokeWidth="4" strokeLinecap="round" />
                <path d="M36 205 C108 181 155 190 215 166 S315 159 375 137 S474 121 540 101 S646 84 700 76" fill="none" stroke="#8590a3" strokeWidth="3" strokeDasharray="8 8" />
                {[['36','187'],['205','159'],['365','131'],['538','97'],['700','62']].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="#fff" stroke="#5b67f1" strokeWidth="3" />)}
              </svg>
              <div className="chartMonths" aria-hidden="true"><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span></div>
            </div>
            <table className="srOnly"><caption>Assurance trend data</caption><thead><tr><th>Month</th><th>Control coverage</th><th>Evidence freshness</th></tr></thead><tbody><tr><td>February</td><td>84%</td><td>81%</td></tr><tr><td>March</td><td>87%</td><td>84%</td></tr><tr><td>April</td><td>88%</td><td>86%</td></tr><tr><td>May</td><td>91%</td><td>90%</td></tr><tr><td>June</td><td>92%</td><td>93%</td></tr><tr><td>July</td><td>95%</td><td>97%</td></tr></tbody></table>
          </article>

          <article className="panel healthPanel">
            <div className="panelHeader"><div><span className="sectionLabel">SLA health</span><h2>Remediation readiness</h2><p>Open findings within agreed timelines.</p></div></div>
            <div className="donutRow">
              <div className="donut" role="img" aria-label="82 percent of open findings are within SLA"><span><strong>82%</strong><small>within SLA</small></span></div>
              <div className="donutStats"><div><i className="successDot" /><span><strong>23</strong><small>On track</small></span></div><div><i className="warningDot" /><span><strong>4</strong><small>Due soon</small></span></div><div><i className="dangerDot" /><span><strong>1</strong><small>Overdue</small></span></div></div>
            </div>
            <div className="insightBox"><span className="insightIcon"><Icon name="activity" size={17} /></span><div><strong>Remediation is 30% faster</strong><p>Ownership automation reduced average resolution time from 9.1 to 6.4 days.</p></div></div>
          </article>
        </section>

        <section className="dashboardGrid lowerGrid" id="evidence">
          <article className="panel">
            <div className="panelHeader"><div><span className="sectionLabel">Controls</span><h2>Control-domain coverage</h2><p>Mapped controls with current evidence and accountable ownership.</p></div><button className="textButton" onClick={() => showToast('Control detail view opened in this prototype')}>View controls <Icon name="arrow" size={14} /></button></div>
            <div className="domainList">
              {controlDomains.map((domain) => (
                <div className="domainRow" key={domain.name}>
                  <div className="domainName"><i className={`statusDot ${domain.tone}`} /><span><strong>{domain.name}</strong><small>Evidence and owner mapped</small></span></div>
                  <div className="domainProgress"><span style={{ width: `${domain.value}%` }} /></div>
                  <strong className="domainValue">{domain.value}%</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="panel activityPanel">
            <div className="panelHeader"><div><span className="sectionLabel">Audit trail</span><h2>Recent activity</h2><p>Key assurance events from the last 24 hours.</p></div></div>
            <ol className="timeline">
              <li><span className="timelineIcon success"><Icon name="check" size={14} /></span><div><strong>Encryption control verified</strong><p>Cloud Ops attached restoration evidence.</p><time>24 minutes ago</time></div></li>
              <li><span className="timelineIcon info"><Icon name="users" size={14} /></span><div><strong>Finding reassigned to Identity</strong><p>SEC-476 ownership updated by Security.</p><time>1 hour ago</time></div></li>
              <li><span className="timelineIcon warning"><Icon name="doc" size={14} /></span><div><strong>Evidence pack needs attention</strong><p>Two vulnerability records require approval.</p><time>3 hours ago</time></div></li>
            </ol>
          </article>
        </section>

        <section className="panel findingsPanel" id="findings">
          <div className="panelHeader findingsHeader">
            <div><span className="sectionLabel">Action centre</span><h2>Prioritised findings</h2><p>Severity, SLA, resource and accountable owner in one workflow.</p></div>
            <div className="findingActions"><button className="button secondary compact" onClick={exportCsv}><Icon name="download" size={15} />Export CSV</button><span className="resultCount">{filteredFindings.length} results</span></div>
          </div>

          <div className="filterToolbar">
            <label className="tableSearch"><Icon name="search" size={16} /><span className="srOnly">Search the findings table</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search findings" /></label>
            <div className="filters" aria-label="Filter findings">
              <select aria-label="Filter by severity" value={severity} onChange={(event) => setSeverity(event.target.value as (typeof severityOptions)[number])}>{severityOptions.map((option) => <option key={option}>{option}</option>)}</select>
              <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value as (typeof statusOptions)[number])}>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select>
              {(query || severity !== 'All' || status !== 'All') && <button className="clearButton" onClick={() => { setQuery(''); setSeverity('All'); setStatus('All'); }}>Clear filters</button>}
            </div>
          </div>

          <div className="tableWrap">
            <table className="findingsTable">
              <thead><tr><th>Finding</th><th>Resource</th><th>Owner</th><th>Due</th><th>Severity</th><th>Status</th><th><span className="srOnly">Action</span></th></tr></thead>
              <tbody>
                {filteredFindings.map((finding) => (
                  <tr key={finding.id}>
                    <td><button className="findingTitle" onClick={() => openFinding(finding)}><span className={`findingIcon ${severityTone(finding.severity)}`}><Icon name="shield" size={16} /></span><span><strong>{finding.title}</strong><small>{finding.id} · {finding.service}</small></span></button></td>
                    <td><span className="resourceName">{finding.resource}</span></td>
                    <td><span className="owner"><span>{finding.owner.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>{finding.owner}</span></td>
                    <td><span className={finding.status === 'Overdue' ? 'due overdue' : 'due'}>{finding.due}<small>{finding.age} days open</small></span></td>
                    <td><span className={`pill ${severityTone(finding.severity)}`}>{finding.severity}</span></td>
                    <td><span className={`pill ${statusTone(finding.status)}`}><i />{finding.status}</span></td>
                    <td><button className="rowAction" onClick={() => openFinding(finding)} aria-label={`Open ${finding.id}`}><Icon name="chevron" size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobileFindingList">
            {filteredFindings.map((finding) => (
              <button className="findingCard" key={finding.id} onClick={() => openFinding(finding)}>
                <span className="findingCardTop"><span className={`pill ${severityTone(finding.severity)}`}>{finding.severity}</span><span className={`pill ${statusTone(finding.status)}`}>{finding.status}</span></span>
                <strong>{finding.title}</strong><small>{finding.id} · {finding.service}</small>
                <span className="findingCardMeta"><span>{finding.owner}</span><span>{finding.due}</span></span>
              </button>
            ))}
          </div>

          {filteredFindings.length === 0 && <div className="emptyState"><span><Icon name="search" /></span><h3>No findings match these filters</h3><p>Try another term or clear the selected filters.</p><button className="button secondary" onClick={() => { setQuery(''); setSeverity('All'); setStatus('All'); }}>Clear filters</button></div>}
          <div className="tableFooter"><span>Fictional data for portfolio demonstration.</span><span>Traceability: finding → owner → action → evidence</span></div>
        </section>

        <footer className="pageFooter"><span>SecureFlow · React + TypeScript portfolio concept</span><span>Responsive · keyboard-aware · privacy-conscious</span></footer>
      </main>

      {mobileOpen && (
        <div className="overlay mobileOverlay" onMouseDown={() => setMobileOpen(false)}>
          <aside className="mobileDrawer" role="dialog" aria-modal="true" aria-label="Navigation menu" ref={dialogRef} tabIndex={-1} onMouseDown={(event) => event.stopPropagation()}>
            <button className="closeButton" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><Icon name="close" /></button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {selected && (
        <div className="overlay" onMouseDown={() => setSelected(null)}>
          <section className="detailDrawer" role="dialog" aria-modal="true" aria-labelledby="finding-title" ref={dialogRef} tabIndex={-1} onMouseDown={(event) => event.stopPropagation()}>
            <div className="drawerHeader">
              <div><span className="sectionLabel">{selected.id} · {selected.service}</span><h2 id="finding-title">{selected.title}</h2><p>{selected.resource}</p></div>
              <button className="closeButton" onClick={() => setSelected(null)} aria-label="Close finding details"><Icon name="close" /></button>
            </div>
            <div className="drawerBadges"><span className={`pill ${severityTone(selected.severity)}`}>{selected.severity}</span><span className={`pill ${statusTone(selected.status)}`}>{selected.status}</span><span className="dueBadge"><Icon name="clock" size={14} /> Due {selected.due}</span></div>
            <div className="riskCallout"><span><Icon name="alert" size={18} /></span><div><strong>Why this matters</strong><p>{selected.summary}</p></div></div>
            <div className="drawerSection"><h3>Recommended action</h3><p>{selected.recommendation}</p></div>
            <div className="drawerSection"><h3>Workflow</h3><div className="formGrid"><label><span>Accountable owner</span><select value={draftOwner} onChange={(event) => setDraftOwner(event.target.value)}>{ownerOptions.map((owner) => <option key={owner}>{owner}</option>)}</select></label><label><span>Remediation status</span><select value={draftStatus} onChange={(event) => setDraftStatus(event.target.value as FindingStatus)}>{statusOptions.slice(1).map((option) => <option key={option}>{option}</option>)}</select></label></div></div>
            <div className="drawerSection"><div className="sectionTitleRow"><h3>Evidence checklist</h3><span>{selected.evidence.length} items</span></div><ul className="evidenceChecklist">{selected.evidence.map((item, index) => <li key={item}><span className={index === selected.evidence.length - 1 && selected.status === 'Overdue' ? 'checkCircle pending' : 'checkCircle'}>{index === selected.evidence.length - 1 && selected.status === 'Overdue' ? '' : <Icon name="check" size={13} />}</span><span><strong>{item}</strong><small>{index === selected.evidence.length - 1 && selected.status === 'Overdue' ? 'Required before closure' : 'Attached and traceable'}</small></span></li>)}</ul></div>
            <div className="auditNote"><Icon name="shield" size={17} /><span><strong>Audit trail enabled</strong><small>Owner and status updates are timestamped in this prototype.</small></span></div>
            <div className="drawerActions"><button className="button secondary" onClick={() => setSelected(null)}>Cancel</button><button className="button primary" onClick={saveFinding}><Icon name="check" size={16} />Save changes</button></div>
          </section>
        </div>
      )}

      {evidenceOpen && (
        <div className="overlay" onMouseDown={() => setEvidenceOpen(false)}>
          <section className="evidenceModal" role="dialog" aria-modal="true" aria-labelledby="evidence-title" ref={dialogRef} tabIndex={-1} onMouseDown={(event) => event.stopPropagation()}>
            <div className="drawerHeader"><div><span className="sectionLabel">Audit readiness</span><h2 id="evidence-title">Generate evidence pack</h2><p>Executive summary and traceable control records for the July review.</p></div><button className="closeButton" onClick={() => setEvidenceOpen(false)} aria-label="Close evidence pack"><Icon name="close" /></button></div>
            <div className="packSummary"><div><span>Controls included</span><strong>42</strong></div><div><span>Evidence freshness</span><strong>97%</strong></div><div><span>Open evidence gaps</span><strong>2</strong></div></div>
            <div className="packItems"><div><span className="packIcon success"><Icon name="check" size={15} /></span><span><strong>Access-control evidence</strong><small>Approvals, access reviews and exception register</small></span><span className="pill success">Fresh</span></div><div><span className="packIcon warning"><Icon name="alert" size={15} /></span><span><strong>Vulnerability evidence</strong><small>Findings, accountable owners and timestamps</small></span><span className="pill warning">2 gaps</span></div><div><span className="packIcon success"><Icon name="check" size={15} /></span><span><strong>Data-protection evidence</strong><small>Encryption, access blocks and risk acceptance</small></span><span className="pill success">Fresh</span></div></div>
            <label className="confirmation"><input type="checkbox" defaultChecked /><span><strong>Include portfolio disclosure</strong><small>Clearly marks all metrics and organisational data as fictional.</small></span></label>
            <div className="drawerActions"><button className="button secondary" onClick={() => setEvidenceOpen(false)}>Cancel</button><button className="button primary" onClick={generateEvidencePack}><Icon name="download" size={16} />Generate pack</button></div>
          </section>
        </div>
      )}

      {toast && <div className="toast" role="status"><span><Icon name="check" size={15} /></span>{toast}</div>}
    </div>
  );
}
