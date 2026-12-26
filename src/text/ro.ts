import type { Text } from '.';

export default {
  lang: 'ro',
  name: 'Română',
  flag: 'ro',
  languages: 'Limbi',
  title: 'YOLO Rent a Boat, Vourvourou',
  description:
    'Bărci de închiriat fără permis în Vourvourou, pentru Diaporos și Laguna Albastră.',
  headline: 'Trăiești o singură dată. Treci la cârmă.',
  intro:
    'Bărci pe care le conduci fără permis, din Vourvourou spre Diaporos și Laguna Albastră.',
  find: 'Găsește-ți barca',
  map: {
    lagoon: 'Laguna Albastră',
    kryftos: 'Kryftos',
    vourvourou: 'Vourvourou',
    hint: 'Atinge marea și barca merge acolo.',
    distance: 'Cam {km} km de Vourvourou',
  },
  howMany: 'Câți sunteți?',
  pick: 'Alege grupul și luna. Patru bărci le conduci tu fără permis, iar celelalte vin cu căpitan.',
  onBoard: 'Persoane la bord',
  fewer: 'O persoană mai puțin',
  more: 'Încă o persoană',
  month: 'Luna',
  months: ['Mai', 'Iunie', 'Iulie', 'August', 'Septembrie', 'Octombrie'],
  boats: {
    upTo: 'Până la {seats} persoane',
    noLicence: 'fără permis',
    captain: 'cu căpitan',
    perDay: 'pe zi',
    dayCruise: 'croazieră de o zi',
    sunsetCruise: 'croazieră la apus',
    licenceOrCaptain: 'cu permis sau cu căpitan',
    withLicence: 'cu permisul tău',
    withCaptain: 'cu căpitan',
    perHour: 'pe oră, minimum 3 ore',
    request: 'Cere barca',
    tooSmall: 'Nu încăpeți toți',
    message: {
      text: 'Bună ziua! Aș dori {boat} pentru {people} în {month}. În ce zile este liberă?',
      people: { one: '{count} persoană', other: '{count} persoane' },
      months: ['mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie'],
    },
  },
  fuel: 'La bărcile pe care le conduci tu plătești separat combustibilul consumat. La Marinelo, Compass 7br și Sea-Doo cu căpitan, combustibilul este inclus în preț. Rezervarea este valabilă după ce echipa confirmă că barca este liberă.',
  day: 'Ziua ta pe mare',
  steps: [
    [
      'Trimite un mesaj',
      'Pe WhatsApp, la telefon sau pe email. Spune ziua și câți sunteți, apoi așteaptă confirmarea.',
    ],
    [
      'Vino pe plajă',
      'Ambele baze sunt în centrul localității Vourvourou, chiar lângă apă, cu parcare gratuită, toalete și dușuri.',
    ],
    [
      'Învață barca',
      'Înainte de plecare ți se arată cum funcționează și la ce să fii atent. La bord ai veste de salvare, trusă de siguranță, localizare prin satelit și o hartă a traseului care se deschide cu un cod QR.',
    ],
    [
      'Întoarce-te înainte de apus',
      'Până atunci, puntea pentru plajă, lada frigorifică, scara de înot și muzica de pe telefonul tău sunt ale tale. Plajele din Diaporos nu au dotări, așa că ia apă, mâncare și ceva pentru umbră și adu-ți gunoiul înapoi.',
    ],
  ],
  know: 'Bine de știut',
  questions: [
    [
      'Chiar nu am nevoie de permis?',
      'Nu pentru Compass 150cc, 160e și 168pro și Selva. Bărcile de până la 30 CP se închiriază fără permis. Pentru Marinelo ai nevoie de permis sau de căpitan, iar celelalte ies mereu cu căpitan.',
    ],
    [
      'Cine poate conduce?',
      'Doar persoana care a închiriat barca și a primit instrucțiunile.',
    ],
    ['Cât de departe pot merge?', 'Până la 2 mile marine de coastă.'],
    [
      'Dacă vremea este rea?',
      'Bărcile pleacă doar când vântul și marea permit. Întreabă echipa despre ziua ta și îți va spune ce opțiuni ai.',
    ],
    [
      'Barca este asigurată?',
      'Da, pentru daune provocate altora. Daunele aduse bărcii prin folosire neglijentă le plătește cine a închiriat-o, așa că verificați-o împreună înainte de plecare.',
    ],
    [
      'Dacă trebuie să schimb sau să anulez?',
      'Sună sau scrie pe WhatsApp imediat ce știi.',
    ],
  ],
  contact: 'Ne vedem în Vourvourou',
  hello: 'Bună ziua! Aș dori să închiriez o barcă în Vourvourou.',
  call: 'Sună',
  directions: 'Traseu',
  phone: 'Telefon',
  address: 'Adresă',
  place: 'Vourvourou, Sithonia 630 78, Halkidiki',
  photos: 'Fotografii',
  draft:
    'Schiță. Harta este făcută din date de altitudine deschise și nu este pentru navigație.',
  made: 'Făcut cu ❤️ de {lipis}',
} satisfies Text;
