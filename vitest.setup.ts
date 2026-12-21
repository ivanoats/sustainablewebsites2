import '@testing-library/jest-dom/vitest';
import { afterEach, expect } from 'vitest';
import { toHaveNoViolations } from 'jest-axe';
import { cleanup } from '@testing-library/react';

// @types/jest-axe only declares this matcher for Jest.
declare module 'vitest' {
  interface Matchers<
    R extends void | Promise<void> = void | Promise<void>,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    T = unknown,
  > {
    toHaveNoViolations(): R;
  }
}

expect.extend(toHaveNoViolations);

afterEach(() => {
  cleanup();
});
