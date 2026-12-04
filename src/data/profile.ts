export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export interface ToolkitCategory {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    role: string;
    iconKey: string;
  }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  repoNote?: string;
  accent: 'lime' | 'cyan';
  visualType: 'risk-matrix' | 'qr-gate' | 'arena-radar' | 'depot-grid';
  details: {
    focus: string;
    architectureNote: string;
  };
}

export interface ResearchItem {
  id: string;
  code: string;
  title: string;
  status: string;
  summary: string;
  topics: string[];
  nodeIds: string[];
}

export const PROFILE = {
  name: 'ANISH SINHA',
  handle: 'anishsinha5280-source',
  systemTitle: 'ANISH // PERSONAL SYSTEM',
  roleLine: 'Computer Science & Engineering | VIT | Cybersecurity',
  tagline: 'SECURITY MINDS. BUILDER INSTINCT.',
  motto: 'Build. Test. Understand. Improve.',
  footerCommand: '$ keep_building --with-purpose',
  footerTagline: 'Learn continuously. Build deliberately. Test responsibly.',
  githubUrl: 'https://github.com/anishsinha5280-source',
  githubReposUrl: 'https://github.com/anishsinha5280-source?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/anish-sinha-cybersec/',
  about: {
    headline: 'The person behind the terminal',
    bio: 'I’m a second-year Computer Science and Engineering student at VIT, specializing in Cybersecurity. I enjoy working across software development, networks, databases, and security research. I learn best by building practical projects, testing ideas in controlled environments, and documenting what works.',
    community: 'Junior Core Member of the Whitehats Club',
    approach: 'Build it, test it, understand it, improve it',
    interests: [
      'Cybersecurity',
      'Network security',
      'Software engineering',
      'Database systems',
      'Machine learning',
    ],
    exploring: 'Machine learning and reproducible evaluations of AI-assisted security tools',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', code: '01' },
  { id: 'toolkit', label: 'Toolkit', code: '02' },
  { id: 'projects', label: 'Projects', code: '03' },
  { id: 'research-lab', label: 'Research Lab', code: '04' },
  { id: 'activity', label: 'Activity', code: '05' },
  { id: 'contact', label: 'Contact', code: '06' },
];

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Core programming and query languages across systems, backend logic, and frontend engineering.',
    items: [
      { name: 'C', role: 'Systems & memory fundamentals', iconKey: 'c' },
      { name: 'C++', role: 'Performance-critical logic', iconKey: 'cpp' },
      { name: 'Python', role: 'Security tooling & ML experiments', iconKey: 'python' },
      { name: 'Java', role: 'Object-oriented engineering', iconKey: 'java' },
      { name: 'SQL', role: 'Relational modeling & queries', iconKey: 'sql' },
      { name: 'JavaScript', role: 'Interactive browser logic', iconKey: 'js' },
      { name: 'TypeScript', role: 'Type-safe application systems', iconKey: 'ts' },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    description: 'Component-driven interfaces with predictable state and responsive engineering.',
    items: [{ name: 'React', role: 'Component UI architecture', iconKey: 'react' }],
  },
  {
    id: 'systems-security',
    label: 'Systems & Security',
    description: 'Operating environment control and packet-level traffic visibility.',
    items: [
      { name: 'Linux', role: 'Shell, processes & lab environments', iconKey: 'linux' },
      { name: 'Wireshark', role: 'Packet capture & protocol inspection', iconKey: 'wireshark' },
    ],
  },
  {
    id: 'database-workflow',
    label: 'Database & Workflow',
    description: 'Transactional data engines and versioned engineering discipline.',
    items: [
      { name: 'Microsoft SQL Server', role: 'Schemas, procedures & triggers', iconKey: 'mssql' },
      { name: 'Git', role: 'Version control & branching', iconKey: 'git' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cyber-roi',
    index: '01',
    title: 'Cyber-ROI',
    subtitle: 'Vulnerability Risk Prioritization',
    description:
      'Organizing vulnerability findings by risk so the most important issues can be addressed first.',
    tags: ['TypeScript'],
    repoUrl:
      'https://github.com/anishsinha5280-source/Cyber-ROI-Vulnerability-Risk-Prioritization',
    accent: 'lime',
    visualType: 'risk-matrix',
    details: {
      focus: 'Risk-ordered remediation triage instead of flat severity checklists.',
      architectureNote:
        'Built in TypeScript to structure vulnerability findings and surface the highest-priority issues first.',
    },
  },
  {
    id: 'campuspass',
    index: '02',
    title: 'CampusPass',
    subtitle: 'QR Event Ticketing System',
    description:
      'Campus events, signed QR tickets by email, and gate check-ins with duplicate and capacity checks.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'JWT', 'QR scanning'],
    repoUrl: 'https://github.com/anishsinha5280-source/qr-ticketing-system',
    accent: 'cyan',
    visualType: 'qr-gate',
    details: {
      focus: 'End-to-end event issuance and verified gate validation.',
      architectureNote:
        'Combines JWT-signed QR passes delivered over email with PostgreSQL + Drizzle ORM capacity and duplicate check-in enforcement.',
    },
  },
  {
    id: 'neon-rift',
    index: '03',
    title: 'Neon Rift',
    subtitle: 'Wave Survival',
    description:
      'A neon arena survival game with scaling waves, three enemy archetypes, object pooling, persistent settings and high scores. Includes desktop and browser versions.',
    tags: ['Godot 4', 'GDScript', 'React', 'TypeScript', 'Vite', 'HTML Canvas'],
    repoUrl: 'https://github.com/anishsinha5280-source/neon_rift_survival_game',
    accent: 'lime',
    visualType: 'arena-radar',
    details: {
      focus: 'Dual-target arcade survival built for both desktop and browser play.',
      architectureNote:
        'Features scaling waves, three enemy archetypes, object pooling for frame stability, plus persistent settings and high scores across Godot 4 and React/HTML Canvas.',
    },
  },
  {
    id: 'ev-charging-engine',
    index: '04',
    title: 'EV Charging Engine',
    subtitle: 'Intelligent EV Charging and Depot Management',
    description:
      'Coordinating EV charging, fleet reservations, and depot/grid capacity through a relational schema and reservation workflows.',
    tags: ['Microsoft SQL Server', 'SQL', 'Stored Procedures', 'Triggers'],
    repoNote: 'Repository not linked publicly here.',
    accent: 'cyan',
    visualType: 'depot-grid',
    details: {
      focus: 'Database-enforced fleet scheduling and grid-capacity integrity.',
      architectureNote:
        'Implemented in Microsoft SQL Server using relational schema constraints, stored procedures, and triggers to coordinate reservations and depot load.',
    },
  },
];

export const RESEARCH_AREAS: ResearchItem[] = [
  {
    id: 'adaptive-network',
    code: 'LAB-01',
    title: 'Adaptive University Research Network',
    status: 'Context-Aware Access Control',
    summary:
      'A network-security project concept for connecting university labs, faculty, students, and servers using VLANs, routing, ACLs, and firewall rules, with access decisions informed by context.',
    topics: ['VLANs', 'IP addressing', 'Routing', 'ACLs', 'Firewalls', 'Wireshark'],
    nodeIds: ['gateway', 'vlan-labs', 'vlan-faculty', 'policy-acl', 'wireshark'],
  },
  {
    id: 'ai-sec-eval',
    code: 'LAB-02',
    title: 'AI-Assisted Security Evaluation',
    status: 'Research in Progress',
    summary:
      'Exploring reproducible ways to compare LLM-assisted agents on security tasks inside isolated, controlled web and network labs. The emphasis is on repeatable experiments, clear evaluation criteria, and responsible testing.',
    topics: ['LLM evaluation', 'Web security labs', 'Network testing', 'Reproducibility'],
    nodeIds: ['sandbox', 'llm-eval', 'web-lab', 'policy-acl'],
  },
  {
    id: 'ai-osint-privacy',
    code: 'LAB-03',
    title: 'AI-Assisted OSINT, Privacy and Law',
    status: 'Research in Progress',
    summary:
      'Studying how AI-assisted collection and correlation of public online information can affect privacy, and how existing legal frameworks address the risks of persistent monitoring and profiling.',
    topics: ['OSINT', 'Privacy', 'Responsible data use', 'Legal and ethical analysis'],
    nodeIds: ['osint-ingest', 'privacy-guard', 'legal-framework'],
  },
];
