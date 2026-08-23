export type ExternalLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

export type Metric = {
  value: string;
  label: string;
  detail: string;
  tone: "blue" | "green" | "cyan" | "amber";
};

export type PipelineStatus = "completed" | "running" | "queued";

export type PipelineNode = {
  id: string;
  nodeName: string;
  title: string;
  status: PipelineStatus;
  dateRange: string;
  outcome: string;
  detail: string;
  checkpoints: string[];
  technologies: string[];
};

export type ExperienceEvidence = {
  organization: string;
  role: string;
  dates: string;
  impact: string;
  technologies: string[];
  outcomes: string[];
};

export type Skill = {
  name: string;
  iconUrl?: string;
  iconAlt?: string;
  invertIcon?: boolean;
  fallback?: string;
};

export type SkillGroup = {
  title: string;
  summary: string;
  skills: Skill[];
};

export type Project = {
  name: string;
  status: "Building" | "Deployed" | "Prototype";
  problem: string;
  solution: string;
  stack: string[];
  outcome: string;
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
  summary: string;
};

export type ArtifactDownload = {
  name: string;
  fileName: string;
  size: string;
  digest: string;
  description: string;
};

export const portfolio = {
  owner: "Muthu Ruban Thilagar",
  logo: "~/muthu_ruban",
  role: "Cloud Engineer | Azure, DevOps & Security",
  navItems: [
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  sections: {
    hero: {
      kicker: "Boot sequence initialized",
      statusTitle: "deployment-status.yml",
      statusSubtitle: "secure-cloud-platform",
    },
    mission: {
      kicker: "Mission Control",
      title: "Azure cloud engineering with measurable delivery impact.",
      copy:
        "Enterprise Azure delivery, infrastructure automation, DevOps and cloud security shaped through client work and postgraduate study.",
    },
    pipeline: {
      kicker: "Career Pipeline",
      title: "From computer science to Azure cloud and security engineering.",
      copy:
        "A career path across enterprise Azure delivery, cybersecurity study and building safety-focused technology products.",
    },
    experience: {
      kicker: "Professional Experience",
      title: "Azure cloud, integration and DevOps delivery.",
      copy:
        "Client-facing work across Azure infrastructure, CI/CD automation, secure configuration and enterprise integrations.",
    },
    skills: {
      kicker: "Technical Capabilities",
      title: "Cloud, DevOps, security and automation.",
      copy:
        "A practical technical foundation for secure cloud environments, automated delivery, integrations and infrastructure engineering.",
    },
    projects: {
      kicker: "Selected Projects",
      title: "Projects across safety, privacy and secure infrastructure.",
      copy:
        "Projects that apply engineering and security thinking to practical product, research and infrastructure challenges.",
    },
    certifications: {
      kicker: "Certifications",
      title: "Security credentials.",
      copy:
        "Credentials that reinforce secure architecture, vulnerability awareness, and ethical hacking fundamentals.",
    },
    contact: {
      kicker: "Final Deploy",
      title: "Ready to collaborate?",
      copy:
        "Open to Azure cloud, DevOps, platform engineering and cloud security opportunities across the UK.",
    },
  },
  positioning:
    "Cloud Engineer focused on Azure, infrastructure automation, DevOps delivery and cloud security.",
  headline:
    "I build and automate secure Azure cloud infrastructure.",
  summary:
    "Cloud Engineer with 1.5+ years of professional experience across Azure, DevOps, Infrastructure as Code, enterprise integration and secure cloud delivery.",
  location: "Guildford, UK",
  email: "muthurubanthilagar@gmail.com",
  resumeFile: "muthuruban_resume.pdf",
  artifacts: [
    {
      name: "muthu-ruban-resume.pdf",
      fileName: "muthuruban_resume.pdf",
      size: "270.7 KB",
      digest: "sha256: f707075fbb16afd4db73d2617b4ef1171d02a0e63638890ccccba8b33237e65c",
      description: "Current resume",
    },
  ] satisfies ArtifactDownload[],
  socialLinks: {
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/muthu-ruban/",
      ariaLabel: "Open Muthu Ruban Thilagar on LinkedIn",
    },
    github: {
      label: "GitHub",
      href: "https://github.com/muthuruban",
      ariaLabel: "Open Muthu Ruban Thilagar on GitHub",
    },
  } satisfies Record<string, ExternalLink>,
  metrics: [
    {
      value: "1.5+",
      label: "years professional experience",
      detail: "Enterprise delivery across Azure cloud, DevOps and infrastructure automation.",
      tone: "green",
    },
    {
      value: "60%",
      label: "faster ADF deployment",
      detail: "GitHub Actions CI/CD automation for Azure Data Factory using GitHub Secrets.",
      tone: "blue",
    },
    {
      value: "50%",
      label: "faster infrastructure setup",
      detail: "Repeatable Azure infrastructure delivery using ARM Templates and deployment controls.",
      tone: "cyan",
    },
    {
      value: "£700",
      label: "SafePlay funding",
      detail: "Winner of the University of Surrey Student Enterprise Ignite 2026 programme.",
      tone: "amber",
    },
    {
      value: "15 Sep",
      label: "MSc completion",
      detail: "MSc Cyber Security, University of Surrey, completing in September 2026.",
      tone: "green",
    },
  ] satisfies Metric[],
  pipelineNodes: [
    {
      id: "build_foundation",
      nodeName: "build_foundation",
      title: "B.E. Computer Science",
      status: "completed",
      dateRange: "2020-2024",
      outcome: "Built a software engineering foundation in algorithms, development and problem solving.",
      detail:
        "Completed B.E. Computer Science and Engineering at Velammal Institute of Technology before moving into enterprise cloud consulting.",
      checkpoints: [
        "Computer science fundamentals",
        "Software development practice",
        "Problem solving and delivery discipline",
      ],
      technologies: ["Java", "C", "Python", "Data Structures"],
    },
    {
      id: "cloud_delivery",
      nodeName: "cloud_delivery",
      title: "Fusion Practices",
      status: "completed",
      dateRange: "Mar 2024-Sep 2025",
      outcome: "Delivered Azure cloud, integration and DevOps work for enterprise clients.",
      detail:
        "Worked as a Cloud Technical Consultant, supporting Azure infrastructure, CI/CD, Infrastructure as Code and enterprise integration delivery.",
      checkpoints: [
        "Azure cloud delivery",
        "Infrastructure automation",
        "Client-facing consulting",
      ],
      technologies: ["Azure", "ADF", "Terraform", "Azure DevOps", "Oracle Fusion"],
    },
    {
      id: "azure_devops",
      nodeName: "azure_devops",
      title: "Imperial College London",
      status: "completed",
      dateRange: "Client engagement, 2024-2025",
      outcome: "Reduced Azure Data Factory deployment time by 60%.",
      detail:
        "Automated GitHub Actions CI/CD pipelines for Azure Data Factory using GitHub Secrets and developed integration workflows connecting Azure services with third-party applications.",
      checkpoints: [
        "GitHub Actions pipeline automation",
        "Terraform infrastructure automation",
        "ADF integration workflows",
      ],
      technologies: ["GitHub Actions", "Azure Data Factory", "Terraform", "REST APIs"],
    },
    {
      id: "infrastructure_security",
      nodeName: "infrastructure_security",
      title: "Institute of Cancer Research",
      status: "completed",
      dateRange: "Client engagement, 2025",
      outcome: "Reduced infrastructure setup time by 50%.",
      detail:
        "Contributed to Azure infrastructure delivery using ARM Templates, Azure DevOps release controls, VNets, subnets and secure cloud configuration.",
      checkpoints: [
        "ARM Template deployment",
        "Network segmentation",
        "Controlled release workflows",
      ],
      technologies: ["ARM Templates", "VNets", "Subnets", "Azure DevOps"],
    },
    {
      id: "cybersecurity_msc",
      nodeName: "cybersecurity_msc",
      title: "University of Surrey",
      status: "running",
      dateRange: "Sep 2025-Sep 2026",
      outcome: "Completing MSc Cyber Security by 15 September 2026.",
      detail:
        "Postgraduate study covering cloud security, secure systems, network security, cyber risk and security architecture.",
      checkpoints: [
        "Cloud security",
        "Secure systems",
        "Risk and security architecture",
      ],
      technologies: ["Cloud Security", "Network Security", "Risk Management"],
    },
    {
      id: "safeplay",
      nodeName: "safeplay",
      title: "SafePlay",
      status: "running",
      dateRange: "Current project",
      outcome: "Winner of Student Enterprise Ignite 2026 with £700 in development funding.",
      detail:
        "Building a child online safety platform for digital gaming, focused on making age and guardian safety requirements easier to apply consistently across supported games.",
      checkpoints: [
        "Child online safety",
        "Age and guardian permissions",
        "Developer-friendly game integration",
      ],
      technologies: ["Unity", "C#", "SDK", "Age Assurance", "Child Safety"],
    },
    {
      id: "next_release",
      nodeName: "next_release",
      title: "Cloud / Platform / Security role",
      status: "queued",
      dateRange: "Next",
      outcome: "Targeting roles where Azure cloud engineering, automation and security meet.",
      detail:
        "Seeking UK opportunities across Azure cloud engineering, platform engineering, DevOps and cloud security.",
      checkpoints: [
        "Azure cloud engineering",
        "Platform and DevOps",
        "Cloud security",
      ],
      technologies: ["Azure", "Terraform", "CI/CD", "Cloud Security"],
    },
  ] satisfies PipelineNode[],
  experience: [
    {
      organization: "Fusion Practices",
      role: "Cloud Technical Consultant",
      dates: "Mar 2024-Sep 2025",
      impact:
        "Delivered Azure cloud infrastructure, integration workflows and DevOps automation across enterprise client engagements.",
      technologies: ["Azure", "ADF", "Terraform", "Azure DevOps", "Oracle Fusion", "REST APIs"],
      outcomes: [
        "Designed Terraform-based infrastructure automation for repeatable Azure environments.",
        "Developed Azure Data Factory integration workflows connecting Azure services with third-party applications.",
        "Applied secure configuration across identity, networking and infrastructure delivery.",
      ],
    },
    {
      organization: "Imperial College London",
      role: "Azure Developer",
      dates: "Fusion Practices client engagement, 2024-2025",
      impact:
        "Automated Azure Data Factory delivery and reduced deployment time by 60%.",
      technologies: ["GitHub Actions", "GitHub Secrets", "ADF", "Azure", "Terraform"],
      outcomes: [
        "Automated CI/CD pipelines for Azure Data Factory using GitHub Actions.",
        "Designed Terraform-based infrastructure automation to support scalable cloud environments.",
        "Developed ADF middleware workflows for Azure and third-party application integration.",
      ],
    },
    {
      organization: "Institute of Cancer Research",
      role: "Azure Infrastructure Engineer",
      dates: "Fusion Practices client engagement, 2025",
      impact:
        "Contributed to secure Azure infrastructure delivery and reduced environment setup time by 50%.",
      technologies: ["ARM Templates", "Azure DevOps", "VNets", "Subnets", "IAM"],
      outcomes: [
        "Developed ARM Templates for repeatable infrastructure deployment.",
        "Managed Azure DevOps approvals, checks and library groups for controlled releases.",
        "Designed VNet and subnet structures to support secure service connectivity and segmentation.",
      ],
    },
  ] satisfies ExperienceEvidence[],
  skillGroups: [
    {
      title: "Cloud Platforms",
      summary: "Provider experience across enterprise cloud environments.",
      skills: [
        {
          name: "Azure",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
          iconAlt: "Azure logo",
          fallback: "AZ",
        },
        {
          name: "AWS",
          fallback: "AWS",
        },
        {
          name: "Oracle Cloud",
          fallback: "ORCL",
        },
      ],
    },
    {
      title: "Azure Engineering",
      summary: "Azure data, network, eventing, and serverless delivery.",
      skills: [
        { name: "Azure Data Factory", fallback: "ADF" },
        {
          name: "Azure Functions",
          fallback: "FUNC",
        },
        { name: "Event Hubs", fallback: "EH" },
        { name: "VNets", fallback: "VNet" },
        { name: "Subnets", fallback: "Subnet" },
      ],
    },
    {
      title: "Infrastructure as Code",
      summary: "Repeatable cloud delivery and environment provisioning.",
      skills: [
        {
          name: "Terraform",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
          iconAlt: "Terraform logo",
          fallback: "TF",
        },
        { name: "ARM Templates", fallback: "ARM" },
        {
          name: "CloudFormation",
          fallback: "CFN",
        },
      ],
    },
    {
      title: "DevOps",
      summary: "Build, release, and operations automation.",
      skills: [
        {
          name: "GitHub Actions",
          iconUrl: "https://cdn.simpleicons.org/githubactions/2088FF",
          iconAlt: "GitHub Actions logo",
          fallback: "GHA",
        },
        {
          name: "GitLab CI",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg",
          iconAlt: "GitLab logo",
          fallback: "GL",
        },
        {
          name: "Azure DevOps",
          fallback: "ADO",
        },
        {
          name: "Docker",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
          iconAlt: "Docker logo",
          fallback: "Docker",
        },
        {
          name: "Kubernetes",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
          iconAlt: "Kubernetes logo",
          fallback: "K8s",
        },
        { name: "CI/CD", fallback: "CI" },
      ],
    },
    {
      title: "Programming",
      summary: "Implementation languages for cloud automation, services, and interfaces.",
      skills: [
        {
          name: "Python",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
          iconAlt: "Python logo",
          fallback: "PY",
        },
        {
          name: "Java",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
          iconAlt: "Java logo",
          fallback: "Java",
        },
        {
          name: "C",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
          iconAlt: "C logo",
          fallback: "C",
        },
        {
          name: "JavaScript",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
          iconAlt: "JavaScript logo",
          fallback: "JS",
        },
        {
          name: "Bash",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
          iconAlt: "Bash logo",
          invertIcon: true,
          fallback: "Bash",
        },
        {
          name: "YAML",
          fallback: "YAML",
        },
        {
          name: "HTML",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
          iconAlt: "HTML5 logo",
          fallback: "HTML",
        },
        {
          name: "CSS",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
          iconAlt: "CSS3 logo",
          fallback: "CSS",
        },
      ],
    },
    {
      title: "Frameworks",
      summary: "Backend and API frameworks for practical product delivery.",
      skills: [
        {
          name: "FastAPI",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
          iconAlt: "FastAPI logo",
          fallback: "FAST",
        },
        {
          name: "Django",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
          iconAlt: "Django logo",
          invertIcon: true,
          fallback: "DJ",
        },
        {
          name: "Spring Boot",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
          iconAlt: "Spring logo",
          fallback: "SB",
        },
      ],
    },
    {
      title: "Integration & Databases",
      summary: "Enterprise integration, reporting, and data-layer delivery.",
      skills: [
        { name: "REST APIs", fallback: "API" },
        {
          name: "Oracle Integration Cloud",
          fallback: "OIC",
        },
        {
          name: "Oracle Fusion APIs",
          fallback: "Fusion",
        },
        {
          name: "Oracle VBCS",
          fallback: "VBCS",
        },
        {
          name: "Oracle SQL",
          fallback: "SQL",
        },
        { name: "BI Publisher", fallback: "BI" },
      ],
    },
    {
      title: "Security",
      summary: "Security-aware infrastructure, access, and network delivery.",
      skills: [
        { name: "IAM", fallback: "IAM" },
        { name: "VPN", fallback: "VPN" },
        { name: "Network Security", fallback: "NET" },
        { name: "Secure Configuration", fallback: "CFG" },
        { name: "Cloud Security", fallback: "SEC" },
        { name: "Infrastructure Security", fallback: "INFSEC" },
      ],
    },
    {
      title: "Tools",
      summary: "Day-to-day collaboration and engineering workflow.",
      skills: [
        {
          name: "Git",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
          iconAlt: "Git logo",
          fallback: "Git",
        },
        {
          name: "Jira",
          iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
          iconAlt: "Jira logo",
          fallback: "Jira",
        },
        { name: "Agile", fallback: "AG" },
        { name: "Automation", fallback: "AUTO" },
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      name: "SafePlay",
      status: "Building",
      problem:
        "Games often handle child safety, age checks and guardian consent separately, creating inconsistent experiences for families and developers.",
      solution:
        "A common child-safety layer for digital games that uses age and guardian permissions to support safer, age-appropriate experiences across supported titles.",
      stack: ["Unity", "C#", "SDK", "Age Assurance", "Child Online Safety"],
      outcome:
        "Winner of the University of Surrey Student Enterprise Ignite 2026 programme, securing £700 in funding to support development.",
    },
    {
      name: "LLM Security Gateway",
      status: "Prototype",
      problem:
        "AI applications can expose sensitive data or grant tools more access than a task actually requires.",
      solution:
        "MSc research exploring a privacy and security gateway for governing LLM application access to tools, data and external services.",
      stack: ["Cybersecurity", "LLM", "Access Governance", "Privacy", "Secure Design"],
      outcome:
        "Applies security architecture and least-privilege thinking to the growing use of agentic AI and connected tools.",
    },
    {
      name: "FPL VPN",
      status: "Deployed",
      problem:
        "Fusion Practices needed a cost-effective in-house VPN with better visibility into usage and endpoint security readiness.",
      solution:
        "Built an internal VPN application with a PyQt5 interface, reporting, user monitoring and vulnerability remediation workflows.",
      stack: ["Python", "PyQt5", "VPN", "Security", "Reporting"],
      outcome:
        "Reduced third-party dependency while improving secure connectivity, visibility and audit readiness.",
    },
    {
      name: "Nova AI",
      status: "Prototype",
      problem:
        "AI assistants often trade privacy and user control for convenience when automating personal workflows.",
      solution:
        "A privacy-first self-hosted assistant concept with task orchestration, API connectors, context management and security-by-design controls.",
      stack: ["Python", "FastAPI", "LLM", "Self-hosted", "Privacy"],
      outcome:
        "Explores how personal AI automation can remain user-controlled, inspectable and privacy-conscious.",
    },
  ] satisfies Project[],
  certifications: [
    {
      name: "IBM Architectural Thinking for Security",
      issuer: "IBM",
      year: "2026",
      summary:
        "Security architecture, secure system design, risk-aware decision making, and security-by-design principles.",
    },
    {
      name: "EC-Council Ethical Hacking Essentials",
      issuer: "EC-Council",
      year: "2024",
      summary:
        "Ethical hacking fundamentals, vulnerability assessment, threat awareness, and security testing concepts.",
    },
  ] satisfies Certification[],
} as const;
