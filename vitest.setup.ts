import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import './src/test/observers';

// Sin `globals: true`, Testing Library no desmonta solo entre tests.
afterEach(() => cleanup());
