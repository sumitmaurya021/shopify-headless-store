import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

function GlowingShape({ position, color, speed, size, Geometry, args }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <Geometry args={args} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.85}
          distort={0.4}
          speed={2}
          roughness={0.05}
          metalness={0.3}
          envMapIntensity={2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={3} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={2} color="#8b5cf6" />
      <pointLight position={[10, -10, 10]} intensity={2} color="#ec4899" />

      {/* Brighter, more visible shapes */}
      <GlowingShape 
        Geometry={'icosahedronGeometry'} 
        args={[1.5, 1]} 
        position={[-3.5, 1.5, -1]} 
        color="#818cf8" 
        speed={0.8} 
      />
      <GlowingShape 
        Geometry={'torusGeometry'} 
        args={[1.2, 0.4, 16, 32]} 
        position={[4, -0.5, -2]} 
        color="#c084fc" 
        speed={0.6} 
      />
      <GlowingShape 
        Geometry={'octahedronGeometry'} 
        args={[1, 0]} 
        position={[1.5, 3, -3]} 
        color="#f472b6" 
        speed={0.5} 
      />
      <GlowingShape 
        Geometry={'icosahedronGeometry'} 
        args={[0.8, 1]} 
        position={[-2.5, -2.5, -4]} 
        color="#60a5fa" 
        speed={0.7} 
      />
      <GlowingShape 
        Geometry={'torusGeometry'} 
        args={[0.9, 0.3, 16, 32]} 
        position={[4.5, 2.5, -4]} 
        color="#a78bfa" 
        speed={0.4} 
      />
    </>
  );
}

function FloatingShapes({ style, className }) {
  return (
    <div className={className} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

export default FloatingShapes;
