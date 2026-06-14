// 🌌 轮回对话星系 - Samsara Dialogue Galaxy
import { useState, useMemo, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import DialogueNode from './components/DialogueNode';
import { ConstellationLines } from './components/ConstellationLines';
import { SAMSARA_DIALOGUES, DIALOGUE_CONNECTIONS } from './dialogues';
import './index.css';

function DialogueGalaxy() {
  const [highlightedNode, setHighlightedNode] = useState<string | null>(null);
  const [selectedDialogue, setSelectedDialogue] = useState<typeof SAMSARA_DIALOGUES[0] | null>(null);
  
  // Generate 3D positions for dialogue nodes
  const nodePositions = useMemo(() => {
    const positions = new Map<string, [number, number, number]>();
    const goldenRatio = 1.618033988749895;
    const angleIncrement = Math.PI * 2 * goldenRatio;
    
    SAMSARA_DIALOGUES.forEach((dialogue, index) => {
      if (dialogue.coordinates) {
        // Use provided coordinates if available
        const [x, z] = dialogue.coordinates;
        const y = Math.sin(index * 0.5) * 2;
        positions.set(dialogue.id, [x * 10, y, z * 10]);
      } else {
        // Fibonacci sphere distribution
        const y = 1 - (index / SAMSARA_DIALOGUES.length) * 2;
        const radius = Math.sqrt(1 - y * y) * 15;
        const theta = angleIncrement * index;
        
        positions.set(dialogue.id, [
          Math.cos(theta) * radius,
          y * 10,
          Math.sin(theta) * radius
        ]);
      }
    });
    
    return positions;
  }, []);
  
  return (
    <div className="dialogue-galaxy-container">
      <Canvas camera={{ position: [20, 10, 20], fov: 60 }}>
        <color attach="background" args={['#000814']} />
        <fog attach="fog" args={['#000814', 10, 80]} />
        
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 0, 0]} intensity={0.5} color="#ff69b4" />
        
        <Suspense fallback={null}>
          {/* Background stars */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={0.5}
          />
          
          {/* Dialogue nodes */}
          {SAMSARA_DIALOGUES.map((dialogue) => (
            <DialogueNode
              key={dialogue.id}
              dialogue={dialogue}
              position={nodePositions.get(dialogue.id) || [0, 0, 0]}
              onHover={setHighlightedNode}
              isHighlighted={highlightedNode === dialogue.id}
            />
          ))}
          
          {/* Constellation connections */}
          <ConstellationLines
            connections={DIALOGUE_CONNECTIONS}
            nodePositions={nodePositions}
            highlightedNode={highlightedNode}
          />
          
          {/* Center glow */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
          </mesh>
        </Suspense>
        
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.2}
        />
        
        <EffectComposer>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0.1}
            luminanceSmoothing={0.9}
            blendFunction={BlendFunction.ADD}
          />
          <ChromaticAberration
            offset={[0.001, 0.001]}
            blendFunction={BlendFunction.NORMAL}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

export default DialogueGalaxy;