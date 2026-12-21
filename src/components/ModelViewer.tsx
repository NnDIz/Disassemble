import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { ModelComponent } from '../types/model';
import { useExplorerStore } from '../store/useExplorerStore';

const INITIAL_CAMERA: [number, number, number] = [4.5, 3.4, 5.2];

function CameraReset() {
  const { camera } = useThree();
  const cameraResetKey = useExplorerStore((s) => s.cameraResetKey);
  useEffect(() => {
    camera.position.set(...INITIAL_CAMERA);
    camera.lookAt(0, 0, 0);
  }, [camera, cameraResetKey]);
  return null;
}

function DetailedGeometry({ part, selected }: { part: ModelComponent; selected: boolean }) {
  const s = part.size;
  const xray = useExplorerStore((state) => state.xray);
  const color = selected ? '#e2d5ff' : part.color;
  const shape = part.shape ?? 'box';

  if (shape === 'cylinder') {
    return <mesh castShadow receiveShadow><cylinderGeometry args={[s[0] / 2, s[0] / 2, s[1], 48]} /><meshStandardMaterial color={color} metalness={0.72} roughness={0.24} transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>;
  }
  if (shape === 'ring') {
    return <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow><torusGeometry args={[s[0] / 2 - s[1] / 2, s[1] / 2, 16, 64]} /><meshStandardMaterial color={color} metalness={0.82} roughness={0.2}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>;
  }
  if (shape === 'gear') {
    const teeth = s[0] > 0.65 ? 16 : 12;
    return <group>
      <mesh castShadow receiveShadow><cylinderGeometry args={[s[0] * 0.34, s[0] * 0.34, s[1], 48]} /><meshStandardMaterial color={color} metalness={0.85} roughness={0.24}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>
      {Array.from({ length: teeth }, (_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * s[0] * 0.43, 0, Math.sin(a) * s[0] * 0.43]} rotation={[0, -a, 0]} castShadow><boxGeometry args={[s[0] * 0.16, s[1] * 0.92, s[0] * 0.13]} /><meshStandardMaterial color={color} metalness={0.88} roughness={0.22}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>;
      })}
      <mesh><cylinderGeometry args={[s[0] * 0.1, s[0] * 0.1, s[1] * 1.15, 24]} /><meshStandardMaterial color="#57452c" metalness={0.8}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>
    </group>;
  }
  if (shape === 'markers') {
    return <group>{Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const r = s[0] * 0.43;
      const major = i % 3 === 0;
      return <mesh key={i} position={[Math.sin(a) * r, 0, -Math.cos(a) * r]} rotation={[0, a, 0]} castShadow><boxGeometry args={[major ? 0.09 : 0.045, s[1], major ? 0.15 : 0.09]} /><meshStandardMaterial color={color} metalness={0.55} roughness={0.28} emissive={color} emissiveIntensity={0.12}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>;
    })}</group>;
  }
  if (shape.startsWith('hand-')) {
    const length = s[2];
    const width = s[0];
    return <group>
      <mesh position={[0, 0, -length * 0.25]} castShadow><RoundedBox args={[width, s[1], length * 0.72]} radius={Math.min(width * 0.35, 0.025)} smoothness={3}><meshStandardMaterial color={color} metalness={0.82} roughness={0.2}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></RoundedBox></mesh>
      <mesh position={[0, 0, length * 0.23]}><sphereGeometry args={[width * 0.7, 16, 12]} /><meshStandardMaterial color={color} metalness={0.85}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>
    </group>;
  }
  if (shape === 'crown') {
    return <group rotation={[0, 0, Math.PI / 2]}><mesh castShadow><cylinderGeometry args={[s[0] / 2, s[0] / 2, s[1], 32]} /><meshStandardMaterial color={color} metalness={0.9} roughness={0.2}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>{Array.from({ length: 10 }, (_, i) => <mesh key={i} rotation={[0, 0, (i / 10) * Math.PI * 2]}><torusGeometry args={[s[0] * 0.47, 0.012, 6, 24]} /><meshStandardMaterial color="#dce2eb" metalness={0.9}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>)}</group>;
  }
  if (shape === 'screws') {
    return <group>{[[-0.72, -0.62], [0.72, -0.62], [-0.72, 0.62], [0.72, 0.62]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><mesh castShadow><cylinderGeometry args={[s[0] / 2, s[0] / 2, s[1], 20]} /><meshStandardMaterial color={color} metalness={0.92} roughness={0.2}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh><mesh rotation={[Math.PI / 2, 0, 0]}><boxGeometry args={[s[0] * 0.55, s[1] * 0.18, 0.008]} /><meshStandardMaterial color="#343b49"  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh></group>)}</group>;
  }
  if (shape === 'lens') {
    return <group><mesh castShadow><cylinderGeometry args={[s[0] / 2, s[0] / 2, s[1], 40]} /><meshStandardMaterial color="#293b55" metalness={0.85} roughness={0.16}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh><mesh position={[0, s[1] * 0.52, 0]}><cylinderGeometry args={[s[0] * 0.36, s[0] * 0.36, s[1] * 0.12, 40]} /><meshStandardMaterial color="#8fc7e8" metalness={0.45} roughness={0.12}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh><mesh position={[0, s[1] * 0.6, 0]}><circleGeometry args={[s[0] * 0.19, 32]} /><meshBasicMaterial color="#101b32"  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh></group>;
  }
  return <RoundedBox args={s} radius={Math.max(0.004, Math.min(...s) * 0.12)} smoothness={4} castShadow receiveShadow><meshStandardMaterial color={color} metalness={part.kind === 'contact' || part.kind === 'package' ? 0.76 : 0.38} roughness={0.28}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></RoundedBox>;
}

