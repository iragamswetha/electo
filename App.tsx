
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Zap, 
  Thermometer, 
  AlertTriangle, 
  Bell, 
  Settings, 
  LayoutDashboard, 
  Box, 
  History,
  Info,
  BrainCircuit,
  Power,
  RefreshCw,
  Cpu,
  Calculator,
  Home as HomeIcon,
  Building2,
  Factory
} from 'lucide-react';
import MetricCard from './components/MetricCard';
import SafetyRadar from './components/SafetyRadar';
import SafetySimulator from './components/SafetySimulator';
import { INITIAL_DEVICES, SAFETY_CONFIG } from './constants';
import { SafetyLevel, SensorData, AlertEvent, SmartInsight, Device, DeviceCategory } from './types';
import { computeLocalSafetyAudit } from './utils/safetyEngine';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [deviceFilter, setDeviceFilter] = useState<DeviceCategory | 'All'>('All');
  const [devices] = useState<Device[]>(INITIAL_DEVICES);
  const [selectedDeviceId, setSelectedDeviceId] = useState(devices[0].id);
  const [currentMetrics, setCurrentMetrics] = useState<SensorData>({
    voltage: 231.4,
    current: 4.2,
    frequency: 50.0,
    temperature: 32.5,
    leakage: 2.1,
    timestamp: new Date().toISOString()
  });
  const [history, setHistory] = useState<SensorData[]>([]);
  const [alerts, setAlerts] = useState<AlertEvent[]>([]);
  const [insight, setInsight] = useState<SmartInsight | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMetrics(prev => {
        const next = {
          voltage: parseFloat((prev.voltage + (Math.random() - 0.5) * 1.5).toFixed(1)),
          current: parseFloat((prev.current + (Math.random() - 0.5) * 0.4).toFixed(2)),
          frequency: parseFloat((50 + (Math.random() - 0.5) * 0.05).toFixed(2)),
          temperature: parseFloat((prev.temperature + (Math.random() - 0.5) * 0.1).toFixed(1)),
          leakage: parseFloat((prev.leakage + (Math.random() - 0.5) * 0.1).toFixed(2)),
          timestamp: new Date().toISOString()
        };
        
        if (Math.random() > 0.98) {
          const newAlert: AlertEvent = {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: next.timestamp,
            type: 'Variance Warning',
            severity: SafetyLevel.WARNING,
            message: `Unusual load detected on asset ${selectedDeviceId}.`,
            resolved: false
          };
          setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
        }

        setHistory(h => [...h.slice(-19), next]);
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [selectedDeviceId]);

  const runSmartAnalysis = useCallback(async () => {
    setIsAnalyzing(true);
    // Simulate complex calculation time
    setTimeout(() => {
      const selectedDevice = devices.find(d => d.id === selectedDeviceId);
      const result = computeLocalSafetyAudit(currentMetrics, selectedDevice?.name || 'Main Asset', selectedDevice?.category);
      setInsight(result);
      setIsAnalyzing(false);
    }, 1200);
  }, [currentMetrics, selectedDeviceId, devices]);

  const filteredDevices = useMemo(() => {
    if (deviceFilter === 'All') return devices;
    return devices.filter(d => d.category === deviceFilter);
  }, [devices, deviceFilter]);

  const getCategoryIcon = (category: DeviceCategory) => {
    switch(category) {
      case 'Home': return <HomeIcon size={16} />;
      case 'Commercial': return <Building2 size={16} />;
      case 'Industrial': return <Factory size={16} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#020617]">
      <aside className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col fixed h-full z-10 shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="text-white" size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight">ElectroSafe <span className="text-rose-600">Pro</span></span>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>
            <LayoutDashboard size={20} /> <span className="font-medium">Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('simulator')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'simulator' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>
            <Calculator size={20} /> <span className="font-medium">Safety Simulator</span>
          </button>
          <button onClick={() => setActiveTab('devices')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'devices' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>
            <Box size={20} /> <span className="font-medium">Device Fleet</span>
          </button>
          <button onClick={() => setActiveTab('history')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'history' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>
            <History size={20} /> <span className="font-medium">Event Log</span>
          </button>
        </nav>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">
              {activeTab === 'dashboard' ? 'Safety Intelligence' : activeTab === 'simulator' ? 'Parameter Simulator' : 'Fleet Management'}
            </h1>
            <p className="text-slate-400 text-sm">Automated local monitoring across Home, Commercial, and Industrial sectors.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-tighter">Diagnostic Engine: Active</span>
             </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 xl:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard label="Voltage" value={currentMetrics.voltage} unit="V" icon={Zap} color="amber" />
                <MetricCard label="Current" value={currentMetrics.current} unit="A" icon={Activity} color="emerald" />
                <MetricCard label="Asset Temp" value={currentMetrics.temperature} unit="°C" icon={Thermometer} color="rose" />
                <MetricCard label="Leakage" value={currentMetrics.leakage} unit="mA" icon={ShieldCheck} color="blue" />
              </div>
              <SafetyRadar />
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative overflow-hidden shadow-inner">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold flex items-center gap-2"><Cpu size={20} className="text-indigo-400" /> Smart Diagnostic Audit</h3>
                  <button onClick={runSmartAnalysis} disabled={isAnalyzing} className="px-4 py-2 bg-indigo-600/10 text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-600/20 transition-all flex items-center gap-2 border border-indigo-600/20">
                    <RefreshCw size={14} className={isAnalyzing ? 'animate-spin' : ''} /> Perform Audit
                  </button>
                </div>
                {isAnalyzing ? (
                  <div className="py-12 flex flex-col items-center justify-center text-slate-500 gap-4"><Cpu className="animate-spin text-indigo-500" size={48} /><p className="font-medium">Calculating electrical harmonics and risk vectors...</p></div>
                ) : insight ? (
                  <div className="grid md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="md:col-span-2 text-slate-300 text-sm leading-relaxed border-l-2 border-indigo-500/50 pl-4">{insight.analysis}</div>
                    <div className="text-center p-6 bg-slate-950 rounded-xl border border-slate-800 shadow-xl">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-2">System Safety Score</p>
                      <div className={`text-5xl font-black mb-2 ${insight.safetyScore > 80 ? 'text-emerald-500' : 'text-rose-500'}`}>{insight.safetyScore}%</div>
                      <div className="w-full bg-slate-800 h-2 rounded-full"><div className={`${insight.safetyScore > 80 ? 'bg-emerald-500' : 'bg-rose-500'} h-full transition-all duration-1000`} style={{width: `${insight.safetyScore}%`}}></div></div>
                    </div>
                  </div>
                ) : <div className="py-12 text-center text-slate-600 text-sm italic border-2 border-dashed border-slate-800 rounded-xl">Run system audit for real-time electrical safety intelligence.</div>}
              </div>
            </div>
            <div className="col-span-12 xl:col-span-4 space-y-8">
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2"><Activity size={18} className="text-rose-500" /> Alert Stream</h3>
                <div className="space-y-4 max-h-[500px] overflow-y-auto">
                  {alerts.map(a => (
                    <div key={a.id} className="p-4 bg-slate-950 border-l-4 border-amber-500 rounded-r-xl shadow-md">
                      <div className="flex justify-between text-[10px] text-slate-500 mb-1 font-bold uppercase"><span>{a.type}</span><span>{new Date(a.timestamp).toLocaleTimeString()}</span></div>
                      <p className="text-xs text-slate-300">{a.message}</p>
                    </div>
                  ))}
                  {alerts.length === 0 && <p className="text-center text-slate-600 py-10 italic">System clear. No active alerts.</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'simulator' && <SafetySimulator devices={devices} liveMetrics={currentMetrics} />}

        {activeTab === 'devices' && (
          <div className="space-y-8">
             <div className="flex gap-2">
               {(['All', 'Home', 'Commercial', 'Industrial'] as const).map(cat => (
                 <button 
                  key={cat} 
                  onClick={() => setDeviceFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${deviceFilter === cat ? 'bg-rose-600 text-white shadow-lg' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'}`}
                 >
                   {cat}
                 </button>
               ))}
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDevices.map(device => (
                  <div key={device.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/50 transition-all group cursor-pointer shadow-lg hover:shadow-indigo-500/10">
                     <div className="flex justify-between items-start mb-6">
                        <div className={`p-3 rounded-xl ${device.category === 'Home' ? 'bg-emerald-500/10 text-emerald-500' : device.category === 'Commercial' ? 'bg-blue-500/10 text-blue-400' : 'bg-rose-500/10 text-rose-500'}`}>
                           {getCategoryIcon(device.category)}
                        </div>
                        <div className={`w-2 h-2 rounded-full ${device.status === 'online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-600'}`}></div>
                     </div>
                     <h3 className="text-lg font-bold mb-1 text-slate-200">{device.name}</h3>
                     <p className="text-slate-500 text-xs mb-4">{device.location}</p>
                     <div className="flex justify-between text-[10px] font-bold text-slate-400 border-t border-slate-800 pt-4 uppercase tracking-widest">
                        <span>{device.loadType}</span>
                        <span className="text-slate-600">{device.id}</span>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'history' && (
           <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
             <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-500 uppercase font-bold">
                  <tr>
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">Asset</th>
                    <th className="p-4">Event</th>
                    <th className="p-4">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {alerts.map(e => (
                    <tr key={e.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="p-4 text-slate-400 mono">{new Date(e.timestamp).toLocaleString()}</td>
                      <td className="p-4 font-bold text-slate-300">{selectedDeviceId}</td>
                      <td className="p-4 text-slate-400">{e.message}</td>
                      <td className="p-4"><span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded font-bold uppercase text-[9px]">{e.severity}</span></td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        )}
      </main>
    </div>
  );
};

export default App;
