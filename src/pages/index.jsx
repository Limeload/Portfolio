import Image from 'next/image'
import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import {
  TwitterIcon,
  InstagramIcon,
  GitHubIcon,
  LinkedInIcon,
} from '@/components/SocialIcons'
import { getCredlyCertifications } from '@/lib/getCredlyCertifications'
import streamoid from '@/images/logos/streamoid.png'
import patientstudio from '@/images/logos/patientstudio.png'
import techfleet from '@/images/logos/techfleet.png'
import realityai from '@/images/logos/realityai.png'
import hacktoberfest from '@/images/logos/hacktoberfest.png'
import backdrop from '@/images/backdrop.jpg'
import python from '@/images/techstacks/python.svg'
import react from '@/images/techstacks/react.svg'
import vue from '@/images/techstacks/vue.svg'
import java from '@/images/techstacks/java.svg'
import javascript from '@/images/techstacks/javascript.svg'
import html from '@/images/techstacks/html.svg'
import css from '@/images/techstacks/css.svg'
import ruby from '@/images/techstacks/ruby.svg'
import rails from '@/images/techstacks/rails.svg'
import git from '@/images/techstacks/git.svg'
import github from '@/images/techstacks/github.svg'
import github_actions from '@/images/techstacks/github_actions.svg'
import mongodb from '@/images/techstacks/mongodb.svg'
import mysql from '@/images/techstacks/mysql.svg'
import next from '@/images/techstacks/next.svg'
import node from '@/images/techstacks/node.svg'
import postgresql from '@/images/techstacks/postgresql.svg'
import postman from '@/images/techstacks/postman.svg'
import tailwindcss from '@/images/techstacks/tailwindcss.svg'
import vscode from '@/images/techstacks/vscode.svg'

// icons for right corner section of the home page
function MailIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function BriefcaseIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CertificationIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M9 12l2 2 4-4"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <path
        d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4M21 10v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M21 10H3"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function SystemDesignIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3"
        y="3"
        width="7"
        height="7"
        rx="1"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <rect
        x="14"
        y="3"
        width="7"
        height="7"
        rx="1"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <rect
        x="3"
        y="14"
        width="7"
        height="7"
        rx="1"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <rect
        x="14"
        y="14"
        width="7"
        height="7"
        rx="1"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4"
        className="stroke-zinc-400 dark:stroke-zinc-500"
        strokeWidth="1.5"
      />
      <circle
        cx="6.5"
        cy="6.5"
        r="1"
        className="fill-zinc-400 dark:fill-zinc-500"
      />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        className="fill-zinc-400 dark:fill-zinc-500"
      />
      <circle
        cx="6.5"
        cy="17.5"
        r="1"
        className="fill-zinc-400 dark:fill-zinc-500"
      />
      <circle
        cx="17.5"
        cy="17.5"
        r="1"
        className="fill-zinc-400 dark:fill-zinc-500"
      />
    </svg>
  )
}


// System Design Projects Data
const systemDesignProjects = [
  {
    id: '1',
    title: 'Distributed URL Shortener',
    description: 'Designing a scalable URL shortening service like bit.ly with high availability and low latency.',
    technologies: ['Redis', 'PostgreSQL', 'Load Balancer', 'CDN'],
    link: '#',
    status: 'Design',
  },
  {
    id: '2',
    title: 'Real-time Chat System',
    description: 'Architecting a real-time messaging platform supporting millions of concurrent users.',
    technologies: ['WebSocket', 'Message Queue', 'Microservices', 'Caching'],
    link: '#',
    status: 'Design',
  },
  {
    id: '3',
    title: 'E-commerce Platform',
    description: 'Designing a scalable e-commerce system handling high traffic and transaction volumes.',
    technologies: ['Microservices', 'Event Sourcing', 'API Gateway', 'Database Sharding'],
    link: '#',
    status: 'Design',
  },
]

