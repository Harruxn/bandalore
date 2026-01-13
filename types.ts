export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  featured: boolean;
  hasDemo: boolean;
  hasSource: boolean;
  demoUrl?: string;
  sourceUrl?: string;
  category: 'All' | 'Python' | 'React' | 'AWS' | 'Golang';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags?: string[];
  isCurrent?: boolean;
  type: 'Education' | 'Work';
}

export interface TechStackItem {
  name: string;
  icon: string; // Using string to map to Lucide icons dynamically if needed, or just hardcoding in component
}

export interface StandardizedTest {
  name: string;
  score: string;
  maxScore: string;
  percentile?: string;
  color?: string;
  subScores: {
    label: string;
    score: string;
    maxScore: string;
    percentage: number;
    colorClass?: string;
  }[];
}
