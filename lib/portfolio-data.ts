import type { StaticImageData } from 'next/image';

import ppcManagementImg from '@/src/assets/images/project_ppc_management_1796214076298.jpg';
import sponsoredProductsImg from '@/src/assets/images/project_sponsored_products_1796214078264.jpg';
import keywordResearchImg from '@/src/assets/images/project_keyword_research_1796214077403.jpg';
import performanceAnalysisImg from '@/src/assets/images/project_performance_analysis_1796214078236.jpg';
import hrOperationsImg from '@/src/assets/images/project_hr_operations_1796214078311.jpg';
import recruitmentOnboardingImg from '@/src/assets/images/project_recruitment_onboarding_1796214079138.jpg';

export const PROFILE_MEDIA = {
  portraitSrc: '/assets/aistudio/image_6e5ab63b.png',
  originalCvImageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_4.45.36_PM_0b350259.jpeg',
  downloadableCvPdf: '/Muzamil_Mudassar_CV.pdf',
};

export const PERSONAL_INFO = {
  name: 'Muzamil Mudassar',
  qualification: 'Intermediate',
  nationality: 'Pakistani',
  location: 'Pakistan',
  phone: '03394923611',
  phoneHref: 'tel:+923394923611',
  email: 'muzmailmalik19@gmail.com',
  emailHref: 'mailto:muzmailmalik19@gmail.com',
  reference: 'Available upon request.',
  tagline: 'Building Better Results Through Strategy, Management & Innovation.',
};

export const HERO_TITLES = [
  'Amazon Campaign Manager',
  'HR Executive',
  'E-commerce Professional',
];

export const HERO_FLOATING_TAGS = [
  { label: 'Amazon Campaign Management', sub: 'PPC Strategy' },
  { label: '2 Years Experience', sub: 'Amazon & HR' },
  { label: 'HR Operations', sub: 'People & Admin' },
  { label: 'PPC Advertising', sub: 'Sponsored Ads' },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export type SkillCategory =
  | 'All'
  | 'Amazon & E-Commerce'
  | 'HR & Operations'
  | 'Design & Productivity';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  focus: string;
  iconName:
    | 'TrendingUp'
    | 'Target'
    | 'Search'
    | 'SlidersHorizontal'
    | 'Image'
    | 'Palette'
    | 'Building2'
    | 'UserPlus'
    | 'Users'
    | 'MessageSquare'
    | 'FileSpreadsheet'
    | 'Lightbulb'
    | 'Clock'
    | 'Award';
}

export const SKILLS: SkillItem[] = [
  {
    name: 'Amazon Campaign Management',
    category: 'Amazon & E-Commerce',
    focus: 'End-to-end ad account structuring and campaign scaling',
    iconName: 'TrendingUp',
  },
  {
    name: 'PPC & Sponsored Ads (Amazon)',
    category: 'Amazon & E-Commerce',
    focus: 'Sponsored Products, Sponsored Brands, and Sponsored Display',
    iconName: 'Target',
  },
  {
    name: 'Keyword Research',
    category: 'Amazon & E-Commerce',
    focus: 'High-intent search term discovery and negative keyword pruning',
    iconName: 'Search',
  },
  {
    name: 'Campaign Optimisation',
    category: 'Amazon & E-Commerce',
    focus: 'Bid management, budget allocation, ACOS, ROAS, and CTR monitoring',
    iconName: 'SlidersHorizontal',
  },
  {
    name: 'Adobe Photoshop',
    category: 'Design & Productivity',
    focus: 'Product visual enhancements and e-commerce creative assets',
    iconName: 'Image',
  },
  {
    name: 'Canva',
    category: 'Design & Productivity',
    focus: 'Clean brand visuals, presentations, and campaign creatives',
    iconName: 'Palette',
  },
  {
    name: 'HR Operations & Administration',
    category: 'HR & Operations',
    focus: 'Attendance, leave documentation, payroll support, and records',
    iconName: 'Building2',
  },
  {
    name: 'Recruitment & Onboarding',
    category: 'HR & Operations',
    focus: 'Hiring coordination, candidate tracking, and new-hire integration',
    iconName: 'UserPlus',
  },
  {
    name: 'Team Coordination',
    category: 'HR & Operations',
    focus: 'Cross-functional alignment across listing, content, and leadership',
    iconName: 'Users',
  },
  {
    name: 'Communication & Interpersonal Skills',
    category: 'HR & Operations',
    focus: 'Clear stakeholder updates and employee relations support',
    iconName: 'MessageSquare',
  },
  {
    name: 'MS Office (Excel, Word, PowerPoint)',
    category: 'Design & Productivity',
    focus: 'Campaign reporting spreadsheets, HR logs, and executive decks',
    iconName: 'FileSpreadsheet',
  },
  {
    name: 'Problem Solving',
    category: 'Design & Productivity',
    focus: 'Diagnosing campaign inefficiencies and operational bottlenecks',
    iconName: 'Lightbulb',
  },
  {
    name: 'Time Management',
    category: 'Design & Productivity',
    focus: 'Balancing multi-campaign workflows and daily HR deliverables',
    iconName: 'Clock',
  },
  {
    name: 'People Management',
    category: 'HR & Operations',
    focus: 'Supporting staff needs and fostering structured team accountability',
    iconName: 'Award',
  },
];

