import { useEffect, useState } from 'react';

function getStateConfig(config, state) {
  return config.states[state] ?? config.states.idle;
}

function getColumnCount(config) {
  return Math.max(1, Math.floor(config.sheetWidth / config.frameWidth));
}

export function usePetAnimation(config, state, setState, options = {}) {
  const [frameIndex, setFrameIndex] = useState(0);
  const stateConfig = getStateConfig(config, state);
  const interactionDurationMs = options.isInteraction
    ? config.interactionDurationMs ?? 3000
    : 0;
  const resetKey = options.resetKey ?? 0;

  useEffect(() => {
    setFrameIndex(0);
  }, [resetKey, state]);

  useEffect(() => {
    const currentStateConfig = getStateConfig(config, state);
    const fps = currentStateConfig.fps || 4;
    const startedAt = Date.now();

    const interval = window.setInterval(() => {
      setFrameIndex((current) => {
        const elapsed = Date.now() - startedAt;
        const next = current + 1;

        if (next < currentStateConfig.frames.length) {
          return next;
        }

        if (currentStateConfig.loop) {
          return 0;
        }

        if (interactionDurationMs > 0 && elapsed < interactionDurationMs) {
          return 0;
        }

        setState(currentStateConfig.next ?? 'idle');
        return current;
      });
    }, 1000 / fps);

    return () => window.clearInterval(interval);
  }, [config, interactionDurationMs, resetKey, state, setState]);

  const frame = stateConfig.frames[frameIndex] ?? stateConfig.frames[0] ?? 0;
  return Math.min(Math.max(frame, 0), getColumnCount(config) - 1);
}
