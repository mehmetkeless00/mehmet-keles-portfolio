// Runs before first paint: applies the saved theme, or the system
// preference, so there is no flash of the wrong theme. While no explicit
// choice is saved, it also follows live changes of the system setting.
const script = `(function(){try{var k='theme',r=document.documentElement,m=window.matchMedia('(prefers-color-scheme: dark)');function a(){var s=localStorage.getItem(k);r.dataset.theme=s==='dark'||s==='light'?s:(m.matches?'dark':'light')}a();m.addEventListener('change',function(){if(!localStorage.getItem(k))a()})}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
