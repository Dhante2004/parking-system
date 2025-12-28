
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ParkingCircle, 
  Users, 
  TrendingUp, 
  Settings, 
  LogOut,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MonitorPlay,
  FileText,
  Search,
  MoreVertical,
  Activity,
  AlertCircle,
  Car,
  Zap,
  Accessibility,
  MapPin
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { MOCK_IMAGES, COLORS } from '../constants';
import { ParkingLot, SlotStatus } from '../types';
import { getOccupancyInsights } from '../services/geminiService';

interface AdminDashboardProps {
  lots: ParkingLot[];
  setLots: React.Dispatch<React.SetStateAction<ParkingLot[]>>;
  updateLotSlot: (lotId: string, slotId: string, newStatus: SlotStatus) => void;
  addNewLot: (name: string, location: string, rate: number) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  lots, 
  setLots, 
  updateLotSlot, 
  addNewLot,
  onLogout 
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [insights, setInsights] = useState<any>(null);
  const [showLotModal, setShowLotModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal form state
  const [newLotName, setNewLotName] = useState('');
  const [newLotRate, setNewLotRate] = useState(50);

  useEffect(() => {
    const fetchInsights = async () => {
      const data = await getOccupancyInsights({
        historicalOccupancy: [
          { day: 'Mon', rate: 65 }, { day: 'Tue', rate: 70 },
          { day: 'Wed', rate: 85 }, { day: 'Thu', rate: 90 },
          { day: 'Fri', rate: 95 }, { day: 'Sat', rate: 60 },
          { day: 'Sun', rate: 45 },
        ]
      });
      setInsights(data);
    };
    fetchInsights();
  }, []);

  const stats = [
    { label: 'Total Revenue', value: '₱12,450', change: '+12.5%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Active Bookings', value: '1,284', change: '+5.2%', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Parked Vehicles', value: '42', change: '-2.1%', icon: Car, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Avg. Stay Time', value: '2h 14m', change: '+8.3%', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const chartData = [
    { name: '08:00', revenue: 400 },
    { name: '10:00', revenue: 1200 },
    { name: '12:00', revenue: 3000 },
    { name: '14:00', revenue: 2400 },
    { name: '16:00', revenue: 3200 },
    { name: '18:00', revenue: 2800 },
    { name: '20:00', revenue: 1500 },
  ];

  const handleInitializeZone = () => {
    if (!newLotName.trim()) {
      alert("Please enter a zone name.");
      return;
    }
    addNewLot(newLotName, "Central District", newLotRate);
    setNewLotName('');
    setShowLotModal(false);
    alert("New Intelligent Zone Synchronized.");
  };

  const filteredLots = lots.filter(lot => 
    lot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lot.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:scale-[1.02] transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div className={`${stat.bg} ${stat.color} p-4 rounded-3xl shadow-lg shadow-current/5`}>
                <stat.icon size={28} />
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-black px-3 py-1.5 rounded-full ${stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {stat.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-10">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/20">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Revenue Dynamics</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">Real-time financial performance tracking.</p>
            </div>
            <select className="bg-slate-50 border-none rounded-2xl text-xs font-black px-6 py-3 focus:ring-4 focus:ring-emerald-500/10 outline-none cursor-pointer">
              <option>Last 24 Hours</option>
              <option>Peak Performance</option>
              <option>Monthly Trend</option>
            </select>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.15}/>
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dx={-10} />
                <Tooltip 
                  contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)', padding: '16px', fontWeight: 'bold'}}
                />
                <Area type="monotone" dataKey="revenue" stroke={COLORS.primary} strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl shadow-slate-900/40 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -mr-32 -mt-32"></div>
          
          <div className="flex items-center gap-4 mb-10 relative z-10">
            <div className="w-12 h-12 bg-emerald-500 rounded-[1.25rem] flex items-center justify-center text-white shadow-xl shadow-emerald-500/20">
              <TrendingUp size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-white leading-none">AI Intelligence</h3>
              <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em] mt-1.5">Machine Learning Model v3.4</p>
            </div>
          </div>
          
          {insights ? (
            <div className="space-y-8 flex-1 relative z-10">
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/5 shadow-2xl">
                <p className="text-emerald-400 font-black mb-3 uppercase text-[10px] tracking-[0.3em]">Smart Prediction</p>
                <p className="text-white text-sm font-medium leading-relaxed">{insights.prediction}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {insights.peakHours.slice(0, 4).map((hour: string, idx: number) => (
                  <div key={idx} className="bg-white/5 p-4 rounded-3xl text-center border border-white/5 hover:bg-white/10 transition-all cursor-default">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Peak Hour</p>
                    <p className="text-sm font-bold text-emerald-400">{hour}</p>
                  </div>
                ))}
              </div>
              <div className="bg-amber-500/10 p-8 rounded-[2rem] border border-amber-500/10">
                <p className="text-amber-400 font-black mb-3 uppercase text-[10px] tracking-[0.3em]">Action Required</p>
                <p className="text-amber-100 text-sm font-medium leading-relaxed">{insights.recommendation}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center space-y-6">
              <div className="w-12 h-12 border-[4px] border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-500 font-black text-xs tracking-[0.3em] uppercase">Processing Sensors...</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Live Sensor Grid: {lots[0].name}</h3>
            <p className="text-sm text-slate-400 font-medium mt-1">Simulate sensor activation by clicking any slot below.</p>
          </div>
          <div className="flex bg-slate-50 p-2 rounded-[2rem] border border-slate-100 gap-6 px-8">
            <div className="flex items-center gap-2.5 text-[10px] font-black uppercase text-slate-500 tracking-widest">
              <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-200"></div> Available
            </div>
            <div className="flex items-center gap-2.5 text-[10px] font-black uppercase text-slate-500 tracking-widest">
              <div className="w-3 h-3 bg-slate-200 rounded-full"></div> Occupied
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-5">
          {lots[0].slots.map(slot => (
            <div 
              key={slot.id} 
              onClick={() => updateLotSlot(lots[0].id, slot.id, slot.status === SlotStatus.AVAILABLE ? SlotStatus.OCCUPIED : SlotStatus.AVAILABLE)}
              className={`p-6 rounded-[2rem] border-2 flex flex-col items-center justify-center transition-all cursor-pointer select-none relative group ${slot.status === SlotStatus.AVAILABLE ? 'border-emerald-50 bg-emerald-50/20 hover:border-emerald-500 active:scale-95' : 'border-slate-50 bg-slate-50/50 hover:border-slate-300 active:scale-95'}`}
            >
              {slot.type === 'EV' && <Zap size={10} className={`absolute top-4 right-4 ${slot.status === SlotStatus.AVAILABLE ? 'text-amber-500' : 'text-slate-300'}`} />}
              {slot.type === 'PWD' && <Accessibility size={10} className={`absolute top-4 right-4 ${slot.status === SlotStatus.AVAILABLE ? 'text-blue-500' : 'text-slate-300'}`} />}
              <span className={`text-xl font-black mb-1 ${slot.status === SlotStatus.AVAILABLE ? 'text-slate-900' : 'text-slate-300'}`}>
                {slot.label}
              </span>
              <span className={`text-[9px] font-black uppercase tracking-tighter opacity-40 ${slot.status === SlotStatus.AVAILABLE ? 'text-slate-900' : 'text-slate-500'}`}>
                {slot.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-[Poppins]">
      <aside className="w-80 bg-white border-r border-slate-100 flex flex-col p-8 z-50 shadow-2xl shadow-slate-200/50">
        <div className="flex items-center gap-4 mb-16 px-4">
          <div className="w-14 h-14 bg-emerald-500 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-emerald-200 ring-8 ring-emerald-50">
            <Car size={28} strokeWidth={3} />
          </div>
          <div>
            <h1 className="font-black text-2xl text-slate-900 tracking-tighter leading-none">ParKING</h1>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mt-2">Enterprise Control</p>
          </div>
        </div>

        <nav className="flex-1 space-y-3">
          {[
            { id: 'dashboard', label: 'Analytics', icon: LayoutDashboard },
            { id: 'lots', label: 'Zones', icon: ParkingCircle },
            { id: 'users', label: 'Member Hub', icon: Users },
            { id: 'reports', label: 'Financials', icon: FileText },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-5 px-6 py-5 rounded-[1.75rem] font-black transition-all group ${activeTab === item.id ? 'bg-emerald-500 text-white shadow-2xl shadow-emerald-200 scale-[1.05] z-10' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <item.icon size={22} className={activeTab === item.id ? 'text-white' : 'group-hover:text-emerald-500 transition-colors'} strokeWidth={3} />
              <span className="text-sm tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-10 border-t border-slate-50">
           <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 relative group overflow-hidden">
             <div className="flex items-center gap-4 relative z-10">
               <img src={MOCK_IMAGES.avatar} className="w-12 h-12 rounded-2xl object-cover ring-4 ring-white shadow-xl" />
               <div className="overflow-hidden">
                 <p className="text-sm font-black text-slate-900 truncate">S. Admin</p>
                 <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Master Access</p>
               </div>
             </div>
             <button 
                onClick={onLogout}
                className="w-full mt-6 flex items-center justify-center gap-3 py-3 bg-white text-rose-500 hover:bg-rose-50 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border border-slate-100 shadow-sm relative z-10"
             >
               <LogOut size={14} /> Exit System
             </button>
           </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto custom-scrollbar p-12 bg-slate-50/50">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">
              {activeTab === 'dashboard' ? 'Smart Intelligence' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Active nodes synchronized</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Find specific zone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="p-5 pl-12 bg-white text-slate-900 rounded-[1.5rem] shadow-xl shadow-slate-200/30 transition-all border border-slate-50 outline-none focus:ring-4 focus:ring-emerald-500/10 min-w-[300px]"
              />
            </div>
            <button 
              onClick={() => setShowLotModal(true)}
              className="flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-[1.75rem] font-black text-xs uppercase tracking-[0.25em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              <Plus size={20} strokeWidth={3} /> Register Zone
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && renderDashboard()}
        
        {activeTab === 'lots' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredLots.map(lot => (
              <div key={lot.id} className="bg-white p-8 rounded-[3rem] border border-slate-50 shadow-2xl shadow-slate-200/20 flex flex-col gap-8 hover:border-emerald-500 transition-all group">
                <div className="flex gap-6 items-start">
                  <img src={lot.id.startsWith('lot-1') ? MOCK_IMAGES.lot1 : lot.id.startsWith('lot-2') ? MOCK_IMAGES.lot2 : 'https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&w=800&q=80'} className="w-32 h-32 rounded-[2.5rem] object-cover shadow-2xl group-hover:scale-105 transition-transform" />
                  <div className="flex-1">
                    <h4 className="font-black text-slate-900 text-2xl tracking-tighter mb-1">{lot.name}</h4>
                    <p className="text-sm text-slate-400 font-medium mb-6 flex items-center gap-2">
                      <MapPin size={14} /> {lot.location}
                    </p>
                    <div className="flex gap-3">
                      <span className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">{lot.availableSlots} Free</span>
                      <span className="bg-slate-50 text-slate-400 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">₱{lot.slots[0].pricePerHour}/h</span>
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t border-slate-50 flex gap-4">
                  <button onClick={() => alert("Loading Zone Configuration...")} className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-emerald-500 transition-colors">Configuration</button>
                  <button onClick={() => alert("Fetching Performance Reports...")} className="flex-1 py-4 bg-slate-50 text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-100 hover:bg-slate-100 transition-colors">Reports</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white p-12 rounded-[3.5rem] border border-slate-50 shadow-2xl shadow-slate-200/20">
            <h3 className="text-2xl font-black text-slate-900 mb-10 tracking-tight">Enterprise Membership Hub</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] border-b border-slate-50">
                    <th className="pb-8 pl-6">Registered Member</th>
                    <th className="pb-8">Vehicle & Fleet</th>
                    <th className="pb-8">Activity Index</th>
                    <th className="pb-8">Member Status</th>
                    <th className="pb-8 text-right pr-6">Management</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[1,2,3,4,5].map(i => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-8 pl-6 flex items-center gap-5">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i}&backgroundColor=b6e3f4`} className="w-14 h-14 rounded-2xl object-cover ring-4 ring-slate-50 group-hover:ring-white transition-all shadow-xl shadow-slate-200/30" />
                        <div>
                          <p className="text-base font-black text-slate-900">Member ID_{i}4492</p>
                          <p className="text-[11px] text-slate-400 font-bold tracking-tight">premium_user_{i}@enterprise.com</p>
                        </div>
                      </td>
                      <td className="py-8">
                        <div className="flex flex-col gap-1">
                          <p className="text-sm font-black text-slate-600 uppercase tracking-widest">PZE-1{i}34</p>
                          <p className="text-[10px] text-slate-400 font-medium">Enterprise Fleet Unit</p>
                        </div>
                      </td>
                      <td className="py-8">
                        <div className="flex items-center gap-2">
                           <div className="flex-1 h-1.5 bg-slate-100 rounded-full max-w-[100px] overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.random() * 100}%` }}></div>
                           </div>
                           <span className="text-[10px] font-black text-emerald-600">{Math.floor(Math.random() * 50)}</span>
                        </div>
                      </td>
                      <td className="py-8">
                        <span className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]">Verified</span>
                      </td>
                      <td className="py-8 text-right pr-6">
                        <button onClick={() => alert("Action: Review Member Profile")} className="p-3 bg-white text-slate-300 hover:text-slate-900 rounded-2xl border border-slate-100 shadow-sm transition-all active:scale-90">
                          <MoreVertical size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === 'reports' || activeTab === 'settings') && (
          <div className="flex flex-col items-center justify-center py-40 bg-white rounded-[4rem] border border-slate-100 border-dashed shadow-inner">
             <div className="w-32 h-32 bg-slate-50 rounded-[3rem] flex items-center justify-center text-slate-200 mb-10 relative">
               <Settings size={64} className="animate-spin-slow" />
               <div className="absolute inset-0 border-2 border-slate-100 rounded-[3rem] animate-ping opacity-20"></div>
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Control Under Development</h3>
             <p className="text-slate-400 font-medium max-w-sm text-center leading-relaxed">This module is being fine-tuned with enterprise-grade features for production deployment.</p>
          </div>
        )}
      </main>

      {/* Enhanced Modal */}
      {showLotModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[200] flex items-center justify-center p-8 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[4rem] p-16 shadow-[0_50px_100px_rgba(0,0,0,0.5)] animate-in zoom-in slide-in-from-bottom-12 duration-500">
            <div className="w-20 h-20 bg-emerald-500 rounded-[2rem] flex items-center justify-center text-white mb-10 shadow-2xl shadow-emerald-200">
               <ParkingCircle size={40} strokeWidth={3} />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Register New Zone</h3>
            <p className="text-slate-400 text-lg font-medium mb-12 leading-relaxed">Deploy new smart infrastructure and define strategic parking boundaries.</p>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Geographic Zone Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. South Terminal Hub" 
                  value={newLotName}
                  onChange={(e) => setNewLotName(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-[2rem] py-6 px-10 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-900 shadow-inner" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Base Strategic Rate</label>
                <div className="relative">
                  <span className="absolute left-10 top-1/2 -translate-y-1/2 font-black text-emerald-600 text-xl">₱</span>
                  <input 
                    type="number" 
                    placeholder="50" 
                    value={newLotRate}
                    onChange={(e) => setNewLotRate(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border-2 border-slate-50 rounded-[2rem] py-6 pl-16 pr-10 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-black text-slate-900 text-xl shadow-inner" 
                  />
                </div>
              </div>
              <div className="pt-8 flex gap-6">
                <button onClick={() => setShowLotModal(false)} className="flex-1 py-6 text-slate-400 font-black uppercase tracking-[0.3em] text-xs hover:text-slate-900 transition-colors">Discard Draft</button>
                <button onClick={handleInitializeZone} className="flex-1 py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-emerald-500 transition-all active:scale-95">Initialize Zone</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
