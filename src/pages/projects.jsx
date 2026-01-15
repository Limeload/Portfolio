import { useState, useMemo } from 'react'
import Image from 'next/future/image'
import Head from 'next/head'
import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getTagColor } from '@/lib/tags'
import board from '@/images/logos/board.svg'
import atm from '@/images/logos/atm.svg'
import finance from '@/images/logos/finance.svg'
import electric_car from '@/images/logos/electric_car.svg'
import data from '@/images/logos/data.svg'
import content from '@/images/logos/content.svg'
import code from '@/images/logos/code.svg'
import doctor from '@/images/logos/doctor.svg'
import realestate from '@/images/logos/realestate.svg'
import music from '@/images/logos/music.svg'
import chatbot from '@/images/logos/chatbot.svg'
import urban from '@/images/logos/urban.svg'
import books from '@/images/logos/books.svg'
import coffee from '@/images/logos/coffee.svg'

const projects = [

  {
    name: 'ATM Interface',
    description:
      'This project aims to develop a full-stack Java and React application for an ATM interface',
    link: { href: 'https://github.com/Limeload/ATMInterface', label: 'github.com' },
    logo: atm,
    tags: ['Java', 'React', 'Full-stack', 'Banking'],
  },
  {
    name: 'SpendWise',
    description:
      'Spendwise: Your smart companion for budget management and financial wellness.',
    link: { href: 'https://github.com/Limeload/SpendWise', label: 'github.com' },
    logo: finance,
    tags: ['Finance', 'Budget Management', 'React', 'Web App'],
  },
  {
    name: 'EV Charging app',
    description:
      'ChargeUp: Your go-to app for seamless EV charging experiences.',
    link: { href: '#', label: 'github.com' },
    logo: electric_car,
    tags: ['React', 'Mobile', 'EV', 'Sustainability'],
  },
  {
    name: 'Collab-Sketch',
    description:
      'Collab-Sketch a real-time collaborative whiteboard application. Users can draw, add text, and insert images on a shared canvas in real-time. ',
    link: { href: 'https://github.com/Limeload/collaboration-sketch', label: 'github.com' },
    logo: board,
    tags: ['Real-time', 'Collaboration', 'WebSocket', 'React'],
  },
  {
    name: 'DataSpark',
    description:
      'DataSpark delivers intuitive and insightful data visualizations, empowering users to explore and understand their data like never before.',
    link: { href: 'https://github.com/Limeload/DataSpark', label: 'github.com' },
    logo: data,
    tags: ['Data Visualization', 'Analytics', 'Dashboard', 'React'],
  },
  {
    name: 'Recfluence',
    description:
      'Recfluence crafts a sophisticated content recommendation engine, providing users with personalized suggestions tailored to their interests and preferences.',
    link: { href: 'https://github.com/Limeload/recfluence', label: 'github.com' },
    logo: content,
    tags: ['Recommendation Engine', 'Machine Learning', 'Content', 'AI'],
  },
  {
    name: 'Code-Bites',
    description:
      'CodeBites is a web application that allows developers to manage and organize their code snippets efficiently.',
    link: { href: 'https://github.com/Limeload/CodeBites', label: 'github.com' },
    logo: code,
    tags: ['Developer Tools', 'Code Management', 'React', 'Productivity'],
  },
  {
    name: 'Doc-It-Right',
    description:
      'A clinical application streamlining documentation processes for healthcare professionals.',
    link: { href: 'https://github.com/Limeload/Doc-It-Right', label: 'github.com' },
    logo: doctor,
    tags: ['Healthcare', 'Clinical', 'Documentation', 'Medical'],
  },
  {
    name: 'RealtyFlow',
    description:
      'RealtyFlow is a real estate management system built to help agents and brokers manage their listings, clients, and transactions in a more efficient way.',
    link: { href: 'https://github.com/Limeload/RealtyFlow', label: 'github.com' },
    logo: realestate,
    tags: ['Real Estate', 'Management System', 'CRM', 'React'],
  },
  {
    name: 'Rhythmiq',
    description:
      'Rhythmiq is a music app built with the Spotify API and React. With Rhythmiq, users can listen to their favorite songs, discover new music, and create custom playlists.',
    link: { href: 'https://github.com/Limeload/Rhythmiq', label: 'github.com' },
    logo: music,
    tags: ['Music', 'Spotify API', 'React', 'Entertainment'],
  },
  {
    name: 'JesterBot',
    description:
      'JesterBot is a simple chatbot that loves to tell jokes and make people laugh. It was built using Python and the ChatterBot library.',
    link: { href: 'https://github.com/Limeload/JesterBot', label: 'github.com' },
    logo: chatbot,
    tags: ['Python', 'Chatbot', 'AI', 'NLP'],
  },
  {
    name: 'UrbanEyes',
    description:
      'UrbanEyes is designed to help cities and communities become more efficient, sustainable, and livable.',
    link: { href: 'https://github.com/Limeload/UrbanEyes', label: 'github.com' },
    logo: urban,
    tags: ['Smart City', 'Sustainability', 'Urban Planning', 'IoT'],
  },
  {
    name: 'Ink and Paper',
    description:
      'A dynamic book store application, blending Ruby and React to provide a seamless browsing and purchasing experience for book lovers',
    link: { href: 'https://github.com/Limeload/InkandPaper', label: 'github.com' },
    logo: books,
    tags: ['E-commerce', 'Ruby', 'React', 'Books'],
  },
  {
    name: 'Pick me up in a cup',
    description:
      'A sleek barista application developed with React.js, enhancing efficiency and customer service in coffee shops.',
    link: { href: 'https://github.com/Limeload/PickMeUpInACup', label: 'github.com' },
    logo: coffee,
    tags: ['React', 'Service', 'POS', 'Retail'],
  },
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

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('')

  // Filter projects based on search query
  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) {
      return projects
    }

    const query = searchQuery.toLowerCase().trim()
    return projects.filter((project) => {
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
  }, [searchQuery])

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

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <ul
              role="list"
              className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project) => (
                <Card as="li" key={project.name}>
                  <div className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
                    <Image
                      src={project.logo}
                      alt=""
                      className="h-15 w-15"
                      unoptimized
                    />
                  </div>
                  <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
                    <Card.Link href={project.link.href}>{project.name}</Card.Link>
                  </h2>
                  <Card.Description>{project.description}</Card.Description>
                  {project.tags && project.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => {
                        const colorClasses = getTagColor(tag)
                        return (
                          <span
                            key={tag}
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses.bg} ${colorClasses.text} ${colorClasses.darkBg} ${colorClasses.darkText}`}
                          >
                            {tag}
                          </span>
                        )
                      })}
                    </div>
                  )}
                  <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
                    <LinkIcon className="h-6 w-6 flex-none" />
                    <span className="ml-2">{project.link.label}</span>
                  </p>
                </Card>
              ))}
            </ul>
          ) : (
            <div className="my-12 text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No projects found matching "{searchQuery}". Try a different search term.
              </p>
            </div>
          )}
        </div>
      </SimpleLayout>
    </>
  )
}
