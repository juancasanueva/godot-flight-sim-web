/**
 * Facts about the game, taken from its source at commit f042953.
 * Check against the game before editing: flight/airframe/aircraft.gd (aircraft),
 * flight/destinations/picker.gd (cities), scenery/**\/airports/sites.gd (airports),
 * flight/missions/board.gd (missions), flight/main.gd (light and weather).
 */

export const site = {
  name: 'Skyline Flight',
  description:
    'A desktop flight simulator with 18 jets over San Francisco, New York, Paris, Rio de Janeiro and Cape Town. Built in Godot 4.8 and playable offline.',
  /** Set this to a public download page to switch on the download button. */
  downloadUrl: null as string | null,
};

export interface Airport {
  code: string;
  name: string;
}

export interface City {
  id: 'sf' | 'nyc' | 'paris' | 'rio' | 'cape';
  name: string;
  region: string;
  text: string;
  airports: Airport[];
}

export const cities: City[] = [
  {
    id: 'sf',
    name: 'San Francisco',
    region: 'California, United States',
    text: 'Fly under the Golden Gate, follow the cable cars downtown, or launch from an aircraft carrier west of the bridge. All five missions are set here.',
    airports: [
      { code: 'KSFO', name: 'San Francisco' },
      { code: 'KOAK', name: 'Oakland' },
      { code: 'KNGZ', name: 'NAS Alameda' },
      { code: 'KHAF', name: 'Half Moon Bay' },
      { code: 'KSQL', name: 'San Carlos' },
    ],
  },
  {
    id: 'nyc',
    name: 'New York',
    region: 'New York, United States',
    text: 'Start at Liberty Island facing Manhattan. Look for the Staten Island ferries, the Roosevelt Island tram, an airship over the East River and, after dark, Times Square.',
    airports: [
      { code: 'KJFK', name: 'John F. Kennedy' },
      { code: 'KLGA', name: 'LaGuardia' },
      { code: 'KEWR', name: 'Newark Liberty' },
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    region: 'Île-de-France, France',
    text: 'Follow the Seine past the Louvre and Notre-Dame. At night the Eiffel Tower sweeps its searchlights and glitters for one minute in every three.',
    airports: [
      { code: 'LFPG', name: 'Charles de Gaulle' },
      { code: 'LFPO', name: 'Orly' },
      { code: 'LFPB', name: 'Le Bourget' },
    ],
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro',
    region: 'Rio de Janeiro, Brazil',
    text: 'Pass Christ the Redeemer, then drop to Copacabana. Cable cars climb Sugarloaf, and hang gliders circle down from Pedra Bonita by day.',
    airports: [
      { code: 'SBGL', name: 'Galeão' },
      { code: 'SBRJ', name: 'Santos Dumont' },
      { code: 'SBJR', name: 'Jacarepaguá' },
    ],
  },
  {
    id: 'cape',
    name: 'Cape Town',
    region: 'Western Cape, South Africa',
    text: 'Come in over DHL Stadium from Table Bay and follow the cable cars up Table Mountain. On fair afternoons the “tablecloth” cloud pours over the top.',
    airports: [
      { code: 'FACT', name: 'Cape Town International' },
      { code: 'FAYP', name: 'Ysterplaat' },
    ],
  },
];

export interface Aircraft {
  id: string;
  label: string;
  name: string;
}

export const aircraft: Aircraft[] = [
  { id: 'falcon', label: 'F-16', name: 'Fighting Falcon' },
  { id: 'hornet', label: 'F/A-18F', name: 'Super Hornet' },
  { id: 'eagle', label: 'F-15EX', name: 'Eagle II' },
  { id: 'strike', label: 'F-15E', name: 'Strike Eagle' },
  { id: 'tomcat', label: 'F-14', name: 'Tomcat' },
  { id: 'flanker', label: 'Su-35', name: 'Flanker' },
  { id: 'barak', label: 'F-16C', name: 'Barak II' },
  { id: 'fulcrum', label: 'MiG-29', name: 'Fulcrum' },
  { id: 'flagon', label: 'Su-15TM', name: 'Flagon' },
  { id: 'warthog', label: 'A-10', name: 'Thunderbolt II' },
  { id: 'raptor', label: 'F-22', name: 'Raptor' },
  { id: 'felon', label: 'Su-57', name: 'Felon' },
  { id: 'lightning', label: 'F-35', name: 'Lightning II' },
  { id: 'widow', label: 'YF-23', name: 'Black Widow II' },
  { id: 'kurnass', label: 'F-4E', name: 'Kurnass' },
  { id: 'gripen', label: 'JAS 39', name: 'Gripen' },
  { id: 'typhoon', label: 'EF-2000', name: 'Typhoon' },
  { id: 'mirage', label: 'M-2000', name: 'Mirage 2000' },
];

export interface Cockpit {
  /** Aircraft whose seat this is. The first one is in the footage. */
  jets: string[];
  text: string;
}

/** The cockpits, from flight/cockpit/README.md. Every aircraft is in one of them. */
export const cockpits: Cockpit[] = [
  {
    jets: ['falcon', 'barak'],
    text: 'A clear bubble canopy with no frame in front. The F-16C Barak II has the same cockpit.',
  },
  {
    jets: ['hornet'],
    text: 'Three displays, a touchscreen under the head-up display, and three bent mirrors around the bow.',
  },
  {
    jets: ['eagle'],
    text: 'One touch display from side to side. Click to split it into two, five or eight windows.',
  },
  {
    jets: ['strike'],
    text: 'A green display on each side, a color one between your knees, and round standby dials.',
  },
  {
    jets: ['tomcat'],
    text: 'Two green displays, one above the other, with round dials and engine tapes on a pale panel.',
  },
  {
    jets: ['flanker'],
    text: 'Two wide displays in blue enamel, with Russian symbols and metric units.',
  },
  {
    jets: ['fulcrum'],
    text: 'Round dials and tapes on a bright green panel, a small map screen and a tall column of warning lights.',
  },
  {
    jets: ['warthog'],
    text: 'A row of large bolts across the bow, two color displays and round gauges for both engines.',
  },
  {
    jets: ['raptor'],
    text: 'One piece of glass, with no frame and no mirrors, over three large displays.',
  },
  {
    jets: ['felon'],
    text: 'One display across the whole teal panel, and a second one with green keys above it.',
  },
  {
    jets: ['lightning'],
    text: 'No head-up display. Speed, height and targets appear in the pilot’s helmet.',
  },
  {
    jets: ['kurnass'],
    text: 'A round radar scope under a hood, a gunsight glass above it, and worn black and grey panels.',
  },
  {
    jets: ['gripen'],
    text: 'Three tall displays, with the moving map in the middle, right behind the stick.',
  },
  {
    jets: ['typhoon'],
    text: 'Three large displays, and keys whose words change with the page.',
  },
  {
    jets: ['mirage'],
    text: 'A green radar display among round dials on a black panel, with its labels in French.',
  },
  {
    jets: ['flagon'],
    text: 'An oval windscreen, a gunsight that hangs from the bow, and a radar scope deep in a rubber hood.',
  },
  {
    jets: ['widow'],
    text: 'A pale blue-grey panel with two color displays, amber lines between them and a touchscreen behind the stick.',
  },
];

/** Briefing text is verbatim from the in-game mission board. */
export const missions = [
  {
    name: 'Breakaway',
    kind: 'Air to air',
    brief:
      'Destroy all three drones before time runs out. Keep each aircraft in the seeker ring as it breaks.',
  },
  {
    name: 'Iron Valley',
    kind: 'Ground attack',
    brief:
      'Destroy four tanks before time runs out. Fire your Mavericks when the sight reads SHOOT.',
  },
  {
    name: 'Guardian',
    kind: 'Escort',
    brief:
      'Escort the commuter for the full 60 seconds. Stay within 550 m for at least 40 seconds in total.',
  },
  {
    name: 'Ravine Marin',
    kind: 'Low level',
    brief: 'Fly through all eight gates in order. Cross each gate below 120 m above the terrain.',
  },
  {
    name: 'TOTAL WAR',
    kind: 'Solo defense',
    brief:
      'Defend San Francisco alone against Russian forces. Destroy 16 Su-35s, 24 tanks and 8 ships in 12 minutes.',
  },
];

/** The four times of day the game steps through with U. */
export const lights = [
  { id: '0700', time: '07:00' },
  { id: '1200', time: '12:00' },
  { id: '1730', time: '17:30' },
  { id: '2300', time: '23:00' },
] as const;

export const controls = [
  { keys: ['W', 'S'], action: 'Throttle up and down' },
  { keys: ['←', '→'], action: 'Bank and turn' },
  { keys: ['↓', '↑'], action: 'Pull up and dive' },
  { keys: ['Q', 'E'], action: 'Turn without banking' },
  { keys: ['I'], action: 'Step into the cockpit' },
  { keys: ['U'], action: 'Change the time of day' },
  { keys: ['B'], action: 'Change the weather' },
  { keys: ['M'], action: 'Open the flight map' },
  { keys: ['L'], action: 'Replay the last 20 seconds' },
  { keys: ['P'], action: 'Take a photo' },
];
