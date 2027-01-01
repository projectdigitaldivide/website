export const SPRING_TACTILE = {
  type: 'spring' as const,
  bounce: 0,
  duration: 0.35,
}

export function FadeUp({
  children,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return <div className={className}>{children}</div>
}

export function StaggerGroup({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={className}>{children}</div>
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={className}>{children}</div>
}
