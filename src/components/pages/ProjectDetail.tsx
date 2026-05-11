import { useParams, Link, useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getProjectById } from '../../services/projectService';
import Spinner from '../ui/Spinner';
import { FaExternalLinkAlt, FaGithub, FaArrowLeft, FaTimes, FaLayerGroup, FaArrowRight } from 'react-icons/fa';
import { SiReact, SiAngular, SiNodedotjs, SiNestjs, SiTypescript, SiMysql, SiMongodb, SiExpress, SiTailwindcss, SiPhp, SiDjango, SiPostgresql, SiAmazon, SiRedis, SiPython } from 'react-icons/si';
import { useCallback, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { motion, AnimatePresence } from 'framer-motion';
import { SubModule } from '../../types';

const techIcons: Record<string, { icon: React.ReactNode; color: string }> = {
  'React': { icon: <SiReact />, color: '#61DAFB' },
  'Django': { icon: <SiDjango />, color: '#092E20' },
  'PostgreSQL': { icon: <SiPostgresql />, color: '#4169E1' },
  'AWS': { icon: <SiAmazon />, color: '#FF9900' },
  'Python': { icon: <SiPython />, color: '#3776AB' },
  'Redis': { icon: <SiRedis />, color: '#DC382D' },
  'TypeScript': { icon: <SiTypescript />, color: '#3178C6' },
};

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeSubModule, setActiveSubModule] = useState<SubModule | null>(null);
  
  const safeId = id && /^\d+$/.test(id) ? id : '1';
  const fetchProject = useCallback(() => getProjectById(safeId), [safeId]);
  const { data: project, loading, error } = useFetch(fetchProject);
  const { darkMode, theme } = useTheme();

  const accentColor = darkMode ? '#facc15' : '#1c2b3a';
  const borderColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(28,43,58,0.1)';

  if (loading) return <div className="min-h-screen flex items-center justify-center" style={{ background: theme.bg }}><Spinner /></div>;
  if (error || !project) return <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: theme.bg }}><p className="text-red-500 mb-4">{error || 'Project not found'}</p><Link to="/" style={{ color: accentColor }}>Back to Home</Link></div>;

  return (
    <div className="min-h-screen pb-20" style={{ background: theme.bg }}>
      {/* Header Section */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/" className="inline-flex items-center gap-2 mb-8 transition-opacity hover:opacity-70" style={{ color: theme.textSecondary }}>
            <FaArrowLeft size={14} /> Back to Dashboard
          </Link>
          <h1 className="text-4xl sm:text-6xl font-black mb-6" style={{ color: accentColor }}>{project.title}</h1>
          <p className="text-xl max-w-3xl leading-relaxed" style={{ color: theme.textSecondary }}>{project.description}</p>
        </motion.div>
      </div>

      {/* Sub-Modules Grid */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-10 flex items-center gap-3" style={{ color: theme.heading }}>
          <FaLayerGroup className="text-yellow-400" /> Core Sub-Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.sub_modules?.map((module, i) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl cursor-pointer transition-all hover:translate-y-[-5px]"
              style={{ background: theme.cardBg, border: `1px solid ${borderColor}` }}
              onClick={() => setActiveSubModule(module)}
            >
              <h3 className="text-xl font-bold mb-3" style={{ color: theme.heading }}>{module.title}</h3>
              <p className="text-sm mb-6 leading-relaxed" style={{ color: theme.textSecondary }}>{module.description}</p>
              <div className="flex items-center gap-2 text-sm font-bold" style={{ color: theme.heading }}>
                Deep Detail <FaArrowRight size={10} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {activeSubModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setActiveSubModule(null)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-2xl p-8 sm:p-12 rounded-[2.5rem] overflow-hidden"
              style={{ background: theme.bg, border: `1px solid ${borderColor}` }}
            >
              <button 
                onClick={() => setActiveSubModule(null)}
                className="absolute top-8 right-8 p-2 rounded-full hover:bg-white/10 transition-colors"
                style={{ color: theme.text }}
              >
                <FaTimes size={20} />
              </button>
              
              <span className="text-xs font-black tracking-widest uppercase opacity-50 mb-2 block">Technical Deep-Dive</span>
              <h2 className="text-3xl font-black mb-6" style={{ color: accentColor }}>{activeSubModule.title}</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: theme.heading }}>Engineering Strategy</h4>
                  <p className="text-lg leading-relaxed" style={{ color: theme.textSecondary }}>{activeSubModule.detailed_model}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: theme.heading }}>Technology Applied</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeSubModule.tech_stack.map(tech => (
                      <span key={tech} className="px-4 py-2 rounded-full text-xs font-bold" style={{ background: theme.cardBg, border: `1px solid ${borderColor}`, color: theme.text }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
