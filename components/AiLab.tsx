import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION, CERTIFICATIONS, PROFILE } from '../constants';

const Academy: React.FC = () => {
  return (
    <section id="academy" className="relative py-28 px-6" style={{ zIndex: 10 }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="section-tag block mb-3">Academic Credentials // 300 ECTS · Graduation &amp; Thesis</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Academy &amp; <span className="hologram-text text-neon-cyan">MBA</span>
          </h2>
        </motion.div>

        {/* Academic Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10"
        >
          <div className="glass-card rounded-sm px-4 py-3 text-center border-hud-green/30 bg-hud-green/[0.03]">
            <p className="font-mono text-xs text-hud-green tracking-widest uppercase">Impact MBA Awarded</p>
            <p className="font-bold text-white text-sm mt-1">2 Dec 2026 · Grade 1.9 (Good)</p>
          </div>
          <div className="glass-card rounded-sm px-4 py-3 text-center border-neon-cyan/25">
            <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase">Total Academic Scope</p>
            <p className="font-bold text-white text-sm mt-1">300 ECTS (M.B.A. + B.Eng.)</p>
          </div>
          <div className="glass-card rounded-sm px-4 py-3 text-center border-neon-amber/25">
            <p className="font-mono text-xs text-neon-amber tracking-widest uppercase">Languages</p>
            <p className="font-bold text-white text-sm mt-1">{PROFILE.languages}</p>
          </div>
        </motion.div>

        <div className="space-y-6 mb-16">
          {EDUCATION.map((edu, i) => {
            const borderColor = edu.isGraduated
              ? 'rgba(57,255,20,0.65)'
              : edu.isCurrent
                ? 'rgba(0,243,255,0.6)'
                : 'rgba(255,170,0,0.3)';
            const accentColor = edu.isGraduated
              ? '#39FF14'
              : edu.isCurrent
                ? '#00f3ff'
                : '#ffaa00';

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="glass-card rounded-sm p-6 flex flex-col sm:flex-row items-start gap-6"
                style={{ borderLeft: `3px solid ${borderColor}` }}
              >
                {/* Year & status column */}
                <div className="sm:w-36 flex-shrink-0">
                  <p className="font-mono text-xs tracking-widest text-gray-400">{edu.period}</p>
                  {edu.isGraduated && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="w-2 h-2 rounded-full bg-hud-green shadow-[0_0_8px_rgba(57,255,20,0.7)]" aria-hidden />
                      <span className="font-mono text-xs font-bold tracking-wider text-hud-green">GRADUATED</span>
                    </div>
                  )}
                  {edu.isCurrent && !edu.isGraduated && (
                    <div className="flex items-center gap-1 mt-1">
                      <motion.div
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-neon-cyan"
                      />
                      <span className="font-mono text-xs text-neon-cyan">CURRENT</span>
                    </div>
                  )}
                  {edu.badge && (
                    <span
                      className="font-mono text-[10px] px-2 py-0.5 rounded border mt-2 inline-block"
                      style={{
                        borderColor: edu.isGraduated ? 'rgba(57,255,20,0.35)' : 'rgba(255,255,255,0.12)',
                        color: edu.isGraduated ? '#8ecf9e' : '#9ca3af',
                        background: edu.isGraduated ? 'rgba(57,255,20,0.06)' : 'transparent',
                      }}
                    >
                      {edu.badge}
                    </span>
                  )}
                  {(edu.grade || edu.ects) && (
                    <div className="mt-2 space-y-0.5 font-mono text-[11px] text-gray-500">
                      {edu.grade && <p>Grade: <span className="text-gray-300">{edu.grade}</span></p>}
                      {edu.ects && <p>{edu.ects}</p>}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-bold text-white text-base sm:text-lg">{edu.degree}</h3>
                    {edu.awardedDate && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan">
                        {edu.awardedDate}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-sm mb-2" style={{ color: accentColor }}>
                    {edu.institution}
                  </p>
                  {edu.focus && (
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {edu.focus}
                    </p>
                  )}

                  {edu.thesisTitle && (
                    <div className="mt-4 p-3 rounded-sm border border-neon-cyan/20 bg-neon-cyan/[0.04]">
                      <span className="block font-mono text-[10px] tracking-widest uppercase text-neon-cyan mb-1">
                        Master&apos;s Thesis · 6-Module EU AI Act Governance Framework
                      </span>
                      <p className="text-white text-sm font-medium leading-snug">
                        &ldquo;{edu.thesisTitle}&rdquo;
                      </p>
                    </div>
                  )}

                  {edu.highlights && edu.highlights.length > 0 && (
                    <details className="rr-details mt-4 pt-3 border-t border-white/10">
                      <summary className="font-mono text-xs tracking-wider text-neon-cyan hover:text-white transition-colors select-none">
                        Transcript Mastery Highlights (1.0 – 1.3 Modules · Official Interim Transcript)
                      </summary>
                      <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                        {edu.highlights.map((item, hi) => (
                          <li
                            key={hi}
                            className="flex items-center justify-between gap-3 px-3 py-2 rounded-sm bg-white/[0.03] border border-white/10 text-xs"
                          >
                            <span className="text-gray-200 leading-snug">{item.module}</span>
                            <span className="font-mono text-[11px] text-hud-green whitespace-nowrap shrink-0">
                              {item.grade} · <span className="text-gray-500">{item.credits}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>

                {/* Degree icon */}
                <div className="hidden sm:block text-3xl opacity-25 shrink-0" aria-hidden>🎓</div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications Row */}
        {CERTIFICATIONS && CERTIFICATIONS.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs tracking-widest uppercase text-neon-amber">
                ── Professional Certifications &amp; Distinctions
              </span>
              <div className="flex-1 h-px bg-neon-amber/20" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CERTIFICATIONS.map((cert, ci) => (
                <div key={ci} className="glass-card p-4 rounded-sm border border-neon-amber/20">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-neon-amber font-mono text-xs">{cert.inProgress ? '⏳ In Progress' : '📜 Certificate'}</span>
                    {cert.year && <span className="font-mono text-[10px] text-gray-500 ml-auto">{cert.year}</span>}
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">{cert.title}</h4>
                  <p className="font-mono text-xs text-neon-amber/80">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Academy;
