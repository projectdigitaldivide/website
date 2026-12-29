export default function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg ${className}`} aria-hidden="true">
      <img
        src="/PDD2048light.jpg"
        alt=""
        className="h-full w-full scale-[1.38] object-cover dark:hidden"
      />
      <img
        src="/PDD2048dark.jpeg"
        alt=""
        className="hidden h-full w-full scale-[1.38] object-cover dark:block"
      />
    </span>
  )
}
