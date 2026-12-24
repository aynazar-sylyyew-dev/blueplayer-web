import { createHash } from 'node:crypto'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const themeInit =
    "(function(){var m='system';try{var s=localStorage.getItem('bp:theme');if(s==='light'||s==='dark'){m=s}}catch(e){}var l=m==='light'||(m==='system'&&window.matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.dataset.theme=l?'light':'dark'})();"

const themeHash = `'sha256-${createHash('sha256').update(themeInit).digest('base64')}'`

const csp = [
    "default-src 'self'",
    `script-src 'self' ${themeHash}`,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
].join('; ')

function htmlHead(): Plugin {
    let isBuild = false
    return {
        name: 'html-head',
        configResolved(config) {
            isBuild = config.command === 'build'
        },
        transformIndexHtml() {
            const tags: HtmlTagDescriptor[] = []
            if (isBuild) {
                tags.push({
                    tag: 'meta',
                    attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
                    injectTo: 'head-prepend',
                })
            }
            tags.push({ tag: 'script', children: themeInit, injectTo: 'head-prepend' })
            return tags
        },
    }
}

export default defineConfig({
    base: '/blueplayer-web/',
    plugins: [react(), htmlHead()],
})