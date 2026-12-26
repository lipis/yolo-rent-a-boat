import type { Text } from '.';

export default {
  lang: 'sr-Latn',
  name: 'Srpski',
  flag: 'rs',
  languages: 'Jezici',
  title: 'YOLO Rent a Boat, Vurvuru',
  description:
    'Čamci za iznajmljivanje bez dozvole u Vurvuruu, za Diaporos i Plavu lagunu.',
  headline: 'Jednom se živi. Uhvati kormilo.',
  intro:
    'Čamci koje voziš bez dozvole, od Vurvurua do Diaporosa i Plave lagune.',
  find: 'Nađi svoj čamac',
  map: {
    lagoon: 'Plava laguna',
    kryftos: 'Kriftos',
    vourvourou: 'Vurvuru',
    hint: 'Dodirni more i čamac ide tamo.',
    distance: 'Oko {km} km od Vurvurua',
  },
  howMany: 'Koliko vas je?',
  pick: 'Izaberi broj ljudi i mesec. Četiri čamca voziš sam bez dozvole, a ostali dolaze s kapetanom.',
  onBoard: 'Osoba na čamcu',
  fewer: 'Jedna osoba manje',
  more: 'Još jedna osoba',
  month: 'Mesec',
  months: ['Maj', 'Jun', 'Jul', 'Avgust', 'Septembar', 'Oktobar'],
  boats: {
    upTo: 'Do {seats} osoba',
    noLicence: 'bez dozvole',
    captain: 's kapetanom',
    perDay: 'na dan',
    dayCruise: 'celodnevno',
    sunsetCruise: 'zalazak sunca',
    licenceOrCaptain: 's dozvolom ili s kapetanom',
    withLicence: 's tvojom dozvolom',
    withCaptain: 's kapetanom',
    perHour: 'na sat, najmanje 3 sata',
    request: 'Zatraži',
    tooSmall: 'Nema mesta za sve',
    message: {
      text: 'Dobar dan! Želim da iznajmim {boat} za {people} u {month}. Kojim danima je slobodan?',
      people: {
        one: '{count} osobu',
        few: '{count} osobe',
        other: '{count} osoba',
      },
      months: ['maju', 'junu', 'julu', 'avgustu', 'septembru', 'oktobru'],
    },
  },
  fuel: 'Za čamce koje voziš sam posebno plaćaš gorivo koje potrošiš. Na čamcima Marinelo, Compass 7br i Sea-Doo s kapetanom gorivo je uključeno u cenu. Rezervacija važi kad tim potvrdi da je čamac slobodan.',
  day: 'Tvoj dan na moru',
  steps: [
    [
      'Pošalji poruku',
      'Preko WhatsApp-a, telefona ili mejla. Napiši dan i koliko vas je, pa sačekaj potvrdu.',
    ],
    [
      'Dođi na plažu',
      'Obe baze su u centru Vurvurua, tik uz vodu, s besplatnim parkingom, toaletima i tuševima.',
    ],
    [
      'Upoznaj čamac',
      'Pre polaska ti pokažu kako radi i na šta da paziš. Na čamcu su prsluci za spasavanje, bezbednosna oprema, satelitsko praćenje i mapa rute koja se otvara QR kodom.',
    ],
    [
      'Vrati se pre zalaska sunca',
      'Do tada su paluba za sunčanje, rashladna kutija, merdevine za kupanje i muzika s tvog telefona samo tvoji. Na plažama Diaporosa nema nikakvih sadržaja, zato ponesi vodu, hranu i nešto za hlad, a smeće vrati sa sobom.',
    ],
  ],
  know: 'Dobro je znati',
  questions: [
    [
      'Stvarno mi ne treba dozvola?',
      'Ne treba za Compass 150cc, 160e i 168pro i za Selvu. Čamci do 30 KS iznajmljuju se bez dozvole. Za Marinelo ti treba dozvola ili kapetan, a ostali uvek isplovljavaju s kapetanom.',
    ],
    [
      'Ko sme da vozi?',
      'Samo osoba koja je iznajmila čamac i dobila uputstva.',
    ],
    ['Koliko daleko mogu da idem?', 'Do 2 nautičke milje od obale.'],
    [
      'Šta ako je loše vreme?',
      'Čamci kreću samo kad su vetar i more bezbedni. Pitaj tim za svoj dan i reći će ti koje su mogućnosti.',
    ],
    [
      'Da li je čamac osiguran?',
      'Jeste, za štetu nanetu drugima. Štetu na čamcu zbog nemarne upotrebe plaća onaj ko ga je iznajmio, zato ga zajedno pregledajte pre polaska.',
    ],
    [
      'Šta ako moram da promenim ili otkažem?',
      'Pozovi ili pošalji poruku na WhatsApp čim saznaš.',
    ],
  ],
  contact: 'Vidimo se u Vurvuruu',
  hello: 'Dobar dan! Želim da iznajmim čamac u Vurvuruu.',
  call: 'Pozovi',
  directions: 'Putanja',
  phone: 'Telefon',
  address: 'Adresa',
  place: 'Vourvourou, Sitonija 630 78, Halkidiki',
  photos: 'Fotografije',
  draft:
    'Nacrt. Mapa je napravljena od otvorenih podataka o visini i nije za navigaciju.',
  made: 'Napravio s ❤️ {lipis}',
} satisfies Text;
