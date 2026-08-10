import { useState, useCallback, useRef, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import DropZone from './components/DropZone';
import LabelsGrid from './components/LabelsGrid';
import ActionBar from './components/ActionBar';
import SettingsModal from './components/SettingsModal';
import ZoomModal from './components/ZoomModal';
import { renderZPL, splitZPLLabels, isValidZPL, generateId } from './services/labelary';

// Default settings
const DEFAULT_SETTINGS = {
  size: '4x6',
  dpi: '8',
  orientation: 'portrait',
};

function App() {
  // --- State ---
  const [labels, setLabels] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('barflow_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [zoomImage, setZoomImage] = useState(null);
  const fileInputRef = useRef(null);

  // --- Computed ---
  const hasLabels = labels.length > 0;
  const selectedCount = selectedIds.size;
  const readyCount = labels.filter(l => l.status === 'ready').length;
  const allSelected = hasLabels && selectedIds.size === labels.length;

  // --- Render a single ZPL label via Labelary ---
  const renderLabel = useCallback(async (labelId, zplContent) => {
    try {
      const imageUrl = await renderZPL(zplContent, settings);
      setLabels(prev => prev.map(l =>
        l.id === labelId
          ? { ...l, imageUrl, status: 'ready' }
          : l
      ));
    } catch (error) {
      console.error(`Error rendering label ${labelId}:`, error);
      setLabels(prev => prev.map(l =>
        l.id === labelId
          ? { ...l, status: 'error', error: error.message }
          : l
      ));
    }
  }, [settings]);

  // --- Handle new files ---
  const handleFilesSelected = useCallback((files) => {
    // files is array of { name, content }
    let newLabels = [];
    let invalidCount = 0;

    for (const file of files) {
      if (!isValidZPL(file.content)) {
        invalidCount++;
        continue;
      }

      const zplBlocks = splitZPLLabels(file.content);
      
      zplBlocks.forEach((zpl, index) => {
        const id = generateId();
        const name = zplBlocks.length > 1
          ? `${file.name} (${index + 1}/${zplBlocks.length})`
          : file.name;
        
        newLabels.push({
          id,
          name,
          content: zpl,
          imageUrl: null,
          status: 'loading',
          error: null,
        });
      });
    }

    if (invalidCount > 0) {
      toast.error(`${invalidCount} archivo(s) no contienen formato ZPL válido`, {
        description: 'Los archivos ZPL deben contener ^XA y ^XZ',
      });
    }

    if (newLabels.length > 0) {
      setLabels(prev => [...prev, ...newLabels]);
      
      // Auto-select new labels
      setSelectedIds(prev => {
        const next = new Set(prev);
        newLabels.forEach(l => next.add(l.id));
        return next;
      });

      toast.success(`${newLabels.length} etiqueta(s) cargada(s)`, {
        description: 'Generando vista previa...',
      });

      // Start rendering each label
      newLabels.forEach(label => {
        renderLabel(label.id, label.content);
      });
    }
  }, [renderLabel]);

  // --- Selection ---
  const handleToggleSelect = useCallback((id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedIds(new Set(labels.map(l => l.id)));
  }, [labels]);

  const handleDeselectAll = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  // --- Delete ---
  const handleDelete = useCallback((id) => {
    setLabels(prev => {
      const label = prev.find(l => l.id === id);
      if (label?.imageUrl) URL.revokeObjectURL(label.imageUrl);
      return prev.filter(l => l.id !== id);
    });
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const handleClear = useCallback(() => {
    // Cleanup object URLs
    labels.forEach(l => {
      if (l.imageUrl) URL.revokeObjectURL(l.imageUrl);
    });
    setLabels([]);
    setSelectedIds(new Set());
    toast.success('Todas las etiquetas fueron eliminadas');
  }, [labels]);

  // --- Zoom ---
  const handleZoom = useCallback((imageUrl) => {
    setZoomImage(imageUrl);
  }, []);

  // --- Print ---
  const handlePrint = useCallback((singleId = null) => {
    const idsToPrint = singleId ? [singleId] : [...selectedIds];
    const labelsToPrint = labels.filter(l => 
      idsToPrint.includes(l.id) && l.status === 'ready' && l.imageUrl
    );

    if (labelsToPrint.length === 0) {
      toast.error('No hay etiquetas listas para imprimir');
      return;
    }

    // Create or get print area - DIRECTLY on body, outside #root
    let printArea = document.getElementById('print-area');
    if (!printArea) {
      printArea = document.createElement('div');
      printArea.id = 'print-area';
      printArea.style.display = 'none'; // hidden on screen
      document.body.appendChild(printArea);
    }

    printArea.innerHTML = '';

    // Update @page size based on settings
    let styleEl = document.getElementById('print-page-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'print-page-style';
      document.head.appendChild(styleEl);
    }
    const [w, h] = settings.size.split('x');
    const orient = settings.orientation === 'landscape' ? `${h}in ${w}in` : `${w}in ${h}in`;
    styleEl.textContent = `@media print { @page { size: ${orient}; margin: 0; } }`;

    // Create image elements and wait for them to load
    const imagePromises = labelsToPrint.map(label => {
      return new Promise((resolve) => {
        const page = document.createElement('div');
        page.className = 'print-page';
        
        const img = document.createElement('img');
        img.alt = label.name;
        img.onload = () => resolve();
        img.onerror = () => resolve(); // don't block on error
        
        // Convert blob URL to a fresh copy to ensure it loads
        img.src = label.imageUrl;
        
        page.appendChild(img);
        printArea.appendChild(page);
      });
    });

    toast.success(`Preparando ${labelsToPrint.length} etiqueta(s) para imprimir...`);

    // Wait for all images to load, then print
    Promise.all(imagePromises).then(() => {
      setTimeout(() => {
        window.print();
      }, 500);
    });
  }, [labels, selectedIds, settings]);

  // --- Retry failed label ---
  const handleRetry = useCallback((id) => {
    const label = labels.find(l => l.id === id);
    if (!label) return;
    
    setLabels(prev => prev.map(l =>
      l.id === id ? { ...l, status: 'loading', error: null, imageUrl: null } : l
    ));
    renderLabel(id, label.content);
  }, [labels, renderLabel]);

  // --- Settings ---
  const handleSaveSettings = useCallback((newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('barflow_settings', JSON.stringify(newSettings));
    setSettingsOpen(false);
    toast.success('Configuración guardada');

    // Re-render all labels with new settings if there are any
    if (labels.length > 0) {
      toast.info('Re-generando vistas previas con nueva configuración...');
      labels.forEach(label => {
        setLabels(prev => prev.map(l =>
          l.id === label.id ? { ...l, status: 'loading', imageUrl: null } : l
        ));
        // Use new settings directly since state update is async
        (async () => {
          try {
            const imageUrl = await renderZPL(label.content, newSettings);
            setLabels(prev => prev.map(l =>
              l.id === label.id ? { ...l, imageUrl, status: 'ready' } : l
            ));
          } catch (error) {
            setLabels(prev => prev.map(l =>
              l.id === label.id ? { ...l, status: 'error', error: error.message } : l
            ));
          }
        })();
      });
    }
  }, [labels]);

  // --- Add more files ---
  const handleAddMore = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, []);

  const handleAddMoreFiles = useCallback((e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Security: Validate file count, size, and extension to prevent DoS
    const MAX_FILES = 50;
    const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
    const validExtensions = ['.txt', '.zpl'];

    const fileList = Array.from(files);

    if (fileList.length > MAX_FILES) {
      toast.error(`Demasiados archivos. Se limitó a ${MAX_FILES} archivos para proteger el rendimiento.`);
    }

    const acceptedFiles = [];
    const oversizedFiles = [];

    fileList.slice(0, MAX_FILES).forEach(file => {
      const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (!validExtensions.includes(ext)) return;

      if (file.size > MAX_FILE_SIZE) {
        oversizedFiles.push(file.name);
      } else {
        acceptedFiles.push(file);
      }
    });

    if (oversizedFiles.length > 0) {
      const truncatedList = oversizedFiles.slice(0, 3).join(', ') + (oversizedFiles.length > 3 ? '...' : '');
      toast.error('Archivos demasiado grandes', {
        description: `El límite es 2MB. Omitidos: ${truncatedList}`,
      });
    }

    if (acceptedFiles.length === 0) {
      if (oversizedFiles.length === 0) {
        toast.error('Archivos no válidos', {
          description: 'Solo se aceptan archivos .txt y .zpl',
        });
      }
      e.target.value = '';
      return;
    }

    const readPromises = acceptedFiles.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve({ name: file.name, content: reader.result });
        reader.onerror = () => resolve(null);
        reader.readAsText(file);
      });
    });

    Promise.all(readPromises).then(results => {
      const valid = results.filter(Boolean);
      if (valid.length > 0) handleFilesSelected(valid);
    });

    // Reset input so same file can be re-selected
    e.target.value = '';
  }, [handleFilesSelected]);

  return (
    <>
      {/* Toast notifications */}
      <Toaster 
        theme="dark" 
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(18, 18, 28, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(16px)',
            color: '#f0f0f5',
          },
        }}
      />

      {/* Hidden file input for "Add More" */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.zpl"
        multiple
        className="hidden"
        onChange={handleAddMoreFiles}
      />

      {/* Background gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-ml-yellow/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-ml-blue/5 rounded-full blur-3xl" />
      </div>

      {/* Main App */}
      <div className="relative min-h-screen flex flex-col">
        {/* Header */}
        <Header
          totalLabels={labels.length}
          selectedCount={selectedCount}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 pb-32 pt-6">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {!hasLabels ? (
                <DropZone 
                  key="dropzone"
                  onFilesSelected={handleFilesSelected} 
                />
              ) : (
                <div key="labels">
                  {/* Stats bar */}
                  <div className="flex items-center gap-6 mb-6">
                    <div className="glass rounded-xl px-5 py-3 flex items-center gap-8">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-ml-yellow">{labels.length}</div>
                        <div className="text-xs text-dark-200">Total</div>
                      </div>
                      <div className="w-px h-8 bg-dark-500" />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-ml-blue">{selectedCount}</div>
                        <div className="text-xs text-dark-200">Seleccionadas</div>
                      </div>
                      <div className="w-px h-8 bg-dark-500" />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">{readyCount}</div>
                        <div className="text-xs text-dark-200">Listas</div>
                      </div>
                    </div>
                  </div>

                  {/* Mini drop zone for adding more */}
                  <DropZone
                    onFilesSelected={handleFilesSelected}
                    compact
                  />

                  {/* Labels Grid */}
                  <LabelsGrid
                    labels={labels}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onZoom={handleZoom}
                    onPrint={(id) => handlePrint(id)}
                    onDelete={handleDelete}
                    onRetry={handleRetry}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Action Bar (fixed bottom) */}
        <AnimatePresence>
          {hasLabels && (
            <ActionBar
              selectedCount={selectedCount}
              totalLabels={labels.length}
              allSelected={allSelected}
              onAddMore={handleAddMore}
              onSelectAll={handleSelectAll}
              onDeselectAll={handleDeselectAll}
              onClear={handleClear}
              onPrint={() => handlePrint()}
            />
          )}
        </AnimatePresence>

        {/* Settings Modal */}
        <SettingsModal
          isOpen={settingsOpen}
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setSettingsOpen(false)}
        />

        {/* Zoom Modal */}
        <ZoomModal
          isOpen={!!zoomImage}
          imageUrl={zoomImage}
          onClose={() => setZoomImage(null)}
        />
      </div>
    </>
  );
}

export default App;
