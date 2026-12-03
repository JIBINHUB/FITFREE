// A kind of exercise the next visit to the Exercises page starts narrowed to (the home page's photo cards).
let cat = null
export const presetLibrary = c => { cat = c }
export const libraryPreset = () => cat
export const clearLibraryPreset = () => { cat = null }
