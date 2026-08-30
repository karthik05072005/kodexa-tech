import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, OrbitControls, Line } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function ConnectionArc({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const ref = useRef<THREE.Line>(null);
  
  const points = useMemo(() => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);
    const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5);
    const distance = startVec.distanceTo(endVec);
    const controlPoint = midPoint.add(new THREE.Vector3(0, distance * 0.3, 0));
    
    const curve = new THREE.QuadraticBezierCurve3(startVec, controlPoint, endVec);
    return curve.getPoints(50);
  }, [start, end]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = Math.sin(clock.getElapsedTime() * 1.5) * 0.2 + 0.3;
    }
  });

  return (
    <Line ref={ref} points={points} color="#888888" lineWidth={1} transparent opacity={0.5} />
  );
}

function WireframeGlobe() {
  const lines = useMemo(() => {
    const lineData = [];
    const radius = 2.01;
    
    // Latitude lines
    for (let lat = -60; lat <= 60; lat += 30) {
      const points = [];
      for (let lon = 0; lon <= 360; lon += 10) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = lon * (Math.PI / 180);
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);
        points.push([x, y, z]);
      }
      lineData.push(points);
    }
    
    // Longitude lines
    for (let lon = 0; lon < 360; lon += 30) {
      const points = [];
      for (let lat = -90; lat <= 90; lat += 10) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = lon * (Math.PI / 180);
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);
        points.push([x, y, z]);
      }
      lineData.push(points);
    }
    
    return lineData;
  }, []);

  return (
    <>
      {lines.map((points, index) => (
        <Line key={index} points={points} color="#666666" lineWidth={0.5} transparent opacity={0.3} />
      ))}
    </>
  );
}

function DotGlobe() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = [];
    const radius = 2;
    
    // Create more dense points for landmasses
    for (let i = 0; i < 8000; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      
      // Add some clustering for landmass effect
      const noise = Math.sin(phi * 3) * Math.cos(theta * 3);
      const density = noise > 0.2 ? 1 : 0.3; // Higher density in certain areas
      
      if (Math.random() < density) {
        pos.push(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        );
      }
    }
    return new Float32Array(pos);
  }, []);

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        color="#ffffff"
        size={0.008}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.7}
      />
    </Points>
  );
}

function BengaluruMarker() {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = Math.sin(clock.getElapsedTime() * 2) * 0.3 + 0.7;
    }
  });

  return (
    <mesh ref={ref} position={[0.6, -0.8, 1.6]}>
      <sphereGeometry args={[0.03, 16, 16]} />
      <meshBasicMaterial color="#00ff88" transparent opacity={0.8} />
    </mesh>
  );
}

export default function Globe() {
  const connectionPoints: [number, number, number][] = [
    [1.2, 0.5, 1.0],   // Europe
    [-1.0, 0.3, 1.2],  // East Asia
    [0.8, -1.2, 0.8],  // Australia
    [-0.5, 0.8, -1.0], // North America
  ];

  return (
    <div className="globe-wrapper">
      <Canvas 
        camera={{ position: [0, 0, 5] }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <WireframeGlobe />
        <DotGlobe />
        <BengaluruMarker />
        
        {/* Connection arcs from India to other continents */}
        {connectionPoints.map((point, index) => (
          <ConnectionArc 
            key={index}
            start={[0.6, -0.8, 1.6]} 
            end={point} 
          />
        ))}
        
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.2}
          enablePan={false}
          enableRotate={false}
        />
      </Canvas>
    </div>
  );
}
