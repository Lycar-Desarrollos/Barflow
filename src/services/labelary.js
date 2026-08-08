// Labelary API service - Converts ZPL to PNG images
const LABELARY_BASE = 'https://api.labelary.com/v1/printers';

/**
 * Renders ZPL content to a PNG image using the Labelary API
 * @param {string} zplContent - Raw ZPL text content
 * @param {object} settings - Print settings { dpi, size, orientation }
 * @returns {Promise<string>} - Object URL for the rendered PNG image
 */
export async function renderZPL(zplContent, settings = {}) {
  const dpi = settings.dpi || '8';
  const size = settings.size || '4x6';
  const [width, height] = size.split('x');

  const url = `${LABELARY_BASE}/${dpi}dpmm/labels/${width}x${height}/0/`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Accept': 'image/png',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: zplContent,
  });

  if (!response.ok) {
    throw new Error(`Labelary API error: ${response.status} ${response.statusText}`);
  }

  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

/**
 * Splits a ZPL file that may contain multiple labels
 * Each label starts with ^XA and ends with ^XZ
 * @param {string} content - Raw ZPL file content
 * @returns {string[]} - Array of individual ZPL label strings
 */
export function splitZPLLabels(content) {
  // Match all ^XA...^XZ blocks (case insensitive)
  const regex = /(\^XA[\s\S]*?\^XZ)/gi;
  const matches = content.match(regex);

  if (!matches || matches.length === 0) {
    // If no standard ZPL blocks found, treat entire content as one label
    return [content.trim()];
  }

  return matches.map(m => m.trim()).filter(m => m.length > 0);
}

/**
 * Validates if content looks like ZPL
 * @param {string} content - File content to validate
 * @returns {boolean}
 */
export function isValidZPL(content) {
  if (!content || typeof content !== 'string') return false;
  const upper = content.toUpperCase();
  return upper.includes('^XA') && upper.includes('^XZ');
}

/**
 * Generates a unique ID using secure random generation
 * @returns {string}
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `label_${Date.now()}_${crypto.randomUUID().split('-')[0]}`;
  }

  // Secure fallback if randomUUID is not available
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return `label_${Date.now()}_${array[0].toString(36)}`;
  }

  // Last resort fallback (should rarely happen in modern browsers)
  return `label_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}
