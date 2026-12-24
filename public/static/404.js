(function () {
    var translations = {
        en: {
            title: 'Page not found',
            subtitle: "The page you're looking for doesn't exist or has been moved. Let's get you back to the music.",
            backHome: 'Back to Home',
            contact: 'Questions?'
        },
        ru: {
            title: 'Страница не найдена',
            subtitle: 'Страница, которую вы ищете, не существует или была перемещена. Давайте вернёмся к музыке.',
            backHome: 'На главную',
            contact: 'Вопросы?'
        },
        tr: {
            title: 'Sayfa bulunamadı',
            subtitle: 'Aradığınız sayfa mevcut değil veya taşınmış. Müziğe geri dönelim.',
            backHome: 'Ana Sayfa',
            contact: 'Sorularınız mı var?'
        },
        kk: {
            title: 'Бет табылмады',
            subtitle: 'Іздеген бетіңіз жоқ немесе көшірілген. Музыкаға оралайық.',
            backHome: 'Басты бет',
            contact: 'Сұрақтар?'
        },
        uz: {
            title: 'Sahifa topilmadi',
            subtitle: "Qidirayotgan sahifangiz mavjud emas yoki ko'chirilgan. Musiqaga qaytaylik.",
            backHome: 'Bosh sahifa',
            contact: 'Savollar?'
        },
        ky: {
            title: 'Барак табылган жок',
            subtitle: 'Сиз издеген барак жок же которулган. Музыкага кайталы.',
            backHome: 'Башкы бет',
            contact: 'Суроолор?'
        },
        tg: {
            title: 'Саҳифа ёфт нашуд',
            subtitle: 'Саҳифае, ки меҷӯед, вуҷуд надорад ё кӯчонида шудааст. Биёед ба мусиқӣ баргардем.',
            backHome: 'Саҳифаи асосӣ',
            contact: 'Саволҳо?'
        }
    };
    var lang = 'en';
    try {
        var saved = localStorage.getItem('bp:lang');
        if (saved && Object.hasOwn(translations, saved)) lang = saved;
    } catch { }
    var t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });
    document.documentElement.lang = lang;
})();