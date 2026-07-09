import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const SIZE_OPTIONS = [
  { value: '4x6', label: '4 × 6 pulgadas' },
  { value: '4x4', label: '4 × 4 pulgadas' },
  { value: '4x3', label: '4 × 3 pulgadas' },
];

const DPI_OPTIONS = [
  { value: '6',  label: '6 dpmm — 152 DPI' },
  { value: '8',  label: '8 dpmm — 203 DPI (estándar)' },
  { value: '12', label: '12 dpmm — 300 DPI' },
  { value: '24', label: '24 dpmm — 600 DPI' },
];

const ORIENTATION_OPTIONS = [
  { value: 'portrait',  label: 'Portrait (Vertical)' },
  { value: 'landscape', label: 'Landscape (Horizontal)' },
];

const selectClasses =
  'bg-dark-800 border border-dark-500 rounded-xl p-3 text-white focus:border-ml-yellow focus:outline-none focus:ring-1 focus:ring-ml-yellow/30 w-full appearance-none cursor-pointer';

export default function SettingsModal({ isOpen, settings, onSave, onClose }) {
  const [local, setLocal] = useState(settings);

  // Sync when the modal opens with fresh external settings
  useEffect(() => {
    if (isOpen) setLocal(settings);
  }, [isOpen, settings]);

  const update = (key) => (e) => setLocal((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSave = () => {
    onSave(local);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="settings-overlay"
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="glass rounded-2xl shadow-card max-w-md w-full relative z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-2">
              <h2 className="text-lg font-semibold text-white">⚙️ Configuración de Impresión</h2>
              <button
                type="button"
                className="btn-icon"
                onClick={onClose}
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-4 space-y-5">
              {/* Label size */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-dark-100">
                  Tamaño de etiqueta
                </label>
                <select
                  className={selectClasses}
                  value={local.size}
                  onChange={update('size')}
                >
                  {SIZE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              {/* DPI */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-dark-100">
                  Resolución DPI
                </label>
                <select
                  className={selectClasses}
                  value={local.dpi}
                  onChange={update('dpi')}
                >
                  {DPI_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              {/* Orientation */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-dark-100">
                  Orientación
                </label>
                <select
                  className={selectClasses}
                  value={local.orientation}
                  onChange={update('orientation')}
                >
                  {ORIENTATION_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 pb-6 pt-2">
              <button type="button" className="btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button type="button" className="btn-primary" onClick={handleSave}>
                Guardar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
