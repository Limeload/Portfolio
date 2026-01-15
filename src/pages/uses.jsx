import { useState, useRef, useEffect, useMemo } from 'react'
import Head from 'next/head'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getTagColor } from '@/lib/tags'

function FreelanceProject({ title, description, client, tags, link }) {
  return (
    <Card as="article" className="flex flex-col h-full">
      <Card.Title as="h3" href={link?.href || '#'}>
        {title}
      </Card.Title>
      {client && (
        <Card.Eyebrow decorate>{client}</Card.Eyebrow>
      )}
      <Card.Description className="flex-grow">{description}</Card.Description>
      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const colorClasses = getTagColor(tag)
            return (
              <span
                key={`freelance-tag-${tag}`}
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses.bg} ${colorClasses.text} ${colorClasses.darkBg} ${colorClasses.darkText}`}
              >
                {tag}
              </span>
            )
          })}
        </div>
      )}
      {link && <Card.Cta className="mt-4">{link.label}</Card.Cta>}
    </Card>
  )
}

function Service({ title, description, features, tags, price, priceUnit = 'project', category }) {
  return (
    <Card as="article" className="h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {category && (
            <Card.Eyebrow decorate className="mb-2">{category}</Card.Eyebrow>
          )}
          <Card.Title as="h3">{title}</Card.Title>
        </div>
        {price && (
          <div className="ml-4 text-right">
            <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">
              ${price}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              per {priceUnit}
            </div>
          </div>
        )}
      </div>
      <Card.Description>{description}</Card.Description>
      {features && features.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-teal-500 dark:text-teal-400 mt-0.5">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const colorClasses = getTagColor(tag)
            return (
              <span
                key={`service-tag-${tag}`}
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses.bg} ${colorClasses.text} ${colorClasses.darkBg} ${colorClasses.darkText}`}
              >
                {tag}
              </span>
            )
          })}
        </div>
      )}
    </Card>
  )
}

