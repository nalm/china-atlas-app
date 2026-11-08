import { CapitalRecord, FamousPerson, KoreanHistoryLink } from '../types/atlas';

export const cap = (
  dynasty: string,
  eraId: string,
  note: string,
  oldName?: string,
  period?: string,
): CapitalRecord => ({ dynasty, eraId, note, oldName, period });

export const person = (
  name: string,
  hanja: string,
  era: string,
  role: string,
  connectionType: FamousPerson['connectionType'],
  description: string,
): FamousPerson => ({ name, hanja, era, role, connectionType, description });

export const ev = (era: string, title: string, detail: string) => ({ era, title, detail });

export const kor = (
  category: KoreanHistoryLink['category'],
  title: string,
  year: string,
  description: string,
  kpgStep?: number,
): KoreanHistoryLink => ({ category, title, year, description, kpgStep });
