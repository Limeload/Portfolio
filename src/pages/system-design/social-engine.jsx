import Image from 'next/image'
import Head from 'next/head'
import Link from 'next/link'
import { Container } from '@/components/Container'
import {
  Users,
  Share2,
  MessageCircle,
  Heart,
  Zap,
  Search,
  Bell,
  TrendingUp,
  Lock,
  Gauge
} from 'lucide-react'

export default function SocialEngine() {
  return (
    <>
      <Head>
        <title>Social Engine - System Design</title>
        <meta name="description" content="Real-time social networking engine at scale" />
      </Head>
      <Container className="mt-16 lg:mt-32">
        <div className="max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 mb-8"
          >
            ← Back to home
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
              Social Engine
            </h1>
            <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
              Building a real-time social networking engine supporting feed generation, notifications, and user interactions at scale.
            </p>
          </div>

          <div className="relative w-full h-auto mb-8 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
            <Image
              src="/images/system_design/socialengine.png"
              alt="Social Engine Architecture"
              width={800}
              height={500}
              className="w-full h-auto"
              unoptimized
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Status</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Design</p>
            </div>
            <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Technologies</h3>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Neo4j</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Kafka</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Redis</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Elasticsearch</span>
              </div>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none mb-8">
            <h2>Project Overview</h2>
            <p>
              Building the backbone of a social network where millions of users can post, like, comment, and follow each other in real time. The system handles feeds that show users the most relevant posts, notifications that arrive instantly, and relationships that connect people together. Everything must work smoothly even when millions of people are using it at the same time.
            </p>
          </div>

          {/* Process Flow Diagram */}
          <div className="my-12 p-8 rounded-lg bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 border border-pink-200 dark:border-pink-800">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-8 text-center">How Social Interactions Flow</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-pink-500 dark:bg-pink-600 flex items-center justify-center text-white">
                  <Share2 className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">User Posts<br/>Content</p>
              </div>
              <div className="hidden md:block text-2xl text-pink-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-red-500 dark:bg-red-600 flex items-center justify-center text-white">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Event Triggered<br/>in Queue</p>
              </div>
              <div className="hidden md:block text-2xl text-red-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-purple-500 dark:bg-purple-600 flex items-center justify-center text-white">
                  <Heart className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Followers Get<br/>Notified</p>
              </div>
              <div className="hidden md:block text-2xl text-purple-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white">
                  <Zap className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Feed Updated<br/>in Real Time</p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-pink-600 dark:text-pink-400 mb-3"><Users className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">User Relationships</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                The system keeps track of who follows who, who's friends with who, and even who has blocked who. This information is stored in a way that makes it super fast to look up, even with millions of connections.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-rose-600 dark:text-rose-400 mb-3"><TrendingUp className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Smart Feed Generation</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Each user's feed is customized to show them the posts they'll care about most. The system looks at what they've liked before, who they follow, and what's trending to pick the best posts to show.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-red-600 dark:text-red-400 mb-3"><Heart className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Likes & Comments</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                When someone likes a post or leaves a comment, that information is tracked and updated instantly. Counters show how many likes and comments a post has, and all the interactions are stored for history.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3"><Bell className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Real-time Notifications</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                As soon as something happens (someone likes your post, starts following you, etc.), you get notified instantly. This is done through a real-time message system that pushes updates to your phone or browser.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-yellow-600 dark:text-yellow-400 mb-3"><Search className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Content Discovery</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Users can search for posts, people, and topics using a powerful search engine. It returns results almost instantly, even across millions of pieces of content, and the results improve based on what's trending.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mb-3"><Gauge className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Trending & Analytics</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                The system constantly analyzes what's popular and shows trending topics and posts to users. It also tracks engagement metrics to help understand what content resonates with people.
              </p>
            </div>
          </div>

        </div>
      </Container>
    </>
  )
}
