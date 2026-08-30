'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Box, Search, Zap } from 'lucide-react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark via-dark to-[#111827] text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-dark/80 backdrop-blur-md border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Box className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold">3D Gallery</span>
            </div>
            <div className="flex gap-4">
              <Link href="/gallery" className="text-gray-300 hover:text-white transition">
                Gallery
              </Link>
              <Link href="/auth/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-900/20 text-blue-300 px-4 py-2 rounded-full mb-8 border border-blue-800">
            <Zap className="w-4 h-4" />
            <span>Interactive 3D Experience</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Explore 3D Models in Real-Time
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Browse, manage, and interact with high-quality 3D assets. Built with Three.js for stunning visuals and optimized performance.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/gallery"
              className="bg-primary text-white px-8 py-4 rounded-lg hover:bg-blue-600 transition flex items-center gap-2"
            >
              Start Exploring <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/auth/register"
              className="border border-gray-600 text-white px-8 py-4 rounded-lg hover:border-gray-400 transition"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-900/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Box,
              title: 'Interactive 3D Viewer',
              description: 'Real-time rendering with rotation, zoom, and pan controls'
            },
            {
              icon: Search,
              title: 'Advanced Search',
              description: 'Find assets quickly with powerful filtering and search capabilities'
            },
            {
              icon: Zap,
              title: 'High Performance',
              description: 'Optimized for speed with lazy loading and asset compression'
            }
          ].map((feature, i) => (
            <div key={i} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition">
              <feature.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: '1000+', value: 'Models' },
              { label: '50+', value: 'Categories' },
              { label: '24/7', value: 'Available' },
              { label: '99.9%', value: 'Uptime' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-primary mb-2">{stat.label}</div>
                <div className="text-gray-400">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
