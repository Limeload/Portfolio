import Parser from 'rss-parser'

const parser = new Parser({
  customFields: {
    item: ['content:encoded', 'media:content', 'content'],
  },
})

export async function getMediumArticles() {
  try {
    // Medium RSS feed URL format: https://medium.com/feed/@username
    const mediumUsername = process.env.MEDIUM_USERNAME || 'shraddharao_'
    const feedUrl = `https://medium.com/feed/@${mediumUsername}`
    
    const feed = await parser.parseURL(feedUrl)
    
    const articles = feed.items.map((item) => {
      // Extract slug from link (e.g., https://medium.com/@username/article-title-abc123)
      const linkParts = item.link?.split('/') || []
      const slug = linkParts[linkParts.length - 1] || item.guid || ''
      
      // Extract description from multiple sources
      // Try contentSnippet first (plain text), then content:encoded, then content, then description
      let description = ''
      
      if (item.contentSnippet && item.contentSnippet.trim()) {
        description = item.contentSnippet
      } else if (item['content:encoded'] && item['content:encoded'].trim()) {
        // Remove HTML tags and get plain text
        description = item['content:encoded'].replace(/<[^>]*>/g, '').trim()
      } else if (item.content && item.content.trim()) {
        description = item.content.replace(/<[^>]*>/g, '').trim()
      } else if (item.description && item.description.trim()) {
        description = item.description.replace(/<[^>]*>/g, '').trim()
      }
      
      // Clean up description - remove "Read more" and similar text, limit length
      description = description
        .replace(/read more on medium/gi, '')
        .replace(/read more/gi, '')
        .replace(/\s+/g, ' ') // Replace multiple spaces with single space
        .trim()
      
      // Limit description length
      if (description.length > 200) {
        description = description.substring(0, 200).trim() + '...'
      }
      
      // Parse date properly - prefer isoDate, then pubDate
      // formatDate expects YYYY-MM-DD format, so extract just the date part
      let articleDate = new Date().toISOString().split('T')[0] // Default to today in YYYY-MM-DD format
      
      if (item.isoDate) {
        const date = new Date(item.isoDate)
        if (!isNaN(date.getTime())) {
          articleDate = date.toISOString().split('T')[0] // Extract YYYY-MM-DD
        }
      } else if (item.pubDate) {
        const parsedDate = new Date(item.pubDate)
        if (!isNaN(parsedDate.getTime())) {
          articleDate = parsedDate.toISOString().split('T')[0] // Extract YYYY-MM-DD
        }
      }
      
      // Extract image from content:encoded or media:content
      let image = null
      if (item['media:content'] && item['media:content'].url) {
        image = item['media:content'].url
      } else if (item['content:encoded']) {
        // Try to extract image from HTML content
        const imgMatch = item['content:encoded'].match(/<img[^>]+src="([^"]+)"/i)
        if (imgMatch && imgMatch[1]) {
          image = imgMatch[1]
        }
      } else if (item.content) {
        const imgMatch = item.content.match(/<img[^>]+src="([^"]+)"/i)
        if (imgMatch && imgMatch[1]) {
          image = imgMatch[1]
        }
      }
      
      return {
        title: item.title || 'Untitled',
        date: articleDate, // Now in YYYY-MM-DD format
        description: description || '',
        slug: slug,
        link: item.link || '#',
        isMedium: true,
        image: image,
      }
    })
    
    // Sort by date, newest first
    return articles.sort((a, b) => new Date(b.date) - new Date(a.date))
  } catch (error) {
    console.error('Error fetching Medium articles:', error)
    // Return empty array if fetch fails
    return []
  }
}

