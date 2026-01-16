import Image from 'next/image'
import Head from 'next/head'
import Link from 'next/link'
import { Container } from '@/components/Container'
import {
  Zap,
  Server,
  Database,
  Cpu,
  HardDrive,
  TrendingUp,
  Monitor,
  Activity,
  BarChart3,
  Layers
} from 'lucide-react'

export default function ScalableLLM() {
  return (
    <>
      <Head>
        <title>Scalable LLM Architecture - System Design</title>
        <meta name="description" content="Scalable infrastructure for serving large language models at scale" />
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
              Scalable LLM Architecture
            </h1>
            <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
              Designing a scalable infrastructure for serving large language models with high availability, low latency, and efficient resource utilization.
            </p>
          </div>

          <div className="relative w-full h-auto mb-8 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
            <Image
              src="/images/system_design/scalable_llm.png"
              alt="Scalable LLM Architecture"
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
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Kubernetes</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">GPU</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Redis</span>
                <span className="px-2 py-0.5 text-xs rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">Monitoring</span>
              </div>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none mb-8">
            <h2>Project Overview</h2>
            <p>
              Building a production-ready system that can handle thousands of requests for large language models while keeping costs down and response times fast. The system spreads the work across multiple machines with specialized GPU hardware, automatically scales up or down based on demand, and keeps everything running smoothly with smart caching and intelligent routing.
            </p>
          </div>

          {/* Process Flow Diagram */}
          <div className="my-12 p-8 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-8 text-center">How Requests Flow Through the System</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white">
                  <Server className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Request Arrives<br/>at Load Balancer</p>
              </div>
              <div className="hidden md:block text-2xl text-blue-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-purple-500 dark:bg-purple-600 flex items-center justify-center text-white">
                  <Cpu className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Routed to<br/>GPU Server</p>
              </div>
              <div className="hidden md:block text-2xl text-purple-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-green-500 dark:bg-green-600 flex items-center justify-center text-white">
                  <Zap className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Model Inference<br/>Runs Fast</p>
              </div>
              <div className="hidden md:block text-2xl text-green-500">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-orange-500 dark:bg-orange-600 flex items-center justify-center text-white">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">Result<br/>Returned</p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3"><HardDrive className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Horizontal Scaling</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Instead of making one machine more powerful, we add more machines. When demand is high, new servers automatically start up. When things slow down, extra servers shut off to save money.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-purple-600 dark:text-purple-400 mb-3"><Cpu className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">GPU Optimization</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Each machine is equipped with powerful graphics processing units that are built to run AI models fast. We make sure these expensive resources are always busy and never wasted.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-green-600 dark:text-green-400 mb-3"><Database className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Smart Caching</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Common requests and their answers are stored in fast memory. If someone asks the same question again, we give them the cached answer instantly without running the model again.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-amber-600 dark:text-amber-400 mb-3"><Activity className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Monitoring Everything</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                We constantly check how fast everything is running, how much memory is being used, and if anything breaks. If a machine goes down, requests automatically go to healthy machines.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-red-600 dark:text-red-400 mb-3"><BarChart3 className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Multi-Region Deployment</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Servers run in different locations around the world. Users get responses faster because the nearest server answers their request instead of sending it across the globe.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mb-3"><Layers className="w-full h-full" /></div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Model Versioning</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                We can run different versions of models at the same time. New versions can be tested with real traffic while the old version keeps handling regular requests. No downtime needed.
              </p>
            </div>
          </div>

   
        </div>
      </Container>
    </>
  )
}
