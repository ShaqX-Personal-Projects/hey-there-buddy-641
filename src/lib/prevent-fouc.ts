// FOUC prevention script - inject into index.html
export const foucPreventionScript = `
(function() {
  const stored = localStorage.getItem('theme');
  const effectiveTheme = stored === 'light' ? 'light' : 'dark';

  // Apply theme class immediately before render
  document.documentElement.classList.add(effectiveTheme);
  
  // Set language attribute
  const storedLang = localStorage.getItem('language') || 'da';
  document.documentElement.lang = storedLang;
})();
`;
