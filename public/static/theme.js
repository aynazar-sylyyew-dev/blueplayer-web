(function () {
    var root = document.documentElement;
    var dark = window.matchMedia('(prefers-color-scheme: dark)');
    function apply() {
        var mode = 'system';
        try {
            var saved = localStorage.getItem('bp:theme');
            if (saved === 'light' || saved === 'dark') mode = saved;
        } catch { }
        root.dataset.theme = mode === 'dark' || (mode === 'system' && dark.matches) ? 'dark' : 'light';
    }
    apply();
    window.addEventListener('storage', apply);
    dark.addEventListener('change', apply);
})();