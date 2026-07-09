import { AnimatePresence } from 'framer-motion';
import LabelCard from './LabelCard';

export default function LabelsGrid({
  labels,
  selectedIds,
  onToggleSelect,
  onZoom,
  onPrint,
  onDelete,
  onRetry,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
      <AnimatePresence mode="popLayout">
        {labels.map((label, index) => (
          <LabelCard
            key={label.id}
            label={label}
            index={index}
            isSelected={selectedIds.has?.(label.id) ?? selectedIds.includes?.(label.id) ?? false}
            onToggleSelect={onToggleSelect}
            onZoom={onZoom}
            onPrint={onPrint}
            onDelete={onDelete}
            onRetry={onRetry}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
