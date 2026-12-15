/*
 * Formación del usuario. Primero, y con más peso, los lenguajes que aprendió de forma
 * autodidacta con cursos online; después, como respaldo, las certificaciones, con los datos
 * tal como figuran en cada certificado (duración y fecha incluidas).
 * Si las dos listas quedan vacías, la sección no se muestra.
 */
import type { Certification } from './types';

export const certifications: Certification[] = [
  {
    platform: 'Udemy',
    title: 'Curso Completo de Claude Code: Crea Aplicaciones con IA',
    instructors: ['Santiago Hernández'],
    date: '2026-11-04',
    hours: 15,
    url: 'https://www.udemy.com/certificate/UC-637e5610-2c3e-417f-b6f7-4330a24dee45/',
  },
  {
    platform: 'Udemy',
    title: 'Master en Claude Code: Crea apps con IA y Vibe Coding',
    instructors: ['Víctor Robles'],
    date: '2026-11-04',
    hours: 10,
    url: 'https://www.udemy.com/certificate/UC-277c6a00-d89f-4147-83e9-3460c3618e06/',
  },
];

/** Lenguajes que aprendió de forma autodidacta, con cursos online. */
export const languages: string[] = ['HTML', 'CSS', 'JavaScript', 'Python'];
