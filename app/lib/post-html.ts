import { remark } from 'remark'
import remarkHtml from 'remark-html'

import type { ITocItem } from '@/app/components/site/PostToc'

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

function textOf(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x26;/gi, '&')
    .replace(/&#38;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .trim()
}

/** Render post markdown with remark-html's default sanitizer, then add ids and TOC. */
export async function renderPostHtml(markdown: string): Promise<{ html: string; toc: ITocItem[] }> {
  const rendered = String(await remark().use(remarkHtml).process(markdown))
  const toc: ITocItem[] = []
  let html = rendered.replace(/<h2>([\s\S]*?)<\/h2>/g, (_match, inner: string) => {
    const text = textOf(inner)
    const id = slugify(text)
    toc.push({ id, text })
    return `<h2 id="${id}">${inner}</h2>`
  })
  html = html.replace(/<pre>/g, '<pre tabindex="0">')
  html = html.replace(/<table(\s|>)/g, '<div class="bs-table"><table$1')
  html = html.replace(/<\/table>/g, '</table></div>')
  return { html, toc }
}
