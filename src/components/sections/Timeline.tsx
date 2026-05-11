import { motion } from 'framer-motion';
import { FaRocket, FaCode, FaCloud, FaShieldAlt, FaServer, FaFileAlt, FaDatabase, FaBell, FaGlobe } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

const TIMELINE_DATA = [
  {
    date: 'Dec 2024',
    title: 'SunVista: Multi-Tenant Core Architecture',
    location: 'Suntrion Technosol',
    icon: <FaServer />,
    description: 'Architected the base multi-tenant logic for SunVista, ensuring strict data isolation between medical facilities and implementing hierarchical RBAC (Role-Based Access Control).',
    tech: ['Django', 'PostgreSQL', 'RBAC']
  },
  {
    date: 'Jan 2025',
    title: 'Atomic Billing & Subscription Engine',
    location: 'System Core',
    icon: <FaDatabase />,
    description: 'Developed a high-concurrency billing core using Django F-Expressions. This ensured perfect balance accuracy even during thousands of simultaneous study uploads.',
    tech: ['F-Expressions', 'Redis', 'Atomic Ops']
  },
  {
    date: 'Feb 2025',
    title: 'Custom Medical Report Editor',
    location: 'Diagnostic Tools',
    icon: <FaCode />,
    description: 'Engineered a proprietary diagnostic editor with hard-coded structural boundaries to protect headers, footers, and signature blocks from accidental deletion.',
    tech: ['React', 'DOM Protection', 'Layout Engine']
  },
  {
    date: 'Mar 2025',
    title: 'Real-Time A4 Pagination Engine',
    location: 'Document Processing',
    icon: <FaFileAlt />,
    description: 'Built a layout calculator that handles dynamic text overflow in real-time to maintain strict A4 PDF-ready documentation for radiology reports.',
    tech: ['IntersectionObserver', 'Layout Algorithms']
  },
  {
    date: 'Apr 2025',
    title: 'MS Word-to-HTML Sanitizer',
    location: 'Data Pipeline',
    icon: <FaRocket />,
    description: 'Developed a surgical RegEx-based sanitization pipeline to process pasted content from MS Word, removing MSO-specific XML while preserving styling.',
    tech: ['RegEx', 'DOMParser', 'XSS-Filter']
  },
  {
    date: 'May 2025',
    title: 'Global Infrastructure Security (OAC)',
    location: 'AWS Cloud',
    icon: <FaCloud />,
    description: 'Migrated the entire diagnostic asset pipeline to AWS CloudFront OAC. Implemented RSA-Signed URLs to secure sensitive patient DICOM images at the edge.',
    tech: ['AWS CloudFront', 'OAC', 'Signed URLs']
  },
  {
    date: 'Jun 2025',
    title: 'Event-Driven Diagnostic Notifications',
    location: 'Real-Time Flow',
    icon: <FaBell />,
    description: 'Implemented a real-time notification system using Django Channels and Redis to push instant "Study Ready" alerts to clinicians globally.',
    tech: ['WebSockets', 'Redis', 'Django Channels']
  },
  {
    date: 'Aug 2025',
    title: 'DICOM Metadata Extraction Engine',
    location: 'Automated Processing',
    icon: <FaGlobe />,
    description: 'Automated the extraction of metadata from DICOM files to auto-map study modalities (CT, MRI, X-Ray) to specific facility billing tiers.',
    tech: ['Boto3', 'Metadata Extraction', 'Modality Mapping']
  }
];

const Timeline: React.FC = () => {
  const { theme, darkMode } = useTheme();

  return (
    <section id="timeline" className="py-24 px-6 overflow-hidden" style={{ background: theme.bg }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ color: theme.heading }}>Engineering Evolution</h2>
          <p className="opacity-50 font-medium max-w-2xl mx-auto" style={{ color: theme.textSecondary }}>
            A deep-dive into the architectural growth and technical innovations within the SunVista ecosystem.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 opacity-10"
            style={{ background: theme.text }}
          />

          {/* Timeline Items */}
          <div className="space-y-16">
            {TIMELINE_DATA.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center justify-between w-full ${i % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              >
                {/* Dot */}
                <div 
                  className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border-4 -translate-x-1/2 flex items-center justify-center z-10 shadow-xl"
                  style={{ background: theme.bg, borderColor: 'rgba(250, 204, 21, 0.5)' }}
                >
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                </div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 w-full md:w-[45%] p-6 sm:p-8 rounded-3xl border backdrop-blur-xl transition-all hover:translate-y-[-5px]`}
                     style={{ background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
                  <span className="text-[10px] font-black uppercase tracking-widest text-yellow-400 mb-2 block">
                    {item.date}
                  </span>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-xl opacity-80" style={{ color: theme.heading }}>{item.icon}</div>
                    <h3 className="text-lg sm:text-xl font-bold leading-tight" style={{ color: theme.heading }}>{item.title}</h3>
                  </div>
                  <p className="text-sm opacity-60 leading-relaxed mb-6" style={{ color: theme.textSecondary }}>
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tech.map((t, ti) => (
                      <span key={ti} className="px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-400 text-[10px] font-black uppercase tracking-tighter">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Spacer for empty side */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
