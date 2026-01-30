import { useState, useMemo } from 'react'
import Image from 'next/image'
import Head from 'next/head'
import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getTagColor } from '@/lib/tags'
import llm_router from '@/images/logos/llmrouter.png'
import recommendation_engine from '@/images/logos/xsystem.png'

const projects = [

  {
    name: 'LLM Router',
    description:
      'A sophisticated LLM routing system that intelligently routes prompts to the most appropriate AI models based on cost, latency, quality, and other factors.',
    github: 'https://github.com/manikonda-rao/LLM_router',
    demo: 'https://llm-router-dusky.vercel.app/',
    logo: llm_router,
    tags: ['PostgreSQL', 'Redis', 'TypeScript', 'Express.js', 'OpenAI API', 'LangChain.js'],
    category: 'full-stack',
  },
  {
    name: 'X Recommendation Engine',
    description: 'An AI-powered recommendation engine that provides personalized content suggestions based on user behavior and preferences, enhancing user engagement and satisfaction.',
    github: 'https://github.com/Limeload/x-recommendation-engine',
    demo: 'https://x-recommendation-engine-olive.vercel.app/',
    logo: recommendation_engine,
    tags: ['Python', 'FastAPI', 'TypeScript', 'Next.js', 'Redis', 'PostgreSQL', 'Vector Databases', 'LLM APIs'],
    category: 'ai/ml',
  }

]

function LinkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai/ml', label: 'AI/ML' },
]

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Filter projects based on search query and category
  const filteredProjects = useMemo(() => {
    let filtered = projects

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((project) => project.category === selectedCategory)
    }

    // Filter by search query
    if (!searchQuery.trim()) {
      return filtered
    }

    const query = searchQuery.toLowerCase().trim()
    return filtered.filter((project) => {
      // Search in name
      const nameMatch = project.name?.toLowerCase().includes(query)

      // Search in description
      const descriptionMatch = project.description?.toLowerCase().includes(query)

      // Search in tags
      const tagsMatch = project.tags?.some(tag =>
        tag.toLowerCase().includes(query)
      )

      return nameMatch || descriptionMatch || tagsMatch
    })
  }, [searchQuery, selectedCategory])

  return (
    <>
      <Head>
        <title>Projects - Manikonda Shraddha Rao</title>
        <meta
          name="description"
          content="Explore my portfolio of software engineering projects spanning full-stack development, web applications, and innovative solutions across various domains."
        />
      </Head>
      <SimpleLayout
        title="Projects"
        intro="A curated selection of my software engineering projects showcasing full-stack development, innovative solutions, and real-world applications. Each project represents a unique challenge solved through thoughtful design and clean code. Many projects are open-source and available on GitHub for exploration and collaboration."
      >
        <div className="space-y-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-teal-500 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div>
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
                placeholder="Search projects by name, description, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            {searchQuery && (
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Found {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Projects Grid - Single Column */}
          {filteredProjects.length > 0 ? (
            <div className="space-y-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.name}
                  className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-zinc-300 dark:border-zinc-700 flex h-96"
                >
                  {/* Image Container - Left Side - Full Height */}
                  <div className="w-1/2 bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center overflow-hidden">
                    <Image
                      src={project.logo}
                      alt={project.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-contain p-4"
                      unoptimized
                    />
                  </div>

                  {/* Content Container - Right Side */}
                  <div className="w-1/2 p-8 flex flex-col justify-between space-y-4">
                    {/* Project Name */}
                    <div>
                      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                        {project.name}
                      </h2>

                      {/* Description */}
                      <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400 line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    {project.tags && project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => {
                          const colorClasses = getTagColor(tag)
                          return (
                            <span
                              key={tag}
                              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${colorClasses.bg} ${colorClasses.text} ${colorClasses.darkBg} ${colorClasses.darkText}`}
                            >
                              {tag}
                            </span>
                          )
                        })}
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                      {project.github && project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors font-medium text-sm"
                        >
                          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                      {project.demo && project.demo !== '#' && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors font-medium text-sm"
                        >
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="my-12 text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No projects found matching your filters. Try a different search term or category.
              </p>
            </div>
          )}
        </div>
      </SimpleLayout>
    </>
  )
}
