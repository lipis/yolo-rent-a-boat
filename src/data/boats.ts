import type { Boats } from '../text';
import { whatsapp } from './site';

type Label =
  'dayCruise' | 'sunsetCruise' | 'withLicence' | 'withCaptain' | 'perHour';

interface Boat {
  name: string;
  seats: number;
  /** Who drives: anyone, someone with a licence or the captain, the captain. */
  driver: 'noLicence' | 'licenceOrCaptain' | 'captain';
  /** Euros per day, from May to October, or for the whole season. */
  prices: number[] | Partial<Record<Label, number>>;
}

// From yolorentaboat.gr, December 2026.
export const boats: Boat[] = [
  {
    name: 'Compass 150cc',
    seats: 5,
    driver: 'noLicence',
    prices: [90, 110, 130, 130, 130, 90],
  },
  {
    name: 'Compass 160e',
    seats: 6,
    driver: 'noLicence',
    prices: [120, 140, 180, 180, 180, 140],
  },
  {
    name: 'Compass 168pro',
    seats: 7,
    driver: 'noLicence',
    prices: [150, 180, 220, 220, 220, 180],
  },
  {
    name: 'Selva 5.9',
    seats: 8,
    driver: 'noLicence',
    prices: [280, 330, 420, 420, 420, 330],
  },
  {
    name: 'Marinelo',
    seats: 8,
    driver: 'licenceOrCaptain',
    prices: { withLicence: 450, withCaptain: 550, perHour: 125 },
  },
  {
    name: 'Compass 7br',
    seats: 9,
    driver: 'captain',
    prices: { dayCruise: 650, perHour: 150 },
  },
  {
    name: 'Sea-Doo 230 Challenger',
    seats: 11,
    driver: 'captain',
    prices: { dayCruise: 700, perHour: 175 },
  },
  {
    name: 'Yolo Grand',
    seats: 15,
    driver: 'captain',
    prices: { dayCruise: 500, sunsetCruise: 300 },
  },
];

export const most = Math.max(...boats.map(({ seats }) => seats));

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => String(values[key]));

/** The boat from above, with a dot for each seat and the taken ones filled. */
function plan({ seats, driver }: Boat, people: number) {
  const captain = driver === 'captain';
  const rows = captain ? 3 : 2;
  const columns = Math.ceil(seats / rows);
  const length = columns * 21 + 58;
  const stern = captain ? 39 : 25;
  const dots = Array.from({ length: seats }, (_, seat) => {
    const x = stern + (columns - 1 - Math.floor(seat / rows)) * 21;
    const y = 35 + ((seat % rows) - (rows - 1) / 2) * (rows === 2 ? 24 : 18);
    const taken = people <= seats && seat < people;
    return `<circle class="seat${taken ? ' on' : ''}" cx="${x}" cy="${y}" r="7.5"/>`;
  });
  if (captain) dots.push('<circle class="seat cap" cx="16" cy="35" r="7.5"/>');
  const [a, b, c, d] = [62, 30, 12, 3].map((from) => length - from);
  return `<svg viewBox="0 0 ${length} 70" aria-hidden="true"><path class="hull" d="M3 8Q3 4 8 4H${a}C${b} 4 ${c} 20 ${d} 35C${c} 50 ${b} 66 ${a} 66H8Q3 66 3 62Z"/>${dots.join('')}</svg>`;
}

/** The list of boats, written once at build time and again on every choice. */
export function list(text: Boats, people: number, month: number) {
  const form = new Intl.PluralRules(text.lang).select(people);
  const comma = text.lang === 'ja' ? '、' : ', ';
  const message = (texts: Boats['message'], boat: string) =>
    fill(texts.text, {
      boat,
      people: fill(texts.people[form] ?? texts.people.other!, {
        count: people,
      }),
      month: texts.months[month],
    });
  return boats
    .map((boat) => {
      const { name, seats, driver, prices } = boat;
      const fits = people <= seats;
      const price = Array.isArray(prices)
        ? `<b>${prices[month]} €</b>${text.perDay}`
        : Object.entries(prices)
            .map(
              ([label, euros]) =>
                `<b class="two">${euros} €</b>${text[label as Label]}`,
            )
            .join('');
      const link = whatsapp(
        [text.message, text.messageForTeam]
          .flatMap((texts) => (texts ? [message(texts, name)] : []))
          .join('\n\n'),
      );
      return `<article class="boat${fits ? '' : ' no'}">${plan(boat, people)}<div><h3>${name}</h3><p class="cap">${fill(text.upTo, { seats })}${comma}${text[driver]}</p></div><div class="price">${price}</div>${
        fits
          ? `<a class="btn" href="${link}" aria-label="${text.request}: ${name}">${text.request}</a>`
          : `<p class="cap">${text.tooSmall}</p>`
      }</article>`;
    })
    .join('');
}
