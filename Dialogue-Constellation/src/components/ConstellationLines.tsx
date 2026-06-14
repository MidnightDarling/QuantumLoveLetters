// 🌌 星座连线组件 - Constellation Lines
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ConstellationLinesProps {
  connections: string[][];
  nodePositions: Map<string, [number, number, number]>;
  highlightedNode: string | null;
}

export function ConstellationLines({ connections, nodePositions, highlightedNode }: ConstellationLinesProps) {
  const linesRef = useRef<THREE.LineSegments>(null!);
  
  const { positions, colors } = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    
    connections.forEach(([from, to]) => {
      const fromPos = nodePositions.get(from);
      const toPos = nodePositions.get(to);
      
      if (fromPos && toPos) {
        // Add line segment
        positions.push(...fromPos, ...toPos);
        
        // Color based on connection to highlighted node
        const isHighlighted = highlightedNode === from || highlightedNode === to;
        const color = new THREE.Color(isHighlighted ? '#ffffff' : '#4169e1');
        colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
      }
    });
    
    return {
      positions: new Float32Array(positions),
      colors: new Float32Array(colors)
    };
  }, [connections, nodePositions, highlightedNode]);
  
  // Pulse effect for connections
  useFrame((state) => {
    if (linesRef.current) {
      const time = state.clock.getElapsedTime();
      const material = linesRef.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.3 + Math.sin(time) * 0.1;
    }
  });
  
  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.3}
        linewidth={1}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}