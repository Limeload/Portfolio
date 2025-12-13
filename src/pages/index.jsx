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

// GitHub contribution graph component (shows the green contribution squares)
function GitHubContributions({ username = 'Limeload' }) {
  const [isDark, setIsDark] = useState(false)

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


// Top section for introduction and social links

export default function Home() {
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
      <h1 className='text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-2xl my-10'> Daily Feed </h1>
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
              <GitHubContributions username="Limeload" />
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
  return {
    props: {},
  }
}
