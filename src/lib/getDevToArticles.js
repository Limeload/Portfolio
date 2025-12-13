export async function getDevToArticles() {
  try {
    // Dev.to API endpoint for user articles
    // You can use username or user_id
    const devToUsername = process.env.DEVTO_USERNAME || 'shraddharao_'
    
    // Dev.to API: https://dev.to/api/articles?username=username
    const apiUrl = `https://dev.to/api/articles?username=${devToUsername}`
    
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error(`Dev.to API error: ${response.status}`)
    }
    
    const data = await response.json()
    
    // Filter out archived articles
    const filteredArticles = data.filter(article => {
      // Exclude unpublished articles
      if (article.published === false) return false
      if (!article.published_at) return false
      
      // Exclude archived articles - check state field
      const state = String(article.state || '').toLowerCase().trim()
      if (state === 'archived') return false
      
      // Exclude articles with 'archived' in URL or slug
      const url = String(article.url || '').toLowerCase()
      const slug = String(article.slug || '').toLowerCase()
      if (url.includes('archived') || slug.includes('archived')) return false
      
      return true
    })
    
    const articles = filteredArticles.map((article) => {
      // Extract description
      let description = article.description || ''
      
      // Clean up description and limit length
      description = description
        .replace(/<[^>]*>/g, '') // Remove HTML tags
        .replace(/\s+/g, ' ') // Replace multiple spaces with single space
        .trim()
      
      // Limit description length
      if (description.length > 200) {
        description = description.substring(0, 200).trim() + '...'
      }
      
      // Format date to YYYY-MM-DD
      let articleDate = new Date().toISOString().split('T')[0]
      if (article.published_at) {
        const date = new Date(article.published_at)
        if (!isNaN(date.getTime())) {
          articleDate = date.toISOString().split('T')[0]
        }
      }
      
      return {
        title: article.title || 'Untitled',
        date: articleDate,
        description: description || '',
        slug: article.slug || article.id?.toString() || '',
        link: article.url || `https://dev.to/${devToUsername}/${article.slug}`,
        isDevTo: true,
        platform: 'dev.to',
        tags: article.tag_list || [],
        readingTime: article.reading_time_minutes || null,
        image: article.cover_image || article.social_image || null,
      }
    })
    
    // Sort by date, newest first
    return articles.sort((a, b) => new Date(b.date) - new Date(a.date))
  } catch (error) {
    console.error('Error fetching Dev.to articles:', error)
    // Return empty array if fetch fails
    return []
  }
}

