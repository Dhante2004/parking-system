
import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Search, 
  Clock, 
  CreditCard, 
  User as UserIcon, 
  Navigation, 
  QrCode,
  Bell,
  ChevronLeft,
  CheckCircle2,
  Car,
  ChevronRight,
  LogOut,
  Wallet,
  Settings,
  ShieldCheck,
  Zap,
  Accessibility
} from 'lucide-react';
import { MOCK_IMAGES } from '../constants';
import { ParkingLot, ParkingSlot, SlotStatus } from '../types';

interface MobileAppProps {
  lots: ParkingLot[];
  userBalance: number;
  setUserBalance: React.Dispatch<React.SetStateAction<number>>;
  history: any[];
  setHistory: React.Dispatch<React.SetStateAction<any[]>>;
  updateLotSlot: (lotId: string, slotId: string, newStatus: SlotStatus) => void;
}

const MobileApp: React.FC<MobileAppProps> = ({ 
  lots, 
  userBalance, 
  setUserBalance, 
  history, 
  setHistory, 
  updateLotSlot 
}) => {
  const [view, setView] = useState<'home' | 'details' | 'reserve' | 'timer' | 'history' | 'profile'>('home');
  const [selectedLot, setSelectedLot] = useState<ParkingLot | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [activeSession, setActiveSession] = useState(false);
  const [timer, setTimer] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasNewNotifications, setHasNewNotifications] = useState(true);

  useEffect(() => {
    let interval: any;
    if (activeSession) {
      interval = setInterval(() => setTimer(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [activeSession]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredLots = lots.filter(lot => 
    lot.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    lot.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleReservation = () => {
    if (selectedLot && selectedSlot) {
      updateLotSlot(selectedLot.id, selectedSlot.id, SlotStatus.RESERVED);
      setView('reserve');
    }
  };

  const handleCheckout = () => {
    const cost = Math.max(1, Math.ceil(timer / 3600)) * 50;
    if (userBalance < cost) {
      alert("Insufficient Balance. Please top up in the Wallet.");
      setView('history');
      return;
    }

    if (selectedLot && selectedSlot) {
      updateLotSlot(selectedLot.id, selectedSlot.id, SlotStatus.AVAILABLE);
      setUserBalance(prev => prev - cost);
      setHistory(prev => [{
        id: Date.now().toString(),
        lotName: selectedLot.name,
        slot: selectedSlot.label,
        date: new Date().toLocaleDateString(),
        amount: `₱${cost.toFixed(2)}`,
        duration: formatTime(timer)
      }, ...prev]);
      setActiveSession(false);
      setTimer(0);
      setView('history');
    }
  };

  const handleTopUp = () => {
    const amount = 500;
    setUserBalance(prev => prev + amount);
    alert(`₱${amount} added to your wallet!`);
  };

  const handleWithdraw = () => {
    if (userBalance >= 100) {
      setUserBalance(prev => prev - 100);
      alert("Withdrawal of ₱100.00 initiated.");
    } else {
      alert("Minimum withdrawal is ₱100.00");
    }
  };

  const renderHome = () => (
    <div className="flex flex-col h-full bg-slate-50 font-[Poppins]">
      <header className="p-6 bg-white flex items-center justify-between rounded-b-[2.5rem] shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 overflow-hidden ring-4 ring-emerald-50">
            <img src={MOCK_IMAGES.avatar} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Welcome back,</p>
            <h1 className="font-extrabold text-lg text-slate-900 leading-tight">Alex Johnston</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              setHasNewNotifications(false);
              alert("System Update: All parking nodes online.");
            }}
            className="p-2.5 bg-slate-50 rounded-2xl relative hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
          >
            <Bell size={20} />
            {hasNewNotifications && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            )}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar pb-32">
        <div className="relative group mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search parking lots..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-[1.5rem] py-4 pl-12 pr-4 shadow-xl shadow-slate-200/40 focus:ring-4 focus:ring-emerald-500/5 transition-all text-sm font-medium outline-none"
          />
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-extrabold text-slate-900 tracking-tight">Active Vehicles</h2>
            <button onClick={() => alert("Fleet management available in Pro version.")} className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">Manage</button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {[
              { id: 1, name: 'Porsche Taycan', plate: 'PZE-4492', img: MOCK_IMAGES.car1 },
              { id: 2, name: 'BMW M4 Competition', plate: 'ABC-1234', img: MOCK_IMAGES.car2 },
            ].map(car => (
              <div key={car.id} className="min-w-[240px] bg-white p-4 rounded-[2rem] shadow-lg shadow-slate-200/50 border border-slate-50 flex items-center gap-4">
                <img src={car.img} className="w-16 h-16 rounded-2xl object-cover" />
                <div>
                  <h3 className="text-xs font-black text-slate-900 leading-tight mb-0.5">{car.name}</h3>
                  <p className="text-[10px] font-bold text-slate-400">{car.plate}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <ShieldCheck size={10} className="text-emerald-500" />
                    <span className="text-[9px] font-bold text-emerald-600">Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4 flex justify-between items-center">
          <h2 className="font-extrabold text-slate-900 tracking-tight">Nearby Available</h2>
          <button onClick={() => alert("Interactive Map initializing...")} className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">View Map</button>
        </div>
        <div className="space-y-4">
          {filteredLots.map(lot => (
            <div 
              key={lot.id} 
              onClick={() => { setSelectedLot(lot); setView('details'); }}
              className="group bg-white p-4 rounded-[2.5rem] shadow-xl shadow-slate-200/30 border border-transparent hover:border-emerald-500 transition-all cursor-pointer flex items-center gap-4 active:scale-95"
            >
              <div className="relative">
                <img src={lot.id.startsWith('lot-1') ? MOCK_IMAGES.lot1 : lot.id.startsWith('lot-2') ? MOCK_IMAGES.lot2 : 'https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&w=800&q=80'} className="w-24 h-24 rounded-[2rem] object-cover" />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-lg">
                  <Navigation size={12} className="text-emerald-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-slate-900 text-sm mb-1">{lot.name}</h3>
                <p className="text-[10px] text-slate-400 font-medium mb-3 flex items-center gap-1">
                  <MapPin size={10} /> {lot.location}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 text-[9px] font-black rounded-full uppercase tracking-wider ${lot.availableSlots > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                      {lot.availableSlots} Open
                    </span>
                    <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[9px] font-black rounded-full uppercase tracking-wider">
                      ₱50/hr
                    </span>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-sm bg-white/80 backdrop-blur-xl border border-white p-3 rounded-[2.5rem] shadow-2xl shadow-slate-300/50 flex justify-around items-center z-50">
        {[
          { id: 'home', icon: MapPin },
          { id: 'timer', icon: Clock },
          { id: 'history', icon: Wallet },
          { id: 'profile', icon: UserIcon },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setView(item.id as any)} 
            className={`p-4 rounded-3xl transition-all relative ${view === item.id ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-200' : 'text-slate-300 hover:text-slate-500'}`}
          >
            <item.icon size={22} strokeWidth={3} />
            {view === item.id && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full border-2 border-emerald-500"></span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );

  const renderDetails = () => (
    <div className="flex flex-col h-full bg-slate-50 font-[Poppins]">
      <div className="relative h-[300px]">
        <img src={selectedLot?.id.startsWith('lot-1') ? MOCK_IMAGES.lot1 : MOCK_IMAGES.lot2} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
        <button 
          onClick={() => setView('home')} 
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-xl text-white p-3 rounded-2xl border border-white/30 active:scale-95 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="absolute bottom-10 left-6 right-6 text-white">
          <span className="px-3 py-1 bg-emerald-500 rounded-full text-[10px] font-black uppercase tracking-widest mb-3 inline-block shadow-lg">Open 24/7</span>
          <h2 className="text-2xl font-black mb-1 tracking-tight">{selectedLot?.name}</h2>
          <p className="text-slate-300 text-xs font-medium flex items-center gap-2">
            <MapPin size={12} className="text-emerald-400" />
            {selectedLot?.location}
          </p>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-t-[3rem] -mt-8 relative px-6 pt-8 overflow-y-auto pb-24 custom-scrollbar">
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-white p-4 rounded-[1.5rem] text-center shadow-lg shadow-slate-200/50">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Total</p>
            <p className="font-extrabold text-slate-900 text-lg">{selectedLot?.totalSlots}</p>
          </div>
          <div className="bg-emerald-500 p-4 rounded-[1.5rem] text-center shadow-lg shadow-emerald-200">
            <p className="text-[9px] font-black text-white/70 uppercase tracking-widest mb-0.5">Free</p>
            <p className="font-extrabold text-white text-lg">{selectedLot?.availableSlots}</p>
          </div>
          <div className="bg-white p-4 rounded-[1.5rem] text-center shadow-lg shadow-slate-200/50">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Rate</p>
            <p className="font-extrabold text-slate-900 text-lg">₱50</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h3 className="font-extrabold text-slate-900 text-base">Select Slot</h3>
          <div className="flex gap-3">
             <div className="flex items-center gap-1">
               <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Free</span>
             </div>
             <div className="flex items-center gap-1">
               <div className="w-2 h-2 bg-slate-200 rounded-full"></div>
               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Busy</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mb-10">
          {selectedLot?.slots.slice(0, 20).map(slot => (
            <button
              key={slot.id}
              disabled={slot.status !== SlotStatus.AVAILABLE}
              onClick={() => setSelectedSlot(slot)}
              className={`
                aspect-square rounded-2xl flex flex-col items-center justify-center border-2 transition-all relative
                ${slot.status === SlotStatus.OCCUPIED || slot.status === SlotStatus.RESERVED ? 'bg-slate-100 border-slate-100 text-slate-400 cursor-not-allowed' : 'bg-white border-white text-slate-600 hover:border-emerald-200'}
                ${selectedSlot?.id === slot.id ? 'bg-emerald-500 border-emerald-500 text-white shadow-xl shadow-emerald-200 scale-110 z-10' : 'shadow-md shadow-slate-200/50'}
              `}
            >
              {slot.type === 'EV' && <Zap size={10} className={`absolute top-1.5 right-1.5 ${selectedSlot?.id === slot.id ? 'text-white' : 'text-amber-500'}`} />}
              {slot.type === 'PWD' && <Accessibility size={10} className={`absolute top-1.5 right-1.5 ${selectedSlot?.id === slot.id ? 'text-white' : 'text-blue-500'}`} />}
              <span className="text-xs font-black">{slot.label}</span>
            </button>
          ))}
        </div>

        <button 
          disabled={!selectedSlot}
          onClick={handleReservation}
          className={`w-full py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 ${selectedSlot ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
        >
          Confirm Reservation
        </button>
      </div>
    </div>
  );

  const renderTimer = () => (
    <div className="flex flex-col h-full bg-slate-900 p-6 text-white relative overflow-hidden font-[Poppins]">
      <div className={`absolute top-0 left-0 right-0 h-1/2 bg-emerald-500/10 blur-[120px] transition-opacity duration-1000 ${activeSession ? 'opacity-100' : 'opacity-0'}`}></div>
      
      {!activeSession ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
           <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 border border-white/10">
             <Clock size={32} className="text-emerald-500" />
           </div>
           <h2 className="text-2xl font-black mb-3 tracking-tight">No Active Session</h2>
           <p className="text-slate-400 text-xs mb-10 font-medium leading-relaxed max-w-[180px]">Secure your spot now to track your parking in real-time.</p>
           <button onClick={() => setView('home')} className="px-10 py-4 bg-emerald-500 text-white font-black rounded-[1.5rem] uppercase text-[10px] tracking-[0.2em] shadow-2xl shadow-emerald-900/40 hover:scale-105 active:scale-95 transition-all">
             Start Exploring
           </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-10 relative z-10">
            <div>
              <h2 className="text-lg font-black uppercase tracking-tighter">Live Session</h2>
              <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest mt-1">Status: Secured</p>
            </div>
            <div className="bg-white/10 p-2.5 rounded-xl border border-white/10 shadow-xl backdrop-blur-md">
              <QrCode size={24} />
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center relative z-10">
            <div className="relative mb-12">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border-[1px] border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-2 z-10">Elapsed</p>
                <p className="text-4xl sm:text-5xl font-bold tracking-tighter tabular-nums z-10">{formatTime(timer)}</p>
              </div>
              <div className="absolute -inset-3 rounded-full border-[3px] border-emerald-500 border-t-transparent animate-spin-slow"></div>
            </div>

            <div className="w-full bg-white/5 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/10 mb-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Zone</p>
                  <p className="font-bold text-xs text-white truncate">{selectedLot?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Slot</p>
                  <p className="font-black text-lg text-emerald-400">{selectedSlot?.label}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping"></div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Billing</p>
                </div>
                <p className="text-2xl font-black tracking-tight text-white">₱{(Math.max(1, Math.ceil(timer / 3600)) * 50).toFixed(2)}</p>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full py-5 bg-white text-slate-900 font-black rounded-[2rem] shadow-2xl shadow-emerald-500/20 uppercase tracking-[0.3em] hover:bg-emerald-50 active:scale-95 transition-all text-[10px]"
            >
              Checkout & Pay
            </button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="w-full h-full min-h-screen bg-white overflow-hidden relative font-[Poppins]">
       {view === 'home' && renderHome()}
       {view === 'details' && renderDetails()}
       {view === 'reserve' && (
         <div className="h-full bg-white flex flex-col p-6 pt-16 items-center text-center font-[Poppins]">
           <div className="w-24 h-24 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-xl shadow-emerald-500/10">
              <Car size={48} className="text-emerald-500" />
           </div>
           <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Slot Reserved!</h2>
           <p className="text-slate-400 text-xs font-medium mb-10 leading-relaxed max-w-[220px]">
             We've secured <span className="text-slate-900 font-bold">Slot {selectedSlot?.label}</span> for you. Please check in within 15 minutes.
           </p>
           <div className="w-full bg-slate-50 p-6 rounded-[2rem] border border-slate-100 mb-10">
             <div className="flex justify-between items-center mb-3">
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Rate</span>
               <span className="font-extrabold text-slate-900 text-sm">₱50.00/hr</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Fee</span>
               <span className="font-extrabold text-emerald-600 text-sm">₱0.00</span>
             </div>
           </div>
           <button 
             onClick={() => { setActiveSession(true); setView('timer'); }}
             className="w-full py-5 bg-slate-900 text-white font-black rounded-[2rem] uppercase tracking-[0.2em] text-[10px] shadow-2xl active:scale-95 transition-all"
           >
             Start Parking Session
           </button>
         </div>
       )}
       {view === 'history' && (
         <div className="flex flex-col h-full bg-slate-50 p-6 pt-12 font-[Poppins]">
            <h2 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">Your Wallet</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8">Activity & Funds</p>
            
            <div className="bg-emerald-500 p-6 rounded-[2.5rem] text-white shadow-2xl shadow-emerald-200 mb-8 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-6 -mt-6"></div>
              <div className="flex justify-between items-start mb-4">
                <Wallet size={24} />
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/60">Balance</span>
              </div>
              <p className="text-3xl font-extrabold tracking-tighter mb-4">₱{userBalance.toFixed(2)}</p>
              <div className="flex gap-2">
                <button onClick={handleTopUp} className="flex-1 bg-white/20 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest backdrop-blur-xl hover:bg-white/30 transition-all">Top Up</button>
                <button onClick={handleWithdraw} className="flex-1 bg-white/20 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest backdrop-blur-xl hover:bg-white/30 transition-all">Withdraw</button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 pb-32">
              <h3 className="font-extrabold text-slate-900 mb-4 text-sm">Recent Activity</h3>
              <div className="space-y-3">
                {history.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-[1.75rem] border border-slate-50 shadow-md shadow-slate-200/30 flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                      <Clock size={18} strokeWidth={3} />
                    </div>
                    <div className="flex-1">
                      <p className="font-black text-slate-900 text-xs leading-tight">{item.lotName}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{item.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-slate-900 text-xs">{item.amount}</p>
                      <p className="text-[8px] text-emerald-600 font-black uppercase">{item.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
         </div>
       )}
       {view === 'profile' && (
         <div className="flex flex-col h-full bg-slate-50 p-6 pt-12 font-[Poppins]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Profile</h2>
              <button onClick={() => alert("Profile settings coming soon.")} className="p-2.5 bg-white rounded-xl text-slate-400 hover:text-emerald-500 transition-colors shadow-lg shadow-slate-200/50">
                <Settings size={20} />
              </button>
            </div>

            <div className="flex flex-col items-center mb-10">
              <div className="relative mb-4">
                <div className="w-24 h-24 rounded-[2.5rem] bg-emerald-50 overflow-hidden border-4 border-white shadow-xl">
                  <img src={MOCK_IMAGES.avatar} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-lg border-2 border-white shadow-lg">
                  <ShieldCheck size={14} />
                </div>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-0.5 tracking-tight">Alex Johnston</h3>
              <p className="text-[8px] font-black text-emerald-600 uppercase tracking-[0.2em] bg-emerald-50 px-3 py-1 rounded-full">Pro Member</p>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar pb-32">
              {[
                { label: 'Vehicle details', val: 'Tesla Model 3 • PZE-4492', icon: Car },
                { label: 'Payment methods', val: 'Visa •••• 4492', icon: CreditCard },
                { label: 'Saved Locations', val: '5 Parking Zones', icon: MapPin },
                { label: 'Privacy & Security', val: '2FA Enabled', icon: ShieldCheck },
              ].map((item, idx) => (
                <div key={idx} onClick={() => alert(`Reviewing ${item.label}...`)} className="bg-white p-4 rounded-[1.75rem] shadow-md shadow-slate-200/20 flex items-center justify-between group cursor-pointer hover:border-emerald-500 border border-transparent transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                      <p className="text-xs font-bold text-slate-900">{item.val}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </div>
              ))}
              
              <button 
                onClick={() => {
                  alert("Signed out successfully.");
                  setView('home');
                }}
                className="w-full flex items-center justify-center gap-2 py-5 text-rose-500 font-black uppercase tracking-widest text-[10px] hover:bg-rose-50 rounded-[1.5rem] transition-all"
              >
                <LogOut size={14} /> Sign Out Account
              </button>
            </div>
         </div>
       )}
    </div>
  );
};

export default MobileApp;
