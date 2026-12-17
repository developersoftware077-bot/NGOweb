export type PageRoute =
  | 'home'
  | 'about'
  | 'programs'
  | 'impact'
  | 'news'
  | 'get-involved'
  | 'contact';

export interface ProgramItem {
  id: string;
  title: string;
  shortTitle: string;
  iconName: 'BookOpen' | 'Users' | 'HeartPulse' | 'Leaf' | 'Sparkles';
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  objectives: string[];
  activities: string[];
  outcomes: string[];
  sampleReach: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: 'Education' | 'Community' | 'Healthcare' | 'Environment' | 'Events';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: string[];
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  context: string;
  iconName: 'Users' | 'MapPin' | 'BookOpen' | 'HeartPulse';
}

export interface LeadershipPlaceholder {
  id: string;
  initials: string;
  placeholderName: string;
  role: string;
  department: string;
  bio: string;
}
