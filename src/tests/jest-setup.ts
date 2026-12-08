import '@testing-library/jest-dom';
import 'umi/test-setup';

import { configure } from '@testing-library/dom';

// https://jestjs.io/zh-Hans/docs/manual-mocks#mocking-methods-which-are-not-implemented-in-jsdom
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// antd6 / @rc-component/resize-observer needs ResizeObserver in jsdom
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: ResizeObserverMock,
});
Object.defineProperty(global, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: ResizeObserverMock,
});

// antd6 cssinjs / rc-util may use MessageChannel in jsdom
class MessageChannelMock {
  port1: { onmessage: ((ev: any) => void) | null; postMessage: (msg: any) => void };
  port2: { onmessage: ((ev: any) => void) | null; postMessage: (msg: any) => void };
  constructor() {
    this.port1 = {
      onmessage: null,
      postMessage: (msg: any) => {
        queueMicrotask(() => this.port2.onmessage?.({ data: msg }));
      },
    };
    this.port2 = {
      onmessage: null,
      postMessage: (msg: any) => {
        queueMicrotask(() => this.port1.onmessage?.({ data: msg }));
      },
    };
  }
}
Object.defineProperty(window, 'MessageChannel', {
  writable: true,
  configurable: true,
  value: MessageChannelMock,
});
Object.defineProperty(global, 'MessageChannel', {
  writable: true,
  configurable: true,
  value: MessageChannelMock,
});

configure({
  defaultHidden: true,
  asyncUtilTimeout: 3000,
});

// antd 5+ CSS-in-JS hash classes are unstable across StyleProvider hashes
expect.addSnapshotSerializer(require('./serializers/antdCssHash'));
