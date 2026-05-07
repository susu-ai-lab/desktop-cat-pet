import { useEffect, useRef, useState } from 'react';
import petConfig from '../../assets/pet/pet.json';
import spriteSheetUrl from '../../assets/pet/spritesheet.png';
import { usePetAnimation } from '../hooks/usePetAnimation.js';

const CLICK_ACTIONS = {
  face: 'cute',
  head: 'happy',
  paw: 'wave',
  belly: 'shy',
  tail: 'annoyed',
  body: 'happy'
};

const ACTION_FALLBACKS = {
  cute: ['cute', 'happy', 'click', 'idle'],
  happy: ['happy', 'click', 'idle'],
  wave: ['wave', 'click', 'happy', 'idle'],
  shy: ['shy', 'click', 'happy', 'idle'],
  annoyed: ['annoyed', 'click', 'happy', 'idle']
};

const IDLE_ACTIONS = ['idle', 'blink', 'lookAround', 'stretch', 'sleepy'];
const DRAG_THRESHOLD_PX = 5;

function isInsideRegion(point, region) {
  return (
    point.x >= region.x1 &&
    point.x <= region.x2 &&
    point.y >= region.y1 &&
    point.y <= region.y2
  );
}

function getClickRegionFromPoint(rect, clientX, clientY) {
  const point = {
    x: ((clientX - rect.left) / rect.width) * 100,
    y: ((clientY - rect.top) / rect.height) * 100
  };

  const regions = [
    ['face', { x1: 30, x2: 70, y1: 10, y2: 45 }],
    ['head', { x1: 25, x2: 75, y1: 0, y2: 35 }],
    ['paw', { x1: 20, x2: 80, y1: 65, y2: 95 }],
    ['belly', { x1: 25, x2: 75, y1: 45, y2: 75 }],
    ['tail', { x1: 0, x2: 30, y1: 50, y2: 85 }]
  ];

  return regions.find(([, region]) => isInsideRegion(point, region))?.[0] ?? 'body';
}

function getRandomDelay() {
  return 6000 + Math.random() * 6000;
}

