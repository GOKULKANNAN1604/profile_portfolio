import { motion, AnimatePresence } from 'framer-motion';
import { useFetch } from '../../hooks/useFetch';
import { getHero } from '../../services/heroService';
import Spinner from '../ui/Spinner';
import { FaDownload, FaTerminal, FaCircle, FaCode, FaFolderOpen, FaArrowRight, FaLock } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import Confetti from '../ui/Confetti';
import { useState, useEffect } from 'react';


import Terminal from './Terminal';

const Hero: React.FC = () => {
  const { data: hero, loading, error } = useFetch(getHero);
  const { theme, darkMode } = useTheme();

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-500 text-center py-20">{error}</p>;

  const cardBg = darkMode ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)";
  const cardBorder = darkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.05)";

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden flex items-center pt-20" style={{ background: theme.bg }}>
      <Confetti />
      
      {/* Background Decorative Shapes */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          
          {/* Left Content - Elite Minimalist Intro */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative mb-8">
                <motion.h1 
                  initial={{ letterSpacing: "0.5em", opacity: 0 }}
                  animate={{ letterSpacing: "-0.02em", opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight"
                >
                  <span className="bg-gradient-to-br from-yellow-400 via-white to-white bg-clip-text text-transparent">Gokul</span>{' '}
                  <span className="text-white">Kannan</span>
                </motion.h1>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-16 h-[2px] bg-yellow-400" />
                  <span className="text-[12px] font-black text-yellow-400 uppercase tracking-[0.6em]">Software Developer</span>
                </div>
              </div>

              <p className="text-xl sm:text-2xl font-medium leading-relaxed mb-12 text-white/50 max-w-xl">
                Engineering <span className="text-white font-bold italic">Secure, Multi-Tenant Ecosystems</span> & High-Performance Cloud Infrastructures for Critical Clinical Platforms.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 relative z-10">
                <a
                  href="#projects"
                  className="group relative flex items-center gap-4 px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-yellow-400" />
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                  <span className="relative text-black flex items-center gap-3">
                    Explore Architecture <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </span>
                </a>
                <a
                  href="/Gokul_resume.pdf"
                  download
                  className="group px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] border-2 border-white/10 transition-all hover:bg-white/5 hover:border-white/20 flex items-center gap-3 text-white"
                >
                  <FaDownload size={14} className="group-hover:bounce" /> Secure CV
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Terminal */}
          <div className="flex-1 w-full max-w-2xl flex justify-center lg:justify-end">
            <Terminal embedded />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
