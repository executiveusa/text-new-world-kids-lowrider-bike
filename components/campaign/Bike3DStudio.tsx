'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  OrbitControls,
  useGLTF,
  useProgress,
} from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Camera, Layers, RotateCw, Sparkles, Wrench, X } from 'lucide-react';

const MODEL_PATH = '/assets/bike/model/lowrider-sidecar.glb';

interface CandyPreset {
  id: string;
  name: string;
  paint: string;
  pinstripe: string;
  swatch: string;
}

const CANDY_PRESETS: CandyPreset[] = [
  {
    id: 'candy-cobalt',
    name: 'Candy Cobalt',
    paint: '#0a4be0',
    pinstripe: '#d8e8ff',
    swatch: 'linear-gradient(135deg, #001c66, #0a4be0, #60a5fa)',
  },
  {
    id: 'seattle-navy',
    name: 'Seattle Navy & Green',
    paint: '#062654',
    pinstripe: '#69be28',
    swatch: 'linear-gradient(135deg, #001936, #062654, #69be28)',
  },
  {
    id: 'emerald-gold',
    name: 'Emerald & Gold',
    paint: '#047857',
    pinstripe: '#fbbf24',
    swatch: 'linear-gradient(135deg, #022c22, #047857, #fbbf24)',
  },
  {
    id: 'candy-cherry',
    name: 'Candy Cherry',
    paint: '#b91c1c',
    pinstripe: '#f8fafc',
    swatch: 'linear-gradient(135deg, #450a0a, #b91c1c, #fca5a5)',
  },
];

type CameraPresetId = 'hero' | 'side' | 'sidecar' | 'top';

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { label: '3/4 Hero', pos: [1.85, 0.92, 1.95], target: [0.02, 0.42, 0.16] },
  side: { label: 'Side Profile', pos: [0.0, 0.58, 2.45], target: [0.0, 0.48, 0.0] },
  sidecar: { label: 'Sidecar Close-Up', pos: [1.25, 0.65, 1.55], target: [0.02, 0.36, 0.58] },
  top: { label: 'Top Down', pos: [0.15, 2.45, 0.55], target: [0.0, 0.35, 0.18] },
};

const PART_CAMERA_FOCUS: Record<
  string,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  ASM_Frame: { pos: [0.45, 0.72, 1.65], target: [0.05, 0.55, 0.0] },
  ASM_ForkBars: { pos: [1.35, 1.05, 1.35], target: [0.42, 0.78, 0.0] },
  ASM_FrontWheel: { pos: [1.45, 0.48, 1.35], target: [0.58, 0.34, 0.0] },
  ASM_RearWheel: { pos: [-1.35, 0.52, 1.35], target: [-0.56, 0.36, 0.0] },
  ASM_Drivetrain: { pos: [0.25, 0.35, 1.35], target: [-0.08, 0.28, 0.05] },
  ASM_Saddle: { pos: [-0.85, 1.18, 1.35], target: [-0.38, 0.88, 0.0] },
  ASM_Sidecar: { pos: [1.15, 0.62, 1.48], target: [0.02, 0.36, 0.62] },
};

const EXPLODE_VECTORS: Record<string, [number, number, number]> = {
  ASM_Frame: [0, 0.08, 0],
  ASM_ForkBars: [0.42, 0.24, 0],
  ASM_FrontWheel: [0.68, -0.05, 0],
  ASM_RearWheel: [-0.62, -0.05, 0],
  ASM_Drivetrain: [0, -0.34, 0.08],
  ASM_Saddle: [-0.14, 0.42, 0],
  ASM_Sidecar: [0, 0.02, 0.68],
};

const PART_SPECS: Record<string, { name: string; craft: string; note: string; sponsor: string }> = {
  ASM_Frame: {
    name: '6061 Aluminum Frame',
    craft: 'Candy Painter & Pinstriper',
    note: '4-stage alloy prep, metallic basecoat, candy clearcoat, and hand pinstripes.',
    sponsor: 'Sponsor Paint ($100)',
  },
  ASM_ForkBars: {
    name: 'Springer Fork, Bars & Brakes',
    craft: 'Chrome Finisher & Mechanic',
    note: 'Chrome springer coils, sweeping cruiser bars, bullet headlight, and braided cables.',
    sponsor: 'Sponsor Hardware ($25+)',
  },
  ASM_FrontWheel: {
    name: 'Front 36-Spoke Whitewall',
    craft: 'Wheel Builder',
    note: 'Cross-laced chrome spokes, deep rim, disc brake rotor, and whitewall tire.',
    sponsor: 'Sponsor Spokes ($25)',
  },
  ASM_RearWheel: {
    name: 'Rear Wheel, Fender & Tail Light',
    craft: 'Wheel Builder & Painter',
    note: 'Matched rear chrome whitewall, curved candy-painted fender, and ruby tail light.',
    sponsor: 'Sponsor Spokes ($25)',
  },
  ASM_Drivetrain: {
    name: 'Crankset, Chain & Pedals',
    craft: 'Seattle Bike Mechanic',
    note: 'Polished chrome chainring and cranks tuned so the bike rides smoothly.',
    sponsor: 'Sponsor Tune-Up ($25)',
  },
  ASM_Saddle: {
    name: 'Banana Saddle & Sissy Bar',
    craft: 'Custom Upholsterer',
    note: 'Diamond-stitched lowrider saddle and axle-mounted arched chrome sissy bar.',
    sponsor: 'Sponsor Upholstery ($100)',
  },
  ASM_Sidecar: {
    name: 'Bolt-On Chromoly Sidecar',
    craft: 'TIG Welder & Upholsterer',
    note: '3 CNC split clamps (zero aluminum welds), teardrop tub, chrome bumper, and 18" wheel.',
    sponsor: 'Sponsor Sidecar ($500)',
  },
};

function CanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className='px-4 py-2 rounded-full bg-black/80 border border-white/15 text-xs font-semibold text-white whitespace-nowrap backdrop-blur'>
        Loading 3D Model {Math.round(progress)}%
      </div>
    </Html>
  );
}

function CameraRig({
  preset,
  selectedAsm,
  controlsRef,
  reducedMotion,
}: {
  preset: CameraPresetId;
  selectedAsm: string | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const lastKey = useRef<string>(`${preset}|none`);

  useEffect(() => {
    const key = `${preset}|${selectedAsm ?? 'none'}`;
    if (lastKey.current !== key) {
      lastKey.current = key;
      isAnimating.current = true;
    }
  }, [preset, selectedAsm]);

  useFrame((_, delta) => {
    if (!isAnimating.current) return;
    const cfg = (selectedAsm && PART_CAMERA_FOCUS[selectedAsm]) || CAMERA_PRESETS[preset];
    const targetPos = new THREE.Vector3(...cfg.pos);
    const targetLook = new THREE.Vector3(...cfg.target);
    const step = reducedMotion ? 1 : Math.min(1, delta * 5.5);

    camera.position.lerp(targetPos, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook, step);
      controlsRef.current.update();
    }

    if (camera.position.distanceTo(targetPos) < 0.02) {
      isAnimating.current = false;
    }
  });

  return null;
}

function findAssemblyName(object: THREE.Object3D | null): string | null {
  let curr: THREE.Object3D | null = object;
  while (curr) {
    if (curr.name && curr.name.startsWith('ASM_')) return curr.name;
    curr = curr.parent;
  }
  return null;
}