export default function Pet() {
  const [state, setState] = useState('idle');
  const [isInteraction, setIsInteraction] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [isSpriteLoaded, setIsSpriteLoaded] = useState(false);
  const petRef = useRef(null);
  const canvasRef = useRef(null);
  const spriteImageRef = useRef(null);
  const isDraggingRef = useRef(false);
  const movedRef = useRef(false);
  const pointerStartRef = useRef({ screenX: 0, screenY: 0 });
  const lastDragPointRef = useRef({ screenX: 0, screenY: 0 });
  const pointerStartRectRef = useRef(null);
  const idleTimerRef = useRef(null);
  const frame = usePetAnimation(petConfig, state, setState, {
    isInteraction,
    resetKey: animationKey
  });
  const stateConfig = petConfig.states[state] ?? petConfig.states.idle;

  function resolveState(preferredState) {
    const candidates = ACTION_FALLBACKS[preferredState] ?? [preferredState, 'idle'];
    return candidates.find((candidate) => petConfig.states[candidate]) ?? 'idle';
  }

  function clearIdleTimer() {
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }

  function scheduleIdleAction() {
    clearIdleTimer();

    idleTimerRef.current = window.setTimeout(() => {
      if (!isDraggingRef.current) {
        const availableActions = IDLE_ACTIONS.filter((action) => petConfig.states[action]);

        if (availableActions.length > 0) {
          const nextState = availableActions[Math.floor(Math.random() * availableActions.length)];
          setIsInteraction(false);
          setAnimationKey((current) => current + 1);
          setState(nextState);
        }
      }

      scheduleIdleAction();
    }, getRandomDelay());
  }

  useEffect(() => {
    scheduleIdleAction();

    return clearIdleTimer;
  }, []);

  useEffect(() => {
    const hasElectronApi = Boolean(window.electronAPI?.moveWindow);
    console.log('[desktop-cat-pet] window.electronAPI available:', hasElectronApi);

    if (!hasElectronApi) {
      console.warn('[desktop-cat-pet] preload 未注入：window.electronAPI 不存在，桌宠拖拽 IPC 不会生效。');
    }
  }, []);

  useEffect(() => {
    if (state === 'idle') {
      setIsInteraction(false);
    }
  }, [state]);

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleDocumentMouseMove);
      document.removeEventListener('mouseup', handleDocumentMouseUp);
    };
  }, []);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      spriteImageRef.current = image;
      setIsSpriteLoaded(true);
    };
    image.src = spriteSheetUrl;
  }, []);

  useEffect(() => {
    if (!isSpriteLoaded) return;

    const canvas = canvasRef.current;
    const image = spriteImageRef.current;
    if (!canvas || !image) return;
    if (canvas.width !== petConfig.frameWidth) {
      canvas.width = petConfig.frameWidth;
    }
    if (canvas.height !== petConfig.frameHeight) {
      canvas.height = petConfig.frameHeight;
    }

    const context = canvas.getContext('2d');
    const sourceX = frame * petConfig.frameWidth;
    const sourceY = stateConfig.row * petConfig.frameHeight;

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      image,
      sourceX,
      sourceY,
      petConfig.frameWidth,
      petConfig.frameHeight,
      0,
      0,
      petConfig.frameWidth,
      petConfig.frameHeight
    );
  }, [frame, isSpriteLoaded, stateConfig.row]);

  function getPoint(event) {
    return {
      screenX: event.screenX,
      screenY: event.screenY
    };
  }

  function handleMouseDown(event) {
    event.preventDefault();
    isDraggingRef.current = true;
    movedRef.current = false;
    pointerStartRef.current = getPoint(event);
    lastDragPointRef.current = getPoint(event);
    pointerStartRectRef.current = event.currentTarget.getBoundingClientRect();
    document.addEventListener('mousemove', handleDocumentMouseMove);
    document.addEventListener('mouseup', handleDocumentMouseUp);
  }

  function handleDocumentMouseMove(event) {
    if (!isDraggingRef.current) return;
    const point = getPoint(event);
    const distanceX = Math.abs(point.screenX - pointerStartRef.current.screenX);
    const distanceY = Math.abs(point.screenY - pointerStartRef.current.screenY);

    if (distanceX > DRAG_THRESHOLD_PX || distanceY > DRAG_THRESHOLD_PX) {
      movedRef.current = true;
      const deltaX = point.screenX - lastDragPointRef.current.screenX;
      const deltaY = point.screenY - lastDragPointRef.current.screenY;
      window.electronAPI?.moveWindow(deltaX, deltaY);
      lastDragPointRef.current = point;
    }
  }

  function handleDocumentMouseUp(event) {
    isDraggingRef.current = false;
    document.removeEventListener('mousemove', handleDocumentMouseMove);
    document.removeEventListener('mouseup', handleDocumentMouseUp);

    if (!movedRef.current) {
      const rect = pointerStartRectRef.current ?? petRef.current?.getBoundingClientRect();
      const region = rect
        ? getClickRegionFromPoint(rect, event.clientX, event.clientY)
        : 'body';
      const action = CLICK_ACTIONS[region] ?? CLICK_ACTIONS.body;
      setIsInteraction(true);
      setAnimationKey((current) => current + 1);
      setState(resolveState(action));
      scheduleIdleAction();
    }
  }

  return (
    <div
      ref={petRef}
      className={`pet pet-${state}`}
      style={{
        width: petConfig.frameWidth,
        height: petConfig.frameHeight,
        minWidth: petConfig.frameWidth,
        minHeight: petConfig.frameHeight,
        maxWidth: petConfig.frameWidth,
        maxHeight: petConfig.frameHeight
      }}
      aria-label="桌面小猫"
      role="button"
      tabIndex={0}
      onMouseDown={handleMouseDown}
    >
      <canvas
        ref={canvasRef}
        className="pet-canvas"
        width={petConfig.frameWidth}
        height={petConfig.frameHeight}
      />
    </div>
  );
}
