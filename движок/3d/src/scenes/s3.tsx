import React from 'react';
import {interpolate, staticFile, delayRender, continueRender} from 'remotion';
import * as THREE from 'three';
import {RoundedBox, Text} from '@react-three/drei';
import {Stage, Line, useSpr, useSec, Y, FONT} from './common';

// «набирай постепенно: поездка попроще → шенген → США, Британия, Канада»: лестница из трёх ступеней
const STEPS = [
  {t: 1.05, label: 'ПОЕЗДКА\nПОПРОЩЕ'},
  {t: 1.9, label: 'ШЕНГЕН'},
  {t: 3.3, label: 'США, БРИТАНИЯ,\nКАНАДА'},
];

const Step: React.FC<{i: number; t: number; label: string}> = ({i, t, label}) => {
  const k = useSpr(t, 11);
  const x = -1.5 + i * 1.5, h = 0.9 + i * 0.9;
  return (
    <group position={[x, -2.6 + h / 2 - (1 - k) * 1.5, 0]} scale={[1, Math.max(k, 0.001), 1]} visible={k > 0.02}>
      <RoundedBox args={[1.38, h, 1.5]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color={i === 2 ? Y : '#30303a'} metalness={0.2} roughness={0.45} emissive={i === 2 ? Y : '#000'} emissiveIntensity={i === 2 ? 0.15 : 0} />
      </RoundedBox>
      <mesh position={[0, h / 2 + 0.005, 0]}><boxGeometry args={[1.39, 0.04, 1.51]} /><meshStandardMaterial color={Y} emissive={Y} emissiveIntensity={0.3} /></mesh>
      <Text font={FONT} fontSize={0.62} color={i === 2 ? '#111' : Y} position={[0, 0, 0.82]} anchorX="center" anchorY="middle">{String(i + 1)}</Text>
      <Text font={FONT} fontSize={0.17} maxWidth={1.5} color="#fff" position={[0, h / 2 + (i === 2 ? 1.85 : 0.98), 0]} anchorX="center" anchorY="middle" textAlign="center" fillOpacity={k} outlineWidth={0.012} outlineColor="#000">{label}</Text>
    </group>
  );
};


// флаг США на верхней ступени: ткань из сетки, волна бежит по ней
const Flag: React.FC<{t: number; tex: THREE.Texture | null}> = ({t, tex}) => {
  const k = useSpr(t, 12);
  const s = useSec();
  const geo = React.useMemo(() => new THREE.PlaneGeometry(1.25, 0.7, 24, 8), []);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i); pos.setZ(i, Math.sin(x * 4 - s * 6) * 0.06 * (x + 0.62)); }
  pos.needsUpdate = true;
  if (!tex) return null;
  return (
    <group position={[1.5 + 0.1, -2.6 + 2.7 + 0.05, -0.4]} scale={k} visible={k > 0.02}>
      <mesh position={[-0.62, 0.75, 0]}><cylinderGeometry args={[0.025, 0.025, 1.5, 12]} /><meshStandardMaterial color="#ccc" metalness={0.8} roughness={0.3} /></mesh>
      <mesh geometry={geo} position={[0, 1.15, 0]}><meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.8} /></mesh>
    </group>
  );
};

export const S3: React.FC = () => {
  const s = useSec();
  // текстуру флага грузим снаружи 3D-холста: внутри него эффекты запускаются только после шрифта
  const [tex, setTex] = React.useState<THREE.Texture | null>(null);
  const [h] = React.useState(() => delayRender('флаг'));
  React.useEffect(() => { new THREE.TextureLoader().load(staticFile('flag_us.jpg'), (x) => { x.colorSpace = THREE.SRGBColorSpace; setTex(x); continueRender(h); }, undefined, () => continueRender(h)); }, [h]);
  // паспорт прыгает со ступени на ступень вслед за словами
  const hop = (t: number) => interpolate(s, [t, t + 0.35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // паспорт стоит на ступени 1, прыгает на 2-ю и 3-ю, когда они появляются
  const lvl = hop(2.0) + hop(3.4);
  const jump = Math.sin(Math.PI * (lvl % 1)) * 0.6;
  return (
    <Stage cam={[0.6, 0.2 + s * 0.12, 16 - s * 0.3]}>
      <Line t={0.0} y={3.9} text="НАБИРАЙ" />
      <Line t={0.0} y={3.35} text="ПОСТЕПЕННО" color={Y} />
      {STEPS.map((st, i) => <Step key={i} i={i} t={st.t} label={st.label} />)}
      <Flag t={3.5} tex={tex} />
      <group position={[-1.5 + lvl * 1.5, -2.6 + 0.9 * (Math.floor(lvl) + 1) + (lvl % 1) * 0.9 + 0.42 + jump, 0.3]} rotation={[0.1, 0.4, 0]} visible={s > 1.15}>
        <RoundedBox args={[0.42, 0.6, 0.07]} radius={0.03}><meshStandardMaterial color="#5a1420" /></RoundedBox>
      </group>
    </Stage>
  );
};
