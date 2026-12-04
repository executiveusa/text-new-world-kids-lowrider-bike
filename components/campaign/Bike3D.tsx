'use client';

import { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

export type BikePartId =
  | 'frame'
  | 'forkAndBars'
  | 'frontWheel'
  | 'rearWheel'
  | 'drivetrain'
  | 'saddle'
  | 'sidecar';

export interface PaintFinish {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  pinstripe: string;
  cushion: string;
  swatch: string;
  description: string;
}

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'candy-cobalt',
    name: 'Seattle Candy Cobalt',
    primary: '#0b5cff',
    secondary: '#002a99',
    pinstripe: '#38bdf8',
    cushion: '#111827',
    swatch: 'linear-gradient(135deg, #001a66, #0b5cff, #38bdf8)',
    description: 'Deep metallic candy cobalt clearcoat with ice-blue pinstriping and mirror chrome.',
  },
  {
    id: 'emerald-gold',
    name: 'Emerald Night & Gold',
    primary: '#059669',
    secondary: '#064e3b',
    pinstripe: '#fbbf24',
    cushion: '#1c1917',
    swatch: 'linear-gradient(135deg, #022c22, #059669, #fbbf24)',
    description: 'Pacific Northwest emerald flake over dark base with hand-laid gold leaf pinstripes.',
  },
  {
    id: 'candy-cherry',
    name: 'Candy Apple Cherry',
    primary: '#dc2626',
    secondary: '#7f1d1d',
    pinstripe: '#f8fafc',
    cushion: '#18181b',
    swatch: 'linear-gradient(135deg, #450a0a, #dc2626, #fca5a5)',
    description: 'Classic lowrider deep candy red over silver basecoat with pearl-white scrollwork.',
  },
  {
    id: 'workshop-blue',
    name: 'Original Workshop Blue',
    primary: '#2563eb',
    secondary: '#1d4ed8',
    pinstripe: '#94a3b8',
    cushion: '#0f172a',
    swatch: 'linear-gradient(135deg, #1e3a8a, #2563eb, #93c5fd)',
    description: 'Reference color inspired by the starting Rocky Mountain EDGE 24 aluminum frame.',
  },
];

interface Bike3DProps {
  explodeAmount: number;
  finish: PaintFinish;
  showSidecar: boolean;
  selectedPart: BikePartId | null;
  onSelectPart: (part: BikePartId) => void;
  autoRotate: boolean;
  reducedMotion: boolean;
}

