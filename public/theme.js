// Applies the saved theme before first paint, so the page never flashes.
try {
  if (localStorage.getItem('saas-landing:theme') === 'light') document.documentElement.dataset.theme = 'light'
} catch (e) {}
