import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShieldAlt, FaKey, FaCloud, FaDatabase, FaLock, FaCheckCircle, FaNetworkWired, FaServer, FaUserShield, FaCogs, FaMicrochip, FaUndo } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import Confetti from '../ui/Confetti';

const SecurityPipeline: React.FC = () => {
  const { theme, darkMode } = useTheme();
  const [step, setStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const steps = [
    { title: 'Auth Request', icon: <FaLock />, desc: 'Client requests access to private DICOM/PDF asset.', tech: 'JWT Validation' },
    { title: 'RSA Signing', icon: <FaKey />, desc: 'Backend generates a short-lived Signed URL using 2048-bit RSA keys.', tech: 'Crypto API' },
    { title: 'OAC Handshake', icon: <FaCogs />, desc: 'CloudFront verifies the Origin Access Control (OAC) signature.', tech: 'AWS SIGv4' },
    { title: 'Secure Edge Delivery', icon: <FaCloud />, desc: 'Asset is served from the nearest Edge Location with TLS 1.3.', tech: 'CDN Optimization' }
  ];

  const pillars = [
    {
      title: 'S3 Private Vault',
      icon: <FaDatabase />,
      desc: 'Assets are stored in S3 buckets with Public Access Blocked. Origin is completely invisible to the public internet.',
      color: 'blue'
    },
    {
      title: 'RSA-2048 Signing',
      icon: <FaKey />,
      desc: 'Time-bound URL generation using asymmetric RSA keys. Links expire automatically within minutes of generation.',
      color: 'purple'
    },
    {
      title: 'OAC Sentinel',
      icon: <FaUserShield />,
      desc: 'CloudFront OAC signs requests to S3 via SigV4, preventing any bypass of the CDN security layer.',
      color: 'green'
    },
    {
      title: 'Edge Verification',
      icon: <FaNetworkWired />,
      desc: 'Signature verification happens at the AWS Edge, ensuring zero-latency security checks before delivery.',
      color: 'yellow'
    }
  ];

  const handleSimulate = async () => {
    if (isProcessing) return;
    
    // Reset if finished
    if (step === 4) {
      setStep(0);
      setShowConfetti(false);
      return;
    }

    setIsProcessing(true);
    setStep(1);
    for (let i = 1; i <= 4; i++) {
      setStep(i);
      if (i === 4) {
        setShowConfetti(true);
      }
      await new Promise(r => setTimeout(r, 1800));
    }
    setIsProcessing(false);
  };

  return (
    <section id="security-pipeline" className="py-24 px-6 overflow-hidden min-h-screen" style={{ background: theme.bg }}>
      {showConfetti && <Confetti />}
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-500 text-xs font-black uppercase tracking-widest border border-purple-500/20 mb-6"
          >
            <FaShieldAlt /> System Architect Insight
          </motion.div>
          <h1 className="text-4xl sm:text-6xl font-black mb-6 tracking-tighter" style={{ color: theme.heading }}>Asset Journey Security Pipeline</h1>
          <p className="opacity-50 font-medium max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textSecondary }}>
            Experience the zero-trust architecture protecting medical data. Watch how 2048-bit RSA keys and AWS OAC protocols orchestrate a secure handshake at the network edge.
          </p>
        </div>

        {/* Live Simulation Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-40">
          
          {/* Step Controls */}
          <div className="space-y-6">
            <div className="grid gap-4">
              {steps.map((s, i) => (
                <motion.div 
                  key={i} 
                  initial={false}
                  animate={{ 
                    opacity: step === i + 1 ? 1 : step > i + 1 ? 0.6 : 0.3,
                    scale: step === i + 1 ? 1.02 : 1,
                    x: step === i + 1 ? 10 : 0
                  }}
                  className={`flex items-center gap-5 p-6 rounded-[2rem] border transition-all ${
                    step === i + 1 ? 'bg-purple-500/10 border-purple-500/50 shadow-2xl shadow-purple-500/10' : 'bg-white/5 border-white/5'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${step === i + 1 ? 'bg-purple-500 text-white shadow-lg' : 'bg-gray-800 text-gray-500'}`}>
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-black uppercase tracking-widest" style={{ color: theme.text }}>{s.title}</h4>
                      <span className="text-[10px] font-black text-purple-500 px-2 py-0.5 rounded-full bg-purple-500/10">{s.tech}</span>
                    </div>
                    <p className="text-xs opacity-40 mt-1 font-medium" style={{ color: theme.textSecondary }}>{s.desc}</p>
                  </div>
                  {step > i + 1 && <FaCheckCircle className="text-green-500 text-xl" />}
                </motion.div>
              ))}
            </div>

            <button 
              onClick={handleSimulate}
              disabled={isProcessing}
              className="w-full py-6 rounded-[2rem] bg-purple-600 text-white font-black uppercase tracking-widest hover:bg-purple-500 transition-all shadow-[0_20px_50px_rgba(168,85,247,0.3)] disabled:opacity-50 relative overflow-hidden group"
            >
              <span className="relative z-10">
                {isProcessing ? 'Handshake in Progress...' : step === 4 ? 'Reset & Restart Simulation' : 'Initialize Secure Pipeline'}
              </span>
              {isProcessing && <motion.div className="absolute inset-0 bg-white/10" animate={{ x: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 1.5 }} />}
            </button>
          </div>

          {/* Interactive Core Visualization */}
          <div className="relative">
            {/* Visual Background Decoration */}
            <div className="absolute inset-0 bg-purple-600/20 blur-[150px] rounded-full" />
            
            <div className="relative aspect-square rounded-[4rem] border bg-black/60 backdrop-blur-3xl overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center p-12 border-white/10">
              
              {/* Data Flow Particles (Animated during processing) */}
              <AnimatePresence>
                {isProcessing && (
                  <div className="absolute inset-0">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -100, y: Math.random() * 400 - 200 }}
                        animate={{ opacity: [0, 1, 0], x: 400 }}
                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                        className="absolute w-1 h-1 bg-purple-400 rounded-full blur-[1px]"
                      />
                    ))}
                  </div>
                )}
              </AnimatePresence>

              {/* Central Core: Private Storage */}
              <motion.div 
                animate={{ 
                  scale: isProcessing ? [1, 1.05, 1] : 1,
                  borderColor: step === 4 ? 'rgba(34, 197, 94, 0.5)' : 'rgba(168, 85, 247, 0.2)'
                }}
                transition={{ repeat: isProcessing ? Infinity : 0, duration: 1 }}
                className="relative z-10 w-40 h-40 rounded-full bg-gray-950 border-4 flex flex-col items-center justify-center text-purple-500"
              >
                <FaDatabase size={48} className={isProcessing ? 'animate-pulse' : ''} />
                <div className="absolute -top-4 px-4 py-1.5 bg-gray-950 border border-purple-500/40 text-[9px] font-black uppercase rounded-full shadow-2xl">Encrypted S3</div>
                {step === 4 && <div className="absolute -bottom-4 px-3 py-1 bg-green-500 text-white text-[8px] font-black uppercase rounded-full shadow-lg">Access Granted</div>}
              </motion.div>

              {/* Orbiting Tech Badges */}
              <div className="absolute inset-0">
                <div className="w-full h-full relative animate-slow-spin">
                  <div className="absolute top-10 left-10 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col items-center justify-center text-blue-400 rotate-[-45deg]">
                    <FaCloud size={20} />
                    <span className="text-[7px] font-black mt-1">CLOUDFRONT</span>
                  </div>
                  <div className="absolute bottom-10 right-10 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col items-center justify-center text-yellow-400 rotate-[-45deg]">
                    <FaMicrochip size={20} />
                    <span className="text-[7px] font-black mt-1">SIGv4</span>
                  </div>
                </div>
              </div>

              {/* Real-time Status Text */}
              <div className="mt-20 text-center min-h-[80px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-3"
                  >
                    <p className="text-2xl font-black uppercase tracking-tighter" style={{ color: theme.heading }}>
                      {step === 0 ? 'Pipeline Standby' : step === 4 ? 'Handshake Secure' : steps[step-1].title}
                    </p>
                    <p className="text-xs opacity-50 font-medium max-w-[320px] mx-auto leading-relaxed" style={{ color: theme.textSecondary }}>
                      {step === 0 ? 'Ready to demonstrate zero-trust asset authorization.' : steps[step-1].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>

        {/* NEW: Deep Architecture Breakdown Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pt-32 border-t border-white/10"
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter" style={{ color: theme.heading }}>Technical Architecture Deep-Dive</h2>
            <p className="opacity-40 font-medium max-w-2xl mx-auto" style={{ color: theme.textSecondary }}>
              Behind the scenes of the SunVista secure delivery engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[3rem] border bg-white/5 backdrop-blur-sm group hover:bg-white/10 transition-all hover:translate-y-[-10px]"
                style={{ borderColor: 'rgba(255,255,255,0.05)' }}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-8 bg-${pillar.color}-500/20 text-${pillar.color}-500 shadow-2xl`}>
                  {pillar.icon}
                </div>
                <h4 className="text-xl font-black mb-4" style={{ color: theme.heading }}>{pillar.title}</h4>
                <p className="text-xs opacity-50 leading-relaxed font-bold" style={{ color: theme.textSecondary }}>
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Implementation Logic Snippet */}
          <div className="mt-20 p-12 rounded-[4rem] bg-gray-950 border border-white/5 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 blur-[100px]" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="flex items-center gap-3 text-purple-400">
                  <FaServer /> <span className="text-xs font-black uppercase tracking-widest">Protocol: RSA-SHA256 Handshake</span>
                </div>
                <h4 className="text-3xl font-black leading-tight" style={{ color: theme.heading }}>Edge-Level Asymmetric Signature Verification</h4>
                <p className="text-sm opacity-50 leading-relaxed" style={{ color: theme.textSecondary }}>
                  To achieve maximum security without sacrificing performance, we offload signature verification to AWS Edge locations. The backend signs a cryptographic policy using a 2048-bit Private Key, which CloudFront validates against its Public Key. This ensures zero-trust delivery: links are time-limited, IP-restricted, and cryptographically immutable.
                </p>
                <div className="flex gap-4">
                  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase" style={{ color: theme.text }}>TLS 1.3</div>
                  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase" style={{ color: theme.text }}>SigV4 Auth</div>
                  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase" style={{ color: theme.text }}>RSA-2048</div>
                </div>
              </div>
              
              {/* Code Mockup */}
              <div className="bg-black/80 rounded-[2.5rem] p-8 font-mono text-[11px] text-blue-400 border border-blue-500/20 shadow-2xl relative group">
                <div className="absolute top-4 right-6 flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                <p className="text-gray-600 mb-4">// AWS CloudFront Policy Signing</p>
                <p>const policy = {`{`}</p>
                <p className="ml-4">Statement: [{`{`}</p>
                <p className="ml-8">Resource: "https://*.sunvista.sts/*",</p>
                <p className="ml-8">Condition: {`{`}</p>
                <p className="ml-12">DateLessThan: {`{`} "AWS:EpochTime": 1726051199 {`}`}</p>
                <p className="ml-8">{`}`}</p>
                <p className="ml-4">{`}`}]</p>
                <p>{`}`};</p>
                <br />
                <p className="text-gray-600">// Asymmetric Signature Generation</p>
                <p className="text-purple-400">const signature = rsa.sign(policy, private_key_pem);</p>
                <p className="text-green-400 mt-4">// Status: Edge Verification Passed ✅</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default SecurityPipeline;
