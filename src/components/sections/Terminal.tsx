import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTerminal, FaCircle, FaShieldAlt, FaServer, FaCodeBranch, FaNetworkWired, FaMicrochip } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

interface TerminalLine {
  type: 'input' | 'output' | 'system';
  content: string | React.ReactNode;
}

interface TerminalProps {
  embedded?: boolean;
}

const Terminal: React.FC<TerminalProps> = ({ embedded = false }) => {
  const { theme, darkMode } = useTheme();
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'system', content: '>>> BOOTING GOKUL_KERNEL v2.4.0...' },
    { type: 'system', content: '>>> SSH SESSION SECURED VIA RSA-2048' },
    { type: 'output', content: 'Welcome to the Command Center. Type "help" to begin.' },
  ]);
  const [input, setInput] = useState('');
  const [stats, setStats] = useState({ cpu: 12, ram: 44, db: 'OK' });
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // GhostWriter Logic for Suggestions
  const suggestions = ['monitor', 'neofetch', 'ls -a', 'ssh -v', 'help'];
  const [suggestionIdx, setSuggestionIdx] = useState(0);
  const [ghostText, setGhostText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = suggestions[suggestionIdx];
    const typeSpeed = isDeleting ? 50 : 100;
    
    const timeout = setTimeout(() => {
      if (!isDeleting && ghostText === currentWord) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && ghostText === '') {
        setIsDeleting(false);
        setSuggestionIdx((prev) => (prev + 1) % suggestions.length);
      } else {
        setGhostText(
          isDeleting 
            ? currentWord.substring(0, ghostText.length - 1) 
            : currentWord.substring(0, ghostText.length + 1)
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [ghostText, isDeleting, suggestionIdx]);

  // Live Stats Simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setStats({
        cpu: Math.floor(Math.random() * 15) + 5,
        ram: Math.floor(Math.random() * 5) + 40,
        db: Math.random() > 0.9 ? 'SYNC' : 'OK'
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.toLowerCase().trim();
    let response: string | React.ReactNode = '';

    switch (cleanCmd) {
      case 'help':
        response = (
          <div className="grid grid-cols-2 gap-x-8 gap-y-1 mt-2 text-[10px] sm:text-[11px]">
            <span className="text-emerald-400 font-bold">monitor</span> <span>Live Telemetry</span>
            <span className="text-emerald-400 font-bold">ls -a</span> <span>List Modules</span>
            <span className="text-emerald-400 font-bold">ssh -v</span> <span>Secure Handshake</span>
            <span className="text-emerald-400 font-bold">neofetch</span> <span>System Info</span>
            <span className="text-emerald-400 font-bold">clear</span> <span>Reset Shell</span>
          </div>
        );
        break;
      case 'monitor':
        response = (
          <div className="mt-2 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
            <p className="text-emerald-500 font-bold text-[10px] mb-2 uppercase tracking-widest">Live System Telemetry</p>
            <div className="space-y-1 font-mono text-[10px]">
              <p>[ NODE: LONDON_PRD ] - LATENCY: 24ms</p>
              <p>[ NODE: CHENNAI_PRD ] - LATENCY: 12ms</p>
              <p>[ SHARD RESOLVER ] - STATUS: ACTIVE</p>
              <p>[ WORKER ENGINE ] - UTIL: 88%</p>
            </div>
          </div>
        );
        break;
      case 'ls -a':
        response = (
          <div className="grid grid-cols-3 gap-2 mt-2 font-mono text-blue-400 text-[10px]">
            <span>drwxr-xr-x editor/</span>
            <span>drwxr-xr-x auth/</span>
            <span>drwxr-xr-x dicom/</span>
            <span>-rw-r--r-- s3proxy.py</span>
            <span>-rw-r--r-- task_worker.js</span>
          </div>
        );
        break;
      case 'neofetch':
        response = (
          <div className="flex gap-6 mt-4">
            <div className="text-emerald-500 font-black leading-tight text-[10px] hidden sm:block">
              {`   ______
  / ____/___  __ __ __ __ __
 / / __/ __ \\/ /_/ / / / / /
/ /_/ / /_/ /  _  / /_/ / /
\\____/\\____/_/ \\_\\____/_/`}
            </div>
            <div className="space-y-1 text-[10px]">
              <p><span className="text-emerald-400">USER:</span> gokul@sunvista</p>
              <p><span className="text-emerald-400">OS:</span> Gokul_Kernel v2.4.0</p>
              <p><span className="text-emerald-400">STACK:</span> React/Django/AWS/Redis</p>
              <p><span className="text-emerald-400">ROLE:</span> Lead System Architect</p>
              <p><span className="text-emerald-400">UPTIME:</span> 99.9% Production</p>
            </div>
          </div>
        );
        break;
      case 'ssh -v':
        response = '>>> INITIATING RSA HANDSHAKE... [OK]\n>>> OAC VERIFIED... [OK]\n>>> SESSION ESTABLISHED AT AP-SOUTH-1';
        break;
      case 'clear':
        setHistory([]);
        return;
      case '':
        return;
      default:
        response = `Command not found: ${cleanCmd}. Type "help" for options.`;
    }

    setHistory((prev) => [...prev, { type: 'input', content: cmd }, { type: 'output', content: response }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  const terminalBg = darkMode ? 'rgba(10, 12, 16, 0.98)' : 'rgba(255, 255, 255, 0.98)';
  const terminalBorder = darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.1)';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.3)] border backdrop-blur-3xl w-full flex flex-col md:flex-row h-[450px] md:h-[500px]"
      style={{ background: terminalBg, borderColor: terminalBorder }}
      onClick={() => inputRef.current?.focus()}
    >
      
      {/* SIDEBAR: LIVE TELEMETRY */}
      <div className="w-full md:w-32 border-b md:border-b-0 md:border-r flex md:flex-col items-center py-4 md:py-8 gap-4 md:gap-8 overflow-x-auto md:overflow-x-visible px-6" style={{ borderColor: terminalBorder, background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex flex-col items-center gap-2">
          <FaMicrochip className="text-emerald-500 opacity-60" size={14} />
          <div className="w-1 h-12 bg-white/5 rounded-full relative overflow-hidden hidden md:block">
            <motion.div animate={{ height: `${stats.cpu}%` }} className="absolute bottom-0 w-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
          </div>
          <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">CPU: {stats.cpu}%</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <FaServer className="text-blue-500 opacity-60" size={14} />
          <div className="w-1 h-12 bg-white/5 rounded-full relative overflow-hidden hidden md:block">
            <motion.div animate={{ height: `${stats.ram}%` }} className="absolute bottom-0 w-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
          </div>
          <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">RAM: {stats.ram}%</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <FaNetworkWired className="text-purple-500 opacity-60" size={14} />
          <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">DB: {stats.db}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Terminal Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: terminalBorder, background: 'rgba(255,255,255,0.03)' }}>
          <div className="flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest opacity-40" style={{ color: theme.text }}>
            <FaShieldAlt size={10} className="text-emerald-500" /> secure_kernel_terminal
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/5">
             <FaCodeBranch size={8} className="text-slate-500" />
             <span className="text-[8px] font-black text-slate-500 uppercase">master</span>
          </div>
        </div>

        {/* Terminal History */}
        <div 
          ref={scrollRef}
          className={`p-8 flex-1 overflow-y-auto font-mono text-[11px] sm:text-[13px] leading-relaxed scroll-smooth`}
          style={{ color: theme.text }}
        >
          {history.map((line, i) => (
            <div key={i} className={`mb-3 ${line.type === 'input' ? 'flex items-center gap-3' : line.type === 'system' ? 'text-slate-500 italic opacity-50' : 'opacity-90'}`}>
              {line.type === 'input' && <span className="text-emerald-500 font-bold">➜</span>}
              {line.type === 'input' && <span className="text-blue-500">~</span>}
              <div className="flex-1 whitespace-pre-wrap">{line.content}</div>
            </div>
          ))}

          {/* Current Input Line */}
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <span className="text-emerald-500 font-bold">➜</span>
            <span className="text-blue-400">~</span>
            <div className="flex-1 relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full bg-transparent border-none outline-none font-mono text-emerald-400 z-10"
                spellCheck={false}
                autoComplete="off"
              />
              {!input && (
                <div className="absolute left-0 pointer-events-none opacity-20 font-mono text-emerald-400 italic">
                  {ghostText}
                  <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-1 h-3.5 bg-emerald-400 ml-0.5 align-middle" />
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Footer Status Bar */}
        <div className="px-6 py-2 border-t flex items-center justify-between text-[8px] font-black uppercase tracking-[0.2em]" style={{ borderColor: terminalBorder, color: 'rgba(255,255,255,0.2)' }}>
           <div className="flex gap-4">
             <span className="flex items-center gap-1"><FaCircle size={6} className="text-emerald-500" /> SSH_SECURE</span>
             <span>REGION: AP-SOUTH-1</span>
           </div>
           <div>[ UTF-8 | TSX | PID: 1604 ]</div>
        </div>
      </div>
    </motion.div>
  );
};

export default Terminal;
