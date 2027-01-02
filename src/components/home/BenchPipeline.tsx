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
    <div>
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
          How we prep every laptop
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
          Every donated machine goes through the same four checks on our bench.
        </p>
      </div>

      <ol className="mt-8 grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {benchStages.map((stage) => (
          <li key={stage.number} className="flex flex-col">
            <span
              aria-hidden="true"
              className="font-mono text-sm font-semibold tabular-nums text-teal-mid"
            >
              {stage.number}
            </span>
            <h3 className="mt-2 font-display text-lg font-bold text-heading">
              {stage.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink sm:text-[15px]">
              {stage.detail}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="overflow-hidden rounded-xl bg-wash">
          <img
            src={josephImg.src}
            srcSet={josephImg.srcSet}
            sizes="(min-width: 640px) 48vw, 100vw"
            width={josephImg.width}
            height={josephImg.height}
            alt={photos.josephStacks.alt}
            loading="lazy"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-xl bg-wash">
          <img
            src={benchImg.src}
            srcSet={benchImg.srcSet}
            sizes="(min-width: 640px) 48vw, 100vw"
            width={benchImg.width}
            height={benchImg.height}
            alt={photos.benchJoshua.alt}
            loading="lazy"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
