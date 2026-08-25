import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Flame, 
  TrendingUp, 
  ArrowRight, 
  Plus, 
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { Task, Counter } from '../types';

interface StatsOverviewProps {
  tasks: Task[];
  counters: Counter[];
  onNavigateToTasks: () => void;
  onNavigateToCounters: () => void;
  onToggleTask: (taskId: string) => void;
  onOpenNewTask: () => void;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({
  tasks,
  counters,
  onNavigateToTasks,
  onNavigateToCounters,
  onToggleTask,
  onOpenNewTask
}) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed);
  const highPriorityPending = pendingTasks.filter(t => t.priority === 'alta');
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const totalCounterSum = counters.reduce((acc, c) => acc + c.count, 0);

  const upcomingTasks = pendingTasks.slice(0, 4);

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 text-white p-6 sm:p-8 shadow-xl shadow-indigo-600/10">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-20 -mb-16 w-48 h-48 bg-purple-400/20 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-md mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Centro de Productividad Personal</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            ¡Hola! Tienes <span className="underline decoration-amber-400 decoration-wavy underline-offset-4">{pendingTasks.length} tareas</span> pendientes hoy.
          </h1>
          <p className="mt-2 text-indigo-100 text-sm sm:text-base leading-relaxed">
            Organiza tus prioridades diarias, mantén el foco y registra tus metas con contadores en tiempo real.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onOpenNewTask}
              className="inline-flex items-center space-x-2 px-4 py-2.5 bg-white text-indigo-700 hover:bg-indigo-50 font-bold rounded-xl text-sm shadow-md transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Añadir Tarea</span>
            </button>
            <button
              onClick={onNavigateToCounters}
              className="inline-flex items-center space-x-2 px-4 py-2.5 bg-indigo-500/30 hover:bg-indigo-500/40 text-white font-semibold rounded-xl text-sm border border-white/20 backdrop-blur-sm transition-all"
            >
              <span>Ver Contadores ({counters.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Card 1: Progreso de Tareas */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Progreso General
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono-num">
              {completionRate}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({completedTasks}/{totalTasks} completadas)
            </span>
          </div>
          {/* Progress bar */}
          <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-emerald-500 h-2 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Card 2: Pendientes & Urgentes */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tareas Pendientes
            </span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono-num">
              {pendingTasks.length}
            </span>
            {highPriorityPending.length > 0 && (
              <span className="inline-flex items-center text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded-md">
                <AlertTriangle className="w-3 h-3 mr-1" /> {highPriorityPending.length} alta
              </span>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {highPriorityPending.length > 0 ? 'Atiende primero las tareas de alta prioridad' : 'Todo bajo control'}
          </p>
        </div>

        {/* Card 3: Total Registrado en Contadores */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Contadores Activos
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono-num">
              {totalCounterSum}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              puntos en {counters.length} métricas
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Suma acumulada de todas tus métricas
          </p>
        </div>

        {/* Card 4: Productividad */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Ritmo & Racha
            </span>
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-500">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {completionRate >= 50 ? '🔥 Imparable' : '⚡ Activo'}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {completedTasks} completadas recientemente
          </p>
        </div>

      </div>

      {/* Two Column Layout: Upcoming Tasks Preview & Active Counters Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        
        {/* Left: Pending Tasks preview */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <span>Tareas Prioritarias</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {pendingTasks.length}
              </span>
            </h2>
            <button
              onClick={onNavigateToTasks}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center space-x-1"
            >
              <span>Ver todas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2 opacity-80" />
              <p className="text-sm font-medium">¡No tienes tareas pendientes!</p>
              <p className="text-xs mt-1">Disfruta tu día o añade nuevos objetivos.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {upcomingTasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800/80 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all group"
                >
                  <div className="flex items-center space-x-3 overflow-hidden pr-2">
                    <button
                      onClick={() => onToggleTask(task.id)}
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        task.completed 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500'
                      }`}
                    >
                      {task.completed && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                    <div className="truncate">
                      <p className={`text-sm font-medium text-slate-800 dark:text-slate-200 truncate ${
                        task.completed ? 'line-through text-slate-400' : ''
                      }`}>
                        {task.title}
                      </p>
                      {task.dueDate && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Límite: {task.dueDate}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full flex-shrink-0 ${
                    task.priority === 'alta'
                      ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                      : task.priority === 'media'
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                      : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Quick Counters Preview */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <span>Métricas & Contadores</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {counters.length}
              </span>
            </h2>
            <button
              onClick={onNavigateToCounters}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center space-x-1"
            >
              <span>Abrir vista completa</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {counters.map(counter => {
              const target = counter.target || 10;
              const percent = Math.min(100, Math.round((counter.count / target) * 100));

              return (
                <div 
                  key={counter.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800/80 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {counter.title}
                    </span>
                    <span className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 font-mono-num">
                      {counter.count} {counter.target ? `/ ${counter.target}` : ''}
                    </span>
                  </div>
                  {counter.target && (
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
