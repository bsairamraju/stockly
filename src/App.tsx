import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TradingChart } from './components/TradingChart';
import { 
  Home as HomeIcon, 
  List, 
  PieChart, 
  Receipt, 
  User as UserIcon,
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
import { Screen, TOP_PICKS, INDICES } from './types';
import { apiService, User, WalletInfo } from './apiService';

// --- Auth Screen ---
const AuthScreen = ({ onAuthSuccess }: { onAuthSuccess: (user: User) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isLogin) {
        const res = await apiService.login({ email, password });
        apiService.setToken(res.token);
        onAuthSuccess(res.user);
      } else {
        const res = await apiService.register({ name, email, password });
        apiService.setToken(res.token);
        onAuthSuccess(res.user);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-[3rem] p-10 shadow-2xl space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Rocket size={32} />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Fluid Capital</h2>
          <p className="text-on-surface-variant font-medium">Elevate your wealth experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-6 py-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-6 py-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-6 py-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-tertiary text-xs font-bold text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full bg-primary text-white font-bold text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold text-sm hover:underline"
          >
            {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Components ---

const BottomNav = ({ activeScreen, setScreen }: { activeScreen: Screen, setScreen: (s: Screen) => void }) => {
  const navItems: { id: Screen, label: string, icon: any }[] = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'watchlist', label: 'Watchlist', icon: List },
    { id: 'portfolio', label: 'Portfolio', icon: PieChart },
    { id: 'orders', label: 'Orders', icon: Receipt },
    { id: 'account', label: 'Account', icon: UserIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 glass-nav flex justify-around items-center px-4 pb-8 pt-3 rounded-t-[2.5rem] shadow-[0_-12px_40px_rgba(25,28,30,0.04)] border-t border-outline-variant/15">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id)}
          className={`flex flex-col items-center justify-center transition-all active:scale-90 duration-200 ${
            activeScreen === item.id ? 'text-primary font-semibold' : 'text-on-surface-variant/60'
          }`}
        >
          <item.icon size={24} strokeWidth={activeScreen === item.id ? 2.5 : 2} />
          <span className="text-[11px] font-medium tracking-wide mt-1">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title, onBack, rightElement }: { title: string, onBack?: () => void, rightElement?: React.ReactNode }) => (
  <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl w-full">
    <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        {onBack ? (
          <button onClick={onBack} className="p-2 rounded-full hover:bg-surface-container transition-colors text-primary">
            <ArrowLeft size={24} />
          </button>
        ) : (
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden">
            <img 
              src="https://picsum.photos/seed/user/100/100" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
        <h1 className="text-xl font-bold text-on-surface tracking-tight">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        {rightElement || (
          <>
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
              <Search size={22} />
            </button>
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors text-primary">
              <Bell size={22} />
            </button>
          </>
        )}
      </div>
    </div>
  </header>
);

// --- Screens ---

const HomeHub = ({ setScreen, walletData }: { setScreen: (s: Screen) => void, walletData: WalletInfo | null }) => (
  <div className="space-y-8 pb-32">
    <Header title="Fluid Capital" />
    
    <main className="max-w-7xl mx-auto px-6 space-y-8">
      {/* Total Wealth Overview */}
      <section>
        <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 relative overflow-hidden shadow-[0_12px_40px_rgba(25,28,30,0.04)]">
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-on-surface-variant font-medium text-sm mb-1">Total Wealth</p>
              <h2 className="text-4xl font-extrabold text-on-surface tracking-tight">
                ₹{walletData?.totalWealth.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </h2>
              <div className="flex items-center gap-2 mt-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${walletData && walletData.totalPnl >= 0 ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-tertiary-fixed text-on-tertiary-fixed'}`}>
                  {walletData && walletData.totalPnl >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {walletData ? ((walletData.totalPnl / (walletData.investedAmount || 1)) * 100).toFixed(2) : '0.00'}%
                </span>
                <span className="text-on-surface-variant text-xs font-medium">All Time</span>
              </div>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="text-on-surface-variant text-xs mb-1">Invested</p>
                <p className="text-lg font-bold text-on-surface">₹{walletData?.investedAmount.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-xs mb-1">Current Value</p>
                <p className="text-lg font-bold text-on-surface">₹{walletData?.currentValue.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
          {/* Abstract background wave */}
          <div className="absolute bottom-0 right-0 w-full h-32 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
              <path d="M0,80 Q50,70 100,75 T200,40 T300,50 T400,20 L400,100 L0,100 Z" fill="#0058be" />
            </svg>
          </div>
        </div>
      </section>

      {/* Market Indices */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-on-surface">Market Indices</h3>
          <button onClick={() => setScreen('indices')} className="text-primary text-sm font-semibold">View All</button>
        </div>
        <div className="flex overflow-x-auto gap-4 hide-scrollbar -mx-6 px-6">
          {INDICES.map((index) => (
            <div key={index.name} className="min-w-[180px] bg-surface-container-low rounded-[1.5rem] p-5 flex flex-col gap-3 flex-shrink-0">
              <p className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">{index.name}</p>
              <div>
                <p className="text-lg font-bold text-on-surface">{index.value}</p>
                <p className={`text-xs font-semibold flex items-center ${index.isPositive ? 'text-secondary' : 'text-tertiary'}`}>
                  {index.change}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions Bento Grid */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Add Funds', icon: Plus, color: 'bg-primary-container/10', iconColor: 'bg-primary-container text-white', textColor: 'text-primary' },
            { label: 'IPO', icon: Rocket, color: 'bg-surface-container-low', iconColor: 'bg-surface-container-highest text-on-surface', textColor: 'text-on-surface' },
            { label: 'ETFs', icon: Layers, color: 'bg-surface-container-low', iconColor: 'bg-surface-container-highest text-on-surface', textColor: 'text-on-surface' },
            { label: 'Research', icon: FileText, color: 'bg-surface-container-low', iconColor: 'bg-surface-container-highest text-on-surface', textColor: 'text-on-surface' },
          ].map((action) => (
            <div key={action.label} className={`${action.color} p-6 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] cursor-pointer group`}>
              <div className={`w-12 h-12 rounded-full ${action.iconColor} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <action.icon size={24} />
              </div>
              <span className={`text-sm font-bold ${action.textColor}`}>{action.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Top Picks */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-on-surface">Top Picks</h3>
          <button className="text-primary text-sm font-semibold">Manage</button>
        </div>
        <div className="space-y-3">
          {TOP_PICKS.map((stock) => (
            <div 
              key={stock.symbol} 
              onClick={() => setScreen('indices')}
              className="bg-surface-container-lowest p-5 rounded-[2rem] flex items-center justify-between group hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center font-bold text-xs text-on-surface-variant">
                  {stock.symbol}
                </div>
                <div>
                  <p className="font-bold text-on-surface">{stock.symbol}</p>
                  <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-tight">{stock.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-on-surface">{stock.price}</p>
                <p className={`text-xs font-semibold ${stock.isPositive ? 'text-secondary' : 'text-tertiary'}`}>
                  {stock.changePercent}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Market Pulse Preview */}
      <section>
        <h3 className="text-lg font-bold text-on-surface mb-4">Market Pulse</h3>
        <div 
          onClick={() => setScreen('pulse')}
          className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] bg-on-surface aspect-[16/9] shadow-lg"
        >
          <img 
            src="https://picsum.photos/seed/finance/800/450" 
            alt="Market Pulse" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest mb-4 inline-block">Breaking News</span>
            <h4 className="text-2xl font-bold text-white leading-tight mb-2">RBI Policy Update: Interest rates held steady for the 6th consecutive time.</h4>
            <p className="text-slate-300 text-sm line-clamp-1">Governor Shaktikanta Das highlights resilience in the Indian economy...</p>
            <div className="mt-4 flex items-center gap-2 text-primary font-bold text-sm">
              Read More
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
);

const UnifiedEquity = ({ onBack, setScreen }: { onBack: () => void, setScreen: (s: Screen) => void }) => {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chartDisplay, setChartDisplay] = useState<'candlestick' | 'line'>('candlestick');

  const handleTrade = async (type: "BUY" | "SELL") => {
    setLoading(true);
    setError("");
    try {
      await apiService.placeOrder({
        symbol: "NIFTY 50", // Hardcoded symbol for demo
        orderType: type,
        quantity,
        productType: "Long-term"
      });
      alert(`Successfully ${type === 'BUY' ? 'bought' : 'sold'} ${quantity} units`);
      setScreen('home');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-32">
      <Header title="Equilibrium" onBack={onBack} />
    
    <main className="px-6 max-w-7xl mx-auto space-y-6">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold tracking-widest uppercase text-on-surface-variant opacity-70">NIFTY 50 BANK</span>
            <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">+1.24%</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">48,245.60</h2>
          <p className="text-secondary font-medium mt-1 flex items-center gap-1">
            <TrendingUp size={16} />
            592.30 Today
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['1D', '1W', '1M', '1Y', 'ALL'].map((t) => (
            <button key={t} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${t === '1M' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-high text-on-surface-variant'}`}>
              {t}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Chart */}
          <div className="bg-surface-container-lowest rounded-[2.5rem] p-6 shadow-[0_12px_40px_rgba(25,28,30,0.04)] h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <span className="font-bold text-lg">Main Chart</span>
                <div className="flex bg-surface-container-low rounded-xl p-1">
                  <button 
                    onClick={() => setChartDisplay('candlestick')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${chartDisplay === 'candlestick' ? 'bg-surface-container-lowest shadow-sm' : 'text-on-surface-variant'}`}
                  >
                    Candles
                  </button>
                  <button 
                    onClick={() => setChartDisplay('line')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${chartDisplay === 'line' ? 'bg-surface-container-lowest shadow-sm' : 'text-on-surface-variant'}`}
                  >
                    Line
                  </button>
                </div>
              </div>
              <button className="text-primary transition-transform active:scale-90">
                <Maximize size={20} />
              </button>
            </div>
            <div className="flex-grow w-full bg-surface-container-low/30 rounded-2xl relative overflow-hidden">
              <TradingChart chartType={chartDisplay} />
              <div className="absolute right-0 top-1/4 bg-secondary text-white px-2 py-1 rounded-l-md text-[10px] font-bold z-10 transition-opacity pointer-events-none">48,245.60</div>
            </div>
          </div>

          {/* Market Depth */}
          <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-[0_12px_40px_rgba(25,28,30,0.04)]">
            <h3 className="font-bold text-on-surface mb-6 flex items-center gap-2">
              <Activity size={20} className="text-primary" />
              Market Depth
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2">
                  <span>Bid Price</span>
                  <span>Qty</span>
                </div>
                {[
                  { p: '48,240.10', q: '1,250', w: '85%' },
                  { p: '48,239.50', q: '940', w: '65%' },
                  { p: '48,238.20', q: '620', w: '45%' },
                ].map((row, i) => (
                  <div key={i} className="relative group">
                    <div className="absolute right-0 top-0 bottom-0 bg-secondary/10 rounded-sm" style={{ width: row.w }}></div>
                    <div className="relative flex justify-between text-sm py-2 px-2">
                      <span className="text-secondary font-bold">{row.p}</span>
                      <span className="font-medium">{row.q}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2">
                  <span>Ask Price</span>
                  <span>Qty</span>
                </div>
                {[
                  { p: '48,248.40', q: '2,400', w: '90%' },
                  { p: '48,249.00', q: '1,150', w: '55%' },
                  { p: '48,251.10', q: '890', w: '40%' },
                ].map((row, i) => (
                  <div key={i} className="relative group">
                    <div className="absolute left-0 top-0 bottom-0 bg-tertiary/10 rounded-sm" style={{ width: row.w }}></div>
                    <div className="relative flex justify-between text-sm py-2 px-2">
                      <span className="text-tertiary font-bold">{row.p}</span>
                      <span className="font-medium">{row.q}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-[0_12px_40px_rgba(25,28,30,0.04)] sticky top-24">
            <div className="flex p-1 bg-surface-container-low rounded-2xl mb-8">
              <button className="flex-1 py-3 text-sm font-bold rounded-xl bg-surface-container-lowest shadow-sm text-primary">BUY</button>
              <button className="flex-1 py-3 text-sm font-bold text-on-surface-variant">SELL</button>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-on-surface-variant">Product</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs font-bold">Intraday</button>
                  <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-bold">Long-term</button>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Quantity</label>
                <div className="flex items-center bg-surface-container-low rounded-2xl p-2">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest shadow-sm active:scale-90 transition-transform"
                  >
                    <Minus size={18} />
                  </button>
                  <input 
                    className="flex-grow bg-transparent border-none text-center font-bold text-lg focus:ring-0" 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest shadow-sm active:scale-90 transition-transform"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
              {error && <p className="text-tertiary text-[10px] font-bold text-center uppercase tracking-widest">{error}</p>}
              <button 
                onClick={() => handleTrade('BUY')}
                disabled={loading}
                className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg shadow-xl shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {loading ? "EXECUTING..." : "PLACE BUY ORDER"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
);
};

const AccountScreen = ({ onLogout, user, walletData }: { onLogout: () => void, user: User | null, walletData: WalletInfo | null }) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  if (showLogoutConfirm) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
        <div className="bg-surface-container-lowest rounded-[3rem] p-10 shadow-xl flex flex-col items-center text-center max-w-md w-full">
          <div className="mb-8 w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center text-tertiary">
            <LogOut size={40} />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-on-surface mb-3">Are you sure you want to log out?</h2>
          <p className="text-on-surface-variant mb-10">You will need to sign back in to access your portfolio and trade.</p>
          <div className="w-full space-y-4">
            <button onClick={onLogout} className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg shadow-lg shadow-primary/20">
              Log Out
            </button>
            <button onClick={() => setShowLogoutConfirm(false)} className="w-full py-4 rounded-full bg-surface-container-high text-primary font-bold text-lg">
              Stay Logged In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-32">
      <Header title="Account" rightElement={<Bell size={22} className="text-primary" />} />
      
      <main className="px-6 max-w-2xl mx-auto space-y-8">
        <section className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary to-secondary-fixed">
              <img 
                src="https://picsum.photos/seed/avatar/200/200" 
                alt="User" 
                className="w-full h-full object-cover rounded-full border-4 border-background"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-full border-2 border-background">
              <BadgeCheck size={14} />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{user?.name || 'User'}</h2>
            <div className="mt-1 inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-bold tracking-widest uppercase">
              PAPER TRADER
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-[0_12px_40px_rgba(25,28,30,0.04)]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-on-surface-variant text-sm font-medium">Available to Trade</p>
              <h3 className="text-3xl font-extrabold tracking-tight">₹{walletData?.availableBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
              <Wallet size={24} />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 bg-primary text-white py-4 rounded-full font-bold text-sm shadow-lg shadow-primary/10">Add Funds</button>
            <button className="flex-1 bg-surface-container-high text-primary py-4 rounded-full font-bold text-sm">Withdraw</button>
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-[2.5rem] overflow-hidden shadow-[0_12px_40px_rgba(25,28,30,0.04)]">
          <div className="px-6 py-5 border-b border-surface-container">
            <h4 className="text-xs font-bold text-on-surface-variant tracking-widest uppercase">Settings & Preferences</h4>
          </div>
          <div className="flex flex-col">
            {[
              { label: 'Bank Accounts', sub: 'Linked UPI & Net Banking', icon: Landmark },
              { label: 'Segments', sub: 'F&O, Commodities, MCX', icon: Layers },
              { label: 'Security & Biometrics', sub: 'FaceID, PIN, 2FA', icon: Fingerprint },
              { label: 'Trade Settings', sub: 'Defaults, Slippage, Charts', icon: Sliders },
              { label: 'Reports & Statements', sub: 'Tax P&L, Ledger, Dividends', icon: FileText },
            ].map((item, i) => (
              <button key={i} className="flex items-center justify-between px-6 py-5 hover:bg-surface-container-low transition-colors group text-left">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{item.label}</p>
                    <p className="text-xs text-on-surface-variant">{item.sub}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-outline-variant" />
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <button className="w-full flex items-center gap-3 px-6 py-4 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">
            <HelpCircle size={20} />
            Help Center & Support
          </button>
          <div className="h-px bg-surface-container-high mx-6"></div>
          <button 
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-3 px-6 py-4 text-tertiary font-extrabold uppercase tracking-widest text-sm"
          >
            <LogOut size={20} />
            Log Out
          </button>
        </section>
      </main>
    </div>
  );
};

const MarketAnalysis = ({ onBack }: { onBack: () => void }) => (
  <div className="space-y-8 pb-32">
    <Header 
      title="Market Analysis" 
      onBack={onBack} 
      rightElement={
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
            <Bookmark size={22} />
          </button>
          <button className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
            <Share2 size={22} />
          </button>
        </div>
      } 
    />
    <main className="max-w-4xl mx-auto px-6 space-y-10">
      <header className="space-y-6">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold tracking-widest uppercase">
          Policy Update
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface leading-[1.1] tracking-tight">
          RBI Policy Update: Interest rates held steady amidst cooling inflation
        </h2>
        <div className="flex items-center gap-3 border-b border-outline-variant/15 pb-8">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden">
            <img src="https://picsum.photos/seed/analyst/100/100" alt="Author" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <p className="text-sm font-semibold">Equilibrium Research Team</p>
            <p className="text-xs text-on-surface-variant">45 mins ago • 6 min read</p>
          </div>
        </div>
      </header>

      <section className="aspect-[21/9] w-full rounded-2xl overflow-hidden shadow-sm">
        <img src="https://picsum.photos/seed/rbi/1200/600" alt="RBI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </section>

      <section className="bg-surface-container-lowest p-8 rounded-2xl border-l-4 border-primary shadow-sm">
        <p className="text-xl italic text-on-surface-variant leading-relaxed">
          "The Monetary Policy Committee (MPC) maintains a neutral stance, signaling confidence in the current disinflationary trajectory while remaining vigilant of global commodity volatility."
        </p>
      </section>

      <article className="space-y-10 text-on-surface">
        <section>
          <h3 className="text-2xl font-bold mb-4">Key Decisions</h3>
          <p className="text-lg text-on-surface-variant leading-relaxed mb-6">
            In a widely anticipated move, the Reserve Bank of India (RBI) decided to keep the repo rate unchanged at 6.50%. This marks the seventh consecutive meeting where rates have been held steady.
          </p>
          <ul className="space-y-4">
            {[
              "Repo rate remains anchored at 6.50% to support growth.",
              "GDP growth forecast for FY25 revised upward to 7.2%.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-primary mt-1" />
                <span className="text-on-surface-variant">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-surface-container-low p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center">
          <div className="w-24 h-24 shrink-0 rounded-full border-4 border-surface-container-lowest overflow-hidden">
            <img src="https://picsum.photos/seed/expert/200/200" alt="Expert" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Quote size={16} className="text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Expert Perspective</span>
            </div>
            <p className="text-lg font-medium mb-3">
              "The RBI is playing a delicate balancing act. By holding rates, they are fostering an environment where corporate investment can thrive."
            </p>
            <p className="text-sm font-semibold">David Chen <span className="text-on-surface-variant font-normal">— Chief Strategist</span></p>
          </div>
        </section>
      </article>
    </main>
  </div>
);

const MarketPulse = ({ onBack, onReadAnalysis }: { onBack: () => void, onReadAnalysis: () => void }) => (
  <div className="space-y-8 pb-32">
    <Header title="Market Pulse" onBack={onBack} />
    <main className="max-w-7xl mx-auto px-6 space-y-10">
      <section className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">Policy Update</span>
          <span className="text-xs text-on-surface-variant">45 mins ago</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight mb-4">RBI Policy Update: Interest rates held steady amidst cooling inflation</h2>
        <p className="text-on-surface-variant leading-relaxed mb-6">The central bank maintains its withdrawal of accommodation stance, focusing on durable alignment of inflation to the 4% target.</p>
        <button onClick={onReadAnalysis} className="px-6 py-3 bg-primary text-white rounded-full font-bold">Read Full Analysis</button>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-bold tracking-tight">Market Sentiment</h3>
        <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col items-center text-center space-y-6 shadow-sm">
          <div className="relative w-48 h-24 overflow-hidden">
            <div className="absolute inset-0 border-8 border-surface-container rounded-t-full"></div>
            <div className="absolute inset-0 border-8 border-primary rounded-t-full" style={{ clipPath: 'inset(0 30% 0 0)' }}></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="text-4xl font-extrabold text-primary">68</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Greed</span>
            </div>
          </div>
          <div className="flex justify-between w-full pt-4 border-t border-surface-container">
            {['Yesterday 62', 'Last Week 45', 'Last Month 51'].map((stat) => (
              <div key={stat} className="text-center">
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{stat.split(' ')[0]}</p>
                <p className="font-bold">{stat.split(' ')[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-extrabold tracking-tight">Latest Insights</h2>
          <button className="text-primary font-bold text-sm flex items-center gap-1">View all <ArrowRight size={14} /></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'The shift toward defensive equities', author: 'David Chen', role: 'Chief Strategist' },
            { title: "NVIDIA's supply chain deciphered", author: 'Sarah Williams', role: 'Tech Analyst' },
          ].map((insight, i) => (
            <div key={i} className="bg-surface-container-lowest p-6 rounded-[2rem] space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
                  <img src={`https://picsum.photos/seed/expert${i}/100/100`} alt="Expert" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-sm font-bold">{insight.author}</p>
                  <p className="text-[10px] text-on-surface-variant uppercase font-medium">{insight.role}</p>
                </div>
              </div>
              <h4 className="text-lg font-bold leading-snug">{insight.title}</h4>
              <button className="text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-1">Read Insight <ArrowRight size={12} /></button>
            </div>
          ))}
        </div>
      </section>
    </main>
  </div>
);

const MarketIndices = ({ onBack }: { onBack: () => void }) => (
  <div className="space-y-8 pb-32">
    <Header title="Market Indices" onBack={onBack} />
    <main className="max-w-7xl mx-auto px-6 space-y-8">
      <section className="bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-on-surface-variant uppercase mb-1">NSE INDIA</p>
            <h2 className="text-3xl font-extrabold tracking-tight">Nifty 50</h2>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-2xl font-bold">22,096.75</span>
              <span className="text-secondary font-semibold text-sm">+178.10 (0.82%)</span>
            </div>
          </div>
          <div className="flex p-1 bg-surface-container-low rounded-xl">
            {['1D', '5D', '1M', '6M', '1Y', 'ALL'].map((t) => (
              <button key={t} className={`px-4 py-2 text-xs font-bold rounded-lg ${t === '5D' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant'}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="h-48 w-full bg-gradient-to-b from-primary/5 to-transparent rounded-2xl flex items-end overflow-hidden">
          <svg className="w-full h-32" preserveAspectRatio="none" viewBox="0 0 1000 200">
            <path d="M0,180 Q100,160 200,170 T400,120 T600,140 T800,60 T1000,40" fill="none" stroke="#0058be" strokeWidth="3" />
          </svg>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Major Indian Indices</h3>
          <button className="text-xs font-bold text-primary flex items-center gap-1">REFRESH <RefreshCw size={14} /></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'SENSEX', sub: 'BSE INDIA', val: '72,708.16', chg: '+0.75%', pos: true, icon: BarChart3 },
            { name: 'NIFTY BANK', sub: 'NSE INDIA', val: '46,594.10', chg: '-0.12%', pos: false, icon: Landmark },
            { name: 'NIFTY IT', sub: 'NSE INDIA', val: '36,124.45', chg: '+1.45%', pos: true, icon: Cpu },
          ].map((idx, i) => (
            <div key={i} className="bg-surface-container-lowest p-6 rounded-[2rem] flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                  <idx.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">{idx.name}</h4>
                  <p className="text-xs font-medium text-on-surface-variant">{idx.sub}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">{idx.val}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${idx.pos ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-tertiary-fixed text-on-tertiary-fixed'}`}>{idx.chg}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  </div>
);

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>(apiService.getToken() ? 'home' : 'auth');
  const [user, setUser] = useState<User | null>(null);
  const [walletData, setWalletData] = useState<WalletInfo | null>(null);

  useEffect(() => {
    if (apiService.getToken()) {
      fetchDashboard();
    }
  }, []);

  const fetchDashboard = async () => {
    try {
      const data = await apiService.getDashboard();
      setWalletData(data);
    } catch (err) {
      console.error(err);
      // If token expired
      apiService.clearToken();
      setScreen('auth');
    }
  };

  const handleLogout = () => {
    apiService.clearToken();
    setUser(null);
    setWalletData(null);
    setScreen('auth');
  };

  const renderScreen = () => {
    if (screen === 'auth') return <AuthScreen onAuthSuccess={(u) => { setUser(u); setScreen('home'); fetchDashboard(); }} />;

    switch (screen) {
      case 'home': return <HomeHub setScreen={setScreen} walletData={walletData} />;
      case 'watchlist': return <MarketIndices onBack={() => setScreen('home')} />;
      case 'portfolio': return <UnifiedEquity onBack={() => setScreen('home')} setScreen={setScreen} />;
      case 'orders': return <UnifiedEquity onBack={() => setScreen('home')} setScreen={setScreen} />;
      case 'account': return <AccountScreen onLogout={handleLogout} user={user} walletData={walletData} />;
      case 'pulse': return <MarketPulse onBack={() => setScreen('home')} onReadAnalysis={() => setScreen('analysis')} />;
      case 'analysis': return <MarketAnalysis onBack={() => setScreen('pulse')} />;
      case 'indices': return <MarketIndices onBack={() => setScreen('home')} />;
      default: return <HomeHub setScreen={setScreen} walletData={walletData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-full h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {['home', 'watchlist', 'portfolio', 'orders', 'account'].includes(screen) && (
        <BottomNav activeScreen={screen as any} setScreen={setScreen} />
      )}
    </div>
  );
}
