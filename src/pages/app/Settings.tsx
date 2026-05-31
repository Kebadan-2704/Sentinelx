import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, User, Bell, Palette, Globe, Clock,
  Users, Mail, MessageSquare, Shield
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';

export default function SettingsPage() {
  const { profile } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-sentinel-200" />
          Settings
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Manage your account, team, and platform preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-sentinel-800 border border-white/5 overflow-x-auto">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === id
                ? 'bg-accent-cyan/15 text-accent-cyan'
                : 'text-sentinel-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div className="glass-card p-6 space-y-6">
          <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider">
            Account Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs text-sentinel-400 uppercase tracking-wider mb-1.5">Display Name</label>
              <input
                type="text"
                defaultValue={profile?.displayName || ''}
                className="w-full px-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
                  text-sm text-sentinel-50 focus:outline-none focus:border-accent-cyan/30"
              />
            </div>
            <div>
              <label className="block text-xs text-sentinel-400 uppercase tracking-wider mb-1.5">Email</label>
              <input
                type="email"
                defaultValue={profile?.email || ''}
                disabled
                className="w-full px-4 py-2.5 rounded-xl bg-sentinel-800/50 border border-white/3
                  text-sm text-sentinel-400 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs text-sentinel-400 uppercase tracking-wider mb-1.5">Role</label>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sentinel-800/50 border border-white/3">
                <Shield className="w-4 h-4 text-accent-cyan" />
                <span className="text-sm text-sentinel-100 capitalize">{profile?.role || 'viewer'}</span>
              </div>
            </div>
            <div>
              <label className="block text-xs text-sentinel-400 uppercase tracking-wider mb-1.5">Organization</label>
              <input
                type="text"
                defaultValue={profile?.organization || 'SentinelX Labs'}
                className="w-full px-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
                  text-sm text-sentinel-50 focus:outline-none focus:border-accent-cyan/30"
              />
            </div>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600
            text-white text-sm font-semibold shadow-lg shadow-cyan-500/20
            hover:from-cyan-500 hover:to-blue-500 transition-all">
            Save Changes
          </button>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="glass-card p-6 space-y-5">
          <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider">
            Notification Channels
          </h3>
          {[
            { icon: Mail, label: 'Email Alerts', desc: 'Receive critical alerts via email', enabled: true },
            { icon: MessageSquare, label: 'SMS Alerts', desc: 'SMS notifications for emergencies (Enterprise)', enabled: false },
            { icon: Bell, label: 'Push Notifications', desc: 'Browser push notifications', enabled: true },
          ].map(({ icon: Icon, label, desc, enabled }) => (
            <div key={label} className="flex items-center justify-between p-4 rounded-xl bg-sentinel-800/50 border border-white/3">
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-sentinel-300" />
                <div>
                  <p className="text-sm font-medium text-sentinel-100">{label}</p>
                  <p className="text-[10px] text-sentinel-500">{desc}</p>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full p-0.5 cursor-pointer transition-colors ${
                enabled ? 'bg-accent-cyan' : 'bg-sentinel-600'
              }`}>
                <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${
                  enabled ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="glass-card p-6 space-y-5">
          <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider">Theme</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 rounded-xl bg-sentinel-800 border-2 border-accent-cyan/40 text-center">
              <div className="w-full h-20 rounded-lg bg-sentinel-900 mb-2 border border-white/5" />
              <span className="text-xs font-medium text-accent-cyan">Dark Mode</span>
            </button>
            <button className="p-4 rounded-xl bg-sentinel-800 border border-white/5 text-center opacity-50">
              <div className="w-full h-20 rounded-lg bg-gray-200 mb-2" />
              <span className="text-xs font-medium text-sentinel-400">Light Mode (Coming Soon)</span>
            </button>
          </div>
        </div>
      )}

      {activeTab === 'preferences' && (
        <div className="glass-card p-6 space-y-5">
          <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider">Regional</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs text-sentinel-400 uppercase tracking-wider mb-1.5">
                <Globe className="w-3 h-3 inline mr-1" /> Language
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
                text-sm text-sentinel-50 focus:outline-none focus:border-accent-cyan/30">
                <option>English</option>
                <option>Deutsch</option>
                <option>Español</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-sentinel-400 uppercase tracking-wider mb-1.5">
                <Clock className="w-3 h-3 inline mr-1" /> Timezone
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
                text-sm text-sentinel-50 focus:outline-none focus:border-accent-cyan/30">
                <option>Asia/Kolkata (IST UTC+5:30)</option>
                <option>America/New_York (EST)</option>
                <option>Europe/London (GMT)</option>
                <option>Europe/Berlin (CET)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'team' && (
        <div className="glass-card p-6 text-center">
          <Users className="w-10 h-10 text-sentinel-500 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-sentinel-300">Team Management</h3>
          <p className="text-xs text-sentinel-500 mt-1 max-w-sm mx-auto">
            Invite team members, assign roles, and manage access permissions. Available in Professional plan.
          </p>
          <button className="mt-4 px-4 py-2 rounded-xl bg-accent-cyan/10 text-accent-cyan text-xs font-medium border border-accent-cyan/20">
            + Invite Member
          </button>
        </div>
      )}
    </motion.div>
  );
}
