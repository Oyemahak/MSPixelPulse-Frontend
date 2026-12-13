// A rough "low-power device" signal for cosmetic effects only (never for
// content or features): Save-Data, or very little memory or few CPU cores
// where the browser reports them (Chrome and Edge do; Safari and Firefox do
// not report memory, so they only qualify by core count or Save-Data).
// main.jsx marks <html data-low-power> with it, and styles/performance.css
// then drops live backdrop blur and the hero devices' float there.
export function isLowPowerDevice(nav = typeof navigator === "undefined" ? undefined : navigator) {
  if (!nav) return false;
  const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
  if (connection?.saveData) return true;
  const memory = Number(nav.deviceMemory) || 0;
  const cores = Number(nav.hardwareConcurrency) || 0;
  if (memory && memory <= 2) return true;
  if (cores && cores <= 2) return true;
  return Boolean(memory && cores && memory <= 4 && cores <= 4);
}
