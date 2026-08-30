'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowLeft, Download, Loader2, Tag } from 'lucide-react'
import { assetApi } from '@/services/api'

const ModelViewer = dynamic(() => import('@/components/3d/ModelViewer'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-slate-800" />,
})

interface AssetDetail {
  id: string
  name: string
  description: string
  filePath: string
  fileFormat: string
  downloads: number
  rating: number
  category?: { id: string; name: string } | null
  tags?: Array<{ id: string; name: string }>
}

export default function AssetDetailPage() {
  const params = useParams<{ id: string | string[] }>()
  const assetId = Array.isArray(params.id) ? params.id[0] : params.id
  const [asset, setAsset] = useState<AssetDetail | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!assetId) return

    assetApi
      .getOne(assetId)
      .then((response) => setAsset(response.data))
      .catch(() => setError('This asset could not be loaded.'))
  }, [assetId])

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
        <div className="text-center">
          <p className="text-lg">{error}</p>
          <Link className="mt-4 inline-block text-blue-400 hover:text-blue-300" href="/gallery">
            Back to gallery
          </Link>
        </div>
      </main>
    )
  }

  if (!asset) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
      </main>
    )
  }

  const modelPath = asset.filePath || '/models/lantern-optimized.glb'

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Link className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white" href="/gallery">
            <ArrowLeft className="h-4 w-4" />
            Gallery
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,0.8fr)] lg:px-8">
        <section className="h-[min(68vh,680px)] min-h-[400px] overflow-hidden rounded-2xl border border-slate-700 shadow-2xl">
          <ModelViewer modelPath={modelPath} />
        </section>

        <aside className="flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <span className="w-fit rounded-full bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-200">
            {asset.category?.name ?? 'Uncategorised'}
          </span>
          <h1 className="mt-4 text-3xl font-bold">{asset.name}</h1>
          <p className="mt-4 leading-7 text-slate-300">{asset.description || 'No description supplied.'}</p>

          <dl className="mt-7 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-slate-800 p-3">
              <dt className="text-slate-400">Format</dt>
              <dd className="mt-1 font-semibold uppercase">{asset.fileFormat}</dd>
            </div>
            <div className="rounded-lg bg-slate-800 p-3">
              <dt className="text-slate-400">Downloads</dt>
              <dd className="mt-1 font-semibold">{asset.downloads}</dd>
            </div>
          </dl>

          {asset.tags && asset.tags.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm text-slate-400">Tags</p>
              <div className="flex flex-wrap gap-2">
                {asset.tags.map((tag) => (
                  <span key={tag.id} className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">
                    <Tag className="h-3.5 w-3.5" />
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          <a
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold transition hover:bg-blue-500"
            href={modelPath}
            download
          >
            <Download className="h-5 w-5" />
            Download model
          </a>
        </aside>
      </div>
    </main>
  )
}
