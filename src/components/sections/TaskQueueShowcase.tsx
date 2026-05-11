import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserEdit, FaRobot, FaCheckDouble, FaFileAlt, FaEnvelopeOpenText, FaSyncAlt, FaArrowRight } from 'react-icons/fa';
import { SiRedis } from 'react-icons/si';

const TaskQueueShowcase: React.FC = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [activeWorker, setActiveWorker] = useState<number | null>(null);
  const [stats, setStats] = useState({ success: 0, total: 0 });

  const taskTypes = [
    { name: 'PDF Report', icon: <FaFileAlt />, color: '#ef4444' },
    { name: 'Email Alert', icon: <FaEnvelopeOpenText />, color: '#3b82f6' },
    { name: 'Data Sync', icon: <FaSyncAlt />, color: '#f59e0b' }
  ];

  const addTasks = () => {
    const newTasks = Array.from({ length: 5 }).map((_, i) => ({
      id: Math.random().toString(36).substr(2, 4).toUpperCase(),
      ...taskTypes[Math.floor(Math.random() * taskTypes.length)],
      status: 'queued'
    }));
    setTasks(prev => [...prev, ...newTasks]);
    setStats(s => ({ ...s, total: s.total + 5 }));
  };

  useEffect(() => {
    const process = setInterval(() => {
      setTasks(currentTasks => {
        const queuedTaskIdx = currentTasks.findIndex(t => t.status === 'queued');
        if (queuedTaskIdx !== -1 && activeWorker === null) {
          const task = currentTasks[queuedTaskIdx];
          const workerId = Math.floor(Math.random() * 3);
          
          // Mark task as processing
          const updated = [...currentTasks];
          updated[queuedTaskIdx].status = 'working';
          setActiveWorker(workerId);

          // Simulate work finishing
          setTimeout(() => {
            setTasks(finalTasks => {
              const idx = finalTasks.findIndex(t => t.id === task.id);
              if (idx === -1) return finalTasks;
              const newer = [...finalTasks];
              newer[idx].status = 'done';
              setStats(s => ({ ...s, success: s.success + 1 }));
              return newer;
            });
            setActiveWorker(null);
          }, 1500);

          return updated;
        }
        return currentTasks;
      });
    }, 800);
    return () => clearInterval(process);
  }, [activeWorker]);

  return (
    <section id="task-queue" className="h-screen w-full flex items-center justify-center p-4 md:p-8 bg-[#f1f5f9] overflow-hidden">
      
      {/* HIGH-CONTRAST COMPACT CONTAINER */}
      <div className="w-full h-full max-w-7xl bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.1)] border-2 border-slate-200 flex flex-col relative overflow-hidden">
        
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* Compact Header */}
        <div className="pt-10 px-16 flex justify-between items-center relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <SiRedis className="text-red-600 text-sm" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-red-600">Redis Infrastructure Hub</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Asynchronous Distributed Engine</h1>
          </div>
          <button 
            onClick={addTasks}
            className="px-8 py-4 bg-red-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-red-500 transition-all shadow-xl flex items-center gap-3 border-b-4 border-red-800"
          >
            Inject 5 Tasks <FaArrowRight />
          </button>
        </div>

        {/* THE COMPACT ASSEMBLY LINE MAP */}
        <div className="flex-1 flex flex-col md:flex-row items-center justify-around px-6 md:px-20 relative z-10">
          
          <CompactNode 
            label="Producer" 
            title="THE MANAGER"
            icon={<FaUserEdit />} 
            color="#9333ea" 
            active={tasks.some(t => t.status === 'queued')}
          />

          <MiniBelt active={tasks.some(t => t.status === 'queued')} color="#9333ea" />

          <div className="relative">
            <CompactNode 
              label="Broker" 
              title="REDIS COUNTER"
              icon={<SiRedis />} 
              color="#dc2626" 
              active={tasks.some(t => t.status === 'queued')}
              pulse={tasks.some(t => t.status === 'queued')}
            />
            {/* Small Count Badge */}
            <AnimatePresence>
              {tasks.filter(t => t.status === 'queued').length > 0 && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-3 -right-3 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-black text-[12px] shadow-2xl border-2 border-red-500">
                  {tasks.filter(t => t.status === 'queued').length}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <MiniBelt active={activeWorker !== null} color="#dc2626" />

          <CompactNode 
            label="Consumer" 
            title="CELERY ROBOTS"
            icon={<FaRobot />} 
            color="#d97706" 
            active={activeWorker !== null}
            pulse={activeWorker !== null}
          />

          <MiniBelt active={stats.success > 0} color="#d97706" />

          <CompactNode 
            label="Storage" 
            title="SUCCESS"
            icon={<FaCheckDouble />} 
            color="#059669" 
            active={stats.success > 0}
          />

        </div>

        {/* COMPACT DASHBOARD FOOTER */}
        <div className="bg-slate-50 p-10 border-t-2 border-slate-100 flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
           
           {/* Mini Stats Grid */}
           <div className="flex gap-12">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Queue Handled</span>
                <span className="text-2xl font-black text-slate-900">{stats.total} <span className="text-[12px] text-slate-400">Tasks</span></span>
              </div>
              <div className="w-[2px] h-10 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Worker Success</span>
                <span className="text-2xl font-black text-emerald-700">{stats.success} <span className="text-[12px] text-emerald-500">Delivered</span></span>
              </div>
           </div>

           {/* Simple Metaphor Text (Improved Contrast) */}
           <div className="max-w-lg text-center md:text-right">
              <p className="text-[12px] font-black text-slate-800 leading-relaxed uppercase tracking-tight">
                "Redis acts as the <span className="text-red-600">High-Speed Order Desk</span>. The app drops tasks here, 
                and Celery robots process them in parallel, keeping the user interface completely non-blocking."
              </p>
           </div>

           {/* Small Feature Pills */}
           <div className="flex gap-3">
              <span className="px-4 py-2 bg-white border-2 border-slate-200 rounded-xl text-[10px] font-black text-slate-700 uppercase tracking-widest">Pub/Sub</span>
              <span className="px-4 py-2 bg-white border-2 border-slate-200 rounded-xl text-[10px] font-black text-slate-700 uppercase tracking-widest">Async I/O</span>
           </div>

        </div>

        {/* COMPACT PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 w-full h-2 bg-slate-100">
          <motion.div 
            animate={{ width: `${((stats.success + 1) / (stats.total + 1)) * 100}%` }}
            className="h-full bg-red-600 transition-all duration-1000 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
          />
        </div>

      </div>
    </section>
  );
};

// Sub-components for Compact Nodes with High Visibility
const CompactNode = ({ label, title, icon, color, active, pulse }: any) => (
  <div className={`flex flex-col items-center text-center transition-all duration-500 ${active ? 'opacity-100' : 'opacity-40 scale-95'}`}>
    <motion.div 
      animate={{ 
        scale: active ? 1.15 : 1,
        borderColor: active ? color : '#e2e8f0',
        boxShadow: active ? `0 25px 50px ${color}33` : '0 8px 15px rgba(0,0,0,0.03)'
      }}
      className={`w-20 h-20 md:w-28 md:h-28 rounded-[2.5rem] border-4 flex items-center justify-center text-3xl md:text-4xl transition-all relative z-10 bg-white`}
    >
      <div style={{ color: active ? color : '#94a3b8' }} className={pulse ? 'animate-bounce' : ''}>
        {icon}
      </div>
      {active && (
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }} 
          transition={{ repeat: Infinity, duration: 1.5 }} 
          className="absolute inset-0 rounded-[2.5rem] border-4" 
          style={{ borderColor: color }}
        />
      )}
    </motion.div>
    <div className="mt-5">
      <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${active ? 'text-slate-900' : 'text-slate-400'}`}>{label}</p>
      <p className={`text-[11px] font-black uppercase tracking-widest ${active ? 'text-slate-900' : 'text-slate-400'}`}>{title}</p>
    </div>
  </div>
);

const MiniBelt = ({ active, color }: { active: boolean, color: string }) => (
  <div className="hidden md:block flex-1 h-[3px] bg-slate-100 relative overflow-hidden rounded-full mx-2">
    {active && (
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
        style={{ backgroundColor: color }}
      />
    )}
  </div>
);

export default TaskQueueShowcase;
