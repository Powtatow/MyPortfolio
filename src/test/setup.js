import '@testing-library/jest-dom/vitest'

// jsdom lacks these; Motion's whileInView and useReducedMotion need them.
class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
globalThis.IntersectionObserver = globalThis.IntersectionObserver || IO
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent() { return false } }))
