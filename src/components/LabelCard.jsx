import { motion } from 'framer-motion';
import { Eye, Printer, Trash2, RefreshCw, AlertCircle, Check } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

export default function LabelCard({
  label,
  index = 0,
  isSelected,
  onToggleSelect,
  onZoom,
  onPrint,
  onDelete,
  onRetry,
}) {
  const { id, name, content, imageUrl, status } = label;

  return (
    <motion.div
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ scale: 1.02 }}
      className={`
        glass rounded-2xl overflow-hidden flex flex-col
        shadow-card transition-shadow duration-300
        hover:shadow-card-hover
        ${isSelected
          ? 'ring-2 ring-ml-yellow/60 shadow-glow-yellow'
          : 'hover:border-dark-400'
        }
      `}
    >
      {/* ── Header: checkbox ── */}
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <button
          type="button"
          aria-label={isSelected ? 'Deselect label' : 'Select label'}
          onClick={() => onToggleSelect(id)}
          className={`
            w-5 h-5 rounded-md border-2 flex items-center justify-center
            transition-all duration-200 shrink-0 cursor-pointer
            ${isSelected
              ? 'bg-ml-yellow border-ml-yellow'
              : 'border-dark-400 hover:border-ml-yellow/50 bg-transparent'
            }
          `}
        >
          {isSelected && <Check className="w-3.5 h-3.5 text-dark-950" strokeWidth={3} />}
        </button>
      </div>

      {/* ── Preview area ── */}
      <div className="relative mx-4 mb-3 rounded-xl overflow-hidden bg-white/[0.03] aspect-[4/5] flex items-center justify-center">
        {status === 'loading' && (
          <div className="absolute inset-0 skeleton rounded-xl" />
        )}

        {status === 'ready' && imageUrl && (
          <img
            src={imageUrl}
            alt={`Preview of ${name}`}
            className="w-full h-full object-contain p-2"
            draggable={false}
          />
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-3 text-center px-4">
            <AlertCircle className="w-10 h-10 text-red-400/80" />
            <span className="text-sm text-red-400/90 font-medium">
              Error al cargar
            </span>
            <button
              type="button"
              onClick={() => onRetry?.(id)}
              className="flex items-center gap-1.5 text-xs font-medium text-ml-blue
                         hover:text-ml-blue-light transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reintentar
            </button>
          </div>
        )}
      </div>

      {/* ── Footer: name + actions ── */}
      <div className="px-4 pb-3 mt-auto flex flex-col gap-2.5">
        {/* File name */}
        <p
          className="text-sm text-dark-100 font-medium truncate"
          title={name}
        >
          {name}
        </p>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5">
          <ActionButton
            icon={Eye}
            label="Ver etiqueta"
            onClick={() => onZoom(imageUrl)}
          />
          <ActionButton
            icon={Printer}
            label="Imprimir etiqueta"
            onClick={() => onPrint(id)}
          />
          <div className="flex-1" />
          <ActionButton
            icon={Trash2}
            label="Eliminar etiqueta"
            onClick={() => onDelete(id)}
            danger
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ── Small icon button used inside the card ── */
function ActionButton({ icon: Icon, label, onClick, danger = false }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`
        p-2 rounded-lg transition-all duration-200 cursor-pointer
        ${danger
          ? 'text-dark-300 hover:text-red-400 hover:bg-red-500/10'
          : 'text-dark-300 hover:text-ml-yellow hover:bg-ml-yellow/5'
        }
      `}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}
