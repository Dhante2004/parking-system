
import React, { useState } from 'react';
import MobileApp from './components/MobileApp';
import AdminDashboard from './components/AdminDashboard';
import { Smartphone, Monitor } from 'lucide-react';
import { MOCK_LOTS } from './constants';
import { ParkingLot, SlotStatus } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'mobile' | 'admin'>('mobile');
  const [lots, setLots] = useState<ParkingLot[]>(MOCK_LOTS);
  const [userBalance, setUserBalance] = useState(1450);
  const [history, setHistory] = useState<any[]>([
    { id: 'h1', lotName: 'Emerald City Plaza', slot: 'B12', date: 'Oct 12, 2023', amount: '₱120.00', duration: '2h 15m' },
    { id: 'h2', lotName: 'Sky Harbor Parking', slot: 'A4', date: 'Oct 10, 2023', amount: '₱50.00', duration: '45m' }
  ]);

  const updateLotSlot = (lotId: string, slotId: string, newStatus: SlotStatus) => {
    setLots(prev => prev.map(lot => {
      if (lot.id !== lotId) return lot;
      const newSlots = lot.slots.map(s => s.id === slotId ? { ...s, status: newStatus } : s);
      const availableCount = newSlots.filter(s => s.status === SlotStatus.AVAILABLE).length;
      return { ...lot, slots: newSlots, availableSlots: availableCount };
    }));
  };

  const addNewLot = (name: string, location: string, rate: number) => {
    const newLot: ParkingLot = {
      id: `lot-${Date.now()}`,
      name,
      location,
      totalSlots: 20,
      availableSlots: 20,
      coordinates: { lat: 14.6, lng: 121.0 },
      slots: Array.from({ length: 20 }, (_, i) => ({
        id: `s-${Date.now()}-${i}`,
        label: `Z${i + 1}`,
        status: SlotStatus.AVAILABLE,
        type: 'Regular',
        pricePerHour: rate
      }))
    };
    setLots(prev => [newLot, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-[Poppins]">
      {/* Top View Switcher */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex bg-white/80 backdrop-blur-md p-2 rounded-2xl shadow-2xl border border-white/50 ring-1 ring-black/5">
        <button
          onClick={() => setActiveView('mobile')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeView === 'mobile' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <Smartphone size={18} />
          User App
        </button>
        <button
          onClick={() => setActiveView('admin')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeView === 'admin' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <Monitor size={18} />
          Admin Dashboard
        </button>
      </div>

      <div className="flex-1 w-full relative">
        {activeView === 'mobile' ? (
          <div className="w-full min-h-screen bg-white flex items-center justify-center">
             <div className="w-full h-full max-w-md bg-white shadow-2xl md:border-x border-slate-100 min-h-screen relative overflow-hidden">
                <MobileApp 
                  lots={lots} 
                  userBalance={userBalance} 
                  setUserBalance={setUserBalance}
                  history={history}
                  setHistory={setHistory}
                  updateLotSlot={updateLotSlot}
                />
             </div>
          </div>
        ) : (
          <AdminDashboard 
            lots={lots} 
            setLots={setLots} 
            updateLotSlot={updateLotSlot}
            addNewLot={addNewLot}
            onLogout={() => {
              alert("Admin Session Ended Safely.");
              setActiveView('mobile');
            }}
          />
        )}
      </div>

      {/* Floating Info */}
      <div className="fixed bottom-6 right-6 z-[100] bg-white p-4 rounded-2xl shadow-xl border border-emerald-100 max-w-xs text-xs pointer-events-none md:block hidden">
        <p className="font-bold text-emerald-700 mb-1 flex items-center gap-1">
          <Smartphone size={12} /> PROTOTYPE SYNC
        </p>
        <p className="text-slate-500">
          State is synchronized between views. Try adding a lot in Admin or changing a slot status to see it reflect in the User app.
        </p>
      </div>
    </div>
  );
};

export default App;
