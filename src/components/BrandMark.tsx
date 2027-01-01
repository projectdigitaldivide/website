export default function BrandMark({
  className = 'h-9 w-9',
  tone = 'auto',
}: {
  className?: string
  tone?: 'auto' | 'dark'
}) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg ${className}`} aria-hidden="true">
      {tone === 'dark' ? (
        <img
          src="/brand-dark.webp"
          alt=""
          width={40}
          height={40}
          className="h-full w-full scale-[1.38] object-cover"
        />
      ) : (
        <>
          <img
            src="/brand-light.webp"
            alt=""
            width={40}
            height={40}
            className="h-full w-full scale-[1.38] object-cover dark:hidden"
          />
          <img
            src="/brand-dark.webp"
            alt=""
            width={40}
            height={40}
            className="hidden h-full w-full scale-[1.38] object-cover dark:block"
          />
        </>
      )}
    </span>
  )
}
