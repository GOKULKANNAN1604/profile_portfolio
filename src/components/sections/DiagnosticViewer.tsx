import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExpand, FaSearchPlus, FaAdjust, FaRulerCombined, FaSync, FaInfoCircle, FaMicrochip, FaDatabase, FaLayerGroup, FaWaveSquare } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

const DiagnosticViewer: React.FC = () => {
  const { theme, darkMode } = useTheme();
  const [wl, setWl] = useState({ window: 400, level: 40 });
  const [zoom, setZoom] = useState(1);
  const [activeTool, setActiveTool] = useState('windowing');

  const technicalPillars = [
    {
      title: 'Cornerstone.js Core',
      icon: <FaMicrochip />,
      desc: 'Leveraged Cornerstone.js for standards-compliant DICOM parsing and bit-depth pixel manipulation.',
      tech: 'WADO-RS / DICOM'
    },
    {
      title: 'Lossless Rendering',
      icon: <FaLayerGroup />,
      desc: 'Optimized 16-bit grayscale lookup tables (LUT) for diagnostic-grade image fidelity.',
      tech: 'Canvas / WebGL'
    },
    {
      title: 'Pixel-Perfect Measurements',
      icon: <FaRulerCombined />,
      desc: 'Implemented sub-millimeter precision tools using image plane metadata and pixel spacing.',
      tech: 'Vector Math'
    },
    {
      title: 'GPU Acceleration',
      icon: <FaWaveSquare />,
      desc: 'Offloaded heavy brightness/contrast transformations to the GPU for seamless 60FPS interaction.',
      tech: 'Custom Shaders'
    }
  ];

  return (
    <section id="diagnostic-viewer" className="py-24 px-6 overflow-hidden min-h-screen" style={{ background: theme.bg }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-500 text-xs font-black uppercase tracking-widest border border-blue-500/20 mb-6"
          >
            <FaSearchPlus /> Medical Imaging Specialist
          </motion.div>
          <h1 className="text-4xl sm:text-6xl font-black mb-6 tracking-tighter" style={{ color: theme.heading }}>Diagnostic Image Matrix</h1>
          <p className="opacity-50 font-medium max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textSecondary }}>
            High-performance web-based DICOM orchestration. Designed for radiologists who require sub-second image loading and pixel-perfect diagnostic accuracy.
          </p>
        </div>

        {/* Live Viewer Simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-40">
          
          {/* Toolbar - Left */}
          <div className="lg:col-span-1 flex lg:flex-col gap-4">
            {[
              { id: 'windowing', icon: <FaAdjust />, label: 'W/L' },
              { id: 'zoom', icon: <FaSearchPlus />, label: 'Zoom' },
              { id: 'measure', icon: <FaRulerCombined />, label: 'Ruler' },
              { id: 'reset', icon: <FaSync />, label: 'Reset' }
            ].map(tool => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${
                  activeTool === tool.id ? 'bg-blue-600 border-blue-500 text-white shadow-xl' : 'bg-white/5 border-white/5 text-gray-500 hover:bg-white/10'
                }`}
              >
                {tool.icon}
                <span className="text-[8px] font-black uppercase tracking-widest">{tool.label}</span>
              </button>
            ))}
          </div>

          {/* Main Viewport */}
          <div className="lg:col-span-8 relative group">
            <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full opacity-50" />
            
            <div className="relative rounded-[2.5rem] border border-white/10 bg-black overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] cursor-crosshair">
              {/* Image Overlay - Clinical Info */}
              <div className="absolute top-6 left-6 z-20 font-mono text-[9px] text-blue-400/80 space-y-1">
                <p>PATIENT: JOHN DOE</p>
                <p>STUDY: BRAIN MRI (T1W)</p>
                <p>INSTITUTE: ST. METROPOLITAN</p>
              </div>

              <div className="absolute bottom-6 right-6 z-20 font-mono text-[9px] text-yellow-400/80 text-right space-y-1">
                <p>WW: {wl.window} / WL: {wl.level}</p>
                <p>ZOOM: {zoom.toFixed(2)}x</p>
                <p>FPS: 60.00</p>
              </div>

              {/* Central Image Rendering */}
              <motion.div 
                className="w-full aspect-square flex items-center justify-center p-12 overflow-hidden"
                animate={{ scale: zoom }}
                style={{ 
                  filter: `contrast(${wl.window / 200}) brightness(${wl.level / 40})` 
                }}
              >
                <img 
                  src="/mri_diagnostic_viewer_mockup_1778491306325.png" 
                  alt="MRI Diagnostic" 
                  className="max-w-full max-h-full object-contain grayscale"
                />
              </motion.div>

              {/* Simulation Controls Overlay */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex flex-col gap-1 min-w-[120px]">
                  <label className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Windowing</label>
                  <input 
                    type="range" min="100" max="1000" value={wl.window} 
                    onChange={(e) => setWl({ ...wl, window: parseInt(e.target.value) })}
                    className="w-full accent-blue-500"
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-[120px]">
                  <label className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Zoom Level</label>
                  <input 
                    type="range" min="1" max="3" step="0.1" value={zoom} 
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Metadata - Right */}
          <div className="lg:col-span-3 space-y-6">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-blue-500 border-b border-white/5 pb-3">DICOM Tags</h4>
              <div className="space-y-3 font-mono text-[10px] opacity-60" style={{ color: theme.text }}>
                <div className="flex justify-between"><span>(0010,0010)</span> <span>PatientName</span></div>
                <div className="flex justify-between"><span>(0028,0010)</span> <span>Rows: 512</span></div>
                <div className="flex justify-between"><span>(0028,0011)</span> <span>Columns: 512</span></div>
                <div className="flex justify-between"><span>(0028,0100)</span> <span>BitsAllocated: 16</span></div>
              </div>
            </div>
            
            <div className="p-6 rounded-3xl bg-blue-600/10 border border-blue-500/20">
              <div className="flex items-center gap-3 text-blue-400 mb-3">
                <FaInfoCircle /> <span className="text-[10px] font-black uppercase tracking-widest">Engine Info</span>
              </div>
              <p className="text-xs opacity-50 leading-relaxed font-medium" style={{ color: theme.textSecondary }}>
                Using <b>Cornerstone-Tools</b> for interactive annotations and <b>WADO-Image-Loader</b> for S3 asset streaming.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DiagnosticViewer;
