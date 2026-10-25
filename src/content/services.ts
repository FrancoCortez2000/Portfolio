/*
 * Servicios y forma de trabajar. Los valores entre corchetes son marcadores
 * que completa el usuario; los pasos del proceso son una propuesta a confirmar.
 */
export interface Service {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export const services: Service[] = [
  { title: '[Servicio 1]', description: '[Descripción breve del servicio 1]' },
  { title: '[Servicio 2]', description: '[Descripción breve del servicio 2]' },
  { title: '[Servicio 3]', description: '[Descripción breve del servicio 3]' },
];

export const processSteps: ProcessStep[] = [
  { title: 'Charla inicial', description: '[Qué pasa en este paso]' },
  { title: 'Diseño', description: '[Qué pasa en este paso]' },
  { title: 'Desarrollo', description: '[Qué pasa en este paso]' },
  { title: 'Lanzamiento', description: '[Qué pasa en este paso]' },
];
