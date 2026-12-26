import type { Text } from '.';

export default {
  lang: 'en',
  name: 'English',
  flag: 'gb',
  languages: 'Languages',
  title: 'YOLO Rent a Boat, Vourvourou',
  description:
    'Boats to rent without a licence in Vourvourou, for Diaporos and the Blue Lagoon.',
  headline: 'You only live once. Take the wheel.',
  intro:
    'Boats you can drive without a licence, from Vourvourou to Diaporos and the Blue Lagoon.',
  find: 'Find your boat',
  map: {
    lagoon: 'Blue Lagoon',
    kryftos: 'Kryftos',
    vourvourou: 'Vourvourou',
    hint: 'Tap the sea and the boat goes there.',
    distance: 'About {km} km from Vourvourou',
  },
  howMany: 'How many are you?',
  pick: 'Pick your group and your month. Four boats you drive yourself without a licence, and the others come with a captain.',
  onBoard: 'People on board',
  fewer: 'One less',
  more: 'One more',
  month: 'Month',
  months: ['May', 'June', 'July', 'August', 'September', 'October'],
  boats: {
    upTo: 'Up to {seats} people',
    noLicence: 'no licence',
    captain: 'with a captain',
    perDay: 'per day',
    dayCruise: 'day cruise',
    sunsetCruise: 'sunset cruise',
    licenceOrCaptain: 'with a licence or a captain',
    withLicence: 'with your licence',
    withCaptain: 'with a captain',
    perHour: 'per hour, from 3 hours',
    request: 'Request it',
    tooSmall: 'Too small for you',
    message: {
      text: 'Hello! I would like the {boat} for {people} in {month}. Which days is it free?',
      people: { one: '{count} person', other: '{count} people' },
      months: ['May', 'June', 'July', 'August', 'September', 'October'],
    },
  },
  fuel: 'On the boats you drive, you also pay for the fuel you use. On the Marinelo, Compass 7br and Sea-Doo with a captain, fuel is in the price. A request is confirmed once the team has checked that the boat is free.',
  day: 'Your day at sea',
  steps: [
    [
      'Send a message',
      'By WhatsApp, phone or email. Say the day and how many you are, and wait for the confirmation.',
    ],
    [
      'Come to the beach',
      'Both bases are in the centre of Vourvourou, right by the water, with free parking, toilets and showers.',
    ],
    [
      'Learn the boat',
      'Before you leave, you are shown how it works and how to stay safe. On board: life jackets, a safety kit, a satellite tracker and a map of the route you open with a QR code.',
    ],
    [
      'Be back before sunset',
      'Until then, the sundeck, the icebox, the swim ladder and the music from your phone are yours. The beaches of Diaporos have no facilities, so bring water, food and shade, and take your rubbish back.',
    ],
  ],
  know: 'Good to know',
  questions: [
    [
      'Do I really not need a licence?',
      'Not for the Compass 150cc, 160e and 168pro and the Selva. Boats up to 30 hp can be rented without one. The Marinelo needs a licence or a captain, and the rest always sail with a captain.',
    ],
    [
      'Who can drive?',
      'Only the person who rented the boat and was shown how to use it.',
    ],
    ['How far can I go?', 'Up to 2 nautical miles from the coast.'],
    [
      'What if the weather is bad?',
      'Boats leave only when the wind and the sea are safe. Ask the team about the day, and they will tell you what your options are.',
    ],
    [
      'Is the boat insured?',
      'Yes, for damage to others. Damage to the boat from careless use is paid by whoever rented it, so check it together before you leave.',
    ],
    [
      'What if I need to change or cancel?',
      'Call or send a WhatsApp message as soon as you know.',
    ],
  ],
  contact: 'See you in Vourvourou',
  hello: 'Hello! I would like to rent a boat in Vourvourou.',
  call: 'Call',
  directions: 'Directions',
  phone: 'Phone',
  address: 'Address',
  place: 'Vourvourou, Sithonia 630 78, Halkidiki',
  photos: 'Photos',
  draft:
    'Draft. The map is drawn from open elevation data and is not for navigation.',
  made: 'Made with ❤️ by {lipis}',
} satisfies Text;
