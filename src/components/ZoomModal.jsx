import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function ZoomModal({ isOpen, imageUrl, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="zoom-overlay"
          className="fixed inset-0 z-[70] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80" onClick={onClose} />

          {/* Close button */}
          <button
            type="button"
            className="absolute top-5 right-5 z-10 btn-icon bg-dark-800/80 hover:bg-dark-700"
            onClick={onClose}
            aria-label="Cerrar"
          >
            <X size={22} />
          </button>

          {/* Image */}
          <motion.img
            src={imageUrl}
            alt="Etiqueta ampliada"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="relative z-10 max-w-4xl w-full max-h-[90vh] object-contain rounded-xl shadow-card mx-4"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
