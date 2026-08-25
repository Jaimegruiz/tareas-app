import { Task, Counter, Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'trabajo', name: 'Trabajo', color: 'indigo' },
  { id: 'personal', name: 'Personal', color: 'emerald' },
  { id: 'estudio', name: 'Estudio', color: 'violet' },
  { id: 'salud', name: 'Salud', color: 'rose' },
  { id: 'proyectos', name: 'Proyectos', color: 'cyan' },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: '🚀 Desplegar aplicación en tareas.jaimegr.com',
    description: 'Verificar certificado SSL de Let\'s Encrypt vía Cloudflare y proxy inverso de Caddy.',
    category: 'proyectos',
    priority: 'alta',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    completed: true,
    completedAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    subtasks: [
      { id: 'st-1', title: 'Configurar Dockerfile multi-stage con Nginx', completed: true },
      { id: 'st-2', title: 'Actualizar Caddyfile y recargar Caddy', completed: true },
      { id: 'st-3', title: 'Añadir registro CNAME en Cloudflare DNS', completed: true }
    ],
    tags: ['DevOps', 'Cloudflare', 'Caddy']
  },
  {
    id: 'task-2',
    title: '✨ Revisar interfaz moderna y responsiva',
    description: 'Comprobar modo oscuro, animaciones suaves y soporte táctil en dispositivos móviles.',
    category: 'trabajo',
    priority: 'media',
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    subtasks: [
      { id: 'st-4', title: 'Probar modo oscuro y contraste', completed: true },
      { id: 'st-5', title: 'Verificar atajos de teclado y sonidos', completed: false }
    ],
    tags: ['Frontend', 'UI/UX', 'Tailwind']
  },
  {
    id: 'task-3',
    title: '💧 Mantener hidratación óptima durante el día',
    description: 'Tomar al menos 8 vasos de agua fresca.',
    category: 'salud',
    priority: 'baja',
    dueDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date().toISOString(),
    subtasks: [],
    tags: ['Hábito', 'Salud']
  }
];

export const INITIAL_COUNTERS: Counter[] = [
  {
    id: 'cnt-1',
    title: 'Contador Principal',
    count: 10,
    step: 1,
    target: 50,
    color: 'indigo',
    createdAt: new Date().toISOString(),
    history: [
      { id: 'h-1', delta: 5, newCount: 5, timestamp: new Date(Date.now() - 1800000).toISOString(), note: 'Inicio' },
      { id: 'h-2', delta: 5, newCount: 10, timestamp: new Date().toISOString(), note: 'Progreso' }
    ]
  },
  {
    id: 'cnt-2',
    title: 'Vasos de Agua 💧',
    count: 4,
    step: 1,
    target: 8,
    color: 'cyan',
    createdAt: new Date().toISOString(),
    history: [
      { id: 'h-3', delta: 1, newCount: 4, timestamp: new Date().toISOString(), note: 'Vaso de tarde' }
    ]
  },
  {
    id: 'cnt-3',
    title: 'Pomodoros de Enfoque 🍅',
    count: 3,
    step: 1,
    target: 4,
    color: 'rose',
    createdAt: new Date().toISOString(),
    history: []
  }
];

const TASKS_KEY = 'jaimegr_tasks_v1';
const COUNTERS_KEY = 'jaimegr_counters_v1';
const SOUND_KEY = 'jaimegr_sound_enabled';
const THEME_KEY = 'jaimegr_theme';

export function getStoredTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return INITIAL_TASKS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_TASKS;
  }
}

export function saveStoredTasks(tasks: Task[]) {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to localStorage', e);
  }
}

export function getStoredCounters(): Counter[] {
  try {
    const raw = localStorage.getItem(COUNTERS_KEY);
    if (!raw) return INITIAL_COUNTERS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_COUNTERS;
  }
}

export function saveStoredCounters(counters: Counter[]) {
  try {
    localStorage.setItem(COUNTERS_KEY, JSON.stringify(counters));
  } catch (e) {
    console.error('Failed to save counters to localStorage', e);
  }
}

export function getSoundSetting(): boolean {
  try {
    const val = localStorage.getItem(SOUND_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function saveSoundSetting(enabled: boolean) {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {}
}

export function getThemeSetting(): 'light' | 'dark' | 'system' {
  try {
    const val = localStorage.getItem(THEME_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
    return 'system';
  } catch {
    return 'system';
  }
}

export function saveThemeSetting(theme: 'light' | 'dark' | 'system') {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}
