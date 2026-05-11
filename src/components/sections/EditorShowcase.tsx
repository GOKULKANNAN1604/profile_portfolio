import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShieldAlt, FaCircle, FaInfoCircle } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

const EditorShowcase: React.FC = () => {
  const { theme, darkMode } = useTheme();
  const [alert, setAlert] = useState<string | null>(null);

  const triggerAlert = (msg: string) => {
    setAlert(msg);
    setTimeout(() => setAlert(null), 3000);
  };

  const handleProtectedAction = (element: string) => {
    triggerAlert(`ACCESS DENIED: ${element} is a Protected Structural Marker.`);
  };

  const DocumentPage = ({ pageNumber }: { pageNumber: number }) => (
    <div 
      className="bg-white w-full max-w-[800px] shadow-2xl p-8 sm:p-16 relative mb-12"
      style={{ minHeight: '1000px' }}
    >
      <div className="absolute top-4 right-8 text-[10px] font-black text-gray-300 uppercase tracking-widest">Page {pageNumber} of 2</div>
      
      {/* Hospital Header - PROTECTED (PALAYA MODEL) */}
      <div 
        className="mb-10 flex flex-col md:flex-row items-center justify-between border-2 border-transparent hover:border-red-500/20 rounded-xl transition-all cursor-not-allowed group relative"
        onClick={() => handleProtectedAction(`Hospital Branding (Page ${pageNumber})`)}
      >
        <div className="absolute -top-3 -right-3 px-2 py-1 bg-red-600 text-[8px] font-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity uppercase">Protected Node</div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-2">H</div>
          <h2 className="text-sm font-black text-blue-900 uppercase tracking-tighter text-center leading-tight">Suntrion Technical <br/>Hospital Systems</h2>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-[10px] font-black text-blue-900/40 uppercase">Diagnostic Reporting Service</p>
          <p className="text-[9px] font-bold text-gray-400">Cert: ISO-9001:2015-MED-STS</p>
        </div>
      </div>

      {/* Patient Matrix (PALAYA MODEL) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-slate-50 rounded-xl mb-12 border border-slate-100">
        {[
          { label: 'Patient Name', value: 'JOHN_DOE_X89' },
          { label: 'Study ID', value: 'MRI_77402' },
          { label: 'Modality', value: 'MRI / 1.5T' },
          { label: 'Status', value: 'VERIFIED' }
        ].map((item, i) => (
          <div key={i}>
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
            <p className="text-[10px] font-bold text-slate-700">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="space-y-8">
        <div>
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4 border-b-2 border-slate-900 w-fit pb-1">Clinical Observations</h3>
          <div className="space-y-4 text-xs leading-relaxed text-slate-600 font-medium">
            <p className="p-2 border-l-4 border-blue-500 bg-blue-50/50">
              [SYSTEM_LOG]: PASTE_SANITIZATION_ENABLED. Word-to-HTML conversion pipeline active.
            </p>
            <p>
              Examination of the brain was performed using multi-planar, multi-sequence MRI protocols. No significant midline shift or intracranial hemorrhage is identified.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Ventricular system appears normal in size and configuration.</li>
              <li>Cortical sulci and basal cisterns are within normal limits.</li>
              <li>No evidence of restricted diffusion to suggest acute ischemia.</li>
            </ul>
          </div>
        </div>

        {/* Floating Structural Marker */}
        <div 
          className="p-4 border-2 border-dashed border-slate-200 rounded-xl opacity-40 hover:opacity-100 transition-all cursor-not-allowed group relative"
          onClick={() => handleProtectedAction('Structural Page Marker')}
        >
          <div className="absolute -top-3 -left-3 px-2 py-1 bg-red-600 text-[8px] font-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity uppercase">Protected Block</div>
          <p className="text-[10px] font-bold text-center text-slate-400">-- SYSTEM GENERATED PAGE MARKER / DO NOT DELETE --</p>
        </div>
      </div>

      {/* Signature Area - PROTECTED */}
      <div 
        className="absolute bottom-16 right-16 text-right border-2 border-transparent hover:border-red-500/20 p-4 rounded-xl transition-all cursor-not-allowed group"
        onClick={() => handleProtectedAction('Digital Signature Node')}
      >
        <div className="mb-2 italic text-slate-400 text-sm">Digitally Verified By</div>
        <p className="text-xs font-black text-slate-800 uppercase tracking-tighter">Dr. SunVista Architect</p>
        <p className="text-[9px] font-bold text-slate-400 uppercase">Lead Radiologist | Reg: 994021</p>
      </div>

      {/* Footer Branding - PROTECTED */}
      <div 
        className="absolute bottom-8 left-16 right-16 border-t pt-4 flex justify-between items-center opacity-30 cursor-not-allowed"
        onClick={() => handleProtectedAction('Document Global Footer')}
      >
        <p className="text-[8px] font-black uppercase">Document ID: SV-ST-2024-990</p>
        <p className="text-[8px] font-black uppercase">Generated by SunVista Diagnostic Engine</p>
      </div>
    </div>
  );

  return (
    <section id="editor-engine" className="min-h-screen py-32 relative overflow-hidden" style={{ background: theme.bg }}>
      {/* Background Tech Patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(${theme.heading} 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Title */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-yellow-400 rounded-full" />
            <span className="text-xs font-black text-yellow-400 uppercase tracking-[0.4em]">Engine Module 01</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-8" style={{ color: theme.heading }}>
            Structural <br/>
            <span className="bg-gradient-to-r from-yellow-400 to-white bg-clip-text text-transparent">Editor Engine.</span>
          </h2>
          <p className="text-lg font-medium max-w-xl opacity-50" style={{ color: theme.text }}>
            Demonstrating custom DOM structural protection, A4-native pagination, and medical-grade paste sanitization.
          </p>
        </div>

        {/* Simulation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Controls & Logs */}
          <div className="lg:col-span-4 space-y-8 order-2 lg:order-1">
            <div className="p-8 rounded-[2rem] border border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <h4 className="text-xs font-black uppercase tracking-widest text-yellow-400 mb-6 flex items-center gap-2">
                <FaShieldAlt /> System Guardians
              </h4>
              <div className="space-y-4">
                {[
                  { title: 'DOM Lockdown', desc: 'Prevents deletion of structural markers.' },
                  { title: 'Word Sanitizer', desc: 'Parses MSOffice XML to clean HTML.' },
                  { title: 'Auto-Pagination', desc: 'Dynamic split-and-merge text flow.' }
                ].map((feature, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-[11px] font-black text-white uppercase mb-1">{feature.title}</p>
                    <p className="text-[10px] font-medium text-white/40">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Terminal Log */}
            <div className="p-8 rounded-[2rem] border border-white/5 font-mono text-[10px]" style={{ background: 'rgba(0,0,0,0.3)' }}>
              <div className="flex justify-between items-center mb-6">
                <span className="text-emerald-500 uppercase font-black tracking-widest">Live Security Log</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="space-y-2 opacity-60">
                <p className="text-blue-400">[SYSTEM]: Booting Editor v4.2...</p>
                <p className="text-white">[SECURE]: Protected Nodes Mounted.</p>
                <p className="text-white">[LISTEN]: Awaiting DOM Mutants...</p>
                <AnimatePresence mode="wait">
                  {alert && (
                    <motion.p 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-500 font-bold"
                    >
                      {alert}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Immersive Document View */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="relative p-6 sm:p-12 rounded-[3rem] border border-white/10 overflow-hidden" style={{ background: darkMode ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.05)' }}>
              {/* Floating Help Indicator */}
              <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10">
                <FaInfoCircle className="text-yellow-400" size={10} />
                <span className="text-[9px] font-black text-white/50 uppercase tracking-widest">Interactive Simulation</span>
              </div>

              {/* Scrollable Doc Area */}
              <div className="max-h-[800px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-white/10">
                <DocumentPage pageNumber={1} />
                <DocumentPage pageNumber={2} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EditorShowcase;