// GitHub contribution graph component (shows the green contribution squares)
function GitHubContributions({ username = 'Limeload', certifications = [] }) {
  const [isDark, setIsDark] = useState(false)
  const [showAllCertifications, setShowAllCertifications] = useState(false)
  const [showAllSystemDesigns, setShowAllSystemDesigns] = useState(false)

  useEffect(() => {
    // Check if dark mode is enabled
    const checkDarkMode = () => {
      if (typeof window !== 'undefined') {
        const isDarkMode = document.documentElement.classList.contains('dark') ||
          (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
        setIsDark(isDarkMode)
      }
    }

    checkDarkMode()

    // Listen for theme changes
    const observer = new MutationObserver(checkDarkMode)
    if (typeof window !== 'undefined') {
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      })

      // Also listen for system preference changes
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      mediaQuery.addEventListener('change', checkDarkMode)

      return () => {
        observer.disconnect()
        mediaQuery.removeEventListener('change', checkDarkMode)
      }
    }
  }, [])

  // GitHub contribution graph URL - using service that supports themes
  // Use different services or parameters for light/dark mode
  // For better readability, use a service that properly generates readable dark mode SVGs
  const graphUrl = isDark
    ? `https://github-contributions-api.deno.dev/${username}.svg?theme=dark`
    : `https://github-contributions-api.deno.dev/${username}.svg?theme=light`

  return (
    <div className="flex flex-col gap-6 w-full">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
               <SocialLink
                href="https://github.com/Limeload/"
                aria-label="Follow on GitHub"
                icon={GitHubIcon}
              />
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">GitHub Activity</h3>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            My coding contributions and open-source activity over the past year.
          </p>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            aria-label={`Open ${username}'s GitHub profile`}
          >
            {/* GitHub-style contribution graph - exact GitHub styling with light/dark mode support */}
            <div className="overflow-x-auto -mx-6 px-6">
              <div className="inline-block min-w-full bg-white rounded-lg p-4 border border-zinc-200 dark:border-zinc-700">
                {/* Using GitHub contribution graph service that matches GitHub's exact style */}
                <div className="w-full">
                  <img
                    key={isDark ? 'dark' : 'light'}
                    src={graphUrl}
                    alt={`${username} GitHub contributions`}
                    className="w-full h-auto"
                    style={{
                      filter: 'none',
                      imageRendering: 'auto',
                      display: 'block',
                      backgroundColor: '#ffffff',
                    }}
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to alternative service
                      e.target.src = `https://ghchart.rshah.org/40c463/${username}`
                    }}
                  />
                </div>
              </div>
            </div>
          </a>
        </div>
      </Card>

      {/* Credly Certifications Section */}
      {certifications && certifications.length > 0 && (
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CertificationIcon className="h-6 w-6 flex-none" />
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Certifications</h3>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Professional certifications and credentials validating my expertise in various technologies and domains.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(showAllCertifications ? certifications : certifications.slice(0, 2)).map((cert, index) => (
              <a
                key={cert.id || String(cert.title) || `cert-${index}`}
                href={cert.credentialUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors w-full"
              >
                {cert.imageUrl && (
                  <div className="flex-shrink-0">
                    <Image
                      src={cert.imageUrl}
                      alt={cert.title}
                      width={64}
                      height={64}
                      className="rounded-lg"
                      unoptimized
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 break-words">
                    {cert.title}
                  </h4>
                  {cert.issuer && cert.issuer !== 'Unknown Issuer' && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 break-words">
                      {cert.issuer}
                    </p>
                  )}
                  {cert.issuedDate && (
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                      Issued {new Date(cert.issuedDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long' 
                      })}
                    </p>
                  )}
                </div>
              </a>
            ))}
            </div>

            {certifications.length > 2 && (
              <div className="mt-4">
                <button
                  onClick={() => setShowAllCertifications(!showAllCertifications)}
                  className="text-sm font-medium text-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  {showAllCertifications ? 'Show less' : `Show more (${certifications.length - 2} more)`}
                </button>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* System Design Section */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SystemDesignIcon className="h-6 w-6 flex-none" />
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">System Design</h3>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            Architectural solutions and scalable system designs for high-traffic applications.
          </p>
          
          {systemDesignProjects.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(showAllSystemDesigns ? systemDesignProjects : systemDesignProjects.slice(0, 2)).map((project) => (
                  <a
                    key={project.id}
                    href={project.link}
                    target={project.link !== '#' ? '_blank' : undefined}
                    rel={project.link !== '#' ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col gap-3 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-teal-500/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 dark:hover:border-teal-500/30 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {project.title}
                      </h4>
                      {project.status && (
                        <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400">
                          {project.status}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </a>
                ))}
              </div>

              {systemDesignProjects.length > 2 && (
                <div className="mt-4">
                  <button
                    onClick={() => setShowAllSystemDesigns(!showAllSystemDesigns)}
                    className="text-sm font-medium text-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    {showAllSystemDesigns ? 'Show less' : `Show more (${systemDesignProjects.length - 2} more)`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-800/30 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                System design projects coming soon
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

// bringing social icons near description section of the home page

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

// Tech stacks
function TechStacks() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Tech Stacks</span>
      </h2>
      <div className="mt-4 grid grid-cols-4 gap-2 w-15">
         <Image src={python} alt={python} />
         <Image src={react} alt={react} />
         <Image src={vue} alt={vue} />
         <Image src={javascript} alt={javascript} />
         <Image src={java} alt={java} />
         <Image src={html} alt={html} />
         <Image src={css} alt={css} />
         <Image src={ruby} alt={ruby} />
         <Image src={rails} alt={rails} />
         <Image src={git} alt={git} />
         <Image src={github} alt={github} />
         <Image src={github_actions} alt={github_actions} />
         <Image src={mongodb} alt={mongodb} />
         <Image src={mysql} alt={mysql} />
         <Image src={next} alt={next} />
         <Image src={node} alt={node} />
         <Image src={postgresql} alt={postgresql} />
         <Image src={postman} alt={postman} />
         <Image src={tailwindcss} alt={tailwindcss} />
         <Image src={vscode} alt={vscode} />
      </div>
    </div>
  );
}

// Resume section

function Resume() {
  let resume = [
    {
      company: 'Hacktoberfest',
      title: 'Open Source Developer',
      logo: hacktoberfest,
      start: '2025',
      end: '2025',
    },
    {
      company: 'Reality AI Lab',
      title: 'Software engineer (freelance)',
      logo: realityai,
      start: '2024',
      end: '2025',
    },
    {
      company: 'Tech fleet',
      title: 'Software developer (freelance)',
      logo: techfleet,
      start: '2024',
      end: '2025',
    },
    {
      company: 'PatientStudio',
      title: 'UI engineer intern',
      logo: patientstudio,
      start: '2021',
      end: '2022',
    },
    {
      company: 'Streamoid Technologies',
      title: 'Fashion consultant',
      logo: streamoid,
      start: '2018',
      end: '2019',
    },
  ]

  // Format of the resume

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <li key={roleIndex} className="flex gap-4">
            <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:ring-0">
              <Image src={role.logo} alt="" className="h-7 w-7 rounded-full" unoptimized />
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dt className="sr-only">Company</dt>
              <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {role.company}
              </dd>
              <dt className="sr-only">Role</dt>
              <dd className="text-xs text-zinc-500 dark:text-zinc-400">
                {role.title}
              </dd>
              <dt className="sr-only">Date</dt>
              <dd
                className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
                aria-label={`${role.start.label ?? role.start} until ${
                  role.end.label ?? role.end
                }`}
              >
                <time dateTime={role.start.dateTime ?? role.start}>
                  {role.start.label ?? role.start}
                </time>{' '}
                <span aria-hidden="true">—</span>{' '}
                <time dateTime={role.end.dateTime ?? role.end}>
                  {role.end.label ?? role.end}
                </time>
              </dd>
            </dl>
          </li>
        ))}
      </ol>
      <Button href="/manikonda_shraddha_rao.pdf" download="CV.pdf" variant="secondary" className="group mt-6 w-full">
        Download CV
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50" />
      </Button>
    </div>
  )
}

// function Photos() {
//   let rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

//   return (
//     <div className="mt-16 sm:mt-20">
//       <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
//         {[image1, image2, image3, image4, image5].map((image, imageIndex) => (
//           <div
//             key={image.src}
//             className={clsx(
//               'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl',
//               rotations[imageIndex % rotations.length]
//             )}
//           >
//             <Image
//               src={image}
//               alt=""
//               sizes="(min-width: 640px) 18rem, 11rem"
//               className="absolute inset-0 h-full w-full object-cover"
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

export default function Home({ articles = [] }) {
  return (
    <>
      <Head>
        <title>
          Manikonda Shraddha Rao
        </title>
        <meta
          name="description"
          content="I’m Shraddha, a software designer in Chicago."
        />
      </Head>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
            Software engineer
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          Hi, I'm Shraddha, a software engineer who loves building things that make life a little easier.
          I work across cloud, AI, and full-stack development, and I enjoy turning ideas into real, working products.
          I'm always learning something new, whether it's AWS, DevOps tools, or the latest in generative AI.
          I started my journey in fashion and design, so creativity is still at the heart of everything I build.
          When I'm not coding, you'll probably find me sketching, writing blog posts, or brainstorming my next side project.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink
              href="https://twitter.com/shraddharao_"
              aria-label="Follow on Twitter"
              icon={TwitterIcon}
            />
            <SocialLink
              href="https://instagram.com/limeload.codes"
              aria-label="Follow on Instagram"
              icon={InstagramIcon}
            />
            <SocialLink
              href="https://github.com/Limeload/"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href="http://www.linkedin.com/in/shraddharaom"
              aria-label="Follow on LinkedIn"
              icon={LinkedInIcon}
            />
          </div>
        </div>
      </Container>
      <Container className="mt-24 md:mt-28">
      <Image src={backdrop} alt={backdrop} />
      <h1 className='text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-2xl my-10'> Activity & Achievements </h1>
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            {articles && articles.length > 0 ? (
              articles.map((article) => (
                <Article key={article.slug} article={article} />
              ))
            ) : (
              <p className="text-zinc-600 dark:text-zinc-400">No articles available.</p>
            )}
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <TechStacks />
            <Resume />
          </div>
        </div>
      </Container>
    </>
  )
}

export async function getStaticProps() {
  const certifications = await getCredlyCertifications().catch(() => [])
  
  return {
    props: {
      certifications,
    },
    revalidate: 3600, // Revalidate every hour
  }
}
