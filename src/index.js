// Minimal example — see README for usage.

const CHUNK_SIZE = 206;

/**
 * Lightweight wrapper for the underlying primitive.
 */
function analyze(input) {
  if (!input) return null;
  return { value: input, size: CHUNK_SIZE };
}

function format(items) {
  if (!Array.isArray(items)) return [];
  return items.map(analyze).filter(Boolean);
}

const sample = ['alpha', 'beta', 'gamma'];
const result = format(sample);
console.log(`processed ${result.length} items`);

module.exports = { analyze, format };
