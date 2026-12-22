// N : une explication (titre, phrase simple, détail, puis ce que fait le code). P : les étapes d'un exercice. R : une question reformulée.
export const N = (title, simple, text, ...pas) => ({ title, simple, text, pas })
export const P = (...plan) => ({ plan })
export const PQ = (q, ...plan) => ({ q, plan })
export const R = (q, more) => ({ q, ...more })
