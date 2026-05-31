import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Activity, AlertTriangle, Cpu, BarChart3,
  PlayCircle, SlidersHorizontal, FileText, Settings, Shield,
  ChevronLeft, ChevronRight, X, Brain
} from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { cn } from '@/utils/helpers';

const NAV_ITEMS = [
  { path: '/app', icon: LayoutDashboard, label: 'Overview', end: true },
  { path: '/app/monitoring', icon: Activity, label: 'Live Monitoring' },
  { path: '/app/alerts', icon: AlertTriangle, label: 'Alerts' },
  { path: '/app/devices', icon: Cpu, label: 'Devices' },
  { path: '/app/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/app/intelligence', icon: Brain, label: 'Intelligence' },
  { path: '/app/replay', icon: PlayCircle, label: 'Incident Replay' },
  { path: '/app/thresholds', icon: SlidersHorizontal, label: 'Thresholds' },
  { path: '/app/reports', icon: FileText, label: 'Reports' },
  { path: '/app/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebarCollapse, mobileMenuOpen, closeMobileMenu } = useAppStore();
  const location = useLocation();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* ── Logo ── */}
      <div className={cn(
        "flex items-center gap-3 px-4 py-5 border-b border-white/5",
        sidebarCollapsed && "justify-center px-2"
      )}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h1 className="text-lg font-bold tracking-tight">
                Sentinel<span className="text-accent-cyan">X</span>
              </h1>
              <p className="text-[10px] text-sentinel-200 -mt-0.5 tracking-widest uppercase">
                Safety Intelligence
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Nav Items ── */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ path, icon: Icon, label, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                sidebarCollapsed && "justify-center px-2",
                isActive
                  ? "bg-accent-cyan/10 text-accent-cyan shadow-[inset_0_0_20px_rgba(0,212,255,0.05)]"
                  : "text-sentinel-200 hover:text-white hover:bg-white/5"
              )
            }
          >
            <Icon className={cn(
              "w-5 h-5 flex-shrink-0 transition-colors",
              location.pathname === path ? "text-accent-cyan" : "text-sentinel-300 group-hover:text-white"
            )} />
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      {/* ── Collapse Toggle (desktop) ── */}
      <div className="hidden lg:block border-t border-white/5 p-2">
        <button
          onClick={toggleSidebarCollapse}
          className="w-full flex items-center justify-center py-2 rounded-lg text-sentinel-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 72 : 240 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 z-40
          bg-sentinel-850 border-r border-white/5"
      >
        {sidebarContent}
      </motion.aside>

      {/* ── Mobile Overlay ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[280px]
                bg-sentinel-850 border-r border-white/5 lg:hidden"
            >
              <button
                onClick={closeMobileMenu}
                className="absolute top-4 right-4 p-1 rounded-lg text-sentinel-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
