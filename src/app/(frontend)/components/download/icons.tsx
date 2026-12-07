const paths: Record<string, React.ReactNode> = {
  mac: <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8 2.2-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" />,
  windows: <path d="M3 5.5 10 4.5v7H3zm8-1.2L21 3v8.5H11zM3 12.5h7v7l-7-1zm8 0h10V21l-10-1.4z" />,
  linux: <path d="M12 2c-2 0-3 1.8-3 4 0 1.3.3 2.2-.6 3.6C7 11.5 5 13.8 6 17c.5 1.5 2 3 6 3s5.5-1.5 6-3c1-3.2-1-5.5-2.4-7.4-.9-1.4-.6-2.3-.6-3.6 0-2.2-1-4-3-4zm-1.5 4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm3 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />,
  ios: <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 1.5v1h4v-1zM8 5.5V19h8V5.5z" />,
  android: <path d="M6 9h12v8a1 1 0 0 1-1 1h-1v3h-2v-3h-4v3H8v-3H7a1 1 0 0 1-1-1zm1.5-1a4.5 4.5 0 0 1 9 0zM9.5 5.5l-1-1.7m6 1.7 1-1.7M3 9.5h1.5v6H3zm16.5 0H21v6h-1.5z" />,
}

export const OsIcon = ({ os, size = 22 }: { os: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{paths[os] || paths.mac}</svg>
)

export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v13M6 11l6 6 6-6M5 20h14" /></svg>
)
