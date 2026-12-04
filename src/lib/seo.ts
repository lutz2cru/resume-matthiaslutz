import type { Lang } from '~/i18n/routes';
import { HOME } from '~/i18n/routes';
import type { getProfile, Journey, JourneyEntry } from './content';

type Profile = Awaited<ReturnType<typeof getProfile>>;

/** Organisme de l'entrée en cours d'une rubrique du parcours, s'il y en a une. */
const currentOrg = (entries: JourneyEntry[]) => entries.find((e) => e.data.current)?.data.org;

/** Données structurées schema.org Person, tirées du contenu (profile.yaml, journey.yaml). */
export function personJsonLd(lang: Lang, profile: Profile, journey: Journey): Record<string, unknown> {
  const worksFor = currentOrg(journey.experience);
  const school = currentOrg(journey.education);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: `https://tulz.fr${HOME[lang]}`,
    email: `mailto:${profile.email}`,
    jobTitle: profile.role[lang],
    ...(worksFor && { worksFor: { '@type': 'Organization', name: worksFor } }),
    ...(school && { affiliation: { '@type': 'CollegeOrUniversity', name: school } }),
    knowsLanguage: profile.languages.map((l) => l.code),
    sameAs: [profile.links.linkedin, profile.links.github],
  };
}
