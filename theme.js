// Apply the system appearance before styles load to avoid a flash.
const systemAppearance = matchMedia('(prefers-color-scheme: dark)');

function setAppearance(appearance) {
  document.documentElement.dataset.theme = appearance;
  document.dispatchEvent(new Event('appearancechange'));
}
function syncSystemAppearance() {
  setAppearance(systemAppearance.matches ? 'dark' : 'light');
}
syncSystemAppearance();
systemAppearance.addEventListener('change', syncSystemAppearance);
