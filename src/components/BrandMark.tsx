export default function BrandMark({
  className = 'h-8 w-auto',
  tone = 'auto',
}: {
  className?: string
  tone?: 'auto' | 'dark'
}) {
  return (
    <span className="inline-flex shrink-0 items-center" aria-hidden="true">
      {tone === 'dark' ? (
        <img
          src="/brand-mark-dark.webp"
          alt=""
          width={266}
          height={240}
          className={`object-contain ${className}`}
        />
      ) : (
        <>
          <img
            src="/brand-mark-light.webp"
            alt=""
            width={266}
            height={240}
            className={`object-contain dark:hidden ${className}`}
          />
          <img
            src="/brand-mark-dark.webp"
            alt=""
            width={266}
            height={240}
            className={`hidden object-contain dark:block ${className}`}
          />
        </>
      )}
    </span>
  )
}