function SpokedWheel({
  radius = 0.42,
  tireTube = 0.055,
  spokes = 20,
  chromeColor = '#e5e7eb',
  isSelected = false,
}: {
  radius?: number;
  tireTube?: number;
  spokes?: number;
  chromeColor?: string;
  isSelected?: boolean;
}) {
  const spokeAngles = useMemo(
    () => Array.from({ length: spokes }, (_, i) => (i * Math.PI) / (spokes / 2)),
    [spokes]
  );

  return (
    <group>
      {/* Outer Tire */}
      <mesh castShadow>
        <torusGeometry args={[radius, tireTube, 16, 42]} />
        <meshStandardMaterial
          color='#18181b'
          roughness={0.82}
          metalness={0.08}
          emissive={isSelected ? '#1d4ed8' : '#000000'}
          emissiveIntensity={isSelected ? 0.25 : 0}
        />
      </mesh>
      {/* Whitewall Accent */}
      <mesh>
        <torusGeometry args={[radius - tireTube * 0.45, tireTube * 0.32, 12, 36]} />
        <meshStandardMaterial color='#f8fafc' roughness={0.45} metalness={0.05} />
      </mesh>
      {/* Chrome Rim */}
      <mesh castShadow>
        <torusGeometry args={[radius - tireTube * 0.85, 0.022, 12, 36]} />
        <meshStandardMaterial color={chromeColor} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
        <meshStandardMaterial color={chromeColor} metalness={0.92} roughness={0.14} />
      </mesh>
      {/* Spokes */}
      {spokeAngles.map((angle, idx) => (
        <mesh key={idx} rotation={[0, 0, angle]}>
          <cylinderGeometry args={[0.0045, 0.0045, (radius - tireTube) * 1.92, 6]} />
          <meshStandardMaterial color={chromeColor} metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
    </group>
  );
}

function ExplodableBike({
  explodeAmount,
  finish,
  showSidecar,
  selectedPart,
  onSelectPart,
  autoRotate,
  reducedMotion,
}: Bike3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const frameRef = useRef<THREE.Group>(null);
  const forkRef = useRef<THREE.Group>(null);
  const frontWheelRef = useRef<THREE.Group>(null);
  const rearWheelRef = useRef<THREE.Group>(null);
  const drivetrainRef = useRef<THREE.Group>(null);
  const saddleRef = useRef<THREE.Group>(null);
  const sidecarRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const step = reducedMotion ? 1 : Math.min(1, delta * 6.5);
    const e = explodeAmount;

    if (rootRef.current && autoRotate && !reducedMotion) {
      rootRef.current.rotation.y += delta * 0.25;
    }

    const lerpPos = (ref: React.RefObject<THREE.Group | null>, x: number, y: number, z: number) => {
      if (!ref.current) return;
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, x, step);
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, y, step);
      ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, z, step);
    };

    // Mechanical explode axes
    lerpPos(frameRef, 0, 0.08 * e, 0);
    lerpPos(forkRef, 0.62 + 0.55 * e, 0.22 + 0.32 * e, 0);
    lerpPos(frontWheelRef, 0.78 + 0.92 * e, -0.25 - 0.14 * e, 0);
    lerpPos(rearWheelRef, -0.74 - 0.88 * e, -0.25 - 0.14 * e, 0);
    lerpPos(drivetrainRef, -0.05, -0.26 - 0.52 * e, 0.06 * e);
    lerpPos(saddleRef, -0.26 - 0.15 * e, 0.44 + 0.58 * e, 0);
    lerpPos(sidecarRef, -0.05, -0.24 - 0.05 * e, 0.74 + 0.82 * e);
  });

  const candyMaterialProps = (part: BikePartId) => ({
    color: finish.primary,
    metalness: 0.86,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    emissive: selectedPart === part ? finish.pinstripe : '#000000',
    emissiveIntensity: selectedPart === part ? 0.28 : 0,
  });

  const chromeProps = (part: BikePartId) => ({
    color: '#e5e7eb',
    metalness: 0.95,
    roughness: 0.1,
    emissive: selectedPart === part ? finish.pinstripe : '#000000',
    emissiveIntensity: selectedPart === part ? 0.2 : 0,
  });

  return (
    <group ref={rootRef} position={[0, 0.18, showSidecar ? -0.22 : 0]}>
      {/* 1. MAIN FRAME */}
      <group
        ref={frameRef}
        onClick={(ev) => {
          ev.stopPropagation();
          onSelectPart('frame');
        }}
      >
        {/* Top tube */}
        <mesh position={[0.14, 0.24, 0]} rotation={[0, 0, 1.46]} castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.86, 16]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        {/* Down tube */}
        <mesh position={[0.24, -0.02, 0]} rotation={[0, 0, -0.82]} castShadow>
          <cylinderGeometry args={[0.038, 0.036, 0.88, 16]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        {/* Seat tube */}
        <mesh position={[-0.16, 0.04, 0]} rotation={[0, 0, 0.26]} castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.66, 16]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        {/* Head tube */}
        <mesh position={[0.57, 0.22, 0]} rotation={[0, 0, 0.32]} castShadow>
          <cylinderGeometry args={[0.042, 0.042, 0.22, 16]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        {/* Pinstripe Accent Band on Down Tube */}
        <mesh position={[0.24, -0.02, 0]} rotation={[0, 0, -0.82]}>
          <cylinderGeometry args={[0.04, 0.04, 0.14, 16]} />
          <meshStandardMaterial color={finish.pinstripe} metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Chainstays */}
        <mesh position={[-0.4, -0.25, 0.065]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.024, 0.68, 12]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        <mesh position={[-0.4, -0.25, -0.065]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.024, 0.68, 12]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        {/* Seatstays */}
        <mesh position={[-0.46, 0.01, 0.06]} rotation={[0, 0, -0.82]} castShadow>
          <cylinderGeometry args={[0.018, 0.02, 0.7, 12]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
        <mesh position={[-0.46, 0.01, -0.06]} rotation={[0, 0, -0.82]} castShadow>
          <cylinderGeometry args={[0.018, 0.02, 0.7, 12]} />
          <meshPhysicalMaterial {...candyMaterialProps('frame')} />
        </mesh>
      </group>

      {/* 2. FORK & LOWRIDER HANDLEBARS */}
      <group
        ref={forkRef}
        position={[0.62, 0.22, 0]}
        onClick={(ev) => {
          ev.stopPropagation();
          onSelectPart('forkAndBars');
        }}
      >
        {/* Twin chrome fork blades */}
        <mesh position={[0.08, -0.24, 0.065]} rotation={[0, 0, 0.32]} castShadow>
          <cylinderGeometry args={[0.022, 0.018, 0.56, 12]} />
          <meshStandardMaterial {...chromeProps('forkAndBars')} />
        </mesh>
        <mesh position={[0.08, -0.24, -0.065]} rotation={[0, 0, 0.32]} castShadow>
          <cylinderGeometry args={[0.022, 0.018, 0.56, 12]} />
          <meshStandardMaterial {...chromeProps('forkAndBars')} />
        </mesh>
        {/* Springer truss accents */}
        <mesh position={[0.14, -0.22, 0.065]} rotation={[0, 0, 0.24]}>
          <cylinderGeometry args={[0.01, 0.01, 0.54, 10]} />
          <meshStandardMaterial color={finish.pinstripe} metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0.14, -0.22, -0.065]} rotation={[0, 0, 0.24]}>
          <cylinderGeometry args={[0.01, 0.01, 0.54, 10]} />
          <meshStandardMaterial color={finish.pinstripe} metalness={0.9} roughness={0.18} />
        </mesh>
        {/* Stem */}
        <mesh position={[-0.04, 0.16, 0]} rotation={[0, 0, 0.3]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.22, 12]} />
          <meshStandardMaterial {...chromeProps('forkAndBars')} />
        </mesh>
        {/* High-rise lowrider bars */}
        <mesh position={[-0.06, 0.34, 0.18]} rotation={[0.25, 0, 0]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.28, 12]} />
          <meshStandardMaterial {...chromeProps('forkAndBars')} />
        </mesh>
        <mesh position={[-0.06, 0.34, -0.18]} rotation={[-0.25, 0, 0]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.28, 12]} />
          <meshStandardMaterial {...chromeProps('forkAndBars')} />
        </mesh>
        <mesh position={[-0.06, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.34, 12]} />
          <meshStandardMaterial {...chromeProps('forkAndBars')} />
        </mesh>
        {/* Grips */}
        <mesh position={[-0.12, 0.45, 0.24]} rotation={[0, 0.35, Math.PI / 2]}>
          <cylinderGeometry args={[0.024, 0.024, 0.16, 12]} />
          <meshStandardMaterial color='#18181b' roughness={0.85} />
        </mesh>
        <mesh position={[-0.12, 0.45, -0.24]} rotation={[0, -0.35, Math.PI / 2]}>
          <cylinderGeometry args={[0.024, 0.024, 0.16, 12]} />
          <meshStandardMaterial color='#18181b' roughness={0.85} />
        </mesh>
      </group>

      {/* 3. FRONT WHEEL */}
      <group
        ref={frontWheelRef}
        position={[0.78, -0.25, 0]}
        onClick={(ev) => {
          ev.stopPropagation();
          onSelectPart('frontWheel');
        }}
      >
        <SpokedWheel isSelected={selectedPart === 'frontWheel'} />
      </group>

      {/* 4. REAR WHEEL */}
      <group
        ref={rearWheelRef}
        position={[-0.74, -0.25, 0]}
        onClick={(ev) => {
          ev.stopPropagation();
          onSelectPart('rearWheel');
        }}
      >
        <SpokedWheel isSelected={selectedPart === 'rearWheel'} />
      </group>

      {/* 5. CRANK & DRIVETRAIN */}
      <group
        ref={drivetrainRef}
        position={[-0.05, -0.26, 0]}
        onClick={(ev) => {
          ev.stopPropagation();
          onSelectPart('drivetrain');
        }}
      >
        {/* Bottom bracket */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.048, 0.14, 16]} />
          <meshStandardMaterial {...chromeProps('drivetrain')} />
        </mesh>
        {/* Chainring */}
        <mesh position={[0, 0, 0.075]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.015, 24]} />
          <meshStandardMaterial {...chromeProps('drivetrain')} />
        </mesh>
        {/* Crank arms */}
        <mesh position={[0, -0.1, 0.095]} castShadow>
          <boxGeometry args={[0.032, 0.22, 0.02]} />
          <meshStandardMaterial {...chromeProps('drivetrain')} />
        </mesh>
        <mesh position={[0, 0.1, -0.095]} castShadow>
          <boxGeometry args={[0.032, 0.22, 0.02]} />
          <meshStandardMaterial {...chromeProps('drivetrain')} />
        </mesh>
        {/* Pedals */}
        <mesh position={[0, -0.2, 0.15]} castShadow>
          <boxGeometry args={[0.11, 0.026, 0.085]} />
          <meshStandardMaterial color='#18181b' roughness={0.6} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.2, -0.15]} castShadow>
          <boxGeometry args={[0.11, 0.026, 0.085]} />
          <meshStandardMaterial color='#18181b' roughness={0.6} metalness={0.3} />
        </mesh>
      </group>

      {/* 6. LOWRIDER SADDLE & SISSY BAR */}
      <group
        ref={saddleRef}
        position={[-0.26, 0.44, 0]}
        onClick={(ev) => {
          ev.stopPropagation();
          onSelectPart('saddle');
        }}
      >
        {/* Seatpost */}
        <mesh position={[0.04, -0.08, 0]} rotation={[0, 0, 0.25]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.26, 12]} />
          <meshStandardMaterial {...chromeProps('saddle')} />
        </mesh>
        {/* Banana / cruiser saddle */}
        <mesh position={[-0.08, 0.05, 0]} rotation={[0, 0, 0.12]} castShadow>
          <boxGeometry args={[0.42, 0.065, 0.16]} />
          <meshStandardMaterial
            color={finish.cushion}
            roughness={0.75}
            metalness={0.1}
            emissive={selectedPart === 'saddle' ? finish.pinstripe : '#000000'}
            emissiveIntensity={selectedPart === 'saddle' ? 0.25 : 0}
          />
        </mesh>
        {/* Trim stripe on saddle */}
        <mesh position={[-0.08, 0.085, 0]} rotation={[0, 0, 0.12]}>
          <boxGeometry args={[0.38, 0.012, 0.04]} />
          <meshStandardMaterial color={finish.pinstripe} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Chrome sissy bar */}
        <mesh position={[-0.3, 0.18, 0.065]} rotation={[0, 0, 0.22]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, 0.42, 10]} />
          <meshStandardMaterial {...chromeProps('saddle')} />
        </mesh>
        <mesh position={[-0.3, 0.18, -0.065]} rotation={[0, 0, 0.22]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, 0.42, 10]} />
          <meshStandardMaterial {...chromeProps('saddle')} />
        </mesh>
        <mesh position={[-0.35, 0.37, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.011, 0.011, 0.14, 10]} />
          <meshStandardMaterial {...chromeProps('saddle')} />
        </mesh>
      </group>

      {/* 7. CUSTOM FABRICATED LOWRIDER SIDECAR */}
      {showSidecar && (
        <group
          ref={sidecarRef}
          position={[-0.05, -0.24, 0.74]}
          onClick={(ev) => {
            ev.stopPropagation();
            onSelectPart('sidecar');
          }}
        >
          {/* Tubular chrome mounting struts connecting toward bike */}
          <mesh position={[0.16, 0.02, -0.34]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.68, 12]} />
            <meshStandardMaterial {...chromeProps('sidecar')} />
          </mesh>
          <mesh position={[-0.28, 0.02, -0.34]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.68, 12]} />
            <meshStandardMaterial {...chromeProps('sidecar')} />
          </mesh>
          {/* Sidecar chassis rail */}
          <mesh position={[0, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.96, 12]} />
            <meshStandardMaterial {...chromeProps('sidecar')} />
          </mesh>
          {/* Candy-painted sidecar body tub */}
          <mesh position={[0.04, 0.14, 0]} castShadow>
            <boxGeometry args={[0.92, 0.26, 0.48]} />
            <meshPhysicalMaterial {...candyMaterialProps('sidecar')} />
          </mesh>
          {/* Rounded nose cone */}
          <mesh position={[0.5, 0.14, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.13, 0.18, 0.26, 18]} />
            <meshPhysicalMaterial {...candyMaterialProps('sidecar')} />
          </mesh>
          {/* Pinstripe trim along sidecar flank */}
          <mesh position={[0.06, 0.17, 0.245]}>
            <boxGeometry args={[0.84, 0.028, 0.01]} />
            <meshStandardMaterial color={finish.pinstripe} metalness={0.9} roughness={0.18} />
          </mesh>
          {/* Upholstered seat cushion & backrest */}
          <mesh position={[-0.12, 0.26, 0]} castShadow>
            <boxGeometry args={[0.38, 0.09, 0.4]} />
            <meshStandardMaterial color={finish.cushion} roughness={0.78} metalness={0.08} />
          </mesh>
          <mesh position={[-0.31, 0.42, 0]} rotation={[0, 0, 0.18]} castShadow>
            <boxGeometry args={[0.1, 0.3, 0.4]} />
            <meshStandardMaterial color={finish.cushion} roughness={0.78} metalness={0.08} />
          </mesh>
          {/* Chrome grab rail */}
          <mesh position={[0.18, 0.31, 0.22]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.011, 0.011, 0.52, 10]} />
            <meshStandardMaterial {...chromeProps('sidecar')} />
          </mesh>
          {/* Sidecar Wheel (outer right) */}
          <group position={[-0.14, 0, 0.36]}>
            <SpokedWheel radius={0.32} tireTube={0.045} spokes={16} isSelected={selectedPart === 'sidecar'} />
            {/* Candy-painted curved wheel fender */}
            <mesh position={[0, 0.1, 0]} rotation={[0, 0, 0.2]} castShadow>
              <torusGeometry args={[0.38, 0.032, 12, 24, Math.PI * 0.72]} />
              <meshPhysicalMaterial {...candyMaterialProps('sidecar')} />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
}

export function Bike3D(props: Bike3DProps) {
  return (
    <div className='relative w-full h-[380px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden border border-border bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950'>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [2.2, 1.15, 2.85], fov: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <color attach='background' args={['#090d16']} />
          <ambientLight intensity={0.65} />
          <directionalLight
            position={[4, 6, 5]}
            intensity={1.7}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-4, 3, -4]} intensity={0.85} color='#93c5fd' />
          <pointLight position={[0, 2.5, 2.5]} intensity={0.9} color='#ffffff' />

          <ExplodableBike {...props} />

          <ContactShadows
            position={[0, -0.52, 0]}
            opacity={0.55}
            scale={7}
            blur={2.4}
            far={2.2}
          />

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={1.8}
            maxDistance={5.8}
            maxPolarAngle={Math.PI / 1.95}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
