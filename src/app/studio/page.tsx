'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, FolderPlus, Loader2, Plus, Upload } from 'lucide-react'
import { assetApi, categoryApi } from '@/services/api'

interface Category {
  id: string
  name: string
  description?: string
}

function errorMessage(error: unknown, fallback: string) {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof error.response === 'object' &&
    error.response !== null &&
    'data' in error.response &&
    typeof error.response.data === 'object' &&
    error.response.data !== null &&
    'message' in error.response.data
  ) {
    const message = error.response.data.message
    return Array.isArray(message) ? message.join(', ') : String(message)
  }

  return fallback
}

export default function StudioPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [categoryName, setCategoryName] = useState('')
  const [categoryDescription, setCategoryDescription] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [filePath, setFilePath] = useState('/models/lantern-optimized.glb')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    categoryApi
      .getAll()
      .then((response) => {
        setCategories(response.data)
        if (response.data[0]) setCategoryId(response.data[0].id)
      })
      .catch(() => setMessage('Sign in to create and manage assets.'))
  }, [])

  async function createCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    try {
      const response = await categoryApi.create({ name: categoryName, description: categoryDescription })
      const category = response.data as Category
      setCategories((current) => [...current, category].sort((a, b) => a.name.localeCompare(b.name)))
      setCategoryId(category.id)
      setCategoryName('')
      setCategoryDescription('')
      setMessage(`Category “${category.name}” created.`)
    } catch (error) {
      setMessage(errorMessage(error, 'Unable to create the category. Please sign in and try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function createAsset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    try {
      await assetApi.create({ name, description, categoryId, filePath, fileFormat: 'glb' })
      router.push('/gallery')
      router.refresh()
    } catch (error) {
      setMessage(errorMessage(error, 'Unable to add the asset. Please sign in and try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/gallery" className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to gallery
        </Link>

        <div className="mt-7">
          <p className="text-sm font-medium text-blue-300">Collection studio</p>
          <h1 className="mt-2 text-4xl font-bold">Add an asset</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Create a category, then add a GLB asset record to your searchable gallery.</p>
        </div>

        {message && <p className="mt-6 rounded-lg border border-blue-400/20 bg-blue-500/10 px-4 py-3 text-sm text-blue-100">{message}</p>}

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/15 p-2 text-blue-300"><FolderPlus className="h-5 w-5" /></div>
              <div>
                <h2 className="font-semibold">1. Create a category</h2>
                <p className="text-sm text-slate-400">Categories power the gallery filter.</p>
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={createCategory}>
              <input
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 outline-none transition focus:border-blue-500"
                placeholder="e.g. Lighting"
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
                required
              />
              <textarea
                className="min-h-24 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 outline-none transition focus:border-blue-500"
                placeholder="Optional description"
                value={categoryDescription}
                onChange={(event) => setCategoryDescription(event.target.value)}
              />
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-200 disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                <Plus className="h-4 w-4" />
                Create category
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber-400/15 p-2 text-amber-200"><Upload className="h-5 w-5" /></div>
              <div>
                <h2 className="font-semibold">2. Add model record</h2>
                <p className="text-sm text-slate-400">The asset will appear in the library and support search/filtering.</p>
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={createAsset}>
              <input
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 outline-none transition focus:border-blue-500"
                placeholder="Model name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                minLength={3}
                required
              />
              <textarea
                className="min-h-24 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 outline-none transition focus:border-blue-500"
                placeholder="Describe this model"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
              <select
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 outline-none transition focus:border-blue-500"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                required
              >
                <option value="">Select a category</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
              <input
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 font-mono text-sm outline-none transition focus:border-blue-500"
                aria-label="GLB file path"
                value={filePath}
                onChange={(event) => setFilePath(event.target.value)}
                required
              />
              <button
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting || !categoryId}
              >
                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
                Add asset to gallery
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  )
}
