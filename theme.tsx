export const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('theme-mode');
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};
