// Set the appearance before styles load to avoid a flash of the wrong theme.
const systemAppearance = matchMedia('(prefers-color-scheme: dark)');
let appearancePreference = null;
try {
  const saved = localStorage.getItem('synesthesia-appearance');
  if (saved === 'light' || saved === 'dark') appearancePreference = saved;
} catch { /* Follow the system when storage is unavailable. */ }

function applyAppearance() {
  document.documentElement.dataset.theme = appearancePreference
    || (systemAppearance.matches ? 'dark' : 'light');
}
function setAppearance(appearance) {
  appearancePreference = appearance;
  try { localStorage.setItem('synesthesia-appearance', appearance); } catch { /* The current choice still applies. */ }
  applyAppearance();
  document.dispatchEvent(new Event('appearancechange'));
}
applyAppearance();
systemAppearance.addEventListener('change', () => {
  applyAppearance();
  document.dispatchEvent(new Event('appearancechange'));
});
