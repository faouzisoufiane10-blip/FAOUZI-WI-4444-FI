export interface AttackMethod {
  id: string
  index: string
  name: string
  protocol: string
  tagline: string
  description: string
  flag: string
  glyph: string
}

export interface Tool {
  name: string
  role: string
  required: boolean
}

export interface Improvement {
  title: string
  detail: string
}

const attackMethods: AttackMethod[] = [
  {
    id: 'wps-pixie',
    index: '01',
    name: 'Pixie-Dust',
    protocol: 'WPS',
    tagline: 'Offline brute-force of the WPS PIN.',
    description:
      'The offline Pixie-Dust attack cracks a router\u2019s WPS PIN without ever sending a packet to the target. Enabled by default \u2014 force it with --wps-only --pixie.',
    flag: '--pixie',
    glyph: '\u2735',
  },
  {
    id: 'wps-pin',
    index: '02',
    name: 'PIN Attack',
    protocol: 'WPS',
    tagline: 'Online brute-force of the WPS PIN.',
    description:
      'The online PIN attack hammers the access point with WPS PIN guesses over the air. Slower than Pixie-Dust, but effective when Pixie fails. Force it with --wps-only --no-pixie.',
    flag: '--no-pixie',
    glyph: '\u2736',
  },
  {
    id: 'pmkid',
    index: '03',
    name: 'PMKID',
    protocol: 'WPA',
    tagline: 'Hash capture + offline crack. No client needed.',
    description:
      'Captures the PMKID hash directly from the access point \u2014 no waiting for a client to connect \u2014 then cracks it offline with hashcat. Enabled by default; force with --pmkid.',
    flag: '--pmkid',
    glyph: '\u2737',
  },
  {
    id: 'wpa-handshake',
    index: '04',
    name: 'Handshake',
    protocol: 'WPA',
    tagline: '4-way handshake capture + offline crack.',
    description:
      'Deauthenticates a connected client to capture the 4-way WPA handshake, then cracks it offline. Validates captures against pyrit, tshark, cowpatty, and aircrack-ng when available.',
    flag: '--no-wps',
    glyph: '\u2738',
  },
  {
    id: 'wep',
    index: '05',
    name: 'WEP',
    protocol: 'WEP',
    tagline: 'Legacy attacks: replay, chopchop, fragment, hirte.',
    description:
      'Various known attacks against WEP, including fragmentation, chop-chop, aireplay, p0841, caffe-latte, and hirte. Wifite picks the right attack for the target automatically.',
    flag: '--wep',
    glyph: '\u2739',
  },
]

const tools: Tool[] = [
  { name: 'python', role: 'Runs on python2 and python3', required: true },
  { name: 'iwconfig', role: 'Identifies devices in monitor mode', required: true },
  { name: 'ifconfig', role: 'Starts / stops wireless devices', required: true },
  { name: 'airmon-ng', role: 'Enumerates & enables monitor mode', required: true },
  { name: 'aircrack-ng', role: 'Cracks WEP caps & WPA handshakes', required: true },
  { name: 'aireplay-ng', role: 'Deauths, replays, WEP attacks', required: true },
  { name: 'airodump-ng', role: 'Target scanning & cap generation', required: true },
  { name: 'packetforge-ng', role: 'Forges capture files', required: true },
  { name: 'tshark', role: 'Detects WPS nets, inspects handshakes', required: false },
  { name: 'reaver', role: 'WPS Pixie-Dust & PIN brute-force', required: false },
  { name: 'bully', role: 'Alternative WPS attacker; fetches PSK', required: false },
  { name: 'cowpatty', role: 'Detects handshake captures', required: false },
  { name: 'pyrit', role: 'Detects handshake captures', required: false },
  { name: 'hashcat', role: 'Cracks PMKID hashes', required: false },
  { name: 'hcxdumptool', role: 'Captures PMKID hashes', required: false },
  { name: 'hcxpcaptool', role: 'Converts PMKID caps for hashcat', required: false },
]

const improvements: Improvement[] = [
  {
    title: 'Fewer bugs',
    detail:
      'Cleaner process management. Does not leave processes running in the background the way the old wifite did.',
  },
  {
    title: 'Modular, not monolithic',
    detail:
      'No longer one monolithic script. Has working unit tests. Pull requests are less painful.',
  },
  {
    title: 'Faster targeting',
    detail:
      'Access points refresh every second instead of every five \u2014 you see targets the moment they appear.',
  },
  {
    title: 'Realtime signal',
    detail:
      'Displays the live power level of the target currently under attack.',
  },
  {
    title: 'Verbose by choice',
    detail:
      'The --verbose flag (-vv, -vvv) shows every command executed and its output, so you can learn or debug.',
  },
  {
    title: 'Python 3',
    detail: 'Full Python 3 support, plus a sweet new ASCII banner.',
  },
]

export { attackMethods, tools, improvements }
