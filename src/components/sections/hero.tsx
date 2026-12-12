
import Image from 'next/image';
import communityData from '@/data';
import { GrotMascot } from '@/components/icons';

export default function HeroSection() {
  const { chapter, socials } = communityData;

  const stats = [
    { label: 'Members', value: chapter.stats.members },
    { label: 'Meetups held', value: chapter.stats.meetups },
    { label: 'Speakers hosted', value: chapter.stats.speakers },
    { label: 'To attend', value: 'Free' },
  ];

  return (
    <section className="relative isolate overflow-hidden pt-12 sm:pt-16 lg:pt-20">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-ember/10 blur-3xl"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">

          {/* Introduction */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-4 py-2">
              <span aria-hidden="true" className="status-indicator relative inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full bg-green-600" />
              <span className="text-sm font-medium">
                Mumbai chapter · Open to everyone
              </span>
            </div>

            <h1 className="mt-7 max-w-2xl text-[clamp(3rem,6.5vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Where Mumbai explores
              <span className="relative mt-2 block w-fit font-display italic font-semibold text-ember">
                Observability.
                <span
                  aria-hidden
                  className="absolute -bottom-2 left-0 h-1 w-full -rotate-2 rounded-full bg-ember"
                />
              </span>
            </h1>

            <p className="mt-9 max-w-[34rem] text-lg leading-relaxed text-ink-soft sm:text-xl">
              Talks, hands-on workshops and a community that loves Grafana.
              Meet engineers, exchange ideas, learn new things and build
              together.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#about" className="btn btn-primary">
                Explore Community <span aria-hidden>→</span>
              </a>

              <a
                href={socials.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="link font-semibold"
              >
                Join the Meetup
              </a>
            </div>
          </div>

          {/* Creative photo collage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto min-h-[390px] max-w-[36rem] sm:min-h-[470px]">

              {/* Decorative circle */}
              <div
                aria-hidden
                className="absolute right-2 top-8 h-64 w-64 rounded-full bg-brand/50 sm:right-8 sm:h-80 sm:w-80"
              />

              {/* Small photo */}
              <figure className="absolute left-0 top-5 z-20 w-[43%] -rotate-6 border-2 border-ink bg-paper p-2 shadow-[4px_5px_0px_#F05A28]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/photos/event-5.jpg"
                    alt="People attending a Grafana community event"
                    fill
                    sizes="(min-width: 1024px) 240px, 43vw"
                    className="object-cover"
                  />
                </div>
              </figure>

              {/* Main photo */}
              <figure className="absolute right-1 top-24 z-10 w-[85%] rotate-2 border-2 border-ink bg-paper p-2 shadow-[8px_8px_0px_#F05A28] sm:right-3 sm:top-20">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/photos/event-2.jpg"
                    alt="Grafana community members at a technology event"
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 85vw"
                    className="object-cover"
                  />
                </div>
              </figure>

              {/* Decorative sparkle */}
              <span
                aria-hidden
                className="absolute right-1 top-2 z-30 rotate-12 text-5xl font-bold text-ember"
              >
                ✳
              </span>

              <span
                aria-hidden
                className="absolute bottom-24 left-2 z-30 -rotate-12 text-4xl font-bold text-ink"
              >
                ✳
              </span>

              {/* Grot mascot */}
              <div className="pointer-events-none absolute -bottom-2 right-0 z-30 w-[38%] max-w-[13rem]">
                <GrotMascot
                  variant="hat"
                  eager
                  animate={false}
                  className="h-full w-full drop-shadow-[0_10px_14px_rgba(60,40,10,0.3)]"
                />
              </div>

              {/* Community badge */}
              <div className="absolute bottom-3 left-2 z-30 rounded-full border-2 border-ink bg-paper px-4 py-2 shadow-[3px_3px_0px_#FBBC05] sm:left-6">
                <span className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                  Built by the community
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Community statistics */}
        <dl className="mt-12 grid grid-cols-2 border-y border-ink/80 sm:mt-16 md:grid-cols-4 md:divide-x md:divide-rule">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-6 md:px-6 md:first:pl-0">
              <dd className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="label mt-1">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
