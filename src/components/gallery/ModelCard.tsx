'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Download, Star, Loader2 } from 'lucide-react'
import { assetApi } from '@/services/api'

interface Asset {
  id: string
  name: string
  description: string
  filePath: string
  thumbnailUrl?: string
  category: { id: string; name: string }
  downloads: number
  rating: number
  createdAt: string
}

interface ModelCardProps {
  asset: Asset
  viewMode: 'grid' | 'list'
}

export default function ModelCard({ asset, viewMode }: ModelCardProps) {
  const [downloading, setDownloading] = useState(false)

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setDownloading(true)
    try {
      await assetApi.incrementDownloads(asset.id)
      // Trigger actual download (implementation depends on backend)
      window.open(`/api/assets/${asset.id}/download`, '_blank')
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setDownloading(false)
    }
  }

  if (viewMode === 'list') {
    return (
      <Link href={`/gallery/${asset.id}`}>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-blue-500 transition cursor-pointer flex gap-4">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex-shrink-0 flex items-center justify-center">
            {asset.thumbnailUrl ? (
              <img src={asset.thumbnailUrl} alt={asset.name} className="w-full h-full object-cover rounded-lg" />
            ) : (
              <div className="text-gray-500">No preview</div>
            )}
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">{asset.name}</h3>
              <p className="text-gray-400 text-sm line-clamp-2">{asset.description}</p>
              <span className="inline-block mt-2 text-xs bg-blue-900 text-blue-300 px-3 py-1 rounded-full">
                {asset.category.name}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                {asset.downloads}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                {asset.rating.toFixed(1)}
              </span>
            </div>
          </div>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-4 h-10 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2 flex-shrink-0"
          >
            {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            {downloading ? 'Downloading...' : 'Download'}
          </button>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/gallery/${asset.id}`}>
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:border-blue-500 transition cursor-pointer h-full flex flex-col">
        <div className="w-full aspect-square bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center overflow-hidden">
          {asset.thumbnailUrl ? (
            <img src={asset.thumbnailUrl} alt={asset.name} className="w-full h-full object-cover hover:scale-105 transition" />
          ) : (
            <div className="text-gray-500 text-center">
              <div className="text-4xl mb-2">📦</div>
              <div className="text-sm">No preview</div>
            </div>
          )}
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">{asset.name}</h3>
          <p className="text-gray-400 text-sm line-clamp-2 mb-3 flex-1">{asset.description}</p>

          <div className="space-y-3">
            <span className="inline-block text-xs bg-blue-900 text-blue-300 px-3 py-1 rounded-full">
              {asset.category.name}
            </span>

            <div className="flex items-center gap-3 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                {asset.downloads}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                {asset.rating.toFixed(1)}
              </span>
            </div>

            <button
              onClick={handleDownload}
              disabled={downloading}
              className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {downloading ? 'Downloading...' : 'Download'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
