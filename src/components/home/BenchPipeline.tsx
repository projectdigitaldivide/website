import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'

const benchStages = [
  {
    number: '1',
    title: 'Intake and cleaning',
    detail:
      'Unload every laptop from the district pickup, clean inside and out, and clear old asset tags.',
  },
  {
    number: '2',
    title: 'Hardware check',
    detail:
      'Check screens, keyboards, trackpads, Wi-Fi, audio, and USB-C ports one unit at a time. About one in five needs a minor part.',
  },
  {
    number: '3',
    title: 'Software and speed test',
    detail:
      'On Dell Latitude 3130s, time cold boot and check idle memory with eight browser tabs across Lubuntu, Linux Mint Xfce, ChromeOS Flex, and Raspberry Pi Desktop.',
  },
  {
    number: '4',
    title: 'Logged and ready',
    detail:
      'Track each machine by serial number, hardware status, and readiness before joining our first planned distribution batch.',
  },
]

export default function BenchPipeline() {
  const josephImg = getOptimizedImage(photos.josephStacks.src)
  const benchImg = getOptimizedImage(photos.benchJoshua.src)

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
      <div>
        <h2 className="font-display text-3xl font-bold leading-[1.08] text-heading sm:text-4xl">
          How we prep every laptop
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-ink sm:text-[17px]">
          Every donated machine goes through the same four checks on our bench.
        </p>

        <ol className="mt-8 divide-y divide-line border-t border-line">
          {benchStages.map((stage) => (
            <li key={stage.number} className="grid grid-cols-[1.75rem_1fr] gap-4 py-5">
              <span
                aria-hidden="true"
                className="pt-0.5 text-sm font-semibold tabular-nums text-seafoam-text"
              >
                {stage.number}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold leading-snug text-heading">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-[15px]">
                  {stage.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <div className="overflow-hidden rounded-2xl bg-canvas">
          <img
            src={josephImg.src}
            srcSet={josephImg.srcSet}
            sizes="(min-width: 1024px) 48vw, (min-width: 640px) 48vw, 100vw"
            width={josephImg.width}
            height={josephImg.height}
            alt={photos.josephStacks.alt}
            loading="lazy"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-2xl bg-canvas">
          <img
            src={benchImg.src}
            srcSet={benchImg.srcSet}
            sizes="(min-width: 1024px) 48vw, (min-width: 640px) 48vw, 100vw"
            width={benchImg.width}
            height={benchImg.height}
            alt={photos.benchJoshua.alt}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
