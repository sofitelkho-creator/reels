import React from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
// @ts-ignore
import {preloadFont, configureTextBuilder} from 'troika-three-text';
configureTextBuilder({useWorker: false});
import {ThreeCanvas} from '@remotion/three';
import {Text} from '@react-three/drei';

export const Y = '#EAFC00';
export const FONT = staticFile('Unbounded-Black.ttf');

// пружинка от момента t (секунды): 0 → 1
export const useSpr = (t: number, damping = 12) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - t * fps, fps, config: {damping, mass: 0.6}});
};
export const useSec = () => useCurrentFrame() / 30;

// фон и сцена: тёмный градиент, мягкий свет, жёлтый акцентный свет
export const Stage: React.FC<{children: React.ReactNode; cam?: [number, number, number]}> = ({children, cam = [0, 0, 10]}) => {
  const {width, height} = useVideoConfig();
  // шрифт для 3D-текста грузится асинхронно — ждём его, иначе кадр отрендерится пустым
  const [handle] = React.useState(() => delayRender('шрифт'));
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const tm = setTimeout(() => { setReady(true); continueRender(handle); }, 8000);
    preloadFont({font: FONT, characters: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюяABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%=—-,.!?*'}, () => { clearTimeout(tm); setReady(true); continueRender(handle); });
  }, [handle]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 35%, #2a2a33 0%, #0e0e12 70%)'}}>
      {ready && <ThreeCanvas width={width} height={height} camera={{position: cam, fov: 38}}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 8]} intensity={1.6} castShadow />
        <pointLight position={[-4, -2, 5]} intensity={18} color={Y} distance={20} />
        {children}
      </ThreeCanvas>}
    </AbsoluteFill>
  );
};

// подпись-строка: появляется в момент слова (t), из прозрачности и чуть снизу
export const Line: React.FC<{t: number; y: number; text: string; color?: string; size?: number; z?: number}> = ({t, y, text, color = '#fff', size = 0.46, z = 0}) => {
  const k = useSpr(t, 14);
  return (
    <Text font={FONT} fontSize={size} color={color} position={[0, y - (1 - k) * 0.3, z]} anchorX="center" anchorY="middle"
      fillOpacity={k} outlineWidth={size * 0.06} outlineColor="#000" outlineOpacity={0.5 * k} letterSpacing={-0.04} maxWidth={5.2} textAlign="center">
      {text}
    </Text>
  );
};

export const fadeIO = (f: number, total: number) =>
  interpolate(f, [0, 8, total - 8, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
