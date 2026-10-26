/*
 * Build para Vercel, que usa el script `vercel-build` en lugar de `build` cuando existe.
 * En producción corre antes `check:content`: si quedan marcadores [...], el deploy falla.
 * Las vistas previas compilan igual, para poder revisar el sitio mientras falta contenido.
 */
import { execSync } from 'node:child_process';

function run(command) {
  try {
    execSync(command, { stdio: 'inherit' });
  } catch (error) {
    process.exit(error.status ?? 1);
  }
}

if (process.env.VERCEL_ENV === 'production') run('npm run check:content');
run('npm run build');
