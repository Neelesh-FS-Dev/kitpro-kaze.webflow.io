/**
 * Keeps a promise for every mounted 3D scene, keyed by its instance id, so the animation
 * engine can wait for a scene to load before it tweens objects inside it.
 */
const scenes = new Map();

export function registerScene(instanceId, promise) {
  scenes.set(instanceId, promise);
  return () => {
    if (scenes.get(instanceId) === promise) scenes.delete(instanceId);
  };
}

export function getScene(instanceId) {
  return scenes.get(instanceId);
}
