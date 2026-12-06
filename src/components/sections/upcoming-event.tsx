
'use client';

import { useState, useEffect } from 'react';
import communityData from '@/data';

export default function UpcomingEventSection() {
  const { currentEvent, socials } = communityData;

  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  const [isUpcoming, setIsUpcoming] = useState(false);

  useEffect(() => {
    if (!currentEvent.targetDateISO) return;

    const target = new Date(currentEvent.targetDateISO).getTime();

    const updateCountdown = () => {
      const difference = target - Date.now();

      if (difference > 0) {
        setIsUpcoming(true);
        setTimeLeft({
          days: Math.floor(difference / 86400000).toString().padStart(2, '0'),
          hours: Math.floor((difference / 3600000) % 24).toString().padStart(2, '0'),
          minutes: Math.floor((difference / 60000) % 60).toString().padStart(2, '0'),
          seconds: Math.floor((difference / 1000) % 60).toString().padStart(2, '0'),
        });
      } else {
        setIsUpcoming(false);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [currentEvent.targetDateISO]);

  return (
    <section id="upcoming-event" className="bg-paper py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">

        <p className="label">
          {currentEvent.registration.statusText || 'Upcoming event'} · Free to attend
        </p>

        <h2 className="mt-3 max-w-4xl text-[clamp(2rem,5vw,4rem)] font-semibold leading-tight tracking-[-0.03em]">
          {currentEvent.title}
        </h2>

        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          {currentEvent.theme}
        </p>

        <dl className="mt-8 grid gap-5 border-y-2 border-ink py-5 sm:grid-cols-3 sm:divide-x sm:divide-rule">
          {[
            ['Date', currentEvent.date],
            ['Time', currentEvent.time],
            ['Venue', currentEvent.venue.name],
          ].map(([label, value]) => (
            <div key={label} className="sm:px-5 sm:first:pl-0">
              <dt className="label">{label}</dt>
              <dd className="mt-1 font-display text-xl font-semibold">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {isUpcoming && (
          <div className="mt-7">
            <p className="label mb-3">Hackathon starts in</p>

            <div className="flex flex-wrap gap-3">
              {[
                ['Days', timeLeft.days],
                ['Hours', timeLeft.hours],
                ['Minutes', timeLeft.minutes],
                ['Seconds', timeLeft.seconds],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="min-w-[76px] border border-ink bg-paper-deep px-4 py-3 text-center sm:min-w-[90px]"
                >
                  <p className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">
                    {value}
                  </p>
                  <p className="label mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={currentEvent.registration.rsvpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            RSVP on Meetup <span aria-hidden>→</span>
          </a>

          <a
            href={socials.cfp}
            target="_blank"
            rel="noopener noreferrer"
            className="link font-semibold"
          >
            Give a talk →
          </a>
        </div>
      </div>
    </section>
  );
}
