import { useState, useMemo } from 'react'
import Head from 'next/head'
import Image from 'next/future/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getAllExternalArticles } from '@/lib/getAllExternalArticles'
import { formatDate } from '@/lib/formatDate'

function PlatformBadge({ platform }) {
  const platformStyles = {
    medium: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    'dev.to': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    local: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  }
  
  const platformLabels = {
    medium: 'Medium',
    'dev.to': 'Dev.to',
    local: 'Portfolio',
  }
  
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        platformStyles[platform] || 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300'
      }`}
    >
      {platformLabels[platform] || platform}
    </span>
  )
}

function Article({ article }) {
  // Determine article URL - external links for Medium/Dev.to, local routes for local articles
  const articleUrl = article.isLocal 
    ? `/articles/${article.slug}` 
    : article.link || `#`
  
  const isExternal = !article.isLocal
  
  return (
    <article className="flex flex-col h-full">
      <Card className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Article Image */}
        {article.image && (
          <div className="relative w-full h-48 mb-4 overflow-hidden bg-zinc-100 dark:bg-zinc-800 rounded-t-lg">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover grayscale transition-transform duration-300 group-hover:scale-105"
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
        
        <div className="flex items-center justify-between mb-3">
          <PlatformBadge platform={article.platform} />
          <time
            dateTime={article.date}
            className="text-xs text-zinc-400 dark:text-zinc-500"
          >
            {formatDate(article.date)}
          </time>
        </div>
        <Card.Title 
          href={articleUrl}
          {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {article.title}
        </Card.Title>
        {article.readingTime && (
          <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 mb-2">
            {article.readingTime} min read
          </span>
        )}
        <Card.Description>{article.description}</Card.Description>
        <Card.Cta>Read article</Card.Cta>
      </Card>
    </article>
  )
}

export default function ArticlesIndex({ articles }) {
  const [searchQuery, setSearchQuery] = useState('')

  // Filter articles based on search query
  const filteredArticles = useMemo(() => {
    if (!searchQuery.trim()) {
      return articles
    }

    const query = searchQuery.toLowerCase().trim()
    return articles.filter((article) => {
      // Search in title
      const titleMatch = article.title?.toLowerCase().includes(query)
      
      // Search in description
      const descriptionMatch = article.description?.toLowerCase().includes(query)
      
      // Search in tags (for Dev.to articles)
      const tagsMatch = article.tags?.some(tag => 
        tag.toLowerCase().includes(query)
      )
      
      // Search in platform
      const platformMatch = article.platform?.toLowerCase().includes(query)
      
      return titleMatch || descriptionMatch || tagsMatch || platformMatch
    })
  }, [articles, searchQuery])

  return (
    <>
      <Head>
        <title>Blogs - Shraddha Rao</title>
        <meta
          name="description"
          content="Welcome to my digital diary, where I share insights, musings, and adventures from my coding escapades. Dive into a world of technology, creativity, and problem-solving as I navigate through the ever-evolving landscape of software engineering. "
        />
      </Head>
      <SimpleLayout
        title="Code Chronicles"
        intro="Welcome to my digital diary, where I share insights, musings, and adventures from my coding escapades. Dive into a world of technology, creativity, and problem-solving as I navigate through the ever-evolving landscape of software engineering."
      >
        <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
          {/* Search Input */}
          <div className="mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-zinc-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search articles by keyword, title, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            {searchQuery && (
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Found {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
              {filteredArticles.map((article, index) => (
                <Article key={`${article.platform}-${article.slug}-${index}`} article={article} />
              ))}
            </div>
          ) : (
            <div className="my-12 text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No articles found matching "{searchQuery}". Try a different search term.
              </p>
            </div>
          )}

          {/* External Links */}
          <div className="flex flex-col gap-4 mt-8">
            <a 
              className="relative z-10 flex items-center text-sm font-medium text-teal-500 hover:text-teal-600 dark:hover:text-teal-400" 
              href="https://medium.com/@shraddharao_"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read more on Medium
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="ml-1 h-4 w-4 stroke-current">
                <path d="M6.75 5.75 9.25 8l-2.5 2.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a 
              className="relative z-10 flex items-center text-sm font-medium text-teal-500 hover:text-teal-600 dark:hover:text-teal-400" 
              href="https://dev.to/shraddharao_"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read more on Dev.to
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="ml-1 h-4 w-4 stroke-current">
                <path d="M6.75 5.75 9.25 8l-2.5 2.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

      </SimpleLayout>

    </>
  )
}

export async function getStaticProps() {
  // Fetch articles from all sources (local MDX, Medium, Dev.to, etc.)
  const articles = await getAllExternalArticles()
  
  return {
    props: {
      articles,
    },
    // Revalidate every hour to get fresh articles from external sources
    revalidate: 3600,
  }
}
