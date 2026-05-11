import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserAlt, FaShieldAlt, FaMapMarkedAlt, FaRoad, FaDatabase, FaSmile, FaArrowRight, FaHospital } from 'react-icons/fa';

const MultiTenantArchitecture: React.FC = () => {
  const [step, setStep] = useState(0);
  const [tenant, setTenant] = useState<'LONDON' | 'CHENNAI'>('LONDON');

  // Automatic Loop
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => {
        if (prev >= 5) {
          setTenant(t => t === 'LONDON' ? 'CHENNAI' : 'LONDON');
          return 0;
        }
        return prev + 1;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const storySteps = [
    { 
      id: 0, 
      label: 'The User', 
      tech: 'Client Request',
      icon: <FaUserAlt />, 
      color: '#2563eb', 
      desc: 'User from London/Chennai initiates login.' 
    },
    { 
      id: 1, 
      label: 'The Guard', 
      tech: 'Auth Gateway',
      icon: <FaShieldAlt />, 
      color: '#dc2626', 
      desc: 'Verifies identity and origin metadata.' 
    },
    { 
      id: 2, 
      label: 'The Master Map', 
      tech: 'Shard Resolver',
      icon: <FaMapMarkedAlt />, 
      color: '#d97706', 
      desc: 'Locates the private database handle.' 
    },
    { 
      id: 3, 
      label: 'The Private Road', 
      tech: 'Dynamic Connector',
      icon: <FaRoad />, 
      color: '#7c3aed', 
      desc: 'Establishes a secure connection bridge.' 
    },
    { 
      id: 4, 
      label: 'The Private Vault', 
      tech: 'Isolated Database',
      icon: <FaDatabase />, 
      color: '#059669', 
      desc: 'Physically isolated clinical storage.' 
    },
    { 
      id: 5, 
      label: 'Welcome In!', 
      tech: 'Success',
      icon: <FaSmile />, 
      color: '#db2777', 
      desc: 'Session started in isolated tenant context.' 
    }
  ];

  return (
    <section id="multi-tenant" className="h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 bg-[#f1f5f9] overflow-hidden">
      
      {/* COMPACT SINGLE-PAGE CONTAINER */}
      <div className="w-full h-full max-w-7xl bg-white rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.1)] border-2 border-slate-200 flex flex-col relative overflow-hidden">
        
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* Compact Header */}
        <div className="pt-10 px-16 flex justify-between items-center relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FaHospital className="text-blue-600 text-sm" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-blue-600">Enterprise Data Infrastructure</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Multi-Tenant Logical Isolation</h1>
          </div>
          <div className="px-6 py-2 bg-slate-50 border-2 border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500">
            Auto-Simulation Loop: Active
          </div>
        </div>

        {/* THE COMPACT STORY JOURNEY */}
        <div className="flex-1 flex flex-col md:flex-row items-center justify-around px-6 md:px-20 relative z-10">
          
          {storySteps.map((s, i) => (
            <div key={s.id} className="flex flex-col md:flex-row items-center flex-1 relative">
              
              {/* VIBRANT NODE */}
              <div className="flex flex-col items-center text-center">
                <motion.div
                  animate={{ 
                    scale: step === s.id ? 1.15 : 1,
                    borderColor: step === s.id ? s.color : '#e2e8f0',
                    boxShadow: step === s.id ? `0 25px 50px ${s.color}33` : '0 8px 15px rgba(0,0,0,0.03)'
                  }}
                  className="w-20 h-20 md:w-28 md:h-28 rounded-[2.5rem] border-4 flex items-center justify-center text-3xl md:text-4xl transition-all duration-700 relative z-10 bg-white"
                >
                  <div style={{ color: step === s.id ? s.color : '#94a3b8' }}>
                    {s.icon}
                  </div>
                  
                  {/* Floating Context Label */}
                  {step === s.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-12 px-3 py-1.5 bg-slate-900 text-white rounded-xl whitespace-nowrap shadow-2xl"
                    >
                      <p className="text-[9px] font-black uppercase tracking-widest">{s.label}</p>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45" />
                    </motion.div>
                  )}
                </motion.div>
                
                <div className="mt-5 min-h-[40px]">
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-0.5 ${step === s.id ? 'text-slate-900' : 'text-slate-400'}`}>
                    {s.tech}
                  </p>
                  <AnimatePresence>
                    {step === s.id && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[8px] font-bold text-slate-500 italic max-w-[100px] leading-tight">
                        "{s.desc}"
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* DYNAMIC FLOW CONNECTOR */}
              {i < storySteps.length - 1 && (
                <div className="hidden md:block flex-1 h-[3px] bg-slate-100 relative overflow-hidden rounded-full mx-2">
                  <AnimatePresence>
                    {step === s.id && (
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 2, ease: "linear" }}
                        className="absolute inset-0 shadow-[0_0_15px_rgba(0,0,0,0.1)]"
                        style={{ backgroundColor: s.color }}
                      />
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          ))}

        </div>

        {/* COMPACT METADATA DASHBOARD */}
        <div className="bg-slate-50 p-10 border-t-2 border-slate-100 flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          
          <div className="flex gap-12">
             <div className="flex flex-col">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Active Connection</span>
               <span className={`text-2xl font-black ${tenant === 'LONDON' ? 'text-blue-600' : 'text-emerald-700'}`}>
                  {tenant === 'LONDON' ? 'London Medical Center' : 'Chennai Diagnostic'}
               </span>
             </div>
             <div className="w-[2px] h-10 bg-slate-200" />
             <div className="flex flex-col">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Vault ID</span>
               <span className="text-2xl font-black text-slate-900 font-mono tracking-tighter">
                  {tenant === 'LONDON' ? 'UK_LHR_001' : 'IN_MAA_002'}
               </span>
             </div>
          </div>

          <div className="max-w-lg text-center md:text-right">
             <p className="text-[12px] font-black text-slate-800 leading-relaxed uppercase tracking-tight">
                "Data isolation is handled via a <span className="text-blue-600">Dynamic Shard Resolver</span>. Every request is verified 
                at the gateway and routed to its dedicated physical database instance, ensuring absolute privacy."
             </p>
          </div>

          <div className="flex gap-3">
             <div className="px-4 py-2 bg-white border-2 border-slate-200 rounded-xl text-[10px] font-black text-slate-700 uppercase tracking-widest">Shard-per-Tenant</div>
             <div className="px-4 py-2 bg-white border-2 border-slate-200 rounded-xl text-[10px] font-black text-slate-700 uppercase tracking-widest">HIPAA Proof</div>
          </div>

        </div>

        {/* COMPACT PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 w-full h-2 bg-slate-100">
          <motion.div 
            animate={{ width: `${((step + 1) / 6) * 100}%` }}
            className="h-full transition-all duration-700 shadow-[0_0_15px_rgba(0,0,0,0.1)]"
            style={{ backgroundColor: storySteps[step].color }}
          />
        </div>

      </div>
    </section>
  );
};

export default MultiTenantArchitecture;
