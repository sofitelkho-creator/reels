import React from 'react';
import {useCurrentFrame} from 'remotion';
import {RoundedBox, Text} from '@react-three/drei';
import {Stage, Line, useSpr, useSec, Y, FONT} from './common';

// «визовая история — это как кредитная история для банка»: банковская карта = паспорт
export const S1: React.FC = () => {
  const s = useSec();
  const card = useSpr(0.1), pass = useSpr(0.5), eq = useSpr(3.4, 10);
  const sway = Math.sin(s * 1.3) * 0.12;
  return (
    <Stage cam={[0, 0.3, 15 - s * 0.35]}>
      <Line t={0.0} y={3.9} text="ВИЗОВАЯ" />
      <Line t={0.0} y={3.35} text="ИСТОРИЯ" />
      <Line t={3.4} y={2.7} text="= КРЕДИТНАЯ" color={Y} />
      {/* карта банка */}
      <group position={[-1.45 - (1 - card) * 4, -0.6, 0]} scale={0.8} rotation={[0.15, 0.45 + sway, -0.08]}>
        <RoundedBox args={[2.6, 1.65, 0.08]} radius={0.12} smoothness={6}>
          <meshStandardMaterial color="#1b1b22" metalness={0.6} roughness={0.3} />
        </RoundedBox>
        <mesh position={[-0.75, 0.15, 0.05]}><boxGeometry args={[0.45, 0.35, 0.02]} /><meshStandardMaterial color={Y} metalness={0.8} roughness={0.25} /></mesh>
        <Text font={FONT} fontSize={0.16} color="#ddd" position={[0.1, -0.45, 0.06]} anchorX="center">**** 2026</Text>
        <Text font={FONT} fontSize={0.18} color={Y} position={[0.55, 0.55, 0.06]} anchorX="center">БАНК</Text>
      </group>
      {/* паспорт */}
      <group position={[1.5 + (1 - pass) * 4, -0.6, 0]} scale={0.85} rotation={[0.15, -0.45 - sway, 0.08]}>
        <RoundedBox args={[1.75, 2.45, 0.22]} radius={0.06} smoothness={6}>
          <meshStandardMaterial color="#5a1420" roughness={0.6} />
        </RoundedBox>
        <mesh position={[0, 0.25, 0.12]}><circleGeometry args={[0.36, 48]} /><meshStandardMaterial color="#c9a54a" metalness={0.7} roughness={0.3} /></mesh>
        <Text font={FONT} fontSize={0.15} color="#c9a54a" position={[0, -0.6, 0.12]} anchorX="center">ПАСПОРТ</Text>
      </group>
      {/* знак «=» */}
      <group position={[0.02, -0.6, 0.6]} scale={eq * 0.8}>
        <mesh position={[0, 0.16, 0]}><boxGeometry args={[0.7, 0.16, 0.16]} /><meshStandardMaterial color={Y} emissive={Y} emissiveIntensity={0.25} /></mesh>
        <mesh position={[0, -0.16, 0]}><boxGeometry args={[0.7, 0.16, 0.16]} /><meshStandardMaterial color={Y} emissive={Y} emissiveIntensity={0.25} /></mesh>
      </group>
    </Stage>
  );
};
