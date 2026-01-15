import { getMediumArticles } from './getMediumArticles'
import { getDevToArticles } from './getDevToArticles'

/**
 * Fetches articles from external sources (Medium, Dev.to, etc.)
 * and combines them into a single sorted array
 */
export async function getAllExternalArticles() {
  try {
    // Fetch from external sources in parallel
    const [mediumArticles, devToArticles] = await Promise.all([
      getMediumArticles().catch(() => []),
      getDevToArticles().catch(() => []),
    ])
    
    // Combine all external articles
    const allArticles = [
      ...mediumArticles.map(article => ({
        ...article,
        platform: 'medium',
      })),
      ...devToArticles,
    ]
    
    // Sort by date, newest first
    return allArticles.sort((a, b) => new Date(b.date) - new Date(a.date))
  } catch (error) {
    console.error('Error fetching all articles:', error)
    // Return empty array if all fetches fail
    return []
  }
}

