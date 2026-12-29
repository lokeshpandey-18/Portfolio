import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Code2, Layers, Terminal } from 'lucide-react';
import { DeveloperWorkspace } from './DeveloperWorkspace';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function StaticWorkspaceFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-surface p-5 shadow-elevated">
        <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[11px] text-muted">portfolio.tsx</span>
        </div>
        <div className="grid grid-cols-5 gap-3">
          <div className="col-span-2 overflow-hidden rounded-xl border border-border bg-canvas">
            <img
              src="/lokesh-monitor.jpg"
              alt="Lokesh Pandey"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="col-span-3 space-y-2 font-mono text-[11px] leading-relaxed">
            <p className="text-muted">
              <span className="text-violet-soft">const</span>{' '}
              <span className="text-accent">developer</span> = {'{'}
            </p>
            <p className="pl-3 text-ink">
              name: <span className="text-emerald-700">'Lokesh Pandey'</span>,
            </p>
            <p className="pl-3 text-ink">
              focus: <span className="text-accent">['Web', 'Tools', 'Android']</span>,
            </p>
            <p className="pl-3 text-ink">
              location: <span className="text-emerald-700">'Uttarakhand, IN'</span>
            </p>
            <p className="text-muted">{'}'};</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="flex items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-2 text-[11px] font-medium text-ink">
            <Code2 className="h-3.5 w-3.5 text-accent" />
            React / TS
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-2 text-[11px] font-medium text-ink">
            <Terminal className="h-3.5 w-3.5 text-violet-soft" />
            Node / Py
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-2 text-[11px] font-medium text-ink">
            <Layers className="h-3.5 w-3.5 text-ink" />
            Kotlin
          </div>
        </div>
      </div>
    </div>
  );
}

export function SceneWrapper() {
  const [canRender3D, setCanRender3D] = useState(true);
  const scrollProgressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setCanRender3D(isWebGLAvailable());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 700);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!canRender3D) {
    return <StaticWorkspaceFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticWorkspaceFallback />}>
      <div className="relative h-full w-full select-none" aria-label="Interactive 3D developer workspace">
        <Canvas
          shadows="percentage"
          dpr={[1, 1.5]}
          camera={{ position: [0.4, 1.35, 6.4], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="h-full w-full"
        >
          <ambientLight intensity={0.78} color="#FAF9F5" />
          <directionalLight
            position={[5, 8, 6]}
            intensity={1.35}
            castShadow
            shadow-mapSize={[512, 512]}
            shadow-camera-near={1}
            shadow-camera-far={20}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
            shadow-bias={-0.0005}
            color="#FFFFFF"
          />
          <directionalLight position={[-5, 3, -2]} intensity={0.45} color="#DDE7FF" />

          <Environment resolution={128} frames={1}>
            <Lightformer intensity={2} position={[0, 6, 4]} scale={[10, 4, 1]} color="#FFFFFF" />
            <Lightformer intensity={1.2} position={[-6, 2, 2]} scale={[6, 4, 1]} color="#EEF2FC" />
            <Lightformer intensity={0.8} position={[6, 3, -2]} scale={[6, 4, 1]} color="#F2F1FD" />
          </Environment>

          <Suspense fallback={null}>
            <DeveloperWorkspace reducedMotion={reducedMotion} scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </Canvas>

        {/* Subtle interactive hint */}
        <div className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse-subtle rounded-full bg-accent" />
          Interactive 3D Workspace
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
