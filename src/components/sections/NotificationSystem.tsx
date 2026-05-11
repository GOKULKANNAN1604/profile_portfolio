import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaWifi, FaCheckCircle, FaExclamationTriangle, FaHospital, FaClock, FaHdd, FaTerminal, FaCode } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

interface Notification {
  id: number;
  type: 'success' | 'warning' | 'info';
  hospital: string;
  message: string;
  time: string;
  isNew?: boolean;
}

const NotificationSystem: React.FC = () => {
  const { theme, darkMode } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, type: 'success', hospital: 'St. Metropolitan', message: 'MRI Study #8291 Uploaded Successfully', time: 'Just now', isNew: false },
    { id: 2, type: 'info', hospital: 'City General', message: 'New Signout Request: Dr. Smith', time: '2 mins ago', isNew: false },
  ]);
  const [logs, setLogs] = useState<string[]>(['[System] WebSocket connection established...', '[System] Subscribed to channel: clinical_alerts']);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Simulate incoming WebSocket notifications
  useEffect(() => {
    const newEvents = [
      { type: 'success', hospital: 'London Imaging', message: 'CT Abdomen processed and ready' },
      { type: 'info', hospital: 'St. Metropolitan', message: 'Template updated by Admin' },
      { type: 'warning', hospital: 'General Health', message: 'System Maintenance scheduled' },
      { type: 'success', hospital: 'Neuro Center', message: 'Diagnostic Report #441 Signed' }
    ] as const;

    const timer = setInterval(() => {
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];
      const eventId = Date.now();
      
      const newNotif: Notification = {
        id: eventId,
        ...randomEvent,
        time: 'Just now',
        isNew: true
      };

      setNotifications(prev => [newNotif, ...prev.map(n => ({ ...n, isNew: false })).slice(0, 3)]);
      setLogs(prev => [...prev, `[WebSocket] Incoming Frame: { event: "${randomEvent.type}", hospital: "${randomEvent.hospital}" }`]);
      
      // Auto-remove "New" status after 3 seconds
      setTimeout(() => {
        setNotifications(prev => prev.map(n => n.id === eventId ? { ...n, isNew: false } : n));
      }, 3000);

    }, 5000); // Faster updates for better understanding

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="notifications" className="py-24 px-6 overflow-hidden min-h-screen" style={{ background: theme.bg }}>
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Technical Context */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 sticky top-32"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-500 text-xs font-black uppercase tracking-widest border border-blue-500/20">
              <FaWifi className="animate-pulse" /> Live WebSocket Simulator
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4 leading-tight" style={{ color: theme.heading }}>Event-Driven Architecture</h2>
            <p className="opacity-50 font-medium leading-relaxed" style={{ color: theme.textSecondary }}>
              This simulation demonstrates how the SunVista backend pushes clinical state changes to the frontend using <b>Django Channels & Redis Pub/Sub</b>. Watch the feed and technical logs for real-time orchestration.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl border bg-white/5 backdrop-blur-sm" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <FaClock className="text-blue-500 mb-3 text-xl" />
                <h4 className="text-[10px] font-black uppercase opacity-40 mb-1" style={{ color: theme.text }}>Update Latency</h4>
                <p className="text-3xl font-black text-blue-500 tracking-tighter">Real-Time</p>
              </div>
              <div className="p-6 rounded-3xl border bg-white/5 backdrop-blur-sm" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <FaCode className="text-purple-500 mb-3 text-xl" />
                <h4 className="text-[10px] font-black uppercase opacity-40 mb-1" style={{ color: theme.text }}>Data Format</h4>
                <p className="text-3xl font-black text-purple-500 tracking-tighter">JSON/WS</p>
              </div>
            </div>

            {/* Technical Log Panel */}
            <div className="rounded-3xl border bg-black/40 overflow-hidden font-mono text-[10px]" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <div className="bg-white/5 px-4 py-2 flex items-center justify-between border-b border-white/5">
                <span className="text-gray-400 flex items-center gap-2"><FaTerminal /> System Logs</span>
                <span className="text-green-500 animate-pulse">● Running</span>
              </div>
              <div className="p-4 h-48 overflow-y-auto space-y-1 custom-scrollbar">
                {logs.map((log, i) => (
                  <div key={i} className="text-blue-400/80">
                    <span className="text-gray-600 mr-2">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                    {log}
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>
            </div>
          </motion.div>

          {/* Right Side: Live UI Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-full animate-pulse" />
            
            <div className="relative rounded-[2.5rem] border shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-2xl"
                 style={{ background: darkMode ? 'rgba(10, 15, 20, 0.9)' : 'rgba(255, 255, 255, 0.9)', borderColor: 'rgba(255,255,255,0.1)' }}>
              
              {/* Header */}
              <div className="p-8 border-b flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
                    <FaBell className="text-xl animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-widest" style={{ color: theme.heading }}>Live Diagnostic Feed</h3>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                      <p className="text-[10px] opacity-40 font-bold uppercase tracking-tighter" style={{ color: theme.text }}>WebSocket Connected: wss://sunvista.sts/alerts</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live List */}
              <div className="p-8 space-y-6 min-h-[500px]">
                <AnimatePresence initial={false} mode="popLayout">
                  {notifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      layout
                      initial={{ opacity: 0, y: -20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                      className={`relative p-5 rounded-3xl border transition-all duration-500 ${
                        notif.isNew ? 'ring-2 ring-blue-500 ring-offset-4 ring-offset-transparent scale-[1.02]' : ''
                      }`}
                      style={{ 
                        background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)', 
                        borderColor: notif.isNew ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255,255,255,0.05)' 
                      }}
                    >
                      {notif.isNew && (
                        <div className="absolute -top-3 -left-3 px-3 py-1 bg-blue-500 text-white text-[9px] font-black uppercase rounded-full shadow-lg animate-pulse">
                          New Event
                        </div>
                      )}
                      
                      <div className="flex items-start gap-5">
                        <div className={`mt-1 p-3 rounded-2xl ${
                          notif.type === 'success' ? 'bg-green-500/10 text-green-500' : 
                          notif.type === 'warning' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-blue-500/10 text-blue-500'
                        }`}>
                          {notif.type === 'success' ? <FaCheckCircle size={20} /> : 
                           notif.type === 'warning' ? <FaExclamationTriangle size={20} /> : <FaHospital size={20} />}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">{notif.hospital}</span>
                            <span className="text-[10px] opacity-30 font-bold flex items-center gap-1.5" style={{ color: theme.text }}>
                              <FaClock size={10} /> {notif.time}
                            </span>
                          </div>
                          <p className="text-sm font-bold leading-relaxed" style={{ color: theme.text }}>{notif.message}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default NotificationSystem;
