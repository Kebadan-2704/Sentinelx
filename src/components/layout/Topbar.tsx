import { Menu, Bell, Wifi, WifiOff, Circle, LogOut } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { timeAgo } from '@/utils/helpers';

export default function Topbar() {
  const { toggleMobileMenu } = useAppStore();
  const { current, device, latestAlert } = useTelemetryStore();
  const { profile, signOut } = useAuthStore();
  const isOnline = device?.status === 'online';

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 lg:px-6
      bg-sentinel-850/80 backdrop-blur-xl border-b border-white/5">
      
      {/* Left: Mobile menu + Status */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 rounded-lg text-sentinel-300 hover:text-white hover:bg-white/5"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Connection Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-sentinel-800 border border-white/5">
          {isOnline ? (
            <>
              <Wifi className="w-3.5 h-3.5 text-accent-emerald" />
              <span className="text-xs font-medium text-accent-emerald">Live</span>
              <Circle className="w-1.5 h-1.5 fill-accent-emerald text-accent-emerald animate-pulse" />
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5 text-risk-high" />
              <span className="text-xs font-medium text-risk-high">Offline</span>
            </>
          )}
        </div>

        {/* Last Sync */}
        {current?.timestamp && (
          <span className="hidden sm:block text-xs text-sentinel-300">
            Synced {timeAgo(current.timestamp)}
          </span>
        )}
      </div>

      {/* Right: Alerts + User */}
      <div className="flex items-center gap-3">
        {/* Active Alert Indicator */}
        {latestAlert?.active && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-risk-critical/10 border border-risk-critical/30 animate-pulse">
            <span className="text-xs font-semibold text-risk-critical uppercase tracking-wider">
              ⚠ {latestAlert.gasType}
            </span>
          </div>
        )}

        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg text-sentinel-300 hover:text-white hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5" />
          {latestAlert?.active && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-risk-critical rounded-full" />
          )}
        </button>

        {/* User */}
        <div className="flex items-center gap-2 pl-3 border-l border-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center">
            <span className="text-xs font-bold text-white">
              {profile?.displayName?.[0]?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-sentinel-50 leading-tight">
              {profile?.displayName || 'User'}
            </p>
            <p className="text-[10px] text-sentinel-300 uppercase tracking-wider">
              {profile?.role || 'viewer'}
            </p>
          </div>
          <button
            onClick={signOut}
            className="p-1.5 rounded-lg text-sentinel-400 hover:text-risk-critical hover:bg-risk-critical/10 transition-colors ml-1"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
