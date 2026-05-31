import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield, Activity, Brain, Zap, Wind, Heart, TrendingUp,
  ChevronRight, CheckCircle, ArrowRight, Factory, HardHat,
  Flame, Droplets, BarChart3, Lock, Globe, Cpu
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const },
  }),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-sentinel-900 overflow-hidden">
      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-sentinel-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Sentinel<span className="text-accent-cyan">X</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Industries', 'Pricing', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                className="text-sm text-sentinel-300 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login"
              className="text-sm text-sentinel-300 hover:text-white transition-colors hidden sm:block">
              Sign In
            </Link>
            <Link to="/login"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm font-semibold
                shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all">
              Launch Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-[600px] h-[600px] rounded-full bg-accent-cyan/5 blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent-violet/5 blur-[150px]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[length:40px_40px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-xs font-medium text-accent-cyan tracking-wider uppercase">
              Predictive Safety Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6"
          >
            Stop Reacting.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Start Predicting.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg sm:text-xl text-sentinel-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            SentinelX fuses environmental gas monitoring, physiological biometrics,
            and motion intelligence to predict worker harm{' '}
            <span className="text-accent-cyan font-semibold">before it happens</span> — not after.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/login"
              className="group flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600
                text-white font-semibold shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40
                hover:from-cyan-500 hover:to-blue-500 transition-all text-base">
              Launch Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#features"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-white/10
                text-sentinel-200 font-medium hover:bg-white/5 transition-all text-base">
              Explore Features
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Live Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { label: 'Sensor Channels', value: '7+', icon: Activity },
              { label: 'Prediction Accuracy', value: '94%', icon: Brain },
              { label: 'Response Time', value: '<1s', icon: Zap },
              { label: 'Uptime', value: '99.9%', icon: TrendingUp },
            ].map(({ label, value, icon: Icon }, i) => (
              <div key={label} className="glass-card p-4 text-center">
                <Icon className="w-5 h-5 text-accent-cyan mx-auto mb-2" />
                <div className="text-2xl font-bold font-mono text-white">{value}</div>
                <div className="text-[10px] text-sentinel-400 uppercase tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Legacy Fails ── */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeUp} custom={0}
              className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Legacy Systems Are{' '}
              <span className="text-risk-critical">Killing Your Workers</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1}
              className="text-sentinel-300 max-w-xl mx-auto">
              Traditional gas monitors alert you after thresholds are breached.
              By then, the damage is already done.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { problem: 'Single-sensor alerts', solution: 'Multi-modal fusion (gas + bio + motion)' },
              { problem: 'Static thresholds', solution: 'Adaptive confidence-weighted scoring' },
              { problem: 'Reactive alarms', solution: 'Predictive risk with toxic load tracking' },
            ].map(({ problem, solution }, i) => (
              <motion.div
                key={problem}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6"
              >
                <div className="text-risk-critical text-xs font-bold uppercase tracking-wider mb-2">
                  ✕ Old Way
                </div>
                <p className="text-sentinel-300 text-sm mb-4 line-through decoration-risk-critical/40">
                  {problem}
                </p>
                <div className="text-accent-emerald text-xs font-bold uppercase tracking-wider mb-2">
                  ✓ SentinelX
                </div>
                <p className="text-sentinel-50 text-sm font-medium">{solution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 px-6 bg-sentinel-850/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} custom={0}
              className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Core Capabilities
            </motion.h2>
            <motion.p variants={fadeUp} custom={1}
              className="text-sentinel-300 max-w-xl mx-auto">
              A complete predictive safety intelligence stack — hardware to cloud.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Wind, color: '#ff6b35', title: '4-Channel Gas Monitoring', desc: 'CO, NO₂, VOC, and Ethanol — real-time ADC with trend analysis and AQI scoring.' },
              { icon: Heart, color: '#f43f5e', title: 'Biometric Tracking', desc: 'Heart rate and SpO₂ monitoring via MAX30102 with Kalman-filtered confidence.' },
              { icon: Activity, color: '#f59e0b', title: 'Fall Detection', desc: 'ADXL345 accelerometer detects impacts and falls with severity classification.' },
              { icon: Brain, color: '#10b981', title: 'APS Decision Engine', desc: 'Patented decision architecture fusing cross-modal data for predictive alerting.' },
              { icon: BarChart3, color: '#00d4ff', title: 'Toxic Load Tracking', desc: 'Cumulative exposure monitoring with EMA decay — not just instantaneous readings.' },
              { icon: Lock, color: '#8b5cf6', title: 'Confidence Scoring', desc: 'EKF residuals + directional agreement + sensor health = validated alerts, not false alarms.' },
            ].map(({ icon: Icon, color, title, desc }, i) => (
              <motion.div
                key={title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6 group hover:border-white/10 transition-all"
              >
                <div className="p-3 rounded-xl w-fit mb-4" style={{ background: `${color}15` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="text-base font-semibold text-sentinel-50 mb-2">{title}</h3>
                <p className="text-sm text-sentinel-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section id="industries" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-12"
          >
            Built For Critical Industries
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Factory, label: 'Manufacturing' },
              { icon: Flame, label: 'Oil & Gas' },
              { icon: HardHat, label: 'Construction' },
              { icon: Droplets, label: 'Chemical Plants' },
              { icon: Cpu, label: 'Semiconductors' },
              { icon: Globe, label: 'Mining' },
              { icon: Zap, label: 'Utilities' },
              { icon: Shield, label: 'Defense' },
            ].map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className="glass-card p-5 text-center group hover:border-accent-cyan/20 transition-all"
              >
                <Icon className="w-8 h-8 text-sentinel-400 group-hover:text-accent-cyan mx-auto mb-2 transition-colors" />
                <p className="text-sm font-medium text-sentinel-200">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-20 px-6 bg-sentinel-850/50">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
            className="text-sentinel-300 mb-12"
          >
            Start free. Scale when ready.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter', price: '$0', period: '/month', color: '#00d4ff',
                features: ['1 Device', 'Live Dashboard', 'Basic Alerts', '24h History', 'Community Support'],
                cta: 'Start Free', highlight: false,
              },
              {
                name: 'Professional', price: '$49', period: '/device/mo', color: '#8b5cf6',
                features: ['Up to 25 Devices', 'Advanced Analytics', 'Incident Replay', 'PDF Reports', 'Email Alerts', 'Priority Support'],
                cta: 'Start Trial', highlight: true,
              },
              {
                name: 'Enterprise', price: 'Custom', period: '', color: '#f59e0b',
                features: ['Unlimited Devices', 'Multi-Site', 'White Label', 'SSO / SAML', 'API Access', 'Dedicated CSM', 'SLA 99.99%'],
                cta: 'Contact Sales', highlight: false,
              },
            ].map(({ name, price, period, color, features, cta, highlight }, i) => (
              <motion.div
                key={name}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className={`glass-card p-7 text-left relative ${
                  highlight ? 'border-accent-violet/30 ring-1 ring-accent-violet/20' : ''
                }`}
              >
                {highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full
                    bg-accent-violet text-white text-[10px] font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-bold text-sentinel-50">{name}</h3>
                <div className="mt-3 mb-6">
                  <span className="text-3xl font-black" style={{ color }}>{price}</span>
                  <span className="text-sm text-sentinel-400">{period}</span>
                </div>
                <ul className="space-y-2.5 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-sentinel-300">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  highlight
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/20'
                    : 'bg-sentinel-700 text-sentinel-200 hover:bg-sentinel-600'
                }`}>
                  {cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          >
            Protect Your Workers.{' '}
            <span className="text-accent-cyan">Today.</span>
          </motion.h2>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
            className="text-sentinel-300 mb-8"
          >
            Every second without predictive safety intelligence is a second too long.
          </motion.p>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={2}
          >
            <Link to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600
                text-white font-semibold text-base shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-accent-cyan" />
            <span className="text-sm font-semibold">SentinelX™</span>
            <span className="text-xs text-sentinel-500">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-sentinel-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
