/**
 * Facts about the game, taken from its source at commit 57edc1b (v1.2.0).
 * Check against the game before editing: flight/airframe/aircraft.gd (aircraft),
 * flight/destinations/picker.gd (cities), scenery/**\/airports/sites.gd (airports),
 * flight/missions/board.gd (missions), flight/campaign/ (TOTAL WAR), flight/radio/ (voices),
 * flight/airframe/envelope.gd (realistic flight),
 * flight/dogfight/ and flight/ejection/ (combat),
 * flight/director/service.gd (ground crew), flight/controls.gd (keys),
 * flight/main.gd (light and weather).
 */

export const site = {
  name: 'Skyline Flight',
  description:
    'Fly and fight in 20 jets over San Francisco, New York, Paris, Rio de Janeiro and Cape Town. A flight simulator for Windows, macOS and Linux, built in Godot 4.8 and playable offline.',
};

export interface Build {
  system: string;
  needs: string;
  /** All parts are needed. GitHub takes no file as large as the whole game. */
  parts: { file: string; bytes: number }[];
  steps: string;
  commands?: string[];
}

const repo = 'https://github.com/juancasanueva/godot-flight-sim/releases';

const version = '1.2.0';

/** The downloads, from the release notes and the files of this version on GitHub. */
export const release: { version: string; page: string; files: string; builds: Build[] } = {
  version,
  page: `${repo}/tag/v${version}`,
  files: `${repo}/download/v${version}`,
  builds: [
    {
      system: 'Windows',
      needs: '64-bit Windows (x64)',
      parts: [
        { file: `Skyline-Flight-v${version}-windows-x86_64.zip.001`, bytes: 1992294400 },
        { file: `Skyline-Flight-v${version}-windows-x86_64.zip.002`, bytes: 1992294400 },
        { file: `Skyline-Flight-v${version}-windows-x86_64.zip.003`, bytes: 96759637 },
      ],
      steps:
        'Open the .zip.001 file with 7-Zip and extract everything, then run Skyline-Flight.exe. The game is not signed, so Windows may show a warning.',
    },
    {
      system: 'macOS',
      needs: 'macOS 13 or newer on Apple Silicon, macOS 11 or newer on Intel',
      parts: [
        { file: `Skyline-Flight-v${version}-macos-universal.dmg`, bytes: 2097456565 },
        { file: `Skyline-Flight-v${version}-macos-universal.002.dmgpart`, bytes: 2023212095 },
      ],
      steps: 'Open the .dmg file and drag Skyline Flight to Applications. The game is signed, and notarized by Apple.',
    },
    {
      system: 'Linux',
      needs: '64-bit Linux (x86_64)',
      parts: [
        { file: `Skyline-Flight-v${version}-linux-x86_64.tar.gz.001`, bytes: 1992294400 },
        { file: `Skyline-Flight-v${version}-linux-x86_64.tar.gz.002`, bytes: 1992294400 },
        { file: `Skyline-Flight-v${version}-linux-x86_64.tar.gz.003`, bytes: 92359421 },
      ],
      steps: 'Join and extract the three parts, then start the game:',
      commands: [
        `cat Skyline-Flight-v${version}-linux-x86_64.tar.gz.00? | tar -xz`,
        './Skyline-Flight/Skyline-Flight.x86_64',
      ],
    },
  ],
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
    text: 'Fly under the Golden Gate, follow the cable cars downtown, or launch from an aircraft carrier west of the bridge. All six missions can be flown here, four of them only here.',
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
      { code: 'KTEB', name: 'Teterboro' },
      { code: 'KNOP', name: 'Floyd Bennett Field' },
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
      { code: 'FAWF', name: 'Wingfield' },
      { code: 'FAYF', name: 'Youngsfield' },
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
  { id: 'rafale', label: 'Rafale M', name: 'Dassault Rafale' },
  { id: 'fishbed', label: 'MiG-21bis', name: 'Fishbed' },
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
  {
    jets: ['rafale'],
    text: 'A tall display between two touchscreens, the stick at your right hand, and the refuelling probe outside.',
  },
  {
    jets: ['fishbed'],
    text: 'Turquoise all over, with a round bow, labels in Russian and a big black gunsight that has a table of figures taped to it.',
  },
];

