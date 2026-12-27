import { useEffect, useState } from 'react'
import { useLang } from '../i18n-context'
import { useTheme } from '../theme-context'
import Phone from './Phone'
import { screenshotsFor } from '../screenshots'

export default function Hero() {
    const { t } = useLang()
    const { resolved } = useTheme()
    const shots = screenshotsFor(resolved)
    const [index, setIndex] = useState(0)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const id = window.setTimeout(() => setIndex((i) => (i + 1) % shots.length), 4000)
        return () => window.clearTimeout(id)
    }, [index, shots.length])

    return (
        <section className="hero" id="top">
            <div className="container hero-inner">
                <div className="hero-copy">
                    <h1 className="reveal">{t.hero.title}</h1>
                    <p className="reveal">{t.hero.subtitle}</p>
                    <div className="hero-actions reveal">
                        <a className="btn btn-primary" href="#features">{t.features}</a>
                        <span className="store-soon">
                            <span className="store-badge">{t.hero.badge}</span>
                            {t.hero.soon}
                        </span>
                    </div>
                </div>
                <div className="hero-phone reveal">
                    <Phone
                        footer={
                            <div className="phone-dots">
                                {shots.map((_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        className={i === index ? 'dot active' : 'dot'}
                                        onClick={() => setIndex(i)}
                                        aria-label={t.showcase[i].title}
                                        aria-current={i === index ? 'true' : undefined}
                                    />
                                ))}
                            </div>
                        }
                    >
                        {shots.map((src, i) => (
                            <img
                                key={src}
                                src={src}
                                alt=""
                                className={'slide' + (i === index ? ' active' : '')}
                                loading={i === 0 ? 'eager' : 'lazy'}
                                decoding="async"
                            />
                        ))}
                    </Phone>
                </div>
            </div>
        </section>
    )
}