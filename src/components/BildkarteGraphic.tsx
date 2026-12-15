import React, { useId, useState } from 'react';
import {
  BILDKARTE_INK_FRAME_PATH,
  getBildkarteImagePath,
  getBildkarteShapes,
  parseBildkarteLabel,
} from '../data/bildkarteArtwork';

interface BildkarteGraphicProps {
  label: string;
  setNumber?: number;
  cardIndex?: number;
  className?: string;
}

export const BildkarteGraphic: React.FC<BildkarteGraphicProps> = ({
  label,
  setNumber,
  cardIndex,
  className = 'h-24 w-24 mx-auto',
}) => {
  const clipId = useId();
  const [imgFailed, setImgFailed] = useState(false);

  const { title } = parseBildkarteLabel(label);
  const authenticImagePath = getBildkarteImagePath(label, setNumber, cardIndex);

  if (authenticImagePath && !imgFailed) {
    return (
      <img
        src={authenticImagePath}
        alt={title}
        className={`${className} object-contain select-none`}
        loading="lazy"
        draggable={false}
        onError={() => setImgFailed(true)}
      />
    );
  }

  const shapes = getBildkarteShapes(label);

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={BILDKARTE_INK_FRAME_PATH} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x={8} y={8} width={104} height={68} fill="#f7f8f9" />
        <rect x={8} y={76} width={104} height={36} fill="#9ea4ac" />
        <line x1={8} y1={76} x2={112} y2={76} stroke="#262b33" strokeWidth={1.6} />
        {shapes.map((sh, idx) => {
          switch (sh.type) {
            case 'rect':
              return (
                <rect
                  key={idx}
                  x={sh.x}
                  y={sh.y}
                  width={sh.w}
                  height={sh.h}
                  rx={sh.rx}
                  fill={sh.fill || 'none'}
                  stroke={sh.stroke || 'none'}
                  strokeWidth={sh.sw || 1.5}
                />
              );
            case 'circle':
              return (
                <circle
                  key={idx}
                  cx={sh.cx}
                  cy={sh.cy}
                  r={sh.r}
                  fill={sh.fill || 'none'}
                  stroke={sh.stroke || 'none'}
                  strokeWidth={sh.sw || 1.5}
                />
              );
            case 'ellipse':
              return (
                <ellipse
                  key={idx}
                  cx={sh.cx}
                  cy={sh.cy}
                  rx={sh.rx}
                  ry={sh.ry}
                  fill={sh.fill || 'none'}
                  stroke={sh.stroke || 'none'}
                  strokeWidth={sh.sw || 1.5}
                />
              );
            case 'line':
              return (
                <line
                  key={idx}
                  x1={sh.x1}
                  y1={sh.y1}
                  x2={sh.x2}
                  y2={sh.y2}
                  stroke={sh.stroke || '#181c22'}
                  strokeWidth={sh.sw || 1.8}
                  strokeLinecap="round"
                />
              );
            case 'poly': {
              const pts = sh.pts.map((p) => `${p[0]},${p[1]}`).join(' ');
              return sh.close ? (
                <polygon
                  key={idx}
                  points={pts}
                  fill={sh.fill || 'none'}
                  stroke={sh.stroke || 'none'}
                  strokeWidth={sh.sw || 1.5}
                  strokeLinejoin="round"
                />
              ) : (
                <polyline
                  key={idx}
                  points={pts}
                  fill="none"
                  stroke={sh.stroke || '#181c22'}
                  strokeWidth={sh.sw || 1.5}
                  strokeLinejoin="round"
                />
              );
            }
            case 'path':
              return (
                <path
                  key={idx}
                  d={sh.d}
                  fill={sh.fill || 'none'}
                  stroke={sh.stroke || 'none'}
                  strokeWidth={sh.sw || 1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            case 'text':
              return (
                <text
                  key={idx}
                  x={sh.x}
                  y={sh.y}
                  fontFamily="Arial, Helvetica, sans-serif"
                  fontSize={sh.size || 9}
                  fontWeight={sh.bold ? 'bold' : 'normal'}
                  fill={sh.color || '#181c22'}
                  textAnchor={sh.align === 'center' ? 'middle' : 'start'}
                >
                  {sh.text}
                </text>
              );
          }
        })}
      </g>
      <path
        d={BILDKARTE_INK_FRAME_PATH}
        fill="none"
        stroke="#23272e"
        strokeWidth={5.2}
        strokeLinejoin="round"
      />
    </svg>
  );
};
