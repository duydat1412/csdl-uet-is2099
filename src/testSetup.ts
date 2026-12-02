import '@testing-library/jest-dom';

if (
  typeof window !== 'undefined' &&
  (!window.localStorage || typeof window.localStorage.getItem !== 'function')
) {
  const store = new Map<string, string>();
  const mockStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key) ?? null : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };

  Object.defineProperty(window, 'localStorage', {
    value: mockStorage,
    configurable: true,
    writable: true,
  });
}

// JSDOM omits ElementCSSInlineStyle (.style) on MathML (<math>, <mi>, ...) emitted by KaTeX,
// causing dom-accessibility-api's getComputedStyle() calls during getByRole() queries to throw.
if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
  const originalGetComputedStyle = window.getComputedStyle.bind(window);
  const fallbackStyleTarget = document.createElement('span');
  window.getComputedStyle = (elt: Element, pseudoElt?: string | null) => {
    if (elt && (elt as Partial<HTMLElement>).style == null) {
      return originalGetComputedStyle(fallbackStyleTarget, pseudoElt);
    }
    return originalGetComputedStyle(elt, pseudoElt);
  };
}

// JSDOM omits getClientRects / getBoundingClientRect on Text & Range nodes used by ProseMirror/TipTap.
if (typeof window !== 'undefined') {
  const emptyRect = (): DOMRect => ({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    toJSON: () => ({}),
  });
  const emptyRectList = (): DOMRectList => {
    const rect = emptyRect();
    return Object.assign([rect], { item: (idx: number) => (idx === 0 ? rect : null) }) as unknown as DOMRectList;
  };
  if (typeof Range !== 'undefined') {
    if (!Range.prototype.getClientRects) {
      Range.prototype.getClientRects = emptyRectList;
    }
    if (!Range.prototype.getBoundingClientRect) {
      Range.prototype.getBoundingClientRect = emptyRect;
    }
  }
  if (typeof Text !== 'undefined') {
    const textProto = Text.prototype as unknown as {
      getClientRects?: () => DOMRectList;
      getBoundingClientRect?: () => DOMRect;
    };
    if (!textProto.getClientRects) {
      textProto.getClientRects = emptyRectList;
    }
    if (!textProto.getBoundingClientRect) {
      textProto.getBoundingClientRect = emptyRect;
    }
  }

  // JSDOM omits CSS.supports and ResizeObserver used by Liqui Glass & Base UI controls.
  const globalCss = (globalThis as { CSS?: { supports?: (...args: string[]) => boolean } }).CSS ?? {};
  if (typeof globalCss.supports !== 'function') {
    (globalThis as { CSS: { supports: (...args: string[]) => boolean } }).CSS = {
      ...globalCss,
      supports: () => false,
    };
  }
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (typeof window.PointerEvent === 'undefined') {
    window.PointerEvent = window.MouseEvent as unknown as typeof PointerEvent;
    globalThis.PointerEvent = window.PointerEvent;
  }
  if (typeof window.matchMedia !== 'function') {
    window.matchMedia = (query: string): MediaQueryList =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList;
  }
}
