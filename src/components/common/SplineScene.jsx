import { useEffect, useRef } from 'react';
import { registerScene } from '../../animations/sceneRegistry';

/**
 * Renders a Spline 3D scene into its own canvas. The runtime is loaded on demand, and the scene is
 * registered under `instanceId` so the animation engine can tween objects inside it.
 *
 * Each effect run gets a fresh canvas and cancels any earlier run. Development mode (React StrictMode)
 * runs effects twice, and two renderers sharing one canvas fail with WebGPU device errors.
 */
export default function SplineScene({ instanceId, url, className = 'canvas' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    containerRef.current.appendChild(canvas);

    let application = null;
    let cancelled = false;

    const ready = import('@splinetool/runtime').then(async ({ Application }) => {
      if (cancelled) return null;
      application = new Application(canvas);
      await application.load(url);
      if (cancelled) {
        application.dispose?.();
        return null;
      }
      return application;
    });
    ready.catch((error) => {
      console.warn(`3D scene ${url} could not be loaded.`, error);
    });

    const unregister = registerScene(instanceId, ready);
    return () => {
      cancelled = true;
      unregister();
      application?.dispose?.();
      canvas.remove();
    };
  }, [instanceId, url]);

  return <div ref={containerRef} className={className} data-anim-id={instanceId} />;
}
