// Destinazione dell'azione principale di Misuro: il modulo Google, oppure
// un'email con l'oggetto già scritto finché il modulo non è collegato.
import { profile } from './profile';
import type { Lang } from '../i18n/ui';

const SUBJECT: Record<Lang, string> = {
  en: 'Misuro: I want to take part',
  it: 'Misuro: voglio partecipare',
  es: 'Misuro: quiero participar',
};

export function misuroJoinHref(lang: Lang): string {
  if (profile.misuroFormUrl) return profile.misuroFormUrl;
  return `mailto:${profile.email}?subject=${encodeURIComponent(SUBJECT[lang])}`;
}

/** Il modulo si apre in una scheda nuova; l'email no. */
export const misuroJoinIsExternal = () => Boolean(profile.misuroFormUrl);