export interface ExperienceItem {
  index: string;
  position: string;
  duration: string;
  domain: string;
  responsibilities: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    position: 'Amazon Campaign Manager',
    duration: '2 Years',
    domain: 'E-Commerce Advertising & Growth',
    responsibilities: [
      'Managed and optimised Amazon PPC campaigns.',
      'Worked with Sponsored Products, Sponsored Brands, and Sponsored Display.',
      'Conducted keyword research and bid management.',
      'Optimised advertising budgets.',
      'Monitored ACOS, ROAS, and CTR.',
      'Improved campaign performance and profitability.',
      'Coordinated with listing and content teams.',
    ],
  },
  {
    index: '02',
    position: 'HR Department (HR Executive)',
    duration: '2 Years',
    domain: 'Human Resources & Administration',
    responsibilities: [
      'Assisted in recruitment and onboarding.',
      'Maintained employee records.',
      'Managed attendance and leave documentation.',
      'Supported payroll and general HR operations.',
      'Coordinated with management.',
      'Assisted employees with HR-related matters.',
    ],
  },
];

export type ProjectFilter = 'All' | 'Amazon Advertising' | 'HR Operations';

export interface PortfolioCategory {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectFilter, 'All'>;
  shortDescription: string;
  detailedScope: string;
  keyFocusAreas: string[];
  image: StaticImageData;
  imageAlt: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: 'amazon-ppc-campaign-management',
    index: '01',
    title: 'Amazon PPC Campaign Management',
    category: 'Amazon Advertising',
    shortDescription:
      'Structured campaign architecture, daily bid calibration, and disciplined budget management across Amazon ad accounts.',
    detailedScope:
      'Focused on building clear, scalable Amazon PPC campaign structures that separate discovery from high-converting exact-match targets while protecting daily budgets.',
    keyFocusAreas: [
      'Campaign segmentation & match-type structure',
      'Disciplined bid adjustments & budget pacing',
      'Ongoing profitability & spend efficiency monitoring',
    ],
    image: ppcManagementImg,
    imageAlt: 'Isometric dark purple visualization of Amazon PPC campaign node structure',
  },
  {
    id: 'amazon-sponsored-products',
    index: '02',
    title: 'Amazon Sponsored Products Advertising',
    category: 'Amazon Advertising',
    shortDescription:
      'Full-funnel advertising workflows spanning Sponsored Products, Sponsored Brands, and Sponsored Display placements.',
    detailedScope:
      'Coordinating product visibility across search results and product detail pages while aligning ad creatives with listing and content teams.',
    keyFocusAreas: [
      'Sponsored Products, Brands & Display execution',
      'Product targeting & defensive ASIN placements',
      'Listing & content team alignment before traffic push',
    ],
    image: sponsoredProductsImg,
    imageAlt: 'Minimalist dark retail pedestals under soft violet studio lighting',
  },
  {
    id: 'amazon-keyword-research',
    index: '03',
    title: 'Amazon Keyword Research & Optimisation',
    category: 'Amazon Advertising',
    shortDescription:
      'Deep search term analysis, relevant keyword discovery, and negative keyword refinement to reduce wasted ad spend.',
    detailedScope:
      'Identifying high-intent buyer search terms, isolating converting queries into dedicated campaigns, and filtering irrelevant clicks through negative targeting.',
    keyFocusAreas: [
      'Search term harvesting & relevance mapping',
      'Negative keyword hygiene to prevent budget leakage',
      'Continuous bid tuning by keyword conversion intent',
    ],
    image: keywordResearchImg,
    imageAlt: 'Geometric smoked glass lattice with glowing violet optical fibers',
  },
  {
    id: 'amazon-performance-analysis',
    index: '04',
    title: 'Amazon Campaign Performance Analysis',
    category: 'Amazon Advertising',
    shortDescription:
      'Systematic tracking of ACOS, ROAS, and CTR to guide data-backed budget decisions and campaign profitability.',
    detailedScope:
      'Evaluating core advertising indicators in Excel and campaign consoles to spot underperforming segments early and reallocate spend toward profitable campaigns.',
    keyFocusAreas: [
      'ACOS, ROAS & CTR performance monitoring',
      'Structured spreadsheet reporting via MS Excel',
      'Iterative optimization for sustainable profitability',
    ],
    image: performanceAnalysisImg,
    imageAlt: 'Ascending frosted dark glass layers with lavender rim lighting',
  },
  {
    id: 'hr-administration-employee-management',
    index: '05',
    title: 'HR Administration & Employee Management',
    category: 'HR Operations',
    shortDescription:
      'Accurate employee record-keeping, attendance and leave tracking, payroll support, and day-to-day HR administration.',
    detailedScope:
      'Maintaining organized HR documentation and supporting day-to-day workforce operations in close coordination with management.',
    keyFocusAreas: [
      'Employee records & HR documentation upkeep',
      'Attendance, leave logs & payroll support',
      'Direct employee assistance & management coordination',
    ],
    image: hrOperationsImg,
    imageAlt: 'Synchronized obsidian geometric rings in calm violet lighting',
  },
  {
    id: 'recruitment-onboarding-support',
    index: '06',
    title: 'Recruitment and Onboarding Support',
    category: 'HR Operations',
    shortDescription:
      'Coordinated candidate screening support, documentation readiness, and structured onboarding assistance for new team members.',
    detailedScope:
      'Supporting hiring managers throughout recruitment cycles and ensuring smooth documentation and orientation workflows for incoming staff.',
    keyFocusAreas: [
      'Recruitment scheduling & candidate coordination',
      'Onboarding documentation & file preparation',
      'Cross-team communication for smooth integration',
    ],
    image: recruitmentOnboardingImg,
    imageAlt: 'Interlocking frosted glass arches with a luminous violet pathway',
  },
];

export const PERSONAL_STRENGTHS = [
  'Analytical & Result-Orientated',
  'Strong Organisational Skills',
  'Attention to Detail',
  'Eager to Learn & Adapt',
  'Able to Work Under Pressure',
  'Goal Orientated',
  'People Management Skills',
];

export const EDUCATION = {
  title: 'Intermediate – Completed',
  qualification: 'Intermediate',
  status: 'Completed',
};
