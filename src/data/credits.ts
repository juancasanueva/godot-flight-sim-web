/**
 * Third-party assets and data in the game at commit 06482f6, compiled from the
 * credits in models/README.md, flight/campaign/README.md, flight/radio/README.md and the scenery READMEs.
 *
 * The F-16, F/A-18F and Su-35 are not credited in the game repo. They were
 * matched to their Sketchfab pages by download file name.
 */

export const licences = {
  'Apache License 2.0': 'https://www.apache.org/licenses/LICENSE-2.0',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-NC 4.0': 'https://creativecommons.org/licenses/by-nc/4.0/',
  'CC BY-NC-SA 4.0': 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  MIT: 'https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md',
  'MIT License': 'https://github.com/thewh1teagle/kokoro-onnx/blob/main/LICENSE',
  'SIL OFL 1.1': 'https://openfontlicense.org',
} as const;

export interface ModelCredit {
  title: string;
  usedFor: string;
  /** Left out when the source publishes under its own name. */
  author?: string;
  url: string;
  licence: keyof typeof licences;
}

const sf = 'https://sketchfab.com/3d-models/';

export const aircraftCredits: ModelCredit[] = [
  { title: 'F-16 Fighting Falcon - Fighter Jet - Free', usedFor: 'F-16', author: 'bohmerang', url: sf + 'f-16-fighting-falcon-fighter-jet-free-f0b00989e5634764848ef2c235c64db5', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Boeing F/A-18F Super Hornet - Free', usedFor: 'F/A-18F', author: 'bohmerang', url: sf + 'boeing-fa-18f-super-hornet-free-447caa975f534554a83f70f0877b73fb', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-15EX Eagle II with AIM-9M and AIM-120C', usedFor: 'F-15EX', author: 'Jeyhun1985', url: sf + 'f-15ex-eagle-ii-with-aim-9m-and-aim-120c-f4fdc58333bd4fddbc8dcf999005d750', licence: 'CC BY 4.0' },
  { title: 'McDonnell Douglas F-15 Eagle Fighter Jet', usedFor: 'F-15E', author: 'Muhamad Mirza Arrafi', url: sf + 'mcdonnell-douglas-f-15-eagle-fighter-jet-703a300c4e0546429a9f9038b3344a5d', licence: 'CC BY 4.0' },
  { title: 'Grumman F-14 Tomcat Fighter Jet', usedFor: 'F-14', author: 'Muhamad Mirza Arrafi', url: sf + 'grumman-f-14-tomcat-fighter-jet-ea556e61aebf4153b9b34cdb3a64b559', licence: 'CC BY 4.0' },
  { title: 'Sukhoi Su-35 - Fighter Jet - Free', usedFor: 'Su-35', author: 'bohmerang', url: sf + 'sukhoi-su-35-fighter-jet-free-3213a404e5cb4fb68f778b9acae5109c', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-16C Barak II', usedFor: 'F-16C', author: 'Jeyhun1985', url: sf + 'f-16c-barak-ii-254d71878cd24eb0915c0bb04147bcba', licence: 'CC BY 4.0' },
  { title: 'MiG-29 - Fighter Jet - Free', usedFor: 'MiG-29', author: 'bohmerang', url: sf + 'mig-29-fighter-jet-free-0a21787096244220b246ec8747e7b09c', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Sukhoi Su-15TM', usedFor: 'Su-15TM', author: 'Tim Samedov', url: sf + 'sukhoi-su-15tm-3403b6f0f47d428eb2dd098f864d9ae1', licence: 'CC BY 4.0' },
  { title: 'A-10 Thunderbolt II - Free', usedFor: 'A-10', author: 'bohmerang', url: sf + 'a-10-thunderbolt-ii-free-f297968397534b59bd41fe989497ffcb', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-22 Raptor - Fighter Jet - Free', usedFor: 'F-22', author: 'bohmerang', url: sf + 'f-22-raptor-fighter-jet-free-508de5c48845456bb033fb267ebe1d1e', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Sukhoi Su-57 Felon - Fighter Jet - Free', usedFor: 'Su-57', author: 'bohmerang', url: sf + 'sukhoi-su-57-felon-fighter-jet-free-59995d6f34ba4bb7990195be3a745fc5', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-35 Lightning II - Fighter Jet - Free', usedFor: 'F-35', author: 'bohmerang', url: sf + 'f-35-lightning-ii-fighter-jet-free-b1ab1c0090e34b0fbfe667e706023e6d', licence: 'CC BY-NC-SA 4.0' },
  { title: 'YF-23 Black Widow II - Fighter Jet - FREE', usedFor: 'YF-23', author: 'bohmerang', url: sf + 'yf-23-black-widow-ii-fighter-jet-free-f61b51dbfb684db6acf14435bac8cd3c', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-4E Kurnass with GBU-15', usedFor: 'F-4E airframe', author: 'Jeyhun1985', url: sf + 'f-4e-kurnass-with-gbu-15-f083cf5f4d7b434c90f36d3ea9ae8bb9', licence: 'CC BY 4.0' },
  { title: 'F-4 Phantom II - Fighter Jet - Free', usedFor: 'F-4E landing gear', author: 'bohmerang', url: sf + 'f-4-phantom-ii-fighter-jet-free-f0b9ac8bdab149f3b75352a9f4f4e1c8', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Saab JAS 39 Gripen - Fighter Jet - Free', usedFor: 'JAS 39', author: 'bohmerang', url: sf + 'saab-jas-39-gripen-fighter-jet-free-03d4f4f0f7e94f469299ba7db4c707c4', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Eurofighter Typhoon - Fighter Jet - Free', usedFor: 'EF-2000', author: 'bohmerang', url: sf + 'eurofighter-typhoon-fighter-jet-free-992bcc8987964ca09d55410330aa8579', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Dassault Mirage 2000 - Fighter Jet - Free', usedFor: 'M-2000', author: 'bohmerang', url: sf + 'dassault-mirage-2000-fighter-jet-free-aca93654c4684c5282e723c5b2999f67', licence: 'CC BY-NC-SA 4.0' },
  { title: 'Dassault Rafale M - Fighter Jet - Free', usedFor: 'Rafale M', author: 'bohmerang', url: sf + 'dassault-rafale-m-fighter-jet-free-0abf2465adb04bc8bc638688fa54ce21', licence: 'CC BY-NC-SA 4.0' },
  { title: '1972 MiG-21bis', usedFor: 'MiG-21bis', author: 'OUTPISTON', url: sf + '1972-mig-21bis-0fdbda95ec1a4121863fff5065c2fc51', licence: 'CC BY-NC-SA 4.0' },
];

export const equipmentCredits: ModelCredit[] = [
  { title: 'USS Enterprise CVN-65 Aircraft Carrier', usedFor: 'Aircraft carrier', author: 'Muhamad Mirza Arrafi', url: sf + 'uss-enterprise-cvn-65-aircraft-carrier-f1b46fa2de8f409cbbe693f7f10dc3b8', licence: 'CC BY 4.0' },
  { title: 'Weapons Loader', usedFor: 'Hangar loader', author: 'Sengchor', url: sf + 'weapons-loader-016ca0f9b98b4ffbbe0e55f235bef496', licence: 'CC BY 4.0' },
  { title: 'US Weapon Pack', usedFor: 'Aircraft stores', author: 'Rhine_Lab_Muelsyse', url: sf + 'us-weapon-pack-c0783151b0024554a97d8ed6e5082745', licence: 'CC BY 4.0' },
  { title: 'Russian weapon pack', usedFor: 'Su-35 and MiG-29 stores', author: 'Rhine_Lab_Muelsyse', url: sf + 'russian-weapon-pack-af00b7135a184ecfb2812a0e54458a8a', licence: 'CC BY 4.0' },
  { title: 'Missile & Bomb Collection - Fighter Jets - Free', usedFor: 'A-10 stores', author: 'bohmerang', url: sf + 'missile-bomb-collection-fighter-jets-free-d203b678424a43568703bf85ba680f47', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-16C BLK 52 SEAD Loadout', usedFor: 'F-16 pylons, tanks and pods', author: 'billsnavycareer', url: sf + 'f-16c-blk-52-sead-loadout-f0092ec4cb05448eafa5d7d8a27f5c78', licence: 'CC BY 4.0' },
  { title: 'GBU-24 Paveway III LGB', usedFor: 'F-4E stores', author: 'Jeyhun1985', url: sf + 'gbu-24-paveway-iii-lgb-37a8bfd4ac6346ecb54690c6cabbcdc9', licence: 'CC BY 4.0' },
  { title: 'Mirage 2000-5F with SAMP type 25', usedFor: 'M-2000 bombs and centre pylon', author: 'Jeyhun1985', url: sf + 'mirage-2000-5f-with-samp-type-25-02586a14267a4ddb9bf3e16cb5a7239c', licence: 'CC BY 4.0' },
  { title: 'Dassault Mirage-5F', usedFor: 'M-2000 and Rafale M missiles', author: 'OUTPISTON', url: sf + 'dassault-mirage-5f-3327b63338eb4a93bd5892d565f5f5b3', licence: 'CC BY-NC-SA 4.0' },
  { title: 'F-4E Kurnass with AGM-62A Walleye I', usedFor: 'F-4E pylons and stores', author: 'Jeyhun1985', url: sf + 'f-4e-kurnass-with-agm-62a-walleye-i-1d523217d9a94884a1bab4d50995f361', licence: 'CC BY 4.0' },
  { title: 'QinetiQ Banshee Flight Military Drone', usedFor: 'Target drones', author: 'Muhamad Mirza Arrafi', url: sf + 'qinetiq-banshee-flight-military-drone-af7b7cdb9f524420a0e4f533388c8360', licence: 'CC BY 4.0' },
  { title: 'Strike Fighters tanks pack', usedFor: 'Target tanks', author: '42manako', url: sf + 'strike-fighters-tanks-pack-09d9e877167d4124adff9eb7b0410956', licence: 'CC BY-NC 4.0' },
  { title: 'T-22', usedFor: 'Target ships', author: 'ThomasBeerens', url: sf + 't-22-3e6572a1dcee4ab3b252a67a60d5d6f7', licence: 'CC BY-NC 4.0' },
];

/**
 * People, scans and lettering, from "Hangar 07", "Pilots", "Surfaces of the baked cockpits" and
 * "Campaign" in models/README.md, and flight/campaign/README.md.
 */
export const materialCredits: ModelCredit[] = [
  { title: 'Microsoft Rocketbox', usedFor: 'Pilot, ground crew and their recorded movement. © 2020 Microsoft', author: 'Microsoft', url: 'https://github.com/microsoft/Microsoft-Rocketbox', licence: 'MIT' },
  { title: 'Poly Haven', usedFor: 'Hangar equipment, surfaces, hand tools and the airfield panorama', url: 'https://polyhaven.com', licence: 'CC0 1.0' },
  { title: 'ambientCG', usedFor: 'Wear on the hangar vehicles, pilot gear, cockpits, and campaign vehicles and installations', url: 'https://ambientcg.com', licence: 'CC0 1.0' },
  { title: 'Inter', usedFor: 'Cockpit lettering', url: 'https://rsms.me/inter/', licence: 'SIL OFL 1.1' },
  { title: 'Barlow Condensed', usedFor: 'Lettering of the campaign map', author: 'The Barlow Project Authors', url: 'https://github.com/jpt/barlow', licence: 'SIL OFL 1.1' },
  { title: 'IBM Plex Mono', usedFor: 'Numbers on the campaign map', author: 'IBM Corp.', url: 'https://github.com/IBM/plex', licence: 'SIL OFL 1.1' },
];

/** The voices on the radio, from flight/radio/README.md. */
export const voiceCredits: ModelCredit[] = [
  { title: 'Kokoro-82M', usedFor: 'Speech model that made every voice. Nobody was recorded or imitated for the game', author: 'hexgrad', url: 'https://huggingface.co/hexgrad/Kokoro-82M', licence: 'Apache License 2.0' },
  { title: 'kokoro-onnx', usedFor: 'Runs the speech model', author: 'thewh1teagle', url: 'https://github.com/thewh1teagle/kokoro-onnx', licence: 'MIT License' },
  { title: 'Koniwa', usedFor: 'Part of the training data of Kokoro-82M', url: 'https://github.com/koniwa/koniwa', licence: 'CC BY 3.0' },
  { title: 'SIWIS', usedFor: 'Part of the training data of Kokoro-82M', url: 'https://datashare.ed.ac.uk/handle/10283/2353', licence: 'CC BY 4.0' },
];

export interface DataCredit {
  name: string;
  url: string;
  usedFor: string;
  notice: string;
}

export const dataCredits: DataCredit[] = [
  { name: 'OpenStreetMap', url: 'https://www.openstreetmap.org/copyright', usedFor: 'Buildings, roads, shorelines and trees in all five cities, and streets on the campaign map', notice: '© OpenStreetMap contributors, available under the Open Database License (ODbL).' },
  { name: 'OpenMapTiles and OpenFreeMap', url: 'https://openmaptiles.org/', usedFor: 'Map tiles in all five cities', notice: '© OpenMapTiles, data from OpenStreetMap contributors (ODbL). Tiles from OpenFreeMap.' },
  { name: 'Terrain Tiles', url: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md', usedFor: 'Elevation in all five cities, and the relief of the campaign map', notice: 'United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data: U.S. National Oceanic and Atmospheric Administration.' },
  { name: 'USGS The National Map', url: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer', usedFor: 'Aerial imagery of San Francisco and New York', notice: 'USDA, USGS The National Map: Orthoimagery. Data refreshed June 2024.' },
  { name: 'IGN Géoplateforme', url: 'https://cartes.gouv.fr/decouvrir/rechercher-une-donnee/', usedFor: 'Aerial imagery of Paris', notice: '© IGN, Géoplateforme.' },
  { name: 'Copernicus Sentinel-2', url: 'https://cds.climate.copernicus.eu/licences/ec-sentinel', usedFor: 'Satellite imagery of Rio de Janeiro and Cape Town', notice: 'Contains modified Copernicus Sentinel data 2026.' },
  { name: 'EOxCloudless', url: 'https://cloudless.eox.at', usedFor: 'Optional online imagery of Rio de Janeiro and Cape Town', notice: 'EOxCloudless by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016), CC BY 4.0.' },
  { name: 'DataSF', url: 'https://data.sfgov.org/d/3psu-pn9h', usedFor: 'San Francisco streets and building footprints', notice: 'City and County of San Francisco, Open Data Commons Public Domain Dedication and License.' },
  { name: 'OurAirports', url: 'https://ourairports.com/data/', usedFor: 'Runways in San Francisco, Paris, Rio de Janeiro and Cape Town', notice: 'Public domain.' },
  { name: 'Royal Navy Research Archive', url: 'https://www.royalnavyresearcharchive.org.uk/FAA-Bases/Wingfield.htm', usedFor: 'Runways of Wingfield in Cape Town', notice: 'Historical record of the station.' },
  { name: 'FAA', url: 'https://www.faa.gov/air_traffic/flight_info/aeronav/aero_data/', usedFor: 'Runways in New York and around San Francisco Bay', notice: 'FAA NASR data of 26 November 2026, and FAA data via AirNav.' },
  { name: 'Omarchy Elsewhen', url: '', usedFor: 'Coastlines on the city picker globe', notice: 'Adapted from its world.json.' },
];
