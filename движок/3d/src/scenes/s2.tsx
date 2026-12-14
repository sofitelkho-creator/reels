import React from 'react';
import {interpolate} from 'remotion';
import {RoundedBox, Text} from '@react-three/drei';
import {Stage, Line, useSpr, useSec, Y, FONT} from './common';

// «консул увидит: нормальный человек… доверие растёт»: штампы ложатся в паспорт, шкала доверия растёт
const Stamp: React.FC<{t: number; x: number; y: number; color: string; label: string; rot: number}> = ({t, x, y, color, label, rot}) => {
  const k = useSpr(t, 9);
  return (
    <group position={[x, y, 0.06 + (1 - k) * 2.5]} rotation={[0, 0, rot]} scale={0.6 + 0.4 * k}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.04, 48]} /><meshStandardMaterial color={color} transparent opacity={0.9 * k} /></mesh>
      <Text font={FONT} fontSize={0.12} color="#fff" position={[0, 0, 0.03]} anchorX="center" fillOpacity={k}>{label}</Text>
    </group>
  );
};

export const S2: React.FC = () => {
  const s = useSec();
  const open = useSpr(0.0, 16);
  const meter = interpolate(s, [2.3, 4.7], [0.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Stage cam={[0.2 + s * 0.06, 0.6, 15 - s * 0.25]}>
      <Line t={0.0} y={3.9} text="КОНСУЛ" />
      <Line t={0.0} y={3.35} text="ВИДИТ" />
      <Line t={4.6} y={2.7} text="ДОВЕРИЕ РАСТЁТ" color={Y} size={0.4} />
      {/* раскрытый паспорт */}
      <group position={[-0.55, -0.5, 0]} rotation={[-0.35, 0.25, 0]} scale={0.85}>
        <RoundedBox args={[1.6, 2.2, 0.05]} radius={0.03} position={[-0.82, 0, 0]} rotation={[0, (1 - open) * -1.4, 0]}>
          <meshStandardMaterial color="#f3ecdc" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[1.6, 2.2, 0.05]} radius={0.03} position={[0.82, 0, 0]}>
          <meshStandardMaterial color="#f3ecdc" roughness={0.9} />
        </RoundedBox>
        <Stamp t={0.45} x={-1.0} y={0.45} color="#2c5aa0" label="SCHENGEN" rot={0.25} />
        <Stamp t={1.25} x={0.75} y={0.5} color="#2f7d4f" label="ENTRY" rot={-0.3} />
        <Stamp t={2.05} x={0.85} y={-0.55} color="#b8323a" label="EXIT" rot={0.15} />
      </group>
      {/* шкала доверия */}
      <group position={[1.85, -1.75, 0]} scale={0.85}>
        <RoundedBox args={[0.55, 3.2, 0.3]} radius={0.12} position={[0, 1.6, 0]}><meshStandardMaterial color="#2b2b33" /></RoundedBox>
        <RoundedBox args={[0.42, 3.0 * meter, 0.34]} radius={0.1} position={[0, 0.1 + 1.5 * meter, 0.02]}>
          <meshStandardMaterial color={Y} emissive={Y} emissiveIntensity={0.35 * meter} />
        </RoundedBox>
        <Text font={FONT} fontSize={0.2} color="#fff" position={[0, -0.25, 0.2]} anchorX="center">{Math.round(meter * 100)}%</Text>
      </group>
    </Stage>
  );
};
