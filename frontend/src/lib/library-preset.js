// What the next visit to the Exercises page starts narrowed to ({ cat: [...] } or { bp }), set by the home page's pictures.
let preset = null
export const presetLibrary = p => { preset = p }
export const libraryPreset = () => preset || {}
export const clearLibraryPreset = () => { preset = null }
