import { createContext, useContext } from 'react';

export const STAGE_SECTIONS = [
  { id: 'inicio', steps: 1 },
  { id: 'sobre-mi', steps: 2 },
  { id: 'stack', steps: 3 },
  { id: 'por-que-elegirme', steps: 5 },
  { id: 'experiencia', steps: 2 },
  { id: 'proyectos', steps: 3 },
  { id: 'contacto', steps: 2 },
];

export const StageContext = createContext(null);

export function useStage() {
  return useContext(StageContext);
}
