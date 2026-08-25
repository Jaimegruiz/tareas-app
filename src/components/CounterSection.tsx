import React, { useState } from 'react';
import { 
  Plus, 
  Minus, 
  RotateCcw, 
  Target, 
  History, 
  Sparkles, 
  Trash2, 
  Edit3, 
  PlusCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Counter } from '../types';
import { playPopSound, playResetSound, playSuccessSound } from '../utils/audio';

interface CounterSectionProps {
  counters: Counter[];
  onUpdateCounter: (counter: Counter) => void;
  onDeleteCounter: (id: string) => void;
  onOpenNewCounter: () => void;
  onOpenEditCounter: (counter: Counter) => void;
  soundEnabled: boolean;
}

const COLOR_CLASSES: Record<string, { bg: string; text: string; ring: string; border: string; glow: string }> = {
  indigo: {
    bg: 'bg-indigo-600',
    text: 'text-indigo-600 dark:text-indigo-400',
    ring: 'focus:ring-indigo-500',
    border: 'border-indigo-500',
    glow: 'from-indigo-500/20 to-purple-500/20'
  },
  emerald: {
    bg: 'bg-emerald-600',
    text: 'text-emerald-600 dark:text-emerald-400',
    ring: 'focus:ring-emerald-500',
    border: 'border-emerald-500',
    glow: 'from-emerald-500/20 to-teal-500/20'
  },
  amber: {
    bg: 'bg-amber-600',
    text: 'text-amber-600 dark:text-amber-400',
    ring: 'focus:ring-amber-500',
    border: 'border-amber-500',
    glow: 'from-amber-500/20 to-orange-500/20'
  },
  rose: {
    bg: 'bg-rose-600',
    text: 'text-rose-600 dark:text-rose-400',
    ring: 'focus:ring-rose-500',
    border: 'border-rose-500',
    glow: 'from-rose-500/20 to-pink-500/20'
  },
  cyan: {
    bg: 'bg-cyan-600',
    text: 'text-cyan-600 dark:text-cyan-400',
    ring: 'focus:ring-cyan-500',
    border: 'border-cyan-500',
    glow: 'from-cyan-500/20 to-blue-500/20'
  },
  violet: {
    bg: 'bg-violet-600',
    text: 'text-violet-600 dark:text-violet-400',
    ring: 'focus:ring-violet-500',
    border: 'border-violet-500',
    glow: 'from-violet-500/20 to-fuchsia-500/20'
  }
};

