import React, { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from './constants';

// Scroll-aware App with cinematic space portfolio
import SpaceBackground from './components/StarfieldBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CurrentCoordinates from './components/CurrentCoordinates';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Academy from './components/AiLab';
import CommsLink from './components/CommsLink';
import ControlPanel from './components/ControlPanel';
import CommandPalette from './components/CommandPalette';
import CustomCursor from './components/CustomCursor';
import ScrollHud from './components/ScrollHud';
import UiSounds from './components/UiSounds';
import { EVENTS, SettingsProvider, emit, useSettings } from './context/Settings';

// Fixed per emoji: these were Math.random() inside render, so every re-render
// (previously every scroll event) restarted each float with a new duration.
const EMOJIS = ['🛸', '🦹🏽‍♂️', '👾', '✝️', '🐉', '🚀'].map((emoji, i) => ({ emoji, duration: 3 + ((i * 7) % 5) * 0.4 }));

const SectionDivider: React.FC = () => (
  <div className="flex items-center my-4 px-6 max-w-6xl mx-auto" aria-hidden>
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,243,255,0.15), transparent)' }} />
    <div className="mx-4">
      <div className="w-1.5 h-1.5 rounded-full rotate-45" style={{ background: 'rgba(0,243,255,0.4)' }} />
    </div>
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,243,255,0.15), transparent)' }} />
  </div>
);

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

const CopyEmailButton: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveText, setLiveText] = useState('');
  const timerRef = useRef<number | null>(null);
  const lastMsgRef = useRef('');

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  const announce = (ok: boolean) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    let msg = ok ? 'Copied' : 'Copy failed';
    if (msg === lastMsgRef.current) msg += '\u00A0';
    lastMsgRef.current = msg;
    setStatus(ok ? 'copied' : 'failed');
    setLiveText('');
    requestAnimationFrame(() => setLiveText(msg));
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setLiveText('');
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      announce(true);
    } catch {
      announce(legacyCopy(PROFILE.email));
    }
  };

  return (
    <span className="rr-copy-wrap">
      <button
        type="button"
        onClick={handleCopy}
        data-cursor="COPY"
        className="font-mono text-sm px-4 py-3 min-w-[44px] min-h-[44px] inline-flex items-center gap-2 transition-all duration-300 rounded-sm"
        style={{
          background: status === 'copied' ? 'rgba(57,255,20,0.12)' : 'rgba(0,243,255,0.06)',
          border: `1px solid ${status === 'copied' ? 'rgba(57,255,20,0.45)' : 'rgba(0,243,255,0.25)'}`,
          color: status === 'copied' ? '#39FF14' : '#00f3ff',
        }}
      >
        {status === 'copied' ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        <span>Copy Email</span>
      </button>
      <span
        role="status"
        data-visible={status !== 'idle'}
        className="rr-copy-tip font-mono text-[11px] px-2.5 py-1 rounded-sm border border-neon-cyan/40 bg-[#03060c]/95 text-neon-cyan shadow-[0_0_12px_rgba(0,243,255,0.25)]"
      >
        {liveText}
      </span>
    </span>
  );
};

