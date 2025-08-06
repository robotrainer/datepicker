export const isObj = (obj) => typeof obj === 'object' && !Array.isArray(obj) && obj !== null;

export const isEmptyObj = (obj) => {
  if(!isObj(obj)) {
    throw new TypeError(`${JSON.stringify(obj)} is not an Object`);
  }

  for (let e in obj) { if (obj.hasOwnProperty(e)) return false; }
  return true;
}