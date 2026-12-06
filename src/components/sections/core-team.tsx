
'use client';

import communityData, { TeamMember } from '@/data';
import PersonPhoto from '@/components/person-photo';
import { socialLabel } from '@/lib/social';
import SpeakerScroller from '@/components/speaker-scroller';
import Chapter, { type Tone } from './chapter';

function Links({
  member,
  className,
}: {
  member: TeamMember;
  className?: string;
}) {
  const links = Object.entries(member.socials ?? {}).filter(([, url]) => url);

  if (links.length === 0) return null;

  return (
   <p className={`flex flex-nowrap items-center gap-4 whitespace-nowrap ${className ?? ''}`}>
      {links.map(([key, url]) => (
        <a
          key={key}
          href={url as string}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on ${socialLabel(key)}`}
          className="link shrink-0 text-[0.9375rem]"
        >
          {socialLabel(key)}
        </a>
      ))}
    </p>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex h-full w-[calc(100%-1rem)] max-w-[290px] shrink-0 flex-col border-t border-ink pt-6 md:w-[calc((100%-2rem)/3)] md:max-w-none">
      <PersonPhoto
        name={member.name}
        avatar={member.avatar}
        github={member.socials?.github}
        className="w-36"
      />

      <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.01em]">
        {member.name}
      </h3>

      <p className="label mt-1.5">{member.role}</p>

      {member.company && (
        <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
          {member.company}
        </p>
      )}

      {member.bio && (
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
          {member.bio}
        </p>
      )}

      <Links member={member} className="mt-auto pt-3" />
    </article>
  );
}

export default function CoreTeamSection({
  n,
  tone,
}: {
  n?: string;
  tone?: Tone;
}) {
  const { coreTeam, volunteers, volunteerTeam } = communityData;

  return (
    <Chapter
      id="team"
      n={n}
      tone={tone}
      label="Team"
      grot="smile"
      title="The people behind it"
      intro="The organisers and volunteers who put these meetups together."
    >
      {/* Core Team */}
      <div className="w-full min-w-0">
        <SpeakerScroller label="Core Team">
          {coreTeam.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </SpeakerScroller>
      </div>

      {/* Core Members */}
      {volunteers && volunteers.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">
            Core Members
          </h3>

          <div className="mt-5">
            <SpeakerScroller label="Core Members">
              {volunteers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </SpeakerScroller>
          </div>
        </div>
      )}

      {/* Volunteers */}
      {volunteerTeam && volunteerTeam.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">
            Volunteers
          </h3>

          <div className="mt-5">
            <SpeakerScroller label="Volunteers" >
              {volunteerTeam.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </SpeakerScroller>
          </div>
        </div>
      )}
    </Chapter>
  );
}