function Part({ part, amount }: { part: ModelComponent; amount: number }) {
  const selectedId = useExplorerStore((s) => s.selectedId);
  const setSelected = useExplorerStore((s) => s.setSelected);
  const isolateSelected = useExplorerStore((s) => s.isolateSelected);
  const selected = selectedId === part.id;
  const position = useMemo(() => part.position.map((v, i) => v + part.explode[i] * amount) as [number, number, number], [part, amount]);

  return <group position={position} visible={!isolateSelected || selected} onClick={(event) => { event.stopPropagation(); setSelected(part.id); }}>
    {part.id === 'pins' ? <group>{Array.from({ length: 144 }, (_, index) => {
      const row = Math.floor(index / 12);
      const column = index % 12;
      return <mesh key={index} position={[-0.92 + column * 0.167, -0.018, -0.92 + row * 0.167]} castShadow><boxGeometry args={[0.095, 0.014, 0.095]} /><meshStandardMaterial color="#d8b76a" metalness={0.92} roughness={0.2}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>;
    })}</group> : <DetailedGeometry part={part} selected={selected} />}
    {selected && <mesh><boxGeometry args={part.size.map((v) => v * 1.025) as [number, number, number]} /><meshBasicMaterial color="#c9aaff" wireframe transparent opacity={0.38}  transparent={xray} opacity={xray ? 0.28 : 1} depthWrite={!xray} /></mesh>}
  </group>;
}

export function ModelViewer({ components }: { components: ModelComponent[] }) {
  const explode = useExplorerStore((s) => s.explode);
  const xray = useExplorerStore((s) => s.xray);
  const autoRotate = useExplorerStore((s) => s.autoRotate);
  const setSelected = useExplorerStore((s) => s.setSelected);

  return <div className="viewer-canvas">
    <Canvas camera={{ position: INITIAL_CAMERA, fov: 38 }} shadows dpr={[1, 1.7]} onPointerMissed={() => setSelected('')}>
      <color attach="background" args={['#0b0914']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 7, 5]} intensity={2.1} castShadow />
      <directionalLight position={[-4, 2, -3]} intensity={1.2} color="#9b78ff" />
      <pointLight position={[-4, 1, -3]} intensity={18} color="#8255ff" />
      <group>{components.map((part) => <Part key={part.id} part={part} amount={explode} />)}</group>
      <ContactShadows position={[0, -1.35, 0]} opacity={0.3} scale={8} blur={2.5} far={4} />
      <Environment preset="studio" />
      <CameraReset />
      <OrbitControls makeDefault enableDamping minDistance={2.5} maxDistance={11} autoRotate={autoRotate} autoRotateSpeed={1.2} />
    </Canvas>
    <div className="viewer-hint"><span className="hint-dot" /> Перетаскивай · Колесо мыши — масштаб · Нажми на деталь</div>
    <div className="viewer-axis">3D / {xray ? 'X-RAY VIEW' : 'PROCEDURAL MODEL'}</div>
  </div>;
}
