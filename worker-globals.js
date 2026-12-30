/* Worker runtime globals: data and engine scripts expect a browser-like window. */
if (typeof globalThis.window === 'undefined') globalThis.window = globalThis;
