import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from './Navigation.jsx';

const MainLayout = () => {
  return (
    <div className="min-h-screen text-text-DEFAULT flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* Animated Background Layers */}
      <div className="fixed inset-0 z-0 bg-background-DEFAULT" />
      <div className="fixed inset-0 z-0 gradient-mesh opacity-80" />
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="fixed inset-0 z-0 gradient-radial-premium opacity-40"
        style={{ backgroundSize: '200% 200%' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-1 p-4 md:p-6 lg:p-8"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
};

export default MainLayout;