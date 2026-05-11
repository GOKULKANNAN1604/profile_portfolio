import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaExternalLinkAlt, FaWifi, FaSearchPlus, FaDatabase, FaCogs } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

const EngineeringShowcase: React.FC = () => {
  const { theme, darkMode } = useTheme();

  const cards = [
    {
      id: 'editor',
      title: 'Multi-Page Editor Engine',
      subtitle: 'Structural DOM Protection & Pagination',
      description: 'A proprietary medical report editor with hard-coded structural boundaries and real-time A4 pagination logic.',
      icon: <FaShieldAlt />,
      color: 'blue',
      link: '/editor-showcase',
      tech: ['React', 'Layout Engine', 'DOM-Matrix']
    },
    {
      id: 'notifications',
      title: 'Real-Time Event Orchestration',
      subtitle: 'WebSocket & Redis Infrastructure',
      description: 'High-performance notification layer delivering clinical alerts across global nodes with sub-second latency.',
      icon: <FaWifi />,
      color: 'green',
      link: '/live-feed',
      tech: ['WebSockets', 'Django Channels', 'Redis']
    },
    {
      id: 'security',
      title: 'Cloud Asset Security Pipeline',
      subtitle: 'Zero-Trust RSA & OAC Delivery',
      description: 'Architected a secure medical asset delivery pipeline using AWS CloudFront OAC and 2048-bit RSA signed URLs.',
      icon: <FaShieldAlt />,
      color: 'purple',
      link: '/security-pipeline',
      tech: ['AWS CloudFront', 'RSA-2048', 'S3 OAC']
    },
    {
      id: 'viewer',
      title: 'Diagnostic Image Matrix',
      subtitle: 'High-Performance DICOM Engine',
      description: 'A clinical-grade medical image viewer built with Cornerstone.js, featuring 16-bit pixel manipulation.',
      icon: <FaSearchPlus />,
      color: 'blue',
      link: '/diagnostic-viewer',
      tech: ['Cornerstone.js', 'WADO-RS', 'WebGL']
    },
    {
      id: 'multi-tenant',
      title: 'Multi-Tenant Architecture Story',
      subtitle: 'Shared Schema Logical Isolation',
      description: 'SaaS database architecture using Tenant-ID discriminators and global middleware filtering for secure data isolation.',
      icon: <FaDatabase />,
      color: 'orange',
      link: '/multi-tenant',
      tech: ['PostgreSQL', 'Middleware', 'Row-Isolation']
    },
    {
      id: 'task-queue',
      title: 'Distributed Worker Engine',
      subtitle: 'Asynchronous Task Orchestration',
      description: 'High-throughput background processing using Celery & Redis for asynchronous report generation and data sync.',
      icon: <FaCogs />,
      color: 'purple',
      link: '/task-queue',
      tech: ['Celery', 'Redis', 'Flower']
    }
  ];

  return (
    <section id="engineering" className="py-24 px-6" style={{ background: theme.bg }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ color: theme.heading }}>Technical Deep-Dives</h2>
          <p className="opacity-50 font-medium max-w-2xl mx-auto" style={{ color: theme.textSecondary }}>
            Explore the core engineering systems architected for the SunVista platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative p-8 rounded-[2.5rem] border overflow-hidden transition-all hover:translate-y-[-5px]`}
              style={{ 
                background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)', 
                borderColor: 'rgba(255,255,255,0.08)' 
              }}
            >
              {/* Background Decoration */}
              <div className={`absolute -top-24 -right-24 w-64 h-64 blur-[100px] opacity-10 transition-opacity group-hover:opacity-20 bg-${card.color}-500`} />
              
              <div className="relative z-10 space-y-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg bg-${card.color}-500/20 text-${card.color}-500`}>
                  {card.icon}
                </div>
                
                <div>
                  <h3 className="text-xl font-black mb-2" style={{ color: theme.heading }}>{card.title}</h3>
                  <p className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-4">{card.subtitle}</p>
                  <p className="text-[11px] opacity-40 leading-relaxed mb-8" style={{ color: theme.textSecondary }}>
                    {card.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {card.tech.map((t, ti) => (
                    <span key={ti} className="px-2 py-1 rounded-full bg-white/5 text-[8px] font-black uppercase tracking-tighter" style={{ color: theme.text }}>
                      {t}
                    </span>
                  ))}
                </div>

                <Link 
                  to={card.link}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest transition-all hover:gap-5 hover:bg-yellow-300 shadow-xl"
                >
                  Explore <FaExternalLinkAlt size={10} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringShowcase;
