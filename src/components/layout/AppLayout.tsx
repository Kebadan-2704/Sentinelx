import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import StaleConnectionBanner from '@/components/ui/StaleConnectionBanner';
import { useAppStore } from '@/stores/useAppStore';
import { useFirebaseSubscriptions } from '@/hooks/useFirebaseSubscriptions';

export default function AppLayout() {
  const { sidebarCollapsed } = useAppStore();

  // Connect to all Firebase real-time listeners
  useFirebaseSubscriptions();

  return (
    <div className="min-h-screen bg-sentinel-900">
      <Sidebar />
      <motion.div
        animate={{ marginLeft: sidebarCollapsed ? 72 : 240 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="flex flex-col min-h-screen lg:ml-[240px] ml-0"
      >
        <Topbar />
        <main className="flex-1 p-4 lg:p-6">
          <StaleConnectionBanner />
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
}
