import Image from 'next/image'
import Head from 'next/head'
import Link from 'next/link'
import { Container } from '@/components/Container'
import {
  FileText,
  Brain,
  Lightbulb,
  DollarSign,
  Target,
  Globe,
  Settings,
  BarChart3,
  CheckCircle,
  Wrench
} from 'lucide-react'

export default function LLMRouter() {
  return (
    <>
      <Head>
        <title>LLM Router - System Design</title>
        <meta name="description" content="Intelligent routing system for large language model requests" />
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
              LLM Router
            </h1>
            <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
              Intelligent routing system for large language model requests, optimizing load distribution and inference latency across multiple LLM providers.
            </p>
          </div>

          <div className="relative w-full h-auto mb-8 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
            <Image
              src="/images/system_design/llm_router.png"
              alt="LLM Router Architecture"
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
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">LLM</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Load Balancing</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">API Gateway</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Routing</span>
              </div>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <h2>Project Overview</h2>
            <p>
              The LLM Router automatically picks the best AI model for each task. It looks at what you're asking, figures out what kind of job it is, and sends it to the cheapest model that can do the job well. This saves money while still getting good results. The idea comes from OpenRouter, a company that raised over $40M using this approach.
            </p>
          </div>

          {/* Process Flow Diagram */}
          <div className="my-12 p-8 rounded-lg bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 border border-teal-200 dark:border-teal-800">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-8 text-center">How the Router Works</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-teal-500 dark:bg-teal-600 flex items-center justify-center text-white">
                  <FileText className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">You Submit<br/>a Prompt</p>
              </div>
              <div className="hidden md:block text-2xl text-teal-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white">
                  <Brain className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Router Analyzes<br/>the Task</p>
              </div>
              <div className="hidden md:block text-2xl text-blue-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-purple-500 dark:bg-purple-600 flex items-center justify-center text-white">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Picks Best<br/>Model</p>
              </div>
              <div className="hidden md:block text-2xl text-purple-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-green-500 dark:bg-green-600 flex items-center justify-center text-white">
                  <DollarSign className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Save Money<br/>Get Results</p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-teal-600 dark:text-teal-400 mb-3"><Target className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">How It Works</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                When you submit a prompt, the router looks at what you're asking for and puts it into a category like summarization, code writing, answering questions, or creative work. Once it knows what you need, it picks the right model that can handle it at the best price.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3"><Globe className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">The Web App</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                You can test out the router on a simple web app built with React. Just type in a prompt and hit submit. The app will show you which model was picked, how fast it responded, and exactly how much it cost.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-purple-600 dark:text-purple-400 mb-3"><Settings className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Custom Rules</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Different people have different needs, so the router lets you set your own rules. If you care most about saving money, prioritize speed, or want the best quality, you get to decide what matters most.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-green-600 dark:text-green-400 mb-3"><BarChart3 className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Getting Better Over Time</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                The router gets smarter as it learns which models work best for different types of tasks. We test it regularly with real prompts, track how much money it saves, and fine-tune how it makes decisions.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-amber-600 dark:text-amber-400 mb-3"><CheckCircle className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Extra Features</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                The system keeps a log of every prompt and decision it makes, so you can see patterns in how your money is being spent. We've also packaged the core routing logic as an NPM package for other developers.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-red-600 dark:text-red-400 mb-3"><Wrench className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">What We Used to Build It</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                The frontend is built with React and TypeScript to make it fast and reliable. Python powers the brain of the system. We connect to many different AI APIs so we have lots of models to choose from.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