const Footer: React.FC = () => (
  <footer className="relative py-12 px-6 border-t" style={{ borderColor: 'rgba(0,243,255,0.08)', zIndex: 10 }}>
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 text-center sm:text-left">
      <p className="font-mono text-xs text-gray-400">
        &copy; {new Date().getFullYear()} Ranjith Ramadass (M.B.A. / B.Eng.) — Superintelligence Architect · Düsseldorf, Germany
      </p>
      {/* flex-wrap: without it this row was 22px wider than a 375px phone, which
          widened the whole page and pushed the navbar's right edge off-screen. */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer"
          className="font-mono text-xs text-gray-500 hover:text-neon-cyan transition-colors tracking-widest">
          GITHUB
        </a>
        <span className="text-gray-700">·</span>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"
          className="font-mono text-xs text-gray-500 hover:text-neon-amber transition-colors tracking-widest">
          LINKEDIN
        </a>
        <span className="text-gray-700">·</span>
        <a href={PROFILE.cipherpolis} target="_blank" rel="noopener noreferrer"
          className="font-mono text-xs text-gray-500 hover:text-hud-green transition-colors tracking-widest">
          CIPHERPOLIS
        </a>
        <span className="text-gray-700">·</span>
        <a href={`mailto:${PROFILE.email}`}
          className="font-mono text-xs text-gray-500 hover:text-neon-cyan transition-colors tracking-widest">
          EMAIL
        </a>
      </div>
    </div>
  </footer>
);

const Shell: React.FC = () => {
  const { settings } = useSettings();

  return (
    // "always" only switches off transform/layout animation; opacity fades stay,
    // so content still appears gently instead of popping in.
    <MotionConfig reducedMotion={settings.reducedMotion ? 'always' : 'never'}>
    <div className="relative min-h-screen" style={{ background: '#020206' }}>
      <a href="#coordinates" className="skip-link">Skip to content</a>

      {/* Fixed background layer — reads scroll position itself, so scrolling no
          longer re-renders the entire app on every scroll event. */}
      <SpaceBackground />
      <ScrollHud />

      {/* Content layer */}
      <div className="relative" style={{ zIndex: 10 }}>
        <Navbar />
        <main>
        <Hero />
        <SectionDivider />
        <CurrentCoordinates />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Timeline />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Academy />
        <SectionDivider />

        {/* The Dream: Climax Section */}
        <section id="dream" className="relative py-28 px-6 overflow-hidden" style={{ zIndex: 10 }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1"
              >
                <span className="section-tag block mb-4">The Captain's Vision // 360° AI Ecosystem</span>
                <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6">
                  Building the <span className="hologram-text text-neon-cyan">Digital Starship</span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 font-mono">
                  "Orchestrating autonomous AI agents, privacy-first cybersecurity, and compliant enterprise integrations into a unified 360° intelligence starship."
                </p>
                <div className="space-y-4">
                  <div className="glass-card p-6 border-l-4 border-hud-green/50 bg-hud-green/5">
                    <h3 className="text-hud-green font-bold mb-2">Flagship 01: CipherPolis &amp; GodMode-MCP</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      Zero-trust trilingual (DE/EN/TA) AI security &amp; automation platform with GodMode-MCP orchestration OS, Chrome/Safari MV3 extension (LLM leak guard, AES-256-GCM vault, SSRF defense), and 1,288 Vitest tests.
                      <br /><br />
                      <span className="flex flex-wrap gap-4 font-mono text-xs">
                        <a href={PROFILE.cipherpolis} target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline transition-colors">→ cipherpolis.world</a>
                        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">→ github.com/Ranjith1605</a>
                      </span>
                    </p>
                  </div>

                  <div className="glass-card p-6 border-l-4 border-neon-cyan/50 bg-neon-cyan/5">
                    <h3 className="text-neon-cyan font-bold mb-2">Flagship 02: EU AI Act Playbook &amp; PROJKT 360°</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      Built on my completed Impact MBA thesis (&ldquo;Operationalising the EU AI Act: A Six-Module Playbook for Human-Centred AI Adoption&rdquo;), translating risk classification, HITL controls, and compliance KPIs into deployable enterprise systems.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
                className="flex-1 relative"
              >
                {/* HUD Overlay for image */}
                <div className="absolute -inset-4 border border-neon-cyan/20 rounded-lg pointer-events-none" />
                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-neon-cyan/40 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-neon-cyan/40 pointer-events-none" />
                
                <div className="rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,243,255,0.15)] bg-space-void">
                  <img src="/dream-spaceship.png" alt="Captain Ranjith on the Bridge" width={640} height={640} loading="lazy" decoding="async" className="w-full h-auto object-cover" />
                </div>
                
                {/* Coordinates overlay — on a dark plate so it reads over the bright image */}
                <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 font-mono text-[9px] sm:text-[10px] text-neon-cyan/80 tracking-tighter text-right bg-black/60 backdrop-blur-sm px-2 py-1 rounded-sm">
                  SECTOR: 1899-ODYSSEY<br />
                  COORDINATES: 51.2277° N, 6.7735° E (Düsseldorf)<br />
                  STATUS: IMPACT MBA AWARDED · READY FOR DEPLOYMENT
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Comms section wrapper */}
        <section id="comms" className="py-16 px-6 text-center" style={{ zIndex: 10 }}>
          <span className="section-tag block mb-4">Hail Communication // Open Channel</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Connect &amp; <span className="hologram-text text-neon-cyan">Collaborate</span>
          </h2>
          <p className="text-gray-400 mb-2 font-mono text-sm max-w-2xl mx-auto">
            Impact MBA Graduate (Dec 2026) · Available immediately for full-time AI Engineering, Multi-Agent (MCP), and AI Security roles across Germany (Hybrid / Remote).
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8">
            <button
              type="button"
              onClick={() => emit(EVENTS.openComms)}
              className="font-mono text-sm px-6 py-3 transition-all duration-300 rounded-sm"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.2)', color: '#e5e7eb' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(255,255,255,0.12)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
              data-cursor="CHAT"
            >
              🤖 Book a call with CipherBot
            </button>
            <a href={`mailto:${PROFILE.email}`}
              className="font-mono text-sm px-6 py-3 transition-all duration-300 rounded-sm"
              style={{ background: 'rgba(0,243,255,0.06)', border: '1px solid rgba(0,243,255,0.25)', color: '#00f3ff' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(0,243,255,0.2)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
            >
              📧 {PROFILE.email}
            </a>
            <CopyEmailButton />
            <a href="tel:+4915510174187"
              className="font-mono text-sm px-6 py-3 transition-all duration-300 rounded-sm"
              style={{ background: 'rgba(57,255,20,0.06)', border: '1px solid rgba(57,255,20,0.25)', color: '#39FF14' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(57,255,20,0.2)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
            >
              📱 {PROFILE.phone}
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm px-6 py-3 transition-all duration-300 rounded-sm"
              style={{ background: 'rgba(255,170,0,0.06)', border: '1px solid rgba(255,170,0,0.25)', color: '#ffaa00' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(255,170,0,0.2)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
            >
              💼 LinkedIn Profile
            </a>
          </div>

          {/* Floating Emoji Interactions */}
          <div className="mt-20 flex flex-wrap justify-center items-center gap-8 sm:gap-16 pointer-events-none pb-12" aria-hidden>
            {EMOJIS.map(({ emoji, duration }, i) => (
              <motion.div
                key={i}
                data-cursor="BOOP"
                whileTap={{ scale: 0.7, rotate: 25 }}
                initial={{ opacity: 0, y: 50, scale: 0.5, rotate: -20 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: i * 0.15, 
                  type: 'spring', 
                  bounce: 0.5 
                }}
                className="text-5xl sm:text-7xl drop-shadow-[0_0_15px_rgba(0,243,255,0.5)] select-none pointer-events-auto hover:scale-125 transition-transform"
              >
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration, ease: "easeInOut" }}
                >
                  {emoji}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>
        </main>

        <Footer />
      </div>

      {/* Floating elements */}
      <ControlPanel />
      <CommsLink />
      <CommandPalette />
      <UiSounds />
      <CustomCursor />
      {settings.scanlines && <div className="rr-scanlines" aria-hidden />}
    </div>
    </MotionConfig>
  );
};

const App: React.FC = () => (
  <SettingsProvider>
    <Shell />
  </SettingsProvider>
);

export default App;