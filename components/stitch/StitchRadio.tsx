'use client';

import { useState } from 'react';

export default function StitchRadio() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        id="radio-toggle"
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface shadow-lg hover:bg-dark-surface-container transition-colors duration-state-change"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true"></span>
        <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">
          radio
        </span>
        <span id="radio-label" data-design-text-token="label-sm" className="font-price text-label-sm">
          {playing ? 'RADIO COLCHÓN • SONANDO' : 'RADIO COLCHÓN • EN VIVO'}
        </span>
        <span
          id="radio-play-icon"
          className="material-symbols-outlined text-title-md text-dark-primary"
          aria-hidden="true"
        >
          {playing ? 'pause' : 'play_arrow'}
        </span>
      </button>
    </div>
  );
}