export const CounterSection: React.FC<CounterSectionProps> = ({
  counters,
  onUpdateCounter,
  onDeleteCounter,
  onOpenNewCounter,
  onOpenEditCounter,
  soundEnabled
}) => {
  const [selectedId, setSelectedId] = useState<string>(counters[0]?.id || '');
  const [customStep, setCustomStep] = useState<number>(1);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const activeCounter = counters.find(c => c.id === selectedId) || counters[0];

  const handleDelta = (delta: number, note?: string) => {
    if (!activeCounter) return;

    const newCount = Math.max(0, activeCounter.count + delta);
    const wasUnderTarget = activeCounter.target ? activeCounter.count < activeCounter.target : false;
    const nowReachesTarget = activeCounter.target ? newCount >= activeCounter.target : false;

    if (soundEnabled) {
      if (delta > 0) playPopSound(true);
      else playPopSound(false);
    }

    if (wasUnderTarget && nowReachesTarget) {
      if (soundEnabled) playSuccessSound();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    const newHistoryItem = {
      id: 'h-' + Date.now(),
      delta,
      newCount,
      timestamp: new Date().toISOString(),
      note: note || (delta > 0 ? `+${delta}` : `${delta}`)
    };

    const updated: Counter = {
      ...activeCounter,
      count: newCount,
      history: [newHistoryItem, ...(activeCounter.history || []).slice(0, 25)]
    };

    onUpdateCounter(updated);
  };

  const handleReset = () => {
    if (!activeCounter) return;
    if (soundEnabled) playResetSound();

    const newHistoryItem = {
      id: 'h-' + Date.now(),
      delta: -activeCounter.count,
      newCount: 0,
      timestamp: new Date().toISOString(),
      note: 'Reinicio a cero'
    };

    const updated: Counter = {
      ...activeCounter,
      count: 0,
      history: [newHistoryItem, ...(activeCounter.history || []).slice(0, 25)]
    };

    onUpdateCounter(updated);
  };

  if (!activeCounter) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
        <Sparkles className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">No hay contadores activos</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mb-6">Crea tu primer contador interactivo para empezar a registrar hábitos o métricas.</p>
        <button
          onClick={onOpenNewCounter}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Crear Primer Contador</span>
        </button>
      </div>
    );
  }

  const theme = COLOR_CLASSES[activeCounter.color] || COLOR_CLASSES.indigo;
  const target = activeCounter.target;
  const progressPercent = target ? Math.min(100, Math.round((activeCounter.count / target) * 100)) : null;

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* Top Bar: Selector Tabs & New Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Chips list */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {counters.map(counter => {
            const isSelected = counter.id === activeCounter.id;
            return (
              <button
                key={counter.id}
                onClick={() => setSelectedId(counter.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 scale-[1.02]'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
                }`}
              >
                <span>{counter.title}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-md ${
                  isSelected ? 'bg-indigo-700/80 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {counter.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Add Counter button */}
        <div className="flex items-center space-x-2 flex-shrink-0">
          <button
            onClick={onOpenNewCounter}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 transition-all"
          >
            <PlusCircle className="w-4 h-4 text-indigo-500" />
            <span>Nuevo Contador</span>
          </button>
        </div>
      </div>

      {/* Main Counter Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl">
        
        {/* Background ambient gradient glow */}
        <div className={`absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br ${theme.glow} blur-3xl pointer-events-none`} />

        {/* Header inside Card */}
        <div className="relative z-10 p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {activeCounter.title}
              </h2>
              {target && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  <Target className="w-3 h-3" />
                  <span>Meta: {target}</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Paso predeterminado: ±{activeCounter.step || 1}
            </p>
          </div>

          {/* Action buttons (Edit, History, Delete) */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              title="Ver historial de cambios"
              className={`p-2 rounded-xl border transition-all ${
                showHistory 
                  ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-300 text-indigo-600 dark:text-indigo-400' 
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <History className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenEditCounter(activeCounter)}
              title="Editar contador"
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition-all"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            {counters.length > 1 && (
              <button
                onClick={() => {
                  if (confirm(`¿Eliminar el contador "${activeCounter.title}"?`)) {
                    onDeleteCounter(activeCounter.id);
                  }
                }}
                title="Eliminar contador"
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Counter Display & Giant Buttons */}
        <div className="relative z-10 p-6 sm:p-12 flex flex-col items-center justify-center">
          
          {/* Target Progress Bar */}
          {target && progressPercent !== null && (
            <div className="w-full max-w-md mb-8">
              <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                <span>Progreso hacia la meta</span>
                <span>{progressPercent}% ({activeCounter.count} / {target})</span>
              </div>
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    progressPercent >= 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Big Number Display */}
          <div className="my-4 select-none">
            <span className="text-7xl sm:text-9xl font-black tracking-tight text-slate-900 dark:text-white font-mono-num drop-shadow-sm">
              {activeCounter.count}
            </span>
          </div>

          {/* Main Controls: Decrement, Reset, Increment */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-6">
            
            {/* Decrement Main Button */}
            <button
              onClick={() => handleDelta(-(activeCounter.step || 1))}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-md active:scale-90 transition-all"
              title={`Disminuir ${activeCounter.step || 1}`}
            >
              <Minus className="w-8 h-8 sm:w-10 sm:h-10" />
            </button>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/40 text-slate-400 hover:text-amber-500 border border-slate-200 dark:border-slate-700 flex items-center justify-center active:rotate-180 transition-all"
              title="Reiniciar a cero"
            >
              <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Increment Main Button */}
            <button
              onClick={() => handleDelta(activeCounter.step || 1)}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-600/30 flex items-center justify-center active:scale-90 transition-all"
              title={`Aumentar ${activeCounter.step || 1}`}
            >
              <Plus className="w-8 h-8 sm:w-10 sm:h-10" />
            </button>

          </div>

          {/* Quick Increment/Decrement Step Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-lg">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 mr-1 w-full text-center sm:w-auto">
              Saltos rápidos:
            </span>
            {[-10, -5, -1, 1, 5, 10].map(val => (
              <button
                key={val}
                onClick={() => handleDelta(val)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono-num transition-all active:scale-95 ${
                  val > 0
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 hover:bg-indigo-100'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                }`}
              >
                {val > 0 ? `+${val}` : val}
              </button>
            ))}
          </div>

          {/* Custom Step Input */}
          <div className="mt-6 flex items-center space-x-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Paso personalizado:</span>
            <input
              type="number"
              min="1"
              max="1000"
              value={customStep}
              onChange={(e) => setCustomStep(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-center font-bold"
            />
            <button
              onClick={() => handleDelta(customStep, `Paso +${customStep}`)}
              className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm active:scale-95"
            >
              +{customStep}
            </button>
            <button
              onClick={() => handleDelta(-customStep, `Paso -${customStep}`)}
              className="px-3 py-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold rounded-lg active:scale-95"
            >
              -{customStep}
            </button>
          </div>

        </div>

        {/* History Panel (Collapsible) */}
        {showHistory && (
          <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <History className="w-4 h-4 text-indigo-500" />
                <span>Historial de Registros</span>
              </h3>
              <span className="text-xs text-slate-400">Últimos 25 registros</span>
            </div>

            {(!activeCounter.history || activeCounter.history.length === 0) ? (
              <p className="text-xs text-slate-400 text-center py-4">Sin registros previos aún.</p>
            ) : (
              <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                {activeCounter.history.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs"
                  >
                    <div className="flex items-center space-x-2">
                      <span className={`font-mono-num font-extrabold px-1.5 py-0.5 rounded ${
                        item.delta > 0
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : item.delta < 0
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-600'
                      }`}>
                        {item.delta > 0 ? `+${item.delta}` : item.delta}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {item.note || 'Actualización'}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3 text-slate-400">
                      <span className="font-mono-num font-bold text-slate-700 dark:text-slate-300">
                        = {item.newCount}
                      </span>
                      <span>
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
