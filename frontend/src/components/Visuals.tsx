import { useId } from 'react'

const paths = {
  brand: 'M3 15V4h6v5h8v6M3 15h8v-4',
  menu: 'M3 6h14M3 10h14M3 14h14',
  close: 'm5 5 10 10M15 5 5 15',
  down: 'm5 8 5 5 5-5',
  right: 'M3.5 10h12m-5-5 5 5-5 5',
  up: 'M10 16V4m-5 5 5-5 5 5',
  external: 'M6 14 14 6M8 6h6v6',
  sun: 'M10 2v2m0 12v2M2 10h2m12 0h2M4.3 4.3l1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4M14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M16.7 13.2A7 7 0 0 1 6.8 3.3a7 7 0 1 0 9.9 9.9Z',
}

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CircuitArt({ variant = 'hero' }: { variant?: 'hero' | 'project' }) {
  const grid = useId()
  const isHero = variant === 'hero'

  return (
    <div className={`circuit circuit--${variant}`} aria-hidden="true">
      <svg focusable="false" viewBox={isHero ? '0 0 540 380' : '0 0 540 218'} fill="none" preserveAspectRatio="xMidYMid meet">
        <defs>
          <pattern id={grid} width="40" height="40" patternUnits="userSpaceOnUse" x="21" y="19">
            <path d="M40 0H0V40" stroke="var(--border)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="20" y="18" width="500" height={isHero ? 344 : 182} rx="3" fill={`url(#${grid})`} />
        {isHero ? (
          <>
            <path d="M79 236h83v-68h123v-57h84M207 284h128v-61h67v25h60M285 168v46h-47M402 139v84" className="circuit-path" />
            <path d="M121 112h89v29m252 152h-95v-25M338 91V66h-88" className="circuit-ghost" />
            <rect x="369" y="91" width="65" height="48" rx="7" className="circuit-node" />
            <circle cx="402" cy="115" r="4" fill="currentColor" />
            <circle cx="79" cy="236" r="6" className="circuit-node" /><circle cx="207" cy="284" r="6" className="circuit-node" />
            <circle cx="238" cy="214" r="5" className="circuit-node" /><circle cx="462" cy="248" r="6" className="circuit-node" />
            <circle cx="285" cy="168" r="5" className="circuit-node" />
          </>
        ) : (
          <>
            <path d="M78 138h96V82h132m-53 78h99v-44h104M350 82v34" className="circuit-path" />
            <path d="M78 93h53V53h106m220 106h-53v-19" className="circuit-ghost" />
            <rect x="306" y="65" width="87" height="34" rx="6" className="circuit-node" />
            <circle cx="350" cy="82" r="4" fill="currentColor" />
            <circle cx="78" cy="138" r="5" className="circuit-node" /><circle cx="253" cy="160" r="5" className="circuit-node" />
            <circle cx="456" cy="116" r="5" className="circuit-node" />
          </>
        )}
      </svg>
    </div>
  )
}
