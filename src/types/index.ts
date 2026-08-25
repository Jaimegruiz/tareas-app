export type Priority = 'alta' | 'media' | 'baja';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  dueDate?: string; // YYYY-MM-DD
  completed: boolean;
  completedAt?: string;
  createdAt: string;
  subtasks: SubTask[];
  tags: string[];
}

export interface CounterHistoryItem {
  id: string;
  delta: number;
  newCount: number;
  timestamp: string;
  note?: string;
}

export interface Counter {
  id: string;
  title: string;
  count: number;
  step: number;
  target?: number;
  color: 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'violet';
  history: CounterHistoryItem[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}
