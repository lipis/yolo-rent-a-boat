import bg from './bg';
import el from './el';
import en from './en';
import ja from './ja';
import ro from './ro';
import sr from './sr';

interface Message {
  text: string;
  people: Partial<Record<Intl.LDMLPluralRule, string>>;
  months: string[];
}

export interface Boats {
  lang: string;
  upTo: string;
  noLicence: string;
  captain: string;
  perDay: string;
  dayCruise: string;
  sunsetCruise: string;
  licenceOrCaptain: string;
  withLicence: string;
  withCaptain: string;
  perHour: string;
  request: string;
  tooSmall: string;
  message: Message;
  /** The same in English, for the team, when they may not read the first one. */
  messageForTeam?: Message;
}

export interface Text {
  lang: string;
  name: string;
  /** The flag, as flag-icons calls it. */
  flag: string;
  languages: string;
  title: string;
  description: string;
  headline: string;
  intro: string;
  find: string;
  map: {
    lagoon: string;
    kryftos: string;
    vourvourou: string;
    hint: string;
    distance: string;
  };
  howMany: string;
  pick: string;
  onBoard: string;
  fewer: string;
  more: string;
  month: string;
  months: string[];
  boats: Omit<Boats, 'lang' | 'messageForTeam'>;
  fuel: string;
  day: string;
  steps: [string, string][];
  know: string;
  questions: [string, string][];
  contact: string;
  hello: string;
  call: string;
  directions: string;
  phone: string;
  address: string;
  place: string;
  photos: string;
  draft: string;
  /** Lipis goes in place of {lipis}. */
  made: string;
}

export const languages: Record<string, Text> = { el, en, ro, sr, bg, ja };
