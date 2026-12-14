import React from 'react';
import {Composition} from 'remotion';
import {S1} from './scenes/s1';
import {S2} from './scenes/s2';
import {S3} from './scenes/s3';

// 3D-вставки для ролика 15 «Визовая история»: 1080×1920, 30 к/с, длительность = длительность фразы
export const Root: React.FC = () => (
  <>
    <Composition id="s1" component={S1} durationInFrames={137} fps={30} width={1080} height={1920} />
    <Composition id="s2" component={S2} durationInFrames={160} fps={30} width={1080} height={1920} />
    <Composition id="s3" component={S3} durationInFrames={140} fps={30} width={1080} height={1920} />
  </>
);