function SwipeableServices({ services, title }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const containerRef = useRef(null)
  const touchStartXRef = useRef(0)
  const touchScrollLeftRef = useRef(0)

  // Filter services based on search query
  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) {
      return services
    }

    const query = searchQuery.toLowerCase().trim()
    return services.filter((service) => {
      const titleMatch = service.title?.toLowerCase().includes(query)
      const descriptionMatch = service.description?.toLowerCase().includes(query)
      const categoryMatch = service.category?.toLowerCase().includes(query)
      const tagsMatch = service.tags?.some(tag => 
        tag.toLowerCase().includes(query)
      )
      const featuresMatch = service.features?.some(feature =>
        feature.toLowerCase().includes(query)
      )
      
      return titleMatch || descriptionMatch || categoryMatch || tagsMatch || featuresMatch
    })
  }, [services, searchQuery])

  // Reset to first slide when search results change
  useEffect(() => {
    setCurrentIndex(0)
    if (containerRef.current) {
      containerRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }, [filteredServices.length])

  const handleMouseDown = (e) => {
    if (!containerRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - containerRef.current.offsetLeft)
    setScrollLeft(containerRef.current.scrollLeft)
    containerRef.current.style.cursor = 'grabbing'
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return
    e.preventDefault()
    const x = e.pageX - containerRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    containerRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grab'
    }
  }

  const handleTouchStart = (e) => {
    if (!containerRef.current) return
    touchStartXRef.current = e.touches[0].pageX - containerRef.current.offsetLeft
    touchScrollLeftRef.current = containerRef.current.scrollLeft
  }

  const handleTouchMove = (e) => {
    if (!containerRef.current) return
    e.preventDefault()
    const x = e.touches[0].pageX - containerRef.current.offsetLeft
    const walk = (x - touchStartXRef.current) * 1.5
    containerRef.current.scrollLeft = touchScrollLeftRef.current - walk
  }

  const goToSlide = (index) => {
    if (containerRef.current) {
      const container = containerRef.current
      const firstChild = container.children[0]
      if (!firstChild) return
      
      const cardWidth = firstChild.offsetWidth
      const gap = 24 // gap-6 = 24px
      const scrollPosition = index * (cardWidth + gap)
      
      container.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      })
      setCurrentIndex(index)
    }
  }

  const goToNext = () => {
    if (currentIndex < filteredServices.length - 1) {
      goToSlide(currentIndex + 1)
    }
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1)
    }
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const firstChild = container.children[0]
      if (!firstChild) return
      
      const cardWidth = firstChild.offsetWidth
      const gap = 24
      const scrollPosition = container.scrollLeft
      const newIndex = Math.round(scrollPosition / (cardWidth + gap))
      const clampedIndex = Math.max(0, Math.min(newIndex, filteredServices.length - 1))
      setCurrentIndex(clampedIndex)
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [filteredServices.length])

  return (
    <div>
      {/* Search Bar */}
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
            placeholder="Search services by name, category, tags, or features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
        {searchQuery && (
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Found {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {filteredServices.length > 0 ? (
        <>
          <div className="flex items-center justify-end mb-6">
            {filteredServices.length > 1 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={goToPrev}
                  disabled={currentIndex === 0}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
                  aria-label="Previous service"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex gap-2">
                  {filteredServices.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        currentIndex === index
                          ? 'w-8 bg-teal-500'
                          : 'w-2 bg-zinc-300 dark:bg-zinc-700'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={goToNext}
                  disabled={currentIndex === filteredServices.length - 1}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
                  aria-label="Next service"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
      <div className="relative">
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing scroll-smooth"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            overscrollBehaviorX: 'contain',
          }}
        >
          {filteredServices.map((service, index) => (
            <div
              key={`service-${service.title}-${index}`}
              className="flex-shrink-0 w-full snap-start"
            >
              <Service {...service} />
            </div>
          ))}
        </div>
      </div>
      <style jsx global>{`
        div[class*="overflow-x-auto"]::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-zinc-500 dark:text-zinc-400">
            No services found matching "{searchQuery}". Try a different search term.
          </p>
        </div>
      )}
    </div>
  )
}

const freelanceProjects = [
  {
    title: 'E-commerce Platform for Fashion Retailer',
    client: 'Fashion Brand Client',
    description: 'Built a complete e-commerce solution with React frontend, Node.js backend, and Stripe payment integration. Features include product catalog, shopping cart, user authentication, and admin dashboard for inventory management.',
    tags: ['React', 'Node.js', 'E-commerce', 'Stripe', 'MongoDB'],
    link: { href: '#', label: 'View Project' },
  },
  {
    title: 'Real Estate Management System',
    client: 'Property Management Company',
    description: 'Developed a comprehensive property management system with listing management, client tracking, and transaction processing. Includes automated email notifications and reporting dashboard.',
    tags: ['React', 'Ruby on Rails', 'PostgreSQL', 'Real Estate'],
    link: { href: '#', label: 'View Project' },
  },
  {
    title: 'Healthcare Appointment Booking System',
    client: 'Medical Practice',
    description: 'Created a patient appointment booking system with calendar integration, SMS reminders, and patient portal. Includes secure patient data management and HIPAA compliance features.',
    tags: ['React', 'Node.js', 'Healthcare', 'Calendar API', 'SMS'],
    link: { href: '#', label: 'View Project' },
  },
  {
    title: 'AWS Cloud Migration Project',
    client: 'Tech Startup',
    description: 'Migrated legacy application to AWS cloud infrastructure. Implemented serverless architecture, automated CI/CD pipelines, and cost optimization strategies resulting in 40% cost reduction.',
    tags: ['AWS', 'Serverless', 'DevOps', 'Migration', 'Terraform'],
    link: { href: '#', label: 'View Project' },
  },
]

export default function Freelance() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', company: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 1000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <Head>
        <title>Freelance Services - Shraddha Rao</title>
        <meta
          name="description"
          content="Professional freelance software development services including full-stack development, cloud solutions, and web applications. Available for hire."
        />
      </Head>
      <SimpleLayout
        title="Freelance Services"
        intro="I offer professional software development services to help bring your ideas to life. Whether you need a full-stack web application, cloud infrastructure, or custom software solutions, I'm here to help. Let's discuss your project and build something amazing together."
      >
        <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
          <div className="space-y-20">
            {/* Completed Freelance Projects */}
            <div>
              <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
                Completed Projects
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
                {freelanceProjects.map((project, index) => (
                  <FreelanceProject key={`freelance-project-${index}`} {...project} />
                ))}
              </div>
            </div>

            {/* Services Section */}
            <div>
              <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
                Services I Provide
              </h2>
              <SwipeableServices
                services={[
                  {
                    title: 'Full-Stack Web Applications',
                    description: 'Custom web applications built with modern technologies. From concept to deployment, I handle both frontend and backend development to deliver complete solutions.',
                    features: [
                      'React, Next.js, Vue.js frontend development',
                      'Node.js, Python, Ruby on Rails backend development',
                      'RESTful API design and implementation',
                      'Database design and optimization',
                      'Responsive and mobile-first design',
                      'Performance optimization and SEO'
                    ],
                    tags: ['React', 'Next.js', 'Node.js', 'Full-Stack', 'API'],
                    price: '2,500',
                    category: 'Web Development'
                  },
                  {
                    title: 'E-commerce Solutions',
                    description: 'Complete e-commerce platforms with payment integration, inventory management, and customer management systems.',
                    features: [
                      'Shopping cart and checkout systems',
                      'Payment gateway integration (Stripe, PayPal)',
                      'Product catalog and inventory management',
                      'Order processing and fulfillment',
                      'Customer accounts and authentication',
                      'Admin dashboard and analytics'
                    ],
                    tags: ['E-commerce', 'Payment Integration', 'React', 'Node.js'],
                    price: '3,500',
                    category: 'Web Development'
                  },
                  {
                    title: 'Progressive Web Apps (PWA)',
                    description: 'Modern web applications that work offline and provide a native app-like experience across all devices.',
                    features: [
                      'Offline functionality',
                      'Push notifications',
                      'App-like user experience',
                      'Cross-platform compatibility',
                      'Fast loading and performance',
                      'Installable on mobile devices'
                    ],
                    tags: ['PWA', 'React', 'Service Workers', 'Mobile'],
                    price: '2,800',
                    category: 'Web Development'
                  },
                  {
                    title: 'AWS Cloud Solutions',
                    description: 'Cloud infrastructure setup and management using AWS services. Cost-effective solutions leveraging AWS free tier and scalable architectures.',
                    features: [
                      'Serverless architecture (Lambda, API Gateway)',
                      'Cloud infrastructure setup and migration',
                      'Containerization with Docker and ECS',
                      'CI/CD pipeline implementation',
                      'Cloud cost optimization',
                      'Monitoring and logging setup'
                    ],
                    tags: ['AWS', 'Serverless', 'DevOps', 'Cloud'],
                    price: '2,000',
                    category: 'Cloud & DevOps'
                  },
                  {
                    title: 'Infrastructure as Code',
                    description: 'Automated infrastructure provisioning and management using Terraform, CloudFormation, and modern DevOps practices.',
                    features: [
                      'Terraform and CloudFormation templates',
                      'Automated deployment pipelines',
                      'Infrastructure version control',
                      'Multi-environment setup (dev, staging, prod)',
                      'Security best practices implementation',
                      'Disaster recovery planning'
                    ],
                    tags: ['Terraform', 'IaC', 'DevOps', 'AWS'],
                    price: '1,800',
                    category: 'Cloud & DevOps'
                  },
                  {
                    title: 'Technical Consulting',
                    description: 'Expert guidance on architecture decisions, technology stack selection, and best practices for your software projects.',
                    features: [
                      'Architecture design and review',
                      'Technology stack recommendations',
                      'Code review and quality assurance',
                      'Performance optimization',
                      'Security audit and recommendations',
                      'Team mentoring and training'
                    ],
                    tags: ['Consulting', 'Architecture', 'Best Practices'],
                    price: '150',
                    priceUnit: 'hour',
                    category: 'Consulting & Support'
                  },
                  {
                    title: 'Maintenance & Support',
                    description: 'Ongoing support and maintenance for existing applications. Bug fixes, feature additions, and performance improvements.',
                    features: [
                      'Bug fixes and troubleshooting',
                      'Feature enhancements',
                      'Security updates and patches',
                      'Performance monitoring',
                      'Database optimization',
                      'Regular maintenance and updates'
                    ],
                    tags: ['Maintenance', 'Support', 'Bug Fixes'],
                    price: '100',
                    priceUnit: 'hour',
                    category: 'Consulting & Support'
                  }
                ]}
              />
            </div>
            {/* Contact Form */}
            <div id="contact">
              <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
                Get In Touch
              </h2>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <Card>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label htmlFor="freelance-name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                            Name *
                          </label>
                          <input
                            type="text"
                            id="freelance-name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 placeholder-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="freelance-email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            id="freelance-email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 placeholder-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="freelance-company" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          id="freelance-company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 placeholder-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                          placeholder="Your company (optional)"
                        />
                      </div>
                      <div>
                        <label htmlFor="freelance-message" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                          Project Details *
                        </label>
                        <textarea
                          id="freelance-message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500 resize-none"
                          placeholder="Tell me about your project, timeline, and requirements..."
                        />
                      </div>
                      {submitStatus === 'success' && (
                        <div className="rounded-lg bg-green-50 p-4 text-sm text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          ✓ Thank you! Your message has been sent. I'll get back to you soon.
                        </div>
                      )}
                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full rounded-lg bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed dark:focus:ring-offset-zinc-800"
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Or reach out directly at{' '}
                        <a
                          href="mailto:shraddharaom@gmail.com"
                          className="font-medium text-teal-500 hover:text-teal-600 dark:hover:text-teal-400"
                        >
                          shraddharaom@gmail.com
                        </a>
                      </p>
                    </form>
                  </Card>
                </div>
                <div className="lg:col-span-1">
                  <div className="sticky top-24 space-y-6">
                    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-700/50 dark:bg-zinc-800/50">
                      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                        Quick Info
                      </h3>
                      <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 dark:text-teal-400 mt-0.5">✓</span>
                          <span>Available for new projects</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 dark:text-teal-400 mt-0.5">✓</span>
                          <span>Flexible engagement models</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 dark:text-teal-400 mt-0.5">✓</span>
                          <span>Remote collaboration</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 dark:text-teal-400 mt-0.5">✓</span>
                          <span>Fast response time</span>
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-lg border border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 p-6 dark:border-teal-800/50 dark:from-teal-900/20 dark:to-cyan-900/20">
                      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                        Response Time
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        I typically respond within 24-48 hours. For urgent projects, please mention it in your message.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SimpleLayout>
    </>
  )
}
