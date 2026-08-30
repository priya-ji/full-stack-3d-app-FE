'use client'

import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Bounds, Center, Html, OrbitControls, useGLTF } from '@react-three/drei'

interface ModelViewerProps {
  modelPath: string
  autoRotate?: boolean
  className?: string
}

function Model({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath)
  // useGLTF caches its source scene. Clone it before centering so repeated viewers
  // never mutate the cached model instance.
  const instance = useMemo(() => scene.clone(true), [scene])

  return (
    <Center>
      <primitive object={instance} />
    </Center>
  )
}

function LoadingState() {
  return (
    <Html center>
      <div className="rounded-full border border-blue-400/30 bg-slate-950/80 px-4 py-2 text-sm text-blue-200 shadow-lg">
        Loading 3D model…
      </div>
    </Html>
  )
}

export function ModelViewer({ modelPath, autoRotate = true, className = '' }: ModelViewerProps) {
  return (
    <div className={`h-full w-full overflow-hidden bg-gradient-to-b from-slate-800 to-slate-950 ${className}`}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={autoRotate ? 'always' : 'demand'}
        camera={{ fov: 38, near: 0.1, far: 1000, position: [0, 0, 8] }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.7} />
        <hemisphereLight args={['#bfdbfe', '#0f172a', 1.1]} />
        <directionalLight position={[6, 8, 5]} intensity={2.2} />
        <pointLight color="#fbbf24" position={[-4, 2, 4]} intensity={35} distance={18} />

        <Suspense fallback={<LoadingState />}>
          <Bounds fit clip observe margin={1.2}>
            <Model modelPath={modelPath} />
          </Bounds>
        </Suspense>

        <OrbitControls
          autoRotate={autoRotate}
          autoRotateSpeed={0.7}
          enablePan={false}
          minDistance={2}
          maxDistance={35}
          makeDefault
        />
      </Canvas>
    </div>
  )
}

export default ModelViewer