function BlenderLowriderModel({
  explodeAmount,
  preset,
  showSidecar,
  reducedMotion,
  onSelectAssembly,
}: {
  explodeAmount: number;
  preset: CandyPreset;
  showSidecar: boolean;
  reducedMotion: boolean;
  onSelectAssembly: (asmName: string) => void;
}) {
  const gltf = useGLTF(MODEL_PATH);
  const sceneClone = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  const restPositions = useMemo(() => {
    const map = new Map<string, THREE.Vector3>();
    sceneClone.traverse((child) => {
      if (child.name.startsWith('ASM_')) {
        map.set(child.name, child.position.clone());
      }
    });
    return map;
  }, [sceneClone]);

  useEffect(() => {
    const candyColor = new THREE.Color(preset.paint);
    const stripeColor = new THREE.Color(preset.pinstripe);

    sceneClone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (!(m instanceof THREE.MeshStandardMaterial)) continue;
          if (m.name === 'Candy_Paint') {
            m.color.copy(candyColor);
            m.metalness = 0.88;
            m.roughness = 0.14;
            if ('clearcoat' in m) {
              (m as THREE.MeshPhysicalMaterial).clearcoat = 1.0;
              (m as THREE.MeshPhysicalMaterial).clearcoatRoughness = 0.04;
            }
            m.needsUpdate = true;
          } else if (m.name === 'Pinstripe_Accent') {
            m.color.copy(stripeColor);
            m.metalness = 0.85;
            m.roughness = 0.16;
            m.needsUpdate = true;
          } else if (m.name === 'Mirror_Chrome') {
            m.metalness = 1.0;
            m.roughness = 0.05;
            m.needsUpdate = true;
          }
        }
      }
    });
  }, [sceneClone, preset]);

  useEffect(() => {
    const sc = sceneClone.getObjectByName('ASM_Sidecar');
    if (sc) sc.visible = showSidecar;
  }, [sceneClone, showSidecar]);

  useFrame((_, delta) => {
    const step = reducedMotion ? 1 : Math.min(1, delta * 6.5);
    for (const [name, vec] of Object.entries(EXPLODE_VECTORS)) {
      const node = sceneClone.getObjectByName(name);
      const rest = restPositions.get(name);
      if (!node || !rest) continue;
      const tx = rest.x + vec[0] * explodeAmount;
      const ty = rest.y + vec[1] * explodeAmount;
      const tz = rest.z + vec[2] * explodeAmount;
      node.position.x = THREE.MathUtils.lerp(node.position.x, tx, step);
      node.position.y = THREE.MathUtils.lerp(node.position.y, ty, step);
      node.position.z = THREE.MathUtils.lerp(node.position.z, tz, step);
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const asm = findAssemblyName(event.object);
    if (asm && PART_SPECS[asm]) {
      onSelectAssembly(asm);
    }
  };

  return (
    <primitive
      object={sceneClone}
      position={[0, 0.02, showSidecar ? -0.18 : 0]}
      onClick={handleClick}
    />
  );
}

export function Bike3DStudio() {
  const [explodePercent, setExplodePercent] = useState(0);
  const [paintId, setPaintId] = useState(CANDY_PRESETS[0].id);
  const [showSidecar, setShowSidecar] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('hero');
  const [autoRotate, setAutoRotate] = useState(true);
  const [selectedAsm, setSelectedAsm] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setAutoRotate(false);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const currentPaint = CANDY_PRESETS.find((p) => p.id === paintId) ?? CANDY_PRESETS[0];
  const selectedSpec = selectedAsm ? PART_SPECS[selectedAsm] : null;

  return (
    <div className='space-y-5'>
      {/* 360° Interactive Showroom Viewport */}
      <div className='relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/12 bg-gradient-to-b from-[#0b101b] via-[#090d16] to-[#06080e] cursor-grab active:cursor-grabbing'>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: CAMERA_PRESETS.hero.pos, fov: 36 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
          onPointerMissed={() => setSelectedAsm(null)}
        >
          <color attach='background' args={['#080c14']} />
          <ambientLight intensity={0.35} />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-4, 3, -3]} intensity={0.75} color='#93c5fd' />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form='rect'
              intensity={3.2}
              position={[0, 5, 1]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[8, 3, 1]}
              color='#ffffff'
            />
            <Lightformer
              form='rect'
              intensity={2.0}
              position={[5, 2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[5, 2, 1]}
              color='#dbeafe'
            />
            <Lightformer
              form='rect'
              intensity={1.6}
              position={[-5, 2, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 2.5, 1]}
              color='#93c5fd'
            />
            <Lightformer
              form='ring'
              intensity={1.4}
              position={[0, 1.5, -5]}
              scale={4}
              color='#ffffff'
            />
          </Environment>

          <Suspense fallback={<CanvasLoader />}>
            <BlenderLowriderModel
              explodeAmount={explodePercent / 100}
              preset={currentPaint}
              showSidecar={showSidecar}
              reducedMotion={reducedMotion}
              onSelectAssembly={(asm) => {
                setSelectedAsm(asm);
                setAutoRotate(false);
              }}
            />
          </Suspense>

          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.72}
            scale={6.5}
            blur={2.1}
            far={1.8}
          />

          <OrbitControls
            ref={controlsRef}
            target={CAMERA_PRESETS.hero.target}
            enablePan={false}
            enableDamping
            dampingFactor={0.07}
            autoRotate={autoRotate && !reducedMotion}
            autoRotateSpeed={1.15}
            minDistance={1.15}
            maxDistance={4.8}
            maxPolarAngle={Math.PI / 2.02}
          />

          <CameraRig
            preset={cameraPreset}
            selectedAsm={selectedAsm}
            controlsRef={controlsRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>

        {/* Top-left 360° badge */}
        <div className='pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2'>
          <span className='px-3.5 py-1.5 rounded-full bg-black/75 border border-white/15 text-xs font-semibold text-white backdrop-blur'>
            360° Interactive Blender 3D Model
          </span>
          <span className='hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-blue-600/90 text-xs font-semibold text-white'>
            Drag to Spin • Click Any Part
          </span>
        </div>

        {/* Floating Clicked-Part Craft Card */}
        {selectedSpec && (
          <div className='absolute top-4 right-4 max-w-xs rounded-2xl bg-black/85 border border-white/20 p-4 backdrop-blur-md shadow-xl space-y-2.5'>
            <div className='flex items-start justify-between gap-2'>
              <div>
                <p className='inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-400'>
                  <Wrench className='w-3 h-3' />
                  {selectedSpec.craft}
                </p>
                <h4 className='text-sm font-bold text-white mt-0.5'>{selectedSpec.name}</h4>
              </div>
              <button
                type='button'
                onClick={() => setSelectedAsm(null)}
                aria-label='Close part details'
                className='w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0'
              >
                <X className='w-3.5 h-3.5' />
              </button>
            </div>
            <p className='text-xs text-slate-300 leading-relaxed'>{selectedSpec.note}</p>
            <a
              href='#build'
              className='inline-flex items-center justify-center w-full min-h-[36px] px-4 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors'
            >
              {selectedSpec.sponsor}
            </a>
          </div>
        )}

        {/* Bottom Camera Angle Presets & Spin Toggle */}
        <div className='absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none'>
          <div className='inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-black/70 border border-white/15 backdrop-blur pointer-events-auto'>
            <span className='hidden md:inline-flex items-center gap-1 pl-2.5 pr-1 text-[11px] font-semibold text-slate-300'>
              <Camera className='w-3.5 h-3.5' />
              Angle
            </span>
            {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((id) => (
              <button
                key={id}
                type='button'
                onClick={() => {
                  setCameraPreset(id);
                  setAutoRotate(false);
                }}
                className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                  cameraPreset === id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {CAMERA_PRESETS[id].label}
              </button>
            ))}
          </div>

          <button
            type='button'
            onClick={() => setAutoRotate((prev) => !prev)}
            disabled={reducedMotion}
            aria-pressed={autoRotate}
            className='pointer-events-auto inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-black/70 border border-white/15 hover:bg-black/90 text-xs font-semibold text-white backdrop-blur transition-all disabled:opacity-50'
          >
            <RotateCw className='w-3.5 h-3.5' />
            {autoRotate ? 'Pause 360° Spin' : 'Resume 360° Spin'}
          </button>
        </div>
      </div>

      {/* Controls Bar: Explode Slider + Candy Paint Switcher + Bolt-On Sidecar Toggle */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-6'>
        <div className='lg:col-span-5 space-y-2.5'>
          <div className='flex items-center justify-between gap-2'>
            <label
              htmlFor='glb-explode-slider'
              className='text-sm font-semibold text-white flex items-center gap-2'
            >
              <Layers className='w-4 h-4 text-blue-400' />
              Explode 3D Parts: <span className='text-blue-400'>{explodePercent}%</span>
            </label>
            <button
              type='button'
              onClick={() => setExplodePercent((prev) => (prev > 45 ? 0 : 100))}
              className='min-h-[36px] px-4 py-1 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all active:scale-95'
            >
              {explodePercent > 45 ? 'Reassemble' : 'Explode 3D Bike'}
            </button>
          </div>
          <input
            id='glb-explode-slider'
            type='range'
            min={0}
            max={100}
            step={1}
            value={explodePercent}
            onChange={(e) => setExplodePercent(Number(e.target.value))}
            className='w-full h-3 accent-blue-500 cursor-pointer'
            aria-label='Explode 3D bike assembly percentage'
          />
          <div className='flex justify-between text-xs text-slate-400'>
            <span>Assembled</span>
            <span>7-Part Exploded Teardown</span>
          </div>
        </div>

        <div className='lg:col-span-4 space-y-2'>
          <p className='text-sm font-semibold text-white flex items-center gap-1.5'>
            <Sparkles className='w-4 h-4 text-blue-400' />
            Candy Paint Finish: <span className='text-slate-300 font-normal'>{currentPaint.name}</span>
          </p>
          <div className='grid grid-cols-4 gap-2'>
            {CANDY_PRESETS.map((paint) => {
              const active = paint.id === paintId;
              return (
                <button
                  key={paint.id}
                  type='button'
                  onClick={() => setPaintId(paint.id)}
                  aria-pressed={active}
                  title={paint.name}
                  className={`min-h-[44px] rounded-full border-2 p-1 transition-all active:scale-95 ${
                    active ? 'border-white ring-2 ring-blue-500/40' : 'border-white/20 hover:border-white/60'
                  }`}
                >
                  <span
                    className='w-full h-7 rounded-full block'
                    style={{ backgroundImage: paint.swatch }}
                  />
                  <span className='sr-only'>{paint.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className='lg:col-span-3 flex flex-col justify-center gap-2'>
          <button
            type='button'
            onClick={() => {
              setShowSidecar((prev) => {
                if (prev && selectedAsm === 'ASM_Sidecar') setSelectedAsm(null);
                return !prev;
              });
            }}
            aria-pressed={showSidecar}
            className={`min-h-[46px] w-full px-5 py-2.5 rounded-full text-sm font-semibold border transition-all active:scale-95 ${
              showSidecar
                ? 'bg-blue-600 border-blue-500 text-white hover:bg-blue-700'
                : 'bg-white/5 border-white/20 text-slate-200 hover:bg-white/10'
            }`}
          >
            Bolt-On Sidecar: {showSidecar ? 'Attached' : 'Hidden'}
          </button>
          <p className='text-[11px] text-slate-400 text-center'>
            3-point CNC clamp mount, zero frame welds
          </p>
        </div>
      </div>
    </div>
  );
}

useGLTF.preload(MODEL_PATH);
