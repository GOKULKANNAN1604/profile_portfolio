import { motion } from 'framer-motion';
import { FaEnvelope, FaArrowUp, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import { hero } from '../../data';

const Footer: React.FC = () => {
  const { darkMode, theme } = useTheme();
  const borderColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const glassBg = darkMode ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)';
  
  const linkedin = hero.social_links.find(l => l.platform === 'LinkedIn')?.url;
  const github = hero.social_links.find(l => l.platform === 'GitHub')?.url;
  const email = hero.social_links.find(l => l.platform === 'Email')?.url;

  return (
    <footer className="relative pt-32 pb-12 overflow-hidden" style={{ background: theme.bg }}>
      {/* Premium Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${borderColor}, transparent)` }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent shadow-[0_0_20px_#facc15]" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Massive Engagement Section */}
        <div className="mb-32 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-6" style={{ color: theme.heading }}>
              Let's build the <br/>
              <span className="bg-gradient-to-r from-yellow-400 to-white bg-clip-text text-transparent">future of systems.</span>
            </h3>
            <p className="text-lg text-white/40 max-w-md font-medium mx-auto md:mx-0">
              Currently open for architectural consultations and high-performance software engineering projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-end gap-8"
          >
            <a
              href="mailto:gokulkannan.developer@gmail.com"
              className="px-12 py-6 rounded-[2rem] bg-yellow-400 text-black font-black text-xs uppercase tracking-[0.3em] shadow-[0_20px_50px_rgba(250,204,21,0.15)] hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
            >
              Initiate Contact <FaEnvelope />
            </a>

            {/* Social Icons Integrated */}
            <div className="flex gap-4">
              {[
                { icon: <FaLinkedinIn />, href: linkedin },
                { icon: <FaGithub />, href: github },
                { icon: <FaEnvelope />, href: email }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/5 transition-all hover:bg-white/5 hover:border-yellow-400/50 text-white/40 hover:text-white"
                  style={{ background: glassBg }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Final Minimal Footer Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[9px] font-black uppercase tracking-[0.2em] text-white/40">
            <span>&copy; {new Date().getFullYear()} GOKUL KANNAN</span>
            <span className="hidden md:block opacity-20">|</span>
            <span>Based in Chennai, India</span>
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 rounded-xl border border-white/5 hover:border-yellow-400 transition-all text-white/40 hover:text-yellow-400"
            style={{ background: glassBg }}
          >
            <FaArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
