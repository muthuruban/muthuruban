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

export const portfolio = {
  owner: "Muthu Ruban Thilagar",
  logo: "~/muthu_ruban",
  role: "Cloud & Software Engineer",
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
      title: "Cloud automation with measurable delivery impact.",
      copy:
        "Azure, DevOps, infrastructure automation, and cybersecurity focus shaped through enterprise client delivery and postgraduate study.",
    },
    pipeline: {
      kicker: "Career Pipeline",
      title: "From computer science foundation to secure cloud engineering.",
      copy:
        "A career path across enterprise Azure delivery, cybersecurity study, and product engineering for safety-focused platforms.",
    },
    experience: {
      kicker: "Professional Experience",
      title: "Enterprise cloud and DevOps delivery.",
      copy:
        "Client-facing work across Azure infrastructure, CI/CD automation, secure configuration, and integration platforms.",
    },
    skills: {
      kicker: "Technical Capabilities",
      title: "Cloud, DevOps, security, and software engineering.",
      copy:
        "A focused technical foundation for building secure cloud environments, automated delivery workflows, integrations, and scalable services.",
    },
    projects: {
      kicker: "Selected Projects",
      title: "Practical platforms for safety, privacy, and secure access.",
      copy:
        "Projects that apply software engineering, automation, and security thinking to real operational and product challenges.",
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
        "Open to cloud, DevOps, platform engineering, and cybersecurity-aware software roles.",
    },
  },
  positioning:
    "Cloud & Software Engineer focused on secure automation, scalable cloud infrastructure, DevOps delivery, and cybersecurity-aware platforms.",
  headline:
    "I build secure cloud automation, scalable infrastructure, and developer-grade platforms.",
  summary:
    "Cloud & Software Engineer with hands-on experience across Azure, DevOps, Infrastructure as Code, API integration, and cybersecurity-focused delivery.",
  location: "Guildford, UK",
  email: "muthurubanthilagar@gmail.com",
  resumeFile: "muthuruban_resume.pdf",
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
      value: "2+",
      label: "years experience",
      detail: "Combined professional delivery across cloud, DevOps, and software engineering.",
      tone: "green",
    },
    {
      value: "40%",
      label: "faster ADF deployment",
      detail: "GitHub Actions CI/CD automation for Azure Data Factory with GitHub Secrets.",
      tone: "blue",
    },
    {
      value: "50%",
      label: "faster infrastructure setup",
      detail: "Repeatable Azure infrastructure delivery with ARM Templates and DevOps controls.",
      tone: "cyan",
    },
    {
      value: "3",
      label: "flagship projects",
      detail: "SafePlay SDK, FPL VPN, and Nova AI shaped around safety, privacy, and automation.",
      tone: "amber",
    },
    {
      value: "MSc",
      label: "Cybersecurity",
      detail: "University of Surrey, 2025-2026.",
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
      outcome: "Built a software engineering base in algorithms, systems, and applied development.",
      detail:
        "Completed B.E. Computer Science and Engineering at Velammal Institute of Technology, establishing the core engineering foundation behind later cloud and automation work.",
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
      outcome: "Delivered enterprise cloud integration and automation across Azure and Oracle systems.",
      detail:
        "Worked as Cloud Technical Consultant, translating client requirements into secure Azure delivery, CI/CD workflows, and integration pipelines.",
      checkpoints: [
        "Azure integration delivery",
        "Infrastructure automation",
        "Client-facing DevOps execution",
      ],
      technologies: ["Azure", "ADF", "Terraform", "Azure DevOps", "Oracle Fusion"],
    },
    {
      id: "azure_devops",
      nodeName: "azure_devops",
      title: "Imperial College London",
      status: "completed",
      dateRange: "2024-2025",
      outcome: "Reduced Azure Data Factory deployment time by 40%.",
      detail:
        "Automated GitHub Actions CI/CD pipelines for Azure Data Factory using GitHub Secrets, while building ADF workflows that integrated Azure services with enterprise applications.",
      checkpoints: [
        "GitHub Actions pipeline automation",
        "GitHub Secrets configuration",
        "ADF middleware workflows",
      ],
      technologies: ["GitHub Actions", "Azure Data Factory", "Terraform", "REST APIs"],
    },
    {
      id: "infrastructure_security",
      nodeName: "infrastructure_security",
      title: "Institute of Cancer Research",
      status: "completed",
      dateRange: "2025",
      outcome: "Reduced infrastructure setup time by 50%.",
      detail:
        "Led Azure infrastructure delivery using ARM Templates, Azure DevOps approvals, checks, library groups, VNets, subnets, and secure cloud configuration.",
      checkpoints: [
        "ARM Template deployment",
        "Network segmentation",
        "Secure approvals and release controls",
      ],
      technologies: ["ARM Templates", "VNets", "Subnets", "Azure DevOps", "Unit4"],
    },
    {
      id: "cybersecurity_msc",
      nodeName: "cybersecurity_msc",
      title: "University of Surrey",
      status: "running",
      dateRange: "2025-2026",
      outcome: "MSc Cybersecurity in progress at Guildford.",
      detail:
        "Deepening secure systems, cloud security, risk management, and cybersecurity architecture knowledge through postgraduate study.",
      checkpoints: [
        "Cloud security focus",
        "Network security study",
        "Security architecture thinking",
      ],
      technologies: ["Cloud Security", "Network Security", "Risk Management"],
    },
    {
      id: "product_engineering",
      nodeName: "product_engineering",
      title: "KalyTrex",
      status: "running",
      dateRange: "Nov 2025-Present",
      outcome: "Building software for digital safety and user protection platforms.",
      detail:
        "Working as Software Developer, contributing to product functionality, safer UX, and delivery workflows for interactive platform safety.",
      checkpoints: [
        "Product engineering",
        "Safety-focused platform delivery",
        "CI/CD and team coordination",
      ],
      technologies: ["React", "APIs", "CI/CD", "Secure UX"],
    },
    {
      id: "next_release",
      nodeName: "next_release",
      title: "Cloud Security / DevSecOps role",
      status: "queued",
      dateRange: "Next release",
      outcome: "Targeting roles where cloud automation, platform engineering, and security meet.",
      detail:
        "Positioned for Cloud Security, DevSecOps, Cloud Platform Engineering, or secure automation roles with measurable delivery impact.",
      checkpoints: [
        "Secure automation",
        "Platform reliability",
        "Infrastructure security",
      ],
      technologies: ["DevSecOps", "Azure", "Terraform", "Security Automation"],
    },
  ] satisfies PipelineNode[],
  experience: [
    {
      organization: "Fusion Practices",
      role: "Cloud Technical Consultant",
      dates: "Mar 2024-Sep 2025",
      impact:
        "Delivered secure cloud infrastructure, integration workflows, and DevOps automation for enterprise client environments.",
      technologies: ["Azure", "ADF", "Terraform", "Azure DevOps", "Oracle Fusion", "REST APIs"],
      outcomes: [
        "Built Terraform-based infrastructure automation for scalable Azure environments.",
        "Created ADF workflows integrating Azure services, Oracle Fusion, and Unit4/Agresso.",
        "Delivered secure configuration practices across VNets, subnets, IAM, and deployment controls.",
      ],
    },
    {
      organization: "Imperial College London",
      role: "Azure Integration & DevOps Developer",
      dates: "Client engagement, 2024-2025",
      impact:
        "Improved deployment reliability and reduced Azure Data Factory deployment time by 40%.",
      technologies: ["GitHub Actions", "GitHub Secrets", "ADF", "Azure", "Terraform"],
      outcomes: [
        "Automated CI/CD pipelines for Azure Data Factory using GitHub Actions.",
        "Used GitHub Secrets to protect deployment credentials and environment configuration.",
        "Built integration workflows that reduced manual handoffs and improved interoperability.",
      ],
    },
    {
      organization: "Institute of Cancer Research",
      role: "Lead Azure Infrastructure & DevOps Engineer",
      dates: "Client engagement, 2025",
      impact:
        "Reduced infrastructure setup time by 50% through repeatable Azure infrastructure delivery.",
      technologies: ["ARM Templates", "Azure DevOps", "VNets", "Subnets", "Library Groups"],
      outcomes: [
        "Led Azure infrastructure delivery using ARM Templates and Azure DevOps.",
        "Implemented approvals, checks, and library groups for controlled releases.",
        "Designed VNet and subnet structures for safer cloud segmentation.",
      ],
    },
    {
      organization: "KalyTrex",
      role: "Software Developer",
      dates: "Nov 2025-Present",
      impact:
        "Building product features and delivery workflows for digital safety and user protection platforms.",
      technologies: ["React", "APIs", "CI/CD", "Product Engineering", "Security-aware UX"],
      outcomes: [
        "Developing safety-oriented platform functionality for interactive environments.",
        "Supporting build, test, and deployment workflows.",
        "Coordinating delivery priorities across product and engineering needs.",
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
      name: "SafePlay SDK",
      status: "Building",
      problem:
        "Online gaming platforms need stronger child-safety controls without making developer adoption heavy.",
      solution:
        "An SDK and monitoring app concept with age verification, behavior monitoring, parental dashboards, and policy-based safety signals.",
      stack: ["Python", "FastAPI", "React", "Safety tooling", "APIs"],
      outcome:
        "Creates a developer-friendly path for safer gaming experiences and future AI-driven safety recommendations.",
    },
    {
      name: "FPL VPN",
      status: "Deployed",
      problem:
        "The team needed a cost-effective in-house VPN with clearer visibility into usage and endpoint readiness.",
      solution:
        "Built a PyQt5 GUI, user monitoring, reporting, and vulnerability remediation flow for internal VPN operations.",
      stack: ["Python", "PyQt5", "VPN", "Security", "Reporting"],
      outcome:
        "Improved audit compliance readiness and reduced reliance on external tooling for routine VPN operations.",
    },
    {
      name: "Nova AI",
      status: "Prototype",
      problem:
        "AI assistants often lack privacy-first deployment controls and reliable task orchestration for personal workflows.",
      solution:
        "A self-hosted assistant platform with task orchestration, API connectors, context management, and security-by-design controls.",
      stack: ["Python", "FastAPI", "LLM", "Self-hosted", "Privacy"],
      outcome:
        "Frames AI automation as a controlled, inspectable platform rather than a black-box assistant.",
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
