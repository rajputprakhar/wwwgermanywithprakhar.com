export interface ConsultingService {
  id: string;
  title: string;
  duration: string;
  price: string;
  tag?: string;
  popular?: boolean;
  limit?: string;
  description: string;
  deliverables: string[];
  topmateSlug: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: 'Student Life' | 'Visa & Bureaucracy' | 'Tech & Career';
  readTime: string;
  date: string;
  coverImage: string;
}

export interface ToolkitResource {
  id: string;
  name: string;
  category: 'Finance & Banking' | 'Health Insurance' | 'Housing' | 'Language & Academics' | 'Tech Gear';
  description: string;
  benefit: string;
  discountCode?: string;
  badge?: string;
  affiliateUrl: string;
  iconName: string;
}
