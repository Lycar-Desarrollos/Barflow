import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText } from 'lucide-react';
import { toast } from 'sonner';

function DropZone({ onFilesSelected, compact = false }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);
  const dragCounter = useRef(0);

  // ── Helpers ──────────────────────────────────────────────
  const readFile = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, content: reader.result });
      reader.onerror = () => reject(new Error(`Error al leer ${file.name}`));
      reader.readAsText(file);
    });

  const processFiles = useCallback(
    async (fileList) => {
      // Security: Limit number of files to prevent DoS (memory exhaustion)
      const MAX_FILES = 50;
      const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

      const files = Array.from(fileList).slice(0, MAX_FILES);

      if (files.length === 0) return;

      if (fileList.length > MAX_FILES) {
        toast.error(`Demasiados archivos. Se limitó a ${MAX_FILES} archivos para proteger el rendimiento.`);
      }

      const validExtensions = ['.txt', '.zpl'];

      const accepted = [];
      const oversized = [];

      files.forEach((f) => {
        const ext = f.name.slice(f.name.lastIndexOf('.')).toLowerCase();
        if (!validExtensions.includes(ext)) {
          return;
        }

        // Security: Validate file size before reading into memory
        if (f.size > MAX_FILE_SIZE) {
          oversized.push(f.name);
        } else {
          accepted.push(f);
        }
      });

      if (oversized.length > 0) {
        const truncatedList = oversized.slice(0, 3).join(', ') + (oversized.length > 3 ? '...' : '');
        toast.error('Archivos demasiado grandes', {
          description: `El límite es 2MB. Omitidos: ${truncatedList}`,
        });
      }

      if (accepted.length === 0) {
        if (oversized.length === 0) {
          toast.error('Archivos no válidos', {
            description: 'Solo se aceptan archivos .txt y .zpl',
          });
        }
        return;
      }

      try {
        const results = await Promise.all(accepted.map(readFile));

        const valid = [];
        const invalid = [];

        results.forEach((r) => {
          if (r.content.includes('^XA')) {
            valid.push(r);
          } else {
            invalid.push(r.name);
          }
        });

        if (invalid.length > 0) {
          // Truncate list to prevent excessive UI rendering
          const truncatedList = invalid.slice(0, 3).join(', ') + (invalid.length > 3 ? ` y ${invalid.length - 3} más` : '');
          toast.error(
            `${invalid.length} archivo${invalid.length > 1 ? 's' : ''} sin formato ZPL`,
            {
              description: truncatedList,
            },
          );
        }

        if (valid.length > 0) {
          onFilesSelected(valid);
          toast.success(
            `${valid.length} etiqueta${valid.length > 1 ? 's' : ''} cargada${valid.length > 1 ? 's' : ''}`,
          );
        }
      } catch (err) {
        toast.error('Error al leer archivos', { description: err.message });
      }
    },
    [onFilesSelected],
  );

  // ── Drag handlers ────────────────────────────────────────
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current += 1;
    setIsDragging(true);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current -= 1;
    if (dragCounter.current <= 0) {
      dragCounter.current = 0;
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter.current = 0;
      setIsDragging(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles],
  );

  // ── Click handler ────────────────────────────────────────
  const handleClick = () => inputRef.current?.click();

  const handleInputChange = (e) => {
    processFiles(e.target.files);
    e.target.value = '';
  };

  // ── Render ───────────────────────────────────────────────
  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          onClick={handleClick}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            cursor-pointer rounded-xl py-4 px-6 flex items-center gap-4
            transition-all duration-300 border border-dashed
            ${isDragging
              ? 'border-ml-yellow bg-ml-yellow/5'
              : 'border-dark-500 bg-dark-800/30 hover:bg-dark-750/40 hover:border-dark-400'
            }
          `}
        >
          <Upload className={`w-5 h-5 shrink-0 ${isDragging ? 'text-ml-yellow' : 'text-dark-300'}`} />
          <span className={`text-sm ${isDragging ? 'text-ml-yellow' : 'text-dark-200'}`}>
            Arrastra más archivos aquí o haz click para agregar
          </span>
          <input
            ref={inputRef}
            type="file"
            accept=".txt,.zpl"
            multiple
            onChange={handleInputChange}
            className="hidden"
          />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={`
          relative cursor-pointer rounded-3xl p-10 sm:p-16
          transition-colors duration-300
          ${
            isDragging
              ? 'drop-zone-border-active bg-ml-yellow/5'
              : 'drop-zone-border bg-dark-800/40 hover:bg-dark-750/50'
          }
        `}
      >
        <div className="flex flex-col items-center gap-4 text-center pointer-events-none select-none">
          {/* Floating upload icon */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className={`
              p-5 rounded-2xl mb-2
              ${isDragging ? 'bg-ml-yellow/10 text-ml-yellow' : 'bg-dark-700 text-dark-200'}
              transition-colors duration-300
            `}
          >
            <Upload className="w-10 h-10" />
          </motion.div>

          <h2
            className={`text-xl sm:text-2xl font-semibold transition-colors duration-300 ${
              isDragging ? 'text-ml-yellow' : 'text-dark-100'
            }`}
          >
            Arrastra tus archivos ZPL aquí
          </h2>

          <p className="text-dark-200 text-sm sm:text-base">
            o haz click para seleccionar
          </p>

          <div className="flex items-center gap-2 mt-2 text-dark-300 text-xs">
            <FileText className="w-3.5 h-3.5" />
            <span>Acepta archivos .txt con formato ZPL de Mercado Libre</span>
          </div>
        </div>

        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          accept=".txt,.zpl"
          multiple
          onChange={handleInputChange}
          className="hidden"
        />
      </motion.div>
    </motion.div>
  );
}

export default DropZone;
