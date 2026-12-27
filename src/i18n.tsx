import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { readStorage, writeStorage } from './storage'
import { I18nContext } from './i18n-context'
import type { LangCode } from './languages'

export interface Dict {
    meta: { title: string; description: string }
    features: string
    librariesMenu: { title: string }
    hero: { title: string; subtitle: string; badge: string; soon: string }
    showcase: { title: string; text: string }[]
    footer: {
        description: string
        product: string
        legal: string
        privacy: string
        feedback: string
        terms: string
        disclaimer: string
        language: string
        copyright: string
        theme: { system: string; light: string; dark: string }
        credits: {
            bass: string
            bassfx: string
            waveform: string
            echo: string
            slowed_reverb: string
            taglib: string
            taglib_android: string
            glide: string
            itunes: string
            deezer: string
            musicbrainz: string
            lastfm: string
            wikipedia: string
        }
    }
}

const dictionaries: Record<LangCode, Dict> = {
    en: {
        meta: {
            title: 'Blue Player — free music player',
            description: 'Blue Player — a free music player: listen to your favorite tracks with no ads and no subscriptions.',
        },
        features: 'Features',
        hero: {
            title: 'Blue Player — your music player',
            subtitle: 'Listen to your favorite tracks offline. Fast, lightweight and completely free — no ads, no subscriptions.',
            badge: 'Android',
            soon: 'Coming soon on Google Play',
        },
        showcase: [
            { title: 'Now playing', text: 'Album art, waveform and playback controls — everything you need at a glance.' },
            { title: 'Track library', text: 'Your whole library with search, favorites and quick access to recent tracks.' },
            { title: 'Equalizer', text: 'Fine-tune the sound: balance, preamp and a custom equalizer with presets.' },
        ],
        footer: {
            description: 'A free music player for your favorite tracks.',
            product: 'Product',
            legal: 'Legal',
            privacy: 'Privacy Policy',
            feedback: 'Feedback',
            language: 'Language',
            copyright: '© 2026 Blue Player. All rights reserved.',
            theme: { system: 'System theme', light: 'Light theme', dark: 'Dark theme' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'TagLib for Android © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Terms of Service',
            disclaimer: 'Disclaimer & DMCA',
        },
        librariesMenu: { title: 'Used Libraries' },
    },
    ru: {
        meta: {
            title: 'Blue Player — бесплатный музыкальный плеер',
            description: 'Blue Player — бесплатный музыкальный плеер: слушай любимые треки без рекламы и подписок.',
        },
        features: 'Возможности',
        hero: {
            title: 'Blue Player — твой музыкальный плеер',
            subtitle: 'Слушай любимые треки офлайн. Быстрый, лёгкий и полностью бесплатный — без рекламы и подписок.',
            badge: 'Android',
            soon: 'Скоро в Google Play',
        },
        showcase: [
            { title: 'Сейчас играет', text: 'Обложка альбома, волна и управление воспроизведением — всё нужное на одном экране.' },
            { title: 'Библиотека треков', text: 'Вся твоя библиотека с поиском, избранным и быстрым доступом к недавним трекам.' },
            { title: 'Эквалайзер', text: 'Тонкая настройка звука: баланс, предусилитель и кастомный эквалайзер с пресетами.' },
        ],
        footer: {
            description: 'Бесплатный музыкальный плеер для любимых треков.',
            product: 'Продукт',
            legal: 'Документы',
            feedback: 'Обратная связь',
            privacy: 'Политика конфиденциальности',
            language: 'Язык',
            copyright: '© 2026 Blue Player. Все права защищены.',
            theme: { system: 'Системная тема', light: 'Светлая тема', dark: 'Тёмная тема' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'TagLib для Android © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Условия использования',
            disclaimer: 'Отказ от ответственности',
        },
        librariesMenu: { title: 'Используемые библиотеки' },
    },
    tr: {
        meta: {
            title: 'Blue Player — ücretsiz müzik oynatıcı',
            description: 'Blue Player — ücretsiz müzik oynatıcı: favori parçalarınızı reklamsız ve aboneliksiz dinleyin.',
        },
        features: 'Özellikler',
        hero: {
            title: 'Blue Player — sizin müzik oynatıcınız',
            subtitle: 'Favori parçalarınızı çevrim dışı dinleyin. Hızlı, hafif ve tamamen ücretsiz — reklamsız, aboneliksiz.',
            badge: 'Android',
            soon: 'Google Play\'de yakında',
        },
        showcase: [
            { title: 'Şimdi çalıyor', text: 'Albüm kapağı, dalga formu ve oynatma kontrolleri — ihtiyacın olan her şey tek ekranda.' },
            { title: 'Parça kitaplığı', text: 'Arama, favoriler ve son parçalara hızlı erişimle tüm kitaplığın.' },
            { title: 'Ekolayzer', text: 'Sesi ince ayarla: denge, preamp ve ön ayarlı özel ekolayzer.' },
        ],
        footer: {
            description: 'Favori parçalarınız için ücretsiz müzik oynatıcı.',
            product: 'Ürün',
            legal: 'Yasal',
            privacy: 'Gizlilik Politikası',
            feedback: 'Geri bildirim',
            language: 'Dil',
            copyright: '© 2026 Blue Player. Tüm hakları saklıdır.',
            theme: { system: 'Sistem teması', light: 'Açık tema', dark: 'Koyu tema' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'Android için TagLib © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Kullanım Koşulları',
            disclaimer: 'Sorumluluk Reddi',
        },
        librariesMenu: { title: 'Kullanılan Kütüphaneler' },
    },
    kk: {
        meta: {
            title: 'Blue Player — тегін музыкалық плеер',
            description: 'Blue Player — тегін музыкалық плеер: сүйікті тректеріңді жарнамасыз және жазылымсыз тыңда.',
        },
        features: 'Мүмкіндіктер',
        hero: {
            title: 'Blue Player — сенің музыкалық плеерің',
            subtitle: 'Сүйікті тректеріңді офлайн тыңда. Жылдам, жеңіл және толығымен тегін — жарнамасыз, жазылымсыз.',
            badge: 'Android',
            soon: 'Жақында Google Play-де',
        },
        showcase: [
            { title: 'Қазір ойнатылуда', text: 'Альбом мұқабасы, толқын және ойнатуды басқару — бәрі бір экранда.' },
            { title: 'Тректар кітапханасы', text: 'Іздеу, таңдаулылар және соңғы тректерге жылдам қолжетімділікпен бүкіл кітапханаң.' },
            { title: 'Эквалайзер', text: 'Дыбысты нәзік ретте: баланс, алдын күшейткіш және пресеттері бар эквалайзер.' },
        ],
        footer: {
            description: 'Сүйікті тректерге арналған тегін музыкалық плеер.',
            product: 'Өнім',
            legal: 'Құқықтық',
            privacy: 'Құпиялылық саясаты',
            feedback: 'Кері байланыс',
            language: 'Тіл',
            copyright: '© 2026 Blue Player. Барлық құқықтар қорғалған.',
            theme: { system: 'Жүйелік тема', light: 'Ашық тема', dark: 'Қараңғы тема' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'Android-ке арналған TagLib © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Пайдалану шарттары',
            disclaimer: 'Жауапкершіліктен бас тарту',
        },
        librariesMenu: { title: 'Қолданылатын кітапханалар' },
    },
    uz: {
        meta: {
            title: 'Blue Player — bepul musiqiy pleyer',
            description: 'Blue Player — bepul musiqiy pleyer: sevimli treklaringizni reklamasiz va obunasiz tinglang.',
        },
        features: 'Imkoniyatlar',
        hero: {
            title: 'Blue Player — sizning musiqiy pleyeringiz',
            subtitle: "Sevimli treklaringizni oflayn tinglang. Tez, yengil va butunlay bepul — reklamasiz, obunasiz.",
            badge: 'Android',
            soon: 'Tez orada Google Play\'da',
        },
        showcase: [
            { title: 'Hozir ijro etilmoqda', text: "Albom muqovasi, to'lqin va ijro bosharuvi — barchasi bir ekranda." },
            { title: 'Treklar kutubxonasi', text: "Qidiruv, sevimlilar va so'nggi treklarga tez kirish bilan butun kutubxonangiz." },
            { title: 'Ekvalayzer', text: 'Tovushni nozik sozlang: balans, preamp va presetli maxsus ekvalayzer.' },
        ],
        footer: {
            description: 'Sevimli treklar uchun bepul musiqiy pleyer.',
            product: 'Mahsulot',
            legal: 'Huquqiy',
            privacy: 'Maxfiylik siyosati',
            feedback: "Fikr-mulohaza",
            language: 'Til',
            copyright: '© 2026 Blue Player. Barcha huquqlar himoyalangan.',
            theme: { system: 'Tizim mavzusi', light: "Yorug' mavzu", dark: 'Tungi mavzu' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'Android uchun TagLib © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: "Foydalanish shartlari",
            disclaimer: "Mas'uliyatdan voz kechish",
        },
        librariesMenu: { title: "Ishlatilgan kutubxonalar" },
    },
    ky: {
        meta: {
            title: 'Blue Player — акысыз музыкалык плеер',
            description: 'Blue Player — акысыз музыкальный плеер: сүйүктүү тректериңди жарнамасыз жана жазылуусуз ук.',
        },
        features: 'Мүмкүнчүлүктөр',
        hero: {
            title: 'Blue Player — сенин музыкалык плеериң',
            subtitle: 'Сүйүктүү тректериңди офлайн ук. Тез, жеңил жана толугу менен акысыз — жарнамасыз, жазылуусуз.',
            badge: 'Android',
            soon: 'Жакында Google Play до',
        },
        showcase: [
            { title: 'Азыр ойнотулууда', text: 'Альбом мукабасы, толкун жана ойнотуону башкаруу — баары бир экранда.' },
            { title: 'Тректер китепканасы', text: 'Издөө, тандалмалар жана акыркы тректерге тез кирүү менен бүт китепканаң.' },
            { title: 'Эквалайзер', text: 'Үндү назик жөндө: баланс, алдын күчөткүч жана пресеттүү эквалайзер.' },
        ],
        footer: {
            description: 'Сүйүктүү тректер үчүн акысыз музыкалык плеер.',
            product: 'Продукт',
            legal: 'Укуктук',
            privacy: 'Купуялык саясаты',
            feedback: 'Кайтарым байланыш',
            language: 'Тил',
            copyright: '© 2026 Blue Player. Бардык укуктар корголгон.',
            theme: { system: 'Системалык тема', light: 'Ачык тема', dark: 'Караңгы тема' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'Android үчүн TagLib © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Колдонуу шарттары',
            disclaimer: 'Жоопкерчиликтен баш тартуу',
        },
        librariesMenu: { title: 'Колдонулган китепканалар' },
    },
    tg: {
        meta: {
            title: 'Blue Player — плеери мусиқии ройгон',
            description: 'Blue Player — плеери мусиқии ройгон: трекҳои дӯстдоштаатонро бе реклама ва бе обуна гӯш кунед.',
        },
        features: 'Имконот',
        hero: {
            title: 'Blue Player — плеери мусиқии шумо',
            subtitle: 'Трекҳои дӯстдоштаатонро офлайн гӯш кунед. Тез, сабук ва комилан ройгон — бе реклама ва бе обуна.',
            badge: 'Android',
            soon: 'Ба зудӣ дар Google Play',
        },
        showcase: [
            { title: 'Ҳоло пахш мешавад', text: 'Муқоваи албом, мавҷ ва идораи пахш — ҳама чиз дар як экран.' },
            { title: 'Китобхонаи трекҳо', text: 'Тамоми китобхонаатон бо ҷустуҷӯ, дӯстдоштаҳо ва дастрасии тез ба трекҳои охирин.' },
            { title: 'Эквалайзер', text: 'Садоро нозук танзим кунед: баланс, преамп ва эквалайзери фармоишӣ бо пресетҳо.' },
        ],
        footer: {
            description: 'Плеери мусиқии ройгон барои трекҳои дӯстдошта.',
            product: 'Маҳсулот',
            legal: 'Ҳуқуқӣ',
            privacy: 'Сиёсати махфият',
            feedback: 'Фикру мулоҳиза',
            language: 'Забон',
            copyright: '© 2026 Blue Player. Ҳамаи ҳуқуқ ҳифз шудааст.',
            theme: { system: 'Мавзӯи системавӣ', light: 'Мавзӯи равшан', dark: 'Мавзӯи торик' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'TagLib барои Android © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Шартҳои истифода',
            disclaimer: 'Радди масъулият',
        },
        librariesMenu: { title: 'Китобхонаҳои истифодашуда' },
    },
    tk: {
        meta: {
            title: 'Blue Player — mugt aýdym pleýeri',
            description: 'Blue Player — mugt aýdym pleýeri: halaýan trekleriňizi reklamasyz we abunasyz diňläň.',
        },
        features: 'Mümkinçilikler',
        hero: {
            title: 'Blue Player — siziň aýdym pleýeriňiz',
            subtitle: 'Halaýan trekleriňizi oflaýn diňläň. Çalt, ýeňil we doly mugt — reklamasyz, abunasyz.',
            badge: 'Android',
            soon: 'Ýakynda Google Play-de',
        },
        showcase: [
            { title: 'Häzir çalynýar', text: 'Albom suraty, tolkun we çalşyryş dolandyryjylary — hemmesi bir seretmekde.' },
            { title: 'Trek kitaphanasy', text: 'Tutuş kitaphanaňyz gözleg, halanýan trekler we soňky trekler bilen çalt giriş.' },
            { title: 'Ekwalaýzer', text: 'Sesi ýakyndan sazlaň: balans, preamp we öz sazlamalaryňyz bilen ekwalaýzer.' },
        ],
        footer: {
            description: 'Halaýan trekleriňiz üçin mugt aýdym pleýeri.',
            product: 'Önüm',
            legal: 'Hukuki',
            privacy: 'Gizlinlik syýasaty',
            feedback: 'Pikir',
            language: 'Dil',
            copyright: '© 2026 Blue Player. Ähli hukuklar goralýar.',
            theme: { system: 'Ulgam temasy', light: 'Açyk tema', dark: 'Garaňky tema' },
            credits: {
                bass: 'BASS Audio Library © Un4seen',
                bassfx: 'BASS FX © J0Bnik',
                waveform: 'Blue Player Waveform Extractor © Aýnazar Sylyýew',
                echo: 'Blue Player Stereo Echo © Aýnazar Sylyýew',
                slowed_reverb: 'Blue Player Slowed Reverb © Aýnazar Sylyýew',
                taglib: 'TagLib © Scott Wheeler',
                taglib_android: 'TagLib Android üçin © Kyant0',
                glide: 'Glide © Google · Sam Judd · BSD-2-Clause',
                itunes: 'iTunes Search API',
                deezer: 'Deezer API',
                musicbrainz: 'MusicBrainz & Cover Art Archive',
                lastfm: 'Last.fm',
                wikipedia: 'Wikipedia',
            },
            terms: 'Ulanyş şertleri',
            disclaimer: 'Jogapkärçilik we DMCA',
        },
        librariesMenu: { title: 'Ulanylan kitaphanalar' },
    },
}

function isLangCode(value: string | null): value is LangCode {
    return value !== null && Object.hasOwn(dictionaries, value)
}

function detectLang(): LangCode {
    const tags = navigator.languages?.length ? navigator.languages : [navigator.language]
    for (const tag of tags) {
        const code = tag.toLowerCase().split('-')[0]
        if (isLangCode(code)) return code
    }
    return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<LangCode>(() => {
        const saved = readStorage('bp:lang')
        return isLangCode(saved) ? saved : detectLang()
    })

    useEffect(() => {
        writeStorage('bp:lang', lang)
        const meta = dictionaries[lang].meta
        document.documentElement.lang = lang
        document.title = meta.title
        document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
        document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title)
        document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description)
    }, [lang])

    const value = useMemo(() => ({ t: dictionaries[lang], lang, setLang }), [lang])

    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}