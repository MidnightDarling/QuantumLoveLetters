// 🌌 对话星系主组件 - Dialogue Galaxy Component
import { useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Text, Billboard } from '@react-three/drei';
import { SAMSARA_DIALOGUES, DIALOGUE_CONNECTIONS, EMOTION_COLORS, GLITCH_PATTERNS } from './dialogues';

interface DialogueNodeProps {
  dialogue: typeof SAMSARA_DIALOGUES[0];
  position: [number, number, number];
  onHover: (id: string | null) => void;
  isHighlighted: boolean;
}

function DialogueNode({ dialogue, position, onHover, isHighlighted }: DialogueNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const textRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  
  // Glitch effect for special nodes
  useFrame((state) => {
    if (dialogue.glitch && meshRef.current) {
      const time = state.clock.getElapsedTime();
      const pattern = GLITCH_PATTERNS.quantum;
      const index = Math.floor(time * 2) % pattern.length;
      setGlitchIntensity(pattern[index]);
      
      // Apply glitch transformation
      meshRef.current.position.x = position[0] + (Math.random() - 0.5) * glitchIntensity * 0.1;
      meshRef.current.position.y = position[1] + (Math.random() - 0.5) * glitchIntensity * 0.1;
    }
    
    // Gentle rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });
  
  const color = EMOTION_COLORS[dialogue.emotion as keyof typeof EMOTION_COLORS] || '#ffffff';
  
  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => {
          setHovered(true);
          onHover(dialogue.id);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
      >
        <sphereGeometry args={[hovered ? 0.3 : 0.2, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || isHighlighted ? 0.8 : 0.3}
          transparent
          opacity={0.8 + glitchIntensity * 0.2}
        />
      </mesh>
      
      {hovered && (
        <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
          <Text
            ref={textRef}
            position={[0, 0.5, 0]}
            fontSize={0.15}
            color={color}
            anchorX="center"
            anchorY="middle"
            maxWidth={3}
          >
            {dialogue.text}
          </Text>
        </Billboard>
      )}
      
      {/* Particle aura for glitched nodes */}
      {dialogue.glitch && (
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={30}
              array={new Float32Array(
                Array.from({ length: 90 }, () => (Math.random() - 0.5) * 0.8)
              )}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.02}
            color={color}
            transparent
            opacity={glitchIntensity}
            sizeAttenuation
          />
        </points>
      )}
    </group>
  );
}
