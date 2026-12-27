import { expect, test, type Page } from '@playwright/test'

function trackErrors(page: Page): string[] {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
    })
    return errors
}

async function waitForActiveImage(page: Page) {
    await page.waitForFunction(() => {
        const img = document.querySelector<HTMLImageElement>('img.slide.active')
        return !!img && img.complete && img.naturalWidth > 0
    })
}

test('renders with default storage', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('./')
    await expect(page.locator('h1')).toBeVisible()
    await waitForActiveImage(page)
    expect(errors).toEqual([])
})

test('recovers from an unknown language in storage', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('./')
    await page.evaluate(() => localStorage.setItem('bp:lang', 'xx'))
    await page.reload()
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    expect(errors).toEqual([])
})

test('recovers from an unknown theme in storage', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('./')
    await page.evaluate(() => localStorage.setItem('bp:theme', 'xx'))
    await page.reload()
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', /^(light|dark)$/)
    await waitForActiveImage(page)
    expect(errors).toEqual([])
})

test('renders when localStorage is blocked', async ({ page }) => {
    const errors = trackErrors(page)
    await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
            get() {
                throw new DOMException('denied', 'SecurityError')
            },
        })
    })
    await page.goto('./')
    await expect(page.locator('h1')).toBeVisible()
    expect(errors).toEqual([])
})

test('language and theme switchers work', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('./')
    await page.locator('.header .lang-toggle').click()
    await page.locator('.header .lang-option', { hasText: 'English' }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('h1')).toContainText('your music player')
    await page.locator('.footer .theme-btn').nth(2).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    expect(errors).toEqual([])
})

test('language menu closes on Escape', async ({ page }) => {
    await page.goto('./')
    await page.locator('.header .lang-toggle').click()
    await expect(page.locator('.header .lang-menu')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('.header .lang-menu')).toHaveCount(0)
})

test('static pages load without errors', async ({ page }) => {
    for (const path of ['privacy.html', 'terms.html', 'disclaimer.html', '404.html']) {
        const errors = trackErrors(page)
        await page.goto(path)
        await expect(page.locator('body')).toBeVisible()
        expect(errors, path).toEqual([])
    }
})

test('home shows Android and a coming-soon label without a store link', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('./')
    await page.evaluate(() => localStorage.setItem('bp:lang', 'ru'))
    await page.reload()
    await expect(page.locator('.store-badge')).toHaveText('Android')
    await expect(page.locator('.store-soon')).toContainText('Скоро в Google Play')
    await expect(page.locator('a[href*="play.google"], a[href*="rustore"]')).toHaveCount(0)
    expect(errors).toEqual([])
})

test.describe('first visit language detection', () => {
    test.use({ locale: 'tk-TM' })

    test('uses Turkmen when the browser is set to Turkmen', async ({ page }) => {
        await page.goto('./')
        await expect(page.locator('html')).toHaveAttribute('lang', 'tk')
        await expect(page.locator('h1')).toContainText('aýdym pleýeriňiz')
    })

    test('keeps the saved choice on the next visit', async ({ page }) => {
        await page.goto('./')
        await page.locator('.header .lang-toggle').click()
        await page.locator('.header .lang-option', { hasText: 'English' }).click()
        await page.reload()
        await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    })
})

test.describe('russian browser', () => {
    test.use({ locale: 'ru-RU' })

    test('uses Russian when the browser is set to Russian', async ({ page }) => {
        await page.goto('./')
        await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
    })
})

test.describe('unsupported browser language', () => {
    test.use({ locale: 'de-DE' })

    test('falls back to English', async ({ page }) => {
        await page.goto('./')
        await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    })
})