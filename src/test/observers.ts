/*
 * jsdom no implementa IntersectionObserver, ResizeObserver ni matchMedia.
 * Estos mocks registran qué elementos se observan y permiten disparar
 * entradas desde los tests con triggerIntersection / triggerResize.
 */
import { act } from 'react';
import { afterEach } from 'vitest';

const intersectionObservers = new Set<MockIntersectionObserver>();
const resizeObservers = new Set<MockResizeObserver>();

class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin: string;
  readonly scrollMargin = '0px';
  readonly thresholds = [0];
  private readonly targets = new Set<Element>();

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.rootMargin = options?.rootMargin ?? '0px';
    intersectionObservers.add(this);
  }

  observe(target: Element) {
    this.targets.add(target);
  }

  unobserve(target: Element) {
    this.targets.delete(target);
  }

  disconnect() {
    this.targets.clear();
    intersectionObservers.delete(this);
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  trigger(target: Element, isIntersecting: boolean) {
    if (!this.targets.has(target)) return;
    const rect = target.getBoundingClientRect();
    const entry: IntersectionObserverEntry = {
      target,
      isIntersecting,
      intersectionRatio: isIntersecting ? 1 : 0,
      boundingClientRect: rect,
      intersectionRect: rect,
      rootBounds: null,
      time: 0,
    };
    this.callback([entry], this);
  }
}

class MockResizeObserver implements ResizeObserver {
  private readonly targets = new Set<Element>();

  constructor(private readonly callback: ResizeObserverCallback) {
    resizeObservers.add(this);
  }

  observe(target: Element) {
    this.targets.add(target);
  }

  unobserve(target: Element) {
    this.targets.delete(target);
  }

  disconnect() {
    this.targets.clear();
    resizeObservers.delete(this);
  }

  trigger(target: Element, width: number) {
    if (!this.targets.has(target)) return;
    const size = [{ inlineSize: width, blockSize: 0 }];
    const entry = {
      target,
      contentRect: { x: 0, y: 0, top: 0, left: 0, right: width, bottom: 0, width, height: 0 },
      borderBoxSize: size,
      contentBoxSize: size,
      devicePixelContentBoxSize: size,
    } as unknown as ResizeObserverEntry;
    this.callback([entry], this);
  }
}

globalThis.IntersectionObserver = MockIntersectionObserver;
globalThis.ResizeObserver = MockResizeObserver;

if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

afterEach(() => {
  intersectionObservers.clear();
  resizeObservers.clear();
});

export function triggerIntersection(target: Element, isIntersecting: boolean) {
  act(() => {
    for (const observer of [...intersectionObservers]) observer.trigger(target, isIntersecting);
  });
}

export function triggerResize(target: Element, width: number) {
  act(() => {
    for (const observer of [...resizeObservers]) observer.trigger(target, width);
  });
}