/** Briefing text is verbatim from the in-game mission board, except that TOTAL WAR names all three of its cities. */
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
    name: 'Dogfight',
    kind: 'Air combat',
    brief:
      'Fighters hunt you in waves of four, without end. Shoot down as many as you can before they get you.',
  },
  {
    name: 'TOTAL WAR',
    kind: 'Campaign',
    brief:
      'One long war for San Francisco, New York or Cape Town, with or without you. Take a seat in any flight, or plan a mission of your own.',
  },
];

/** The TOTAL WAR campaign, from flight/campaign/theatres/, roster.gd and screen/keys.gd. */
export const campaign = {
  /** One war per city, with who holds the airfields when it begins. Losing `home` ends the war. */
  theatres: [
    {
      map: 'war-bay',
      city: 'San Francisco',
      story: 'The invasion landed at Montara. It holds the peninsula, Marin and Richmond.',
      home: 'NAS Alameda',
      ours: ['NAS Alameda', 'Oakland International'],
      theirs: ['San Francisco International', 'San Carlos', 'Half Moon Bay'],
    },
    {
      map: 'war-york',
      city: 'New York',
      story: 'The invasion landed on Coney Island and the Rockaways. It holds most of Queens and Brooklyn.',
      home: 'Newark Liberty',
      ours: ['Newark Liberty', 'Teterboro'],
      theirs: ['John F. Kennedy', 'LaGuardia', 'Floyd Bennett Field'],
    },
    {
      map: 'war-cape',
      city: 'Cape Town',
      story: 'The invasion landed in False Bay and on Robben Island. The mountains are yours, and radar cannot see through them.',
      home: 'Ysterplaat',
      ours: ['Ysterplaat', 'Wingfield'],
      theirs: ['Cape Town International', 'Youngsfield'],
    },
  ],
  /** Keys on the map, with the speed of the clock that each one sets. */
  speeds: [
    { key: '2', speed: '1x' },
    { key: '3', speed: '5x' },
    { key: '4', speed: '30x' },
    { key: '5', speed: '120x' },
  ],
  /** Keys in flight. A key that is hard to read also has its name. */
  flight: [
    { key: 'M', action: 'Open the war map. The flight waits.' },
    { key: ',', name: 'comma', action: 'Send your wingmen at your target.' },
    { key: '.', name: 'period', action: 'Call your wingmen back.' },
  ],
  /** Notes are verbatim from the game. */
  levels: [
    { name: 'Recruit', note: 'The invasion is thin and its pilots are green.' },
    { name: 'Veteran', note: 'An even war. What you do decides it.' },
    { name: 'Ace', note: 'Fresh regiments, the best pilots and more missiles.' },
  ],
  tasks: [
    { title: 'Against aircraft', items: ['Combat air patrol', 'Fighter sweep', 'Escort', 'Interception'] },
    {
      title: 'Against the ground and ships',
      items: [
        'Suppression of air defences',
        'Strike',
        'Airfield attack',
        'Close air support',
        'Interdiction',
        'Attack on ships',
      ],
    },
    { title: 'With a camera', items: ['Reconnaissance'] },
  ],
};

/** The enemy pilots of the Dogfight, from flight/dogfight/pilots.gd. */
export const pilots = [
  { name: 'Rookies', jet: 'MiG-29', medal: 'bronze' },
  { name: 'Veterans', jet: 'Su-35', medal: 'silver' },
  { name: 'Aces', jet: 'Su-57', medal: 'gold' },
] as const;

/**
 * Calls of the radio, from flight/radio/script.py. The recordings are public/film/radio/<id>.m4a, made by the
 * `radio` shot in scripts/film/shots.json, and `text` is word for word what each one says.
 */
export const calls = [
  {
    id: 'magic',
    who: 'Magic',
    text: 'Skyline 1, Magic, two bandits, bearing 040, 12 miles, coming at you.',
    role: 'The AWACS controller finds the enemy for you. In TOTAL WAR, that takes one of your AWACS flights in the air.',
  },
  {
    id: 'two',
    who: 'Two',
    text: 'Two, Fox two!',
    role: 'Your wingmen in TOTAL WAR call their shots, answer your orders and warn you.',
  },
  {
    id: 'back',
    who: 'Back seat',
    text: 'Missile! On our six!',
    role: 'In a jet with two seats, someone looks behind you.',
  },
  {
    id: 'bay',
    who: 'Tower',
    text: 'Skyline 1, Alameda Tower, wind calm, runway 13, cleared for take-off.',
    role: 'Every airfield in the five cities has a tower that clears you to take off and land.',
  },
  {
    id: 'paddles',
    who: 'Paddles',
    text: 'Got the three wire. Perfect trap!',
    role: 'The landing signal officer guides you down to the aircraft carrier.',
  },
  {
    id: 'cockpit',
    who: 'Your jet',
    text: 'Pull up! Pull up!',
    role: 'The cockpit warns you about the ground, a fire and your last decoys.',
  },
];

