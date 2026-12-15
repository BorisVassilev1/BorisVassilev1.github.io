// Light/dark theme toggle. The initial theme is set by an inline script in
// <head>; this file wires up the button and follows OS changes until the
// visitor makes an explicit choice.
(function () {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: light)');

    function getStored() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }

    function apply(theme) {
        // Switch instantly: without this, elements with background transitions
        // fade at their own speed and lag behind the rest of the page.
        root.classList.add('theme-switching');
        root.dataset.theme = theme;
        void root.offsetHeight; // force style recalc while transitions are off
        requestAnimationFrame(() => root.classList.remove('theme-switching'));
        document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
    }

    document.querySelector('.theme-toggle').addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        try { localStorage.setItem('theme', next); } catch (e) {}
        apply(next);
    });

    media.addEventListener('change', (e) => {
        if (!getStored()) apply(e.matches ? 'light' : 'dark');
    });
})();
