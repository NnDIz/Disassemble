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
    <group
      position={position}
      visible={!isolateSelected || selected}
      onClick={(event) => {
        event.stopPropagation();
        setSelected(part.id);
      }}
    >
      {part.id === 'pins' ? (
        <group>
          {Array.from({ length: 144 }, (_, index) => {
            const row = Math.floor(index / 12);
            const column = index % 12;
            return (
              <mesh key={index} position={[-0.92 + column * 0.167, -0.018, -0.92 + row * 0.167]} castShadow>
                <boxGeometry args={[0.095, 0.014, 0.095]} />
                <meshStandardMaterial color="#d8b76a" metalness={0.92} roughness={0.2} />
              </mesh>
            );
          })}
        </group>
      ) : (
        <RoundedBox
          args={part.size}
          radius={Math.max(0.004, Math.min(...part.size) * 0.12)}
          smoothness={3}
          castShadow
          receiveShadow
        >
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
        </RoundedBox>
      )}
      {selected && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(...part.size.map((v) => v * 1.015) as [number, number, number])]} />
          <lineBasicMaterial color="#c9aaff" />
        </lineSegments>
      )}
    </group>
  );
}

export function ModelViewer({ components }: { components: ModelComponent[] }) {
  const explode = useExplorerStore((s) => s.explode);
  const xray = useExplorerStore((s) => s.xray);
  const autoRotate = useExplorerStore((s) => s.autoRotate);
  const setSelected = useExplorerStore((s) => s.setSelected);

  return (
    <div className="viewer-canvas">
      <Canvas camera={{ position: INITIAL_CAMERA, fov: 38 }} shadows dpr={[1, 1.7]} onPointerMissed={() => setSelected("")}>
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
      </Canvas>
      <div className="viewer-hint"><span className="hint-dot" /> Перетаскивай · Колесо мыши — масштаб · Нажми на деталь</div>
      <div className="viewer-axis">3D / {xray ? 'X-RAY VIEW' : 'PROCEDURAL MODEL'}</div>
    </div>
  );
}
