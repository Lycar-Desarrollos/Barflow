import { motion } from 'framer-motion';
import { Package, Settings } from 'lucide-react';

function Header({ totalLabels = 0, selectedCount = 0, onOpenSettings }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Logo + Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Package className="w-7 h-7 text-ml-yellow" />
            <span className="text-xl font-bold gradient-text select-none">
              BarFlow
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-ml-yellow text-dark-950">
            Mercado Libre
          </span>
        </div>

        {/* Right: Counter + Settings */}
        <div className="flex items-center gap-3">
          {totalLabels > 0 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-700 text-sm"
            >
              <span className="text-dark-200">Etiquetas:</span>
              <span className="font-semibold text-ml-yellow">{selectedCount}</span>
              <span className="text-dark-300">/</span>
              <span className="font-medium text-dark-100">{totalLabels}</span>
            </motion.div>
          )}

          <button
            onClick={onOpenSettings}
            className="btn-icon"
            aria-label="Configuración"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}

export default Header;
