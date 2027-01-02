import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'

const benchStages = [
  {
    title: 'Intake and cleaning',
    detail:
      'We unload every laptop from the district pickup, wipe it down inside and out, and peel off old asset tags.',
  },
  {
    title: 'Hardware check',
    detail:
      'We test screens, keyboards, trackpads, Wi-Fi, audio, and USB-C ports one machine at a time. About one in five needs a small replacement part.',
  },
  {
    title: 'Software and speed test',
    detail:
      'On Dell Latitude 3130s, we time cold boots and check memory with eight browser tabs across Lubuntu, Linux Mint Xfce, ChromeOS Flex, and Raspberry Pi Desktop.',
  },
  {
    title: 'Logged and ready',
    detail:
      'Each machine is logged by serial number and hardware status before we pack it for students.',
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

        <div className="mt-8 space-y-6">
          {benchStages.map((stage) => (
            <div key={stage.title}>
              <h3 className="font-display text-lg font-semibold leading-snug text-heading">
                {stage.title}
              </h3>
              <p className="mt-1.5 max-w-md text-base leading-[1.68] text-ink sm:text-[17px]">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <div className="overflow-hidden rounded-2xl bg-wash">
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
        <div className="overflow-hidden rounded-2xl bg-wash">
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
