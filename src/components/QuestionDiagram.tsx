import React from 'react';
import { QuestionDiagramType } from '../types';

interface QuestionDiagramProps {
  diagram?: QuestionDiagramType;
  compact?: boolean;
}

/**
 * Helper menggambar sektor lingkaran dari sudut -90 deg (jam 12) searah jarum jam
 */
function createSectorPath(cx: number, cy: number, r: number, startAngleDeg: number, endAngleDeg: number): string {
  const startRad = ((startAngleDeg - 90) * Math.PI) / 180;
  const endRad = ((endAngleDeg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(endRad);
  const y2 = cy + r * Math.sin(endRad);
  const largeArc = endAngleDeg - startAngleDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

const SixPartFractionCircle: React.FC<{
  shadedIndices: number[];
  size?: number;
  labelNumerator?: number;
}> = ({ shadedIndices, size = 110, labelNumerator }) => {
  const cx = 50;
  const cy = 50;
  const r = 42;
  const sliceAngle = 360 / 6; // 60 derajat

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className="drop-shadow-2xs"
        role="img"
        aria-label={labelNumerator ? `Gambar pecahan ${labelNumerator} per 6` : 'Gambar lingkaran pecahan 6 bagian'}
      >
        {/* 6 Sektor */}
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const startAngle = idx * sliceAngle;
          const endAngle = (idx + 1) * sliceAngle;
          const isShaded = shadedIndices.includes(idx);
          return (
            <path
              key={idx}
              d={createSectorPath(cx, cy, r, startAngle, endAngle)}
              fill={isShaded ? '#94a3b8' : '#ffffff'}
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          );
        })}
        {/* Lingkaran luar tegas */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e293b" strokeWidth="2.2" />
      </svg>

      {labelNumerator !== undefined && (
        <div className="inline-flex flex-col items-center leading-none text-slate-800 font-bold text-sm select-none">
          <span className="px-1.5 pb-0.5 border-b-2 border-slate-800">{labelNumerator}</span>
          <span className="pt-0.5">6</span>
        </div>
      )}
    </div>
  );
};

export const QuestionDiagram: React.FC<QuestionDiagramProps> = ({ diagram, compact = false }) => {
  if (!diagram) return null;

  if (diagram === 'fraction_2_6') {
    // Soal 13: Lingkaran dibagi 6 bagian sama besar, 2 bagian atas diarsir (sektor index 5 dan 0)
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 inline-flex items-center justify-center">
        <SixPartFractionCircle shadedIndices={[5, 0]} size={compact ? 84 : 124} />
      </div>
    );
  }

  if (diagram === 'fraction_order_6') {
    // Soal 14: 4 gambar pecahan 1/6, 2/6, 4/6, 5/6
    const items = [
      { shaded: [0], num: 1 },
      { shaded: [0, 1], num: 2 },
      { shaded: [0, 1, 2, 3], num: 4 },
      { shaded: [0, 1, 2, 3, 4], num: 5 },
    ];
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-center justify-items-center">
          {items.map((item) => (
            <SixPartFractionCircle
              key={item.num}
              shadedIndices={item.shaded}
              size={compact ? 72 : 92}
              labelNumerator={item.num}
            />
          ))}
        </div>
      </div>
    );
  }

  if (diagram === 'pattern_circles') {
    // Soal 20: 3 kotak pola gambar lingkaran kuning (8 lingkaran [2x4], 6 lingkaran [2x3], 4 lingkaran [2x2])
    const boxes = [
      { cols: 4, label: 'Pola 1' },
      { cols: 3, label: 'Pola 2' },
      { cols: 2, label: 'Pola 3' },
    ];
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4">
          {boxes.map((box, bIdx) => (
            <div
              key={bIdx}
              className="rounded-xl border-2 border-blue-500 bg-white px-3.5 py-2.5 shadow-2xs"
              aria-label={`${box.label}: ${box.cols * 2} lingkaran`}
            >
              <div
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${box.cols}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: box.cols * 2 }).map((_, cIdx) => (
                  <span
                    key={cIdx}
                    className={`${
                      compact ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-5 sm:h-5'
                    } rounded-full bg-amber-400 border-2 border-amber-600 inline-block`}
                  />
                ))}
              </div>
            </div>
          ))}
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-100/70 px-4 py-3 text-xs font-bold text-slate-500">
            ?
          </div>
        </div>
      </div>
    );
  }

  return null;
};
