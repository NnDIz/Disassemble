import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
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

function Part({ part, amount }: { part: ModelComponent; amount: number }) {
  const selectedId = useExplorerStore((s) => s.selectedId);
  const setSelected = useExplorerStore((s) => s.setSelected);
  const xray = useExplorerStore((s) => s.xray);
  const isolateSelected = useExplorerStore((s) => s.isolateSelected);
  const selected = selectedId === part.id;
  const position = useMemo(
    () => part.position.map((v, i) => v + part.explode[i] * amount) as [number, number, number],
    [part, amount],
  );

  return (
    <mesh
      position={position}
      visible={!isolateSelected || selected}
      onClick={(event) => {
        event.stopPropagation();
        setSelected(part.id);
      }}
      castShadow
      receiveShadow
    >
      <boxGeometry args={part.size} />
      <meshStandardMaterial
        color={selected ? '#d9c8ff' : part.color}
        metalness={part.kind === 'contact' || part.kind === 'package' ? 0.72 : 0.32}
        roughness={0.3}
        transparent={xray}
        opacity={xray ? 0.3 : 1}
        depthWrite={!xray}
        emissive={selected ? new THREE.Color('#7544ff') : new THREE.Color('#000000')}
        emissiveIntensity={selected ? 0.45 : 0}
      />
      {selected && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(...part.size.map((v) => v * 1.015) as [number, number, number])]} />
          <lineBasicMaterial color="#c9aaff" />
        </lineSegments>
      )}
    </mesh>
  );
}

export function ModelViewer({ components }: { components: ModelComponent[] }) {
  const explode = useExplorerStore((s) => s.explode);
  const xray = useExplorerStore((s) => s.xray);
  const autoRotate = useExplorerStore((s) => s.autoRotate);
  const setSelected = useExplorerStore((s) => s.setSelected);

  return (
    <div className="viewer-canvas">
      <Canvas camera={{ position: INITIAL_CAMERA, fov: 38 }} shadows dpr={[1, 1.7]}>
        <color attach="background" args={['#0b0914']} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 7, 5]} intensity={2.2} castShadow />
        <pointLight position={[-4, 1, -3]} intensity={28} color="#8255ff" />
        <group>
          {components.map((part) => <Part key={part.id} part={part} amount={explode} />)}
        </group>
        <ContactShadows position={[0, -1.1, 0]} opacity={0.32} scale={8} blur={2.5} far={4} />
        <Environment preset="city" />
        <CameraReset />
        <OrbitControls
          makeDefault
          enableDamping
          minDistance={3}
          maxDistance={11}
          autoRotate={autoRotate}
          autoRotateSpeed={1.2}
        />
        <mesh
          visible={false}
          onPointerMissed={() => setSelected('')}
        >
          <sphereGeometry args={[100, 8, 8]} />
          <meshBasicMaterial />
        </mesh>
      </Canvas>
      <div className="viewer-hint"><span className="hint-dot" /> Перетаскивай · Колесо мыши — масштаб · Нажми на деталь</div>
      <div className="viewer-axis">3D / {xray ? 'X-RAY VIEW' : 'PROCEDURAL MODEL'}</div>
    </div>
  );
}
