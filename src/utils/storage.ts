import type { QuizRecord } from '../types';

const STORAGE_KEY = 'love-personality-records';

export function saveRecord(record: QuizRecord): void {
  const records = getRecords();
  records.unshift(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getRecords(): QuizRecord[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as QuizRecord[];
  } catch {
    return [];
  }
}

export function getRecordById(id: string): QuizRecord | undefined {
  return getRecords().find(r => r.id === id);
}

export function clearRecords(): void {
  localStorage.removeItem(STORAGE_KEY);
}
