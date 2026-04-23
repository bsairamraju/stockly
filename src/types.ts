import { 
  Home, 
  List, 
  PieChart, 
  Receipt, 
  User,
  Search,
  Bell,
  TrendingUp,
  TrendingDown,
  Plus,
  Rocket,
  Layers,
  FileText,
  ArrowRight,
  Maximize,
  Activity,
  Landmark,
  Cpu,
  Star,
  BadgeCheck,
  LogOut,
  ChevronRight,
  Fingerprint,
  Sliders,
  HelpCircle,
  ShieldCheck,
  ArrowLeft,
  Bookmark,
  Share2,
  CheckCircle2,
  Quote,
  Car,
  Terminal,
  Newspaper,
  Brain,
  BarChart3,
  Wallet,
  ArrowLeftRight,
  MoreVertical,
  RefreshCw,
  Minus,
  Briefcase
} from 'lucide-react';

export type Screen = 'home' | 'watchlist' | 'portfolio' | 'orders' | 'account' | 'analysis' | 'pulse' | 'indices' | 'auth';

export interface Stock {
  symbol: string;
  name: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
}

export const TOP_PICKS: Stock[] = [
  { symbol: 'RELI', name: 'RELIANCE INDUSTRIES LTD.', price: '₹2,984.45', change: '+₹36.50', changePercent: '+1.24%', isPositive: true },
  { symbol: 'HDFB', name: 'HDFC BANK LIMITED', price: '₹1,442.20', change: '-₹11.90', changePercent: '-0.82%', isPositive: false },
  { symbol: 'TCS', name: 'TATA CONSULTANCY SERVICES', price: '₹4,128.90', change: '+₹86.75', changePercent: '+2.15%', isPositive: true },
];

export const INDICES = [
  { name: 'NIFTY 50', value: '22,096.75', change: '+0.85%', isPositive: true },
  { name: 'SENSEX', value: '72,708.16', change: '+0.72%', isPositive: true },
  { name: 'NIFTY BANK', value: '46,594.10', change: '-0.14%', isPositive: false },
];
