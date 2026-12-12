
'use client';

import { useState } from 'react';
import communityData from '@/data';
import { driveThumb, socialLabel } from '@/lib/social';
import SpeakerScroller from '@/components/speaker-scroller';
import Chapter, { type Tone } from './chapter';

// Transparent logo slot; falls back to the first letter if the image is missing or fails.
function Logo({
  name,
  src,
  size,
  tile = false,
  imageClassName = '',
}: {
  name: string;
  src?: string;
  size: string;
  tile?: boolean;
  imageClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  const url = driveThumb(src);

  return (
    <div className={`flex shrink-0 items-center justify-center ${tile ? 'overflow-hidden rounded-[10px] border border-rule bg-[#fffdf8]' : imageClassName ? 'overflow-visible' : ''} ${size}`}>
      {url && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={`${name} logo`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-contain ${tile ? 'p-1.5' : ''} ${imageClassName}`}
        />
      ) : (
        <span className="font-display text-xl font-semibold text-ember">
          {name.charAt(0)}
        </span>
      )}
    </div>
  );
}

type Linkable = {
  url?: string;
  linktree?: string;
  socials?: Record<string, string | undefined>;
};

function getPartnerLink(item: Linkable): string | undefined {
  const website =
    item.url?.trim() ||
    Object.entries(item.socials ?? {}).find(
      ([key, value]) => /^(website|web)$/i.test(key) && value?.trim()
    )?.[1];

  if (website) return website;

  const linkedin = Object.entries(item.socials ?? {}).find(
    ([key, value]) => /linkedin/i.test(key) && value?.trim()
  )?.[1];

  if (linkedin) return linkedin;

  return (
    item.linktree?.trim() ||
    Object.entries(item.socials ?? {}).find(
      ([key, value]) => /linktree/i.test(key) && value?.trim()
    )?.[1]
  );
}

function LinkRow({ item }: { item: Linkable }) {
  const links: [string, string][] = [];

  if (item.url) links.push(['Website', item.url]);
  if (item.linktree) links.push(['Linktree', item.linktree]);

  Object.entries(item.socials ?? {}).forEach(([key, url]) => {
    if (
      url &&
      url !== item.url &&
      !/^website|web$/i.test(key)
    ) {
      links.push([socialLabel(key), url]);
    }
  });

  return (
    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
      {links.map(([label, url]) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {label}
        </a>
      ))}
    </p>
  );
}

export default function SponsorsSection({
  n,
  tone,
}: {
  n?: string;
  tone?: Tone;
}) {
  const { sponsors, swags, chapter, currentEvent } = communityData;

  const allPartners = [
    ...(currentEvent.communityPartners || []),
    ...(currentEvent.collaborationPartners || []),
  ];

  // Feature Grafana & Friends Mumbai beside Grafana Labs.
  const featuredPartner = allPartners.find(
    (partner) => partner.id === 'grafana-friends-mumbai'
  );

  // Keep every other partner in the scrolling carousel.
  const carouselPartners = allPartners.filter(
    (partner) => partner.id !== 'grafana-friends-mumbai'
  );

  return (
    <Chapter
      id="sponsors"
      n={n}
      tone={tone}
      label="Partners"
      grot="smile"
      title="Who makes this possible"
      intro="Venues, food and swag come from Grafana Labs and the community groups and companies below."
    >
      {/* Featured partners */}
      <div className="grid gap-10 border-t border-ink pt-6 sm:grid-cols-2">
        {sponsors.map((s) => (
          <article key={s.id} className="flex flex-col gap-5">
            <Logo name={s.name} src={s.logo} size="h-20 w-36" />

            <div>
              <p className="label">{s.tier}</p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">
                {s.name}
              </h3>
              <p className="mt-2 max-w-[56ch] text-ink-soft">
                {s.description}
              </p>
              <LinkRow item={s} />
            </div>
          </article>
        ))}

        {featuredPartner && (
          <article className="flex flex-col gap-5">
            <Logo
              name={featuredPartner.name}
              src={featuredPartner.logo}
              size="h-20 w-60"
              imageClassName="origin-left scale-[1.6]"
            />

            <div>
              <p className="label">{featuredPartner.type}</p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">
                {featuredPartner.name}
              </h3>
              <p className="mt-2 max-w-[56ch] text-ink-soft">
                {featuredPartner.description}
              </p>
              <LinkRow item={featuredPartner} />
            </div>
          </article>
        )}
      </div>

      {/* Remaining community and collaboration partners */}
      {carouselPartners.length > 0 && (
        <div className="mt-14">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">
            Community and collaboration partners
          </h3>

          <div className="mt-5">
            <SpeakerScroller label="Community and collaboration partners">
              {carouselPartners.map((partner) => {
                const link = getPartnerLink(partner);

                return (
                  <div
                    key={partner.id}
                    className="w-36 shrink-0 sm:w-40"
                  >
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${partner.name}`}
                        title={partner.name}
                        className="block rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
                      >
                        <Logo
                          name={partner.name}
                          src={partner.logo}
                          size="h-28 w-full"
                          tile
                        />
                      </a>
                    ) : (
                      <Logo
                        name={partner.name}
                        src={partner.logo}
                        size="h-28 w-full"
                        tile
                      />
                    )}
                  </div>
                );
              })}
            </SpeakerScroller>
          </div>
        </div>
      )}

      {/* Swag */}
      {swags.length > 0 && (
        <div className="mt-14">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">
            What you can take home
          </h3>

          <ul className="mt-5 grid gap-x-10 gap-y-6 border-t border-ink pt-6 sm:grid-cols-3">
            {swags.map((s) => (
              <li key={s.id}>
                <p className="font-display text-lg font-semibold leading-snug">
                  {s.name}
                </p>
                <p className="mt-1.5 text-[0.9375rem] text-ink-soft">
                  {s.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-14 text-lg">
        Can you host, feed or sponsor a meetup in Mumbai?{' '}
        <a href={`mailto:${chapter.email}`} className="link font-medium">
          Email the organisers
        </a>
        .
      </p>
    </Chapter>
  );
}
