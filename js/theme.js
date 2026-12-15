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
        root.dataset.theme = theme;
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
