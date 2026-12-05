// Small original UI symbols. Service labels carry the accessible name.
const paths = {
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  down: 'm6 9 6 6 6-6',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20.5 14.2A8 8 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z',
  hotel: 'M5 21V3h14v18M3 21h18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-5h4v5',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  book: 'M12 5v16M12 5C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 1Z',
  community: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M17 4a4 4 0 0 1 0 8m2 3a5 5 0 0 1 3 4v2',
  award: 'M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-4-1L6 22l6-4 6 4-2-9',
  github: 'M7 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM7 9v6m3 3h3a5 5 0 0 0 5-5V9m0-6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  linkedin: 'M3 3h18v18H3ZM7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4',
  telegram: 'm3 10 18-7-5 18-5-7-8-4Zm8 4L21 3',
  email: 'M3 5h18v14H3ZM3 6l9 7 9-7',
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg data-icon={name} aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
