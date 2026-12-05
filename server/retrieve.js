import * as cheerio from 'cheerio'

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36'

export async function fetchPageText(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6000)
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml' },
    })
    const html = await res.text()
    const $ = cheerio.load(html)
    $('script, style, noscript, iframe, svg').remove()
    const title = $('title').text().trim()
    const text = $('body').text().replace(/\s+/g, ' ').trim()
    return {
      title: title || url,
      text: `${title}\n${text}`.slice(0, 10000),
      status: res.status,
    }
  } catch (err) {
    return {
      title: url,
      text: `[Page fetch failed: ${err instanceof Error ? err.message : String(err)}]`,
      status: 500,
    }
  } finally {
    clearTimeout(timer)
  }
}

export async function searchWeb(query, limit = 4) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 4500)
  try {
    const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    })
    if (!res.ok) return []
    const html = await res.text()
    const $ = cheerio.load(html)
    const results = []

    $('.result').each((_, el) => {
      if (results.length >= limit) return
      const title = $(el).find('.result__a').first().text().trim()
      const snippet = $(el).find('.result__snippet').first().text().trim()
      let href = $(el).find('.result__a').first().attr('href') || ''
      const uddg = new URLSearchParams(href.split('?')[1] || '').get('uddg')
      if (uddg) href = uddg
      if (!title || !href || href.startsWith('https://duckduckgo.com')) return

      let host = href
      try {
        host = new URL(href).hostname.replace(/^www\./, '')
      } catch {
        /* keep href */
      }
      results.push({ title, url: href, snippet, source: host })
    })

    return results
  } catch {
    return []
  } finally {
    clearTimeout(timer)
  }
}

export async function gatherEvidence(queries) {
  const seen = new Set()
  const items = []
  const uniqueQueries = Array.from(new Set(queries)).slice(0, 4)

  // Concurrent retrieval for 4x-5x speed improvement
  const searchPromises = uniqueQueries.map(async (query) => {
    try {
      const results = await searchWeb(query, 3)
      return results.map((item) => ({ ...item, query }))
    } catch {
      return []
    }
  })

  const resultsByQuery = await Promise.all(searchPromises)
  for (const group of resultsByQuery) {
    for (const item of group) {
      if (seen.has(item.url)) continue
      seen.add(item.url)
      items.push(item)
    }
  }

  return items.slice(0, 10)
}
