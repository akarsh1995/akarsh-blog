export interface Project {
  id: string;
  title: string;
  repo: string;
  owner: string;
  tagline: string;
  description: string;
  url: string;
  tags: string[];
  featured: boolean;
  defaultStars: number;
}

export interface Utility {
  id: string;
  name: string;
  description: string;
  url: string;
  language: string;
  iconType: string;
}

export interface Experience {
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  type: string;
  summary: string;
}

export const profileData = {
  name: "Akarsh Jain",
  handle: "akarsh1995",
  title: "Software Engineer & Builder",
  location: "Bengaluru, India",
  avatarUrl: "https://github.com/akarsh1995.png",
  bio: [
    "Hi, I'm Akarsh. Together with my wife, we live in Bengaluru, India.",
    "I love to program, read about science and tech, and build tools that drastically improve developer productivity and daily quality of life.",
    "Beyond software, I design custom ergonomic split keyboards by laying out PCBs, sourcing electronic components, and 3D printing custom enclosures.",
    "I work remotely for DEFX, Singapore, in a high-performing distributed engineering team across the globe.",
  ],
  socials: {
    github: "https://github.com/akarsh1995",
    twitter: "https://x.com",
    keyboardConfig: "https://github.com/akarsh1995/zmk-config-corne-xiao-ble",
    email: "akarsh@zapkeyz.com",
  },
  experience: [
    {
      role: "Software Engineer",
      company: "DEFX",
      companyUrl: "https://app.defx.com/",
      location: "Singapore (Remote)",
      type: "Full-time",
      summary: "Working in a core distributed team of eight engineers building low-latency, scalable crypto and fintech infrastructure.",
    },
  ],
};

export const featuredProjects: Project[] = [
  {
    id: "leetcode-tui",
    title: "LeetCode Terminal UI",
    repo: "leetcode-tui",
    owner: "akarsh1995",
    tagline: "Minimalist, blazingly fast terminal user interface for LeetCode",
    description:
      "A lightweight terminal application with minimal memory footprint and instant startup to browse, solve, test, and submit LeetCode problems directly from the command line in Rust.",
    url: "https://github.com/akarsh1995/leetcode-tui",
    tags: ["Rust", "TUI", "CLI", "LeetCode", "Cross-Platform"],
    featured: true,
    defaultStars: 15,
  },
  {
    id: "leetcode-graphql",
    title: "LeetCode GraphQL API Collection",
    repo: "leetcode-graphql-queries",
    owner: "akarsh1995",
    tagline: "Comprehensive open collection of reverse-engineered LeetCode queries",
    description:
      "Extensive open-source repository containing ready-to-use GraphQL query definitions to fetch problems, contests, submissions, user profiles, and stats from LeetCode's backend.",
    url: "https://github.com/akarsh1995/leetcode-graphql-queries",
    tags: ["GraphQL", "API", "JSON", "Automation"],
    featured: true,
    defaultStars: 28,
  },
  {
    id: "hackintosh-opencore",
    title: "Hackintosh ASUS B460 Plus Build",
    repo: "ASUS-TUF-Gaming-B460-Plus-i5-10400-Opencore-Hackintosh-Build",
    owner: "akarsh1995",
    tagline: "Complete OpenCore EFI & setup guide for macOS on Intel i5-10400",
    description:
      "Step-by-step EFI configuration guide for macOS running natively on an ASUS TUF Gaming B460-Plus motherboard with full hardware acceleration, power management, and audio support.",
    url: "https://github.com/akarsh1995/ASUS-TUF-Gaming-B460-Plus-i5-10400-Opencore-Hackintosh-Build",
    tags: ["macOS", "OpenCore", "Hardware", "EFI", "Guide"],
    featured: true,
    defaultStars: 12,
  },
];

export const qolUtilities: Utility[] = [
  {
    id: "fish-pwstore",
    name: "fish-pwstore",
    description:
      "Zero-footprint terminal password manager for fish shell. Stores and fetches encrypted passwords directly into clipboard without leaving persistent plaintext cache.",
    url: "https://github.com/akarsh1995/fish-pwstore",
    language: "Fish Shell",
    iconType: "key",
  },
  {
    id: "fish-secretstore",
    name: "fish-secretstore",
    description:
      "Secure CLI secret manager for environment variables (API tokens, database credentials) that decrypts secrets dynamically in runtime memory without plain files in git.",
    url: "https://github.com/akarsh1995/fish-secretstore",
    language: "Fish Shell",
    iconType: "shield",
  },
  {
    id: "fish-filecrypt",
    name: "fish-filecrypt",
    description:
      "Simple symmetric encryption utility to safely backup confidential files and configuration dotfiles to version control and restore them securely with one command.",
    url: "https://github.com/akarsh1995/fish-filecrypt",
    language: "Fish Shell",
    iconType: "lock",
  },
];

export const hardwareInterests = [
  {
    title: "Custom Mechanical Split Keyboards",
    description: "Designing ergonomic split keyboard PCBs, custom layout firmware using ZMK / QMK, 3D printed cases, and wireless BLE controllers (Corne, Xiao BLE).",
    linkText: "View Corne Xiao BLE Config",
    url: "https://github.com/akarsh1995/zmk-config-corne-xiao-ble",
  },
];
