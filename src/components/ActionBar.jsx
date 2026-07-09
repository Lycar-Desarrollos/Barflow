import { motion } from 'framer-motion';
import { Plus, CheckSquare, Square, Trash2, Printer } from 'lucide-react';

export default function ActionBar({
  selectedCount,
  totalLabels,
  allSelected,
  onAddMore,
  onSelectAll,
  onDeselectAll,
  onClear,
  onPrint,
}) {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="fixed bottom-6 left-0 right-0 z-50 px-4"
    >
      <div className="glass rounded-2xl shadow-card max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* ---- Left group ---- */}
        <div className="flex items-center gap-2 flex-wrap">
          <button type="button" className="btn-secondary flex items-center gap-2" onClick={onAddMore}>
            <Plus size={18} />
            <span className="hidden sm:inline">Agregar más</span>
          </button>

          {allSelected ? (
            <button
              type="button"
              className="btn-secondary flex items-center gap-2"
              onClick={onDeselectAll}
            >
              <Square size={18} />
              <span className="hidden sm:inline">Deseleccionar todo</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-secondary flex items-center gap-2"
              onClick={onSelectAll}
            >
              <CheckSquare size={18} />
              <span className="hidden sm:inline">Seleccionar todo</span>
            </button>
          )}

          <button type="button" className="btn-danger flex items-center gap-2" onClick={onClear}>
            <Trash2 size={18} />
            <span className="hidden sm:inline">Limpiar todo</span>
          </button>
        </div>

        {/* ---- Right group ---- */}
        <button
          type="button"
          className="btn-primary flex items-center gap-2 text-base px-7 py-3 whitespace-nowrap"
          disabled={selectedCount === 0}
          onClick={onPrint}
        >
          <Printer size={20} />
          Imprimir seleccionadas ({selectedCount})
        </button>
      </div>
    </motion.div>
  );
}
