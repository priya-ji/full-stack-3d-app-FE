'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { Box, MousePointer2, Rotate3D, Sparkles } from 'lucide-react'

const ModelViewer = dynamic(() => import('./ModelViewer'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-slate-800" />,
})

const LANTERN_MODEL_PATH = '/models/lantern-optimized.glb'

export default function FeaturedLantern() {
  const [isPreviewActive, setIsPreviewActive] = useState(false)

  return (
    <section className="mb-12 overflow-hidden rounded-2xl border border-blue-500/30 bg-slate-900 shadow-2xl shadow-blue-950/30">
      <div className="grid lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-200">
            <Sparkles className="h-4 w-4" />
            Curated CC0 asset
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Lantern study</h2>
          <p className="mt-4 max-w-xl text-slate-300">
            Explore the featured model directly in the browser. Drag to orbit and use the scroll wheel to inspect the material details.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-slate-800 p-3">
              <dt className="text-slate-400">Delivery size</dt>
              <dd className="mt-1 text-lg font-semibold text-white">461 KB</dd>
            </div>
            <div className="rounded-lg bg-slate-800 p-3">
              <dt className="text-slate-400">Source size</dt>
              <dd className="mt-1 text-lg font-semibold text-white">9.56 MB</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-5 text-slate-400">
            The GLB is texture-resized and WebP-compressed, then loaded only when you open this preview.
          </p>
        </div>

        <div className="relative min-h-[360px] border-t border-slate-700 lg:border-l lg:border-t-0">
          {isPreviewActive ? (
            <ModelViewer modelPath={LANTERN_MODEL_PATH} className="absolute inset-0" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#1e3a5f,transparent_55%),linear-gradient(to_bottom,#172554,#020617)] p-8 text-center">
              <div className="mb-5 rounded-2xl border border-blue-300/20 bg-slate-900/60 p-5 text-blue-200 shadow-xl">
                <Box className="h-12 w-12" />
              </div>
              <p className="text-lg font-semibold text-white">Interactive 3D preview</p>
              <p className="mt-2 max-w-sm text-sm text-slate-300">Load the model on demand to keep the initial gallery view fast.</p>
              <button
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white transition hover:bg-blue-400"
                onClick={() => setIsPreviewActive(true)}
              >
                <Rotate3D className="h-5 w-5" />
                Load 3D preview
              </button>
              <span className="mt-4 inline-flex items-center gap-1 text-xs text-slate-400">
                <MousePointer2 className="h-3.5 w-3.5" /> Drag to rotate
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