/** Limits in the realistic flight model, from flight/airframe/envelope.gd: Mach, metres and g. */
export const limits = [
  { jet: 'warthog', mach: 0.62, ceiling: 13700, g: 7.3 },
  { jet: 'rafale', mach: 1.8, ceiling: 15300, g: 9 },
  { jet: 'falcon', mach: 2, ceiling: 15500, g: 9 },
  { jet: 'fishbed', mach: 2.05, ceiling: 17800, g: 7 },
  { jet: 'raptor', mach: 2.25, ceiling: 19800, g: 9 },
  { jet: 'tomcat', mach: 2.3, ceiling: 16200, g: 6.5 },
  { jet: 'eagle', mach: 2.4, ceiling: 18000, g: 9 },
];

/** Ground crew in the hangar, from flight/director/crew.gd and service.gd. */
export const crew = [
  { role: 'Marshaller', job: 'Waves the jet ahead with two lit wands.' },
  { role: 'Inspector', job: 'Checks the jet with a clipboard and pen.' },
  { role: 'Mechanic', job: 'Works on the right main wheel with a wrench.' },
  { role: 'Driver', job: 'Sits at the wheel of the tow tractor.' },
  { role: 'Fitter', job: 'Works on a valve at the bench.' },
];

/** The four times of day the game steps through with U. */
export const lights = [
  { id: '0700', time: '07:00' },
  { id: '1200', time: '12:00' },
  { id: '1730', time: '17:30' },
  { id: '2300', time: '23:00' },
] as const;

export interface Control {
  /** Alternatives, or a combination such as `Shift+X`. */
  keys: string[];
  action: string;
}

export const controls: { title: string; items: Control[] }[] = [
  {
    title: 'Fly',
    items: [
      { keys: ['W', 'S'], action: 'Throttle up and down' },
      { keys: ['←', '→'], action: 'Bank and turn' },
      { keys: ['↓', '↑'], action: 'Pull up and dive' },
      { keys: ['Q', 'E'], action: 'Turn without banking' },
      { keys: ['Backspace'], action: 'Hold to eject' },
    ],
  },
  {
    title: 'Fight',
    items: [
      { keys: ['Space'], action: 'Fire the gun or a missile' },
      { keys: ['Z'], action: 'Change weapon' },
      { keys: ['T'], action: 'Next target' },
      { keys: ['X'], action: 'Flares, in the Dogfight and TOTAL WAR' },
      { keys: ['Shift+X'], action: 'Chaff, in the Dogfight and TOTAL WAR' },
    ],
  },
  {
    title: 'Cockpit',
    items: [
      { keys: ['I'], action: 'Step into the cockpit' },
      { keys: ['J'], action: 'Lean in to the panel' },
      { keys: ['Wheel'], action: 'Zoom in and out' },
      { keys: ['-', '='], action: 'Change the display page' },
    ],
  },
  {
    title: 'World and settings',
    items: [
      { keys: ['U'], action: 'Change the time of day' },
      { keys: ['B'], action: 'Change the weather' },
      { keys: ['M'], action: 'Open the flight map, or the war map in TOTAL WAR' },
      { keys: ['L'], action: 'Replay the last 20 seconds' },
      { keys: ['R'], action: 'Restart the flight. In the air, press it twice' },
      { keys: ['N'], action: 'Switch the radio off and on' },
      { keys: ['P'], action: 'Photo mode, where J saves the picture' },
      { keys: ['F2'], action: 'Settings and joystick' },
    ],
  },
];

/** What you can do in every cockpit, from flight/cockpit/README.md. */
export const cockpitControls: { keys?: string[]; mouse?: string; action: string }[] = [
  { mouse: 'Click', action: 'Set switches and use the displays in flight. Point at a switch and a ring shows its name.' },
  { mouse: 'Mouse wheel', action: 'Zoom in to read an instrument up close, or out. J goes back to the usual view.' },
  {
    keys: ['J'],
    action: 'Lean in to read the panel, and back. If you steer with the mouse, this frees it for the switches.',
  },
  { keys: ['-', '='], action: 'Change the page on a display, for example from the radar to the map.' },
];
