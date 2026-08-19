import { createFileRoute } from '@tanstack/react-router'
import { attackMethods, tools, improvements } from '@/data/content'

export const Route = createFileRoute('/')({
  component: Landing,
})

function Landing() {
  return (
    <div className="relative min-h-screen">
      <SweepOverlay />
      <Nav />
      <Hero />
      <Ticker />
      <AttackMethods />
      <Divider label="// requirements" />
      <Requirements />
      <Divider label="// what changed" />
      <Improvements />
      <Divider label="// install" />
      <Install />
      <Footer />
    </div>
  )
}

/* ============ Background sweep ============ */

function SweepOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 radial-fade" />
      <div
        className="scan-sweep absolute left-0 right-0 h-24"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(92,255,143,0.04), transparent)',
        }}
      />
    </div>
  )
}

/* ============ Navigation ============ */

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-3">
          <Glyph />
          <span className="font-mono text-sm font-bold tracking-tight text-[var(--ink)]">
            wifite<span className="text-[var(--phosphor)]">2</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-xs font-medium text-[var(--ink-dim)] md:flex">
          <a href="#attacks" className="transition-colors hover:text-[var(--phosphor)]">attacks</a>
          <a href="#requirements" className="transition-colors hover:text-[var(--phosphor)]">requirements</a>
          <a href="#changelog" className="transition-colors hover:text-[var(--phosphor)]">what's new</a>
          <a href="#install" className="transition-colors hover:text-[var(--phosphor)]">install</a>
        </nav>
        <a
          href="#install"
          className="btn-ghost rounded-sm px-3 py-1.5 font-mono text-xs font-semibold"
        >
          $ ./run
        </a>
      </div>
    </header>
  )
}

function Glyph() {
  return (
    <span className="grid h-7 w-7 place-items-center border border-[var(--line-bright)] bg-[var(--bg-elev)]">
      <span className="font-mono text-xs font-bold text-[var(--phosphor)] phosphor-glow">wf</span>
    </span>
  )
}

/* ============ Hero ============ */

function Hero() {
  return (
    <section id="top" className="relative z-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pb-24 pt-16 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        {/* Left: headline */}
        <div className="relative">
          <div className="fade-up flex items-center gap-3" style={{ animationDelay: '0.05s' }}>
            <span className="h-2 w-2 rounded-full bg-[var(--phosphor)] pulse-dot" />
            <span className="section-tag">v2.2.1 // rewrite of wifite</span>
          </div>

          <h1
            className="font-display fade-up mt-6 text-5xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-6xl md:text-7xl"
            style={{ animationDelay: '0.12s' }}
          >
            Wireless
            <br />
            auditing,
            <br />
            <span className="text-[var(--phosphor)] phosphor-glow flicker">automated.</span>
          </h1>

          <p
            className="fade-up mt-7 max-w-xl text-base leading-relaxed text-[var(--ink-dim)] md:text-lg"
            style={{ animationDelay: '0.2s' }}
          >
            Wifite runs existing wireless-auditing tools for you. Stop memorizing
            command arguments and switches. Pick your targets, and wifite
            automatically tries every known method for retrieving a router's
            password.
          </p>

          <div
            className="fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '0.28s' }}
          >
            <a
              href="#install"
              className="btn-primary rounded-sm px-6 py-3 font-mono text-sm"
            >
              git clone &amp; run
            </a>
            <a
              href="#attacks"
              className="btn-ghost rounded-sm px-6 py-3 font-mono text-sm font-semibold"
            >
              see the attacks
            </a>
          </div>

          <div
            className="fade-up mt-10 flex flex-wrap gap-x-7 gap-y-2 font-mono text-xs text-[var(--ink-faint)]"
            style={{ animationDelay: '0.36s' }}
          >
            <span><span className="text-[var(--phosphor-dim)]">→</span> Kali Linux &amp; ParrotSec</span>
            <span><span className="text-[var(--phosphor-dim)]">→</span> python2 &amp; python3</span>
            <span><span className="text-[var(--phosphor-dim)]">→</span> GPL-2.0</span>
            <span><span className="text-[var(--phosphor-dim)]">→</span> 8.1k stars</span>
          </div>
        </div>

        {/* Right: terminal mock */}
        <div className="fade-up relative" style={{ animationDelay: '0.4s' }}>
          <Terminal />
        </div>
      </div>
    </section>
  )
}

function Terminal() {
  return (
    <div className="panel corner-tick relative overflow-hidden rounded-sm shadow-2xl">
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg-elev)] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--crimson)]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--amber)]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--phosphor)]/70" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-[var(--ink-faint)]">
          root@kali: ~/wifite2
        </span>
        <span className="font-mono text-[10px] text-[var(--ink-faint)]">wlan0mon</span>
      </div>

      {/* body — pre-formatted for authentic terminal alignment */}
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-[1.7] sm:text-[12px]">
        <span className="text-[var(--phosphor)]">$</span>{' sudo ./Wifite.py\n'}
        <span className="text-[var(--ink-faint)]">{'  [+] switching wlan0 to monitor mode on wlan0mon\n'}</span>
        <span className="text-[var(--ink-faint)]">{'  [+] enabling monitor mode on wlan0mon\n'}</span>
        {'\n'}
        <span className="text-[var(--phosphor)]">{'NUM '}</span>
        <span className="text-[var(--ink-dim)]">{'ESSID            CH  ENC   POWER  WPS?\n'}</span>
        <span className="text-[var(--amber)] amber-glow">{' 1  '}</span>
        <span className="text-[var(--ink)]">{'HOME-2A31         '}</span>
        <span className="text-[var(--ink-dim)]">{'6   '}</span>
        <span className="text-[var(--ink-dim)]">{'WPA2  '}</span>
        <span className="text-[var(--phosphor)]">{'-42    '}</span>
        <span className="text-[var(--phosphor)]">{'yes\n'}</span>
        <span className="text-[var(--amber)] amber-glow">{' 2  '}</span>
        <span className="text-[var(--ink)]">{'NETGEAR_5G        '}</span>
        <span className="text-[var(--ink-dim)]">{'11  '}</span>
        <span className="text-[var(--ink-dim)]">{'WPA2  '}</span>
        <span className="text-[var(--ink-dim)]">{'-67    '}</span>
        <span className="text-[var(--ink-faint)]">{'no\n'}</span>
        <span className="text-[var(--amber)] amber-glow">{' 3  '}</span>
        <span className="text-[var(--ink)]">{'xfinitywifi       '}</span>
        <span className="text-[var(--ink-dim)]">{'3   '}</span>
        <span className="text-[var(--ink-dim)]">{'WPA2  '}</span>
        <span className="text-[var(--ink-dim)]">{'-71    '}</span>
        <span className="text-[var(--ink-faint)]">{'no\n'}</span>
        {'\n'}
        <span className="text-[var(--ink-faint)]">{'  [+] 3 target(s) selected.\n'}</span>
        <span className="text-[var(--phosphor)]">{'[+]'}</span>{' attacking HOME-2A31 (wps)\n'}
        <span className="text-[var(--ink-faint)]">{'  [*] pixie-dust attack, attempt 1/1\n'}</span>
        <span className="text-[var(--phosphor)] phosphor-glow">{'  [✓] PIN FOUND: 28462793\n'}</span>
        <span className="text-[var(--phosphor)] phosphor-glow">{'  [✓] PSK  : sph1nx-of-bl4ck\n'}</span>
        <span className="text-[var(--amber)]">{'[+]'}</span>{' cracked in 0:00:14\n'}
        <span className="text-[var(--phosphor)]">$ </span>
        <span className="terminal-cursor" />
      </pre>
    </div>
  )
}

/* ============ Ticker ============ */

function Ticker() {
  const items = [
    'WPS PIXIE-DUST',
    'PMKID CAPTURE',
    'WPA HANDSHAKE',
    'WEP FRAGMENT',
    'CHOP-CHOP',
    'CAFFE-LATTE',
    'HIRTE',
    'P0841',
    'AIRREPLAY',
    'BULLY',
    'REAVER',
    'HASHCAT',
  ]
  return (
    <div className="relative z-10 border-y border-[var(--line)] bg-[var(--bg-elev)]/60 py-3">
      <div className="flex overflow-hidden">
        <div className="marquee-track flex shrink-0">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className="mx-6 font-mono text-xs tracking-[0.25em] text-[var(--ink-faint)]"
            >
              <span className="text-[var(--phosphor-dim)]">◆ </span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============ Attack Methods ============ */

function AttackMethods() {
  return (
    <section id="attacks" className="relative z-10 mx-auto max-w-7xl px-5 py-24">
      <SectionHeading
        tag="// 01 — attack surface"
        title="Every known method."
        sub="Wifite is designed to use all known methods for retrieving the password of a wireless access point. Enable or force each one with a single flag."
      />

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
        {attackMethods.map((m) => (
          <article
            key={m.id}
            className="panel-hover group relative bg-[var(--bg-card)] p-7"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs text-[var(--ink-faint)]">{m.index}</span>
              <span className="font-mono text-2xl text-[var(--phosphor-dim)] transition-colors group-hover:text-[var(--phosphor)]">
                {m.glyph}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                {m.name}
              </h3>
              <span className="rounded-sm border border-[var(--line-bright)] px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-[var(--amber)]">
                {m.protocol}
              </span>
            </div>

            <p className="mt-2 text-sm text-[var(--amber-dim)]">{m.tagline}</p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dim)]">
              {m.description}
            </p>

            <div className="mt-6 border-t border-[var(--line)] pt-4">
              <code className="font-mono text-xs text-[var(--phosphor-dim)]">
                <span className="text-[var(--ink-faint)]">$</span> wifite {m.flag}
              </code>
            </div>
          </article>
        ))}

        {/* filler note cell */}
        <div className="flex flex-col justify-center bg-[var(--bg)] p-7">
          <p className="font-mono text-xs leading-relaxed text-[var(--ink-faint)]">
            <span className="text-[var(--phosphor)]">[i]</span> All attacks
            enabled by default. Run wifite, select targets, walk away.
          </p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--ink-faint)]">
            <span className="text-[var(--phosphor)]">[i]</span> Stores cracked
            passwords &amp; handshakes to{' '}
            <code className="text-[var(--amber)]">--cracked</code>.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ============ Requirements ============ */

function Requirements() {
  return (
    <section id="requirements" className="relative z-10 mx-auto max-w-7xl px-5 py-24">
      <SectionHeading
        tag="// 02 — prerequisites"
        title="Bring the right card."
        sub="First and foremost, a wireless card capable of monitor mode and packet injection. Then the latest versions of these tools — wifite orchestrates them, it does not ship them."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* tools list */}
        <div className="panel corner-tick overflow-hidden rounded-sm">
          <div className="border-b border-[var(--line)] bg-[var(--bg-elev)] px-5 py-3 font-mono text-xs text-[var(--ink-dim)]">
            required &amp; recommended binaries
          </div>
          <ul className="divide-y divide-[var(--line)]">
            {tools.map((t) => (
              <li
                key={t.name}
                className="flex items-center justify-between px-5 py-3 transition-colors hover:bg-[var(--bg-elev)]/50"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      t.required ? 'bg-[var(--phosphor)]' : 'bg-[var(--amber)]'
                    }`}
                  />
                  <code className="font-mono text-sm font-semibold text-[var(--ink)]">
                    {t.name}
                  </code>
                </div>
                <span className="text-right font-mono text-xs text-[var(--ink-dim)]">
                  {t.role}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex gap-6 border-t border-[var(--line)] px-5 py-3 font-mono text-[10px] tracking-widest text-[var(--ink-faint)]">
            <span><span className="text-[var(--phosphor)]">●</span> REQUIRED</span>
            <span><span className="text-[var(--amber)]">●</span> RECOMMENDED</span>
          </div>
        </div>

        {/* OS note */}
        <div className="panel flex flex-col justify-between rounded-sm p-7">
          <div>
            <span className="section-tag">// supported os</span>
            <h3 className="font-display mt-4 text-3xl font-bold text-[var(--ink)]">
              Kali &amp; ParrotSec.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dim)]">
              Designed specifically for the latest version of Kali Linux.
              ParrotSec is also supported. Other distributions (BackBox, Ubuntu)
              tend to ship outdated versions of the required tools and unpatched
              drivers — do not expect support.
            </p>
          </div>
          <div className="mt-8 space-y-2 border-t border-[var(--line)] pt-6 font-mono text-xs text-[var(--ink-faint)]">
            <div className="flex justify-between">
              <span>5GHz support</span>
              <span className="text-[var(--amber)]">-5 switch</span>
            </div>
            <div className="flex justify-between">
              <span>hidden AP decloak</span>
              <span className="text-[var(--phosphor)]">default on</span>
            </div>
            <div className="flex justify-between">
              <span>deauth</span>
              <span className="text-[var(--amber)]">--no-deauths</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============ Improvements ============ */

function Improvements() {
  return (
    <section id="changelog" className="relative z-10 mx-auto max-w-7xl px-5 py-24">
      <SectionHeading
        tag="// 03 — what's new"
        title="The rewrite, in detail."
        sub="Comparing this repo to the original wifite: less bugs, cleaner process management, faster targeting, and a modular codebase with unit tests."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {improvements.map((imp, i) => (
          <div
            key={imp.title}
            className="panel-hover panel flex gap-5 rounded-sm p-6"
          >
            <span className="font-mono text-xs font-bold text-[var(--phosphor-dim)]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                {imp.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-dim)]">
                {imp.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* what's gone */}
      <div className="mt-10 flex flex-col gap-4 border border-[var(--line)] bg-[var(--bg-elev)]/40 p-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-mono text-2xl text-[var(--crimson)]/80">✕</span>
          <div>
            <h4 className="font-display text-lg font-bold text-[var(--ink)]">
              What's gone?
            </h4>
            <p className="mt-1 text-sm text-[var(--ink-dim)]">
              Some confusing switches (<code className="text-[var(--amber)]">--wept</code>,{' '}
              <code className="text-[var(--amber)]">--wpst</code>). A few are still
              accessible via <code className="text-[var(--phosphor)]">wifite -h -v</code>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-2xl text-[var(--phosphor)]">↔</span>
          <div>
            <h4 className="font-display text-lg font-bold text-[var(--ink)]">
              What's not new?
            </h4>
            <p className="mt-1 text-sm text-[var(--ink-dim)]">
              Backwards compatible with original arguments. Same text-based interface.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============ Install ============ */

function Install() {
  return (
    <section id="install" className="relative z-10 mx-auto max-w-7xl px-5 py-24">
      <SectionHeading
        tag="// 04 — get running"
        title="Two ways in."
        sub="Clone and run immediately, or install system-wide so you can invoke wifite from any terminal."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <InstallCard
          label="A"
          title="Clone & run"
          lines={[
            { p: '$', text: 'git clone https://github.com/derv82/wifite2.git' },
            { p: '$', text: 'cd wifite2' },
            { p: '$', text: 'sudo ./Wifite.py' },
          ]}
          note="No install. Run directly from the clone."
        />
        <InstallCard
          label="B"
          title="Install & run system-wide"
          lines={[
            { p: '$', text: 'sudo python setup.py install' },
            { dim: true, text: '# installs to /usr/sbin/wifite' },
            { p: '$', text: 'wifite' },
          ]}
          note="To uninstall, record installed files and remove them — see the README."
        />
      </div>

      {/* crack callout */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="panel rounded-sm p-7">
          <span className="section-tag">// handy flags</span>
          <div className="mt-5 space-y-3 font-mono text-sm">
            <FlagRow flag="--cracked" desc="cracked passwords & handshakes" />
            <FlagRow flag="--crack" desc="crack a captured handshake / PMKID" />
            <FlagRow flag="--pmkid" desc="force the PMKID attack" />
            <FlagRow flag="--wps-only --pixie" desc="force Pixie-Dust only" />
            <FlagRow flag="-5" desc="enable 5GHz scanning" />
            <FlagRow flag="-vv" desc="verbose: show every command run" />
          </div>
        </div>
        <div className="panel corner-tick flex flex-col justify-center rounded-sm p-7">
          <span className="section-tag">// successor</span>
          <h3 className="font-display mt-4 text-3xl font-bold text-[var(--ink)]">
            Meet <span className="text-[var(--amber)] amber-glow">wifit3</span>.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dim)]">
            A new version of wifite has been released. Wifit3 talks to USB Wi-Fi
            adapters directly from userland with its own drivers, so it runs on
            Linux <span className="text-[var(--phosphor)]">and</span> Windows.
            Supports certain USB adapters only.
          </p>
          <p className="mt-4 font-mono text-xs text-[var(--ink-faint)]">
            Looking for the most-supported wifite2 fork? See{' '}
            <span className="text-[var(--phosphor)]">kimocoder/wifite2</span>.
          </p>
        </div>
      </div>
    </section>
  )
}

function InstallCard({
  label,
  title,
  lines,
  note,
}: {
  label: string
  title: string
  lines: Array<{ p?: string; text: string; dim?: boolean }>
  note: string
}) {
  return (
    <div className="panel corner-tick overflow-hidden rounded-sm">
      <div className="flex items-center gap-4 border-b border-[var(--line)] bg-[var(--bg-elev)] px-6 py-3">
        <span className="grid h-7 w-7 place-items-center border border-[var(--phosphor-dim)] font-mono text-xs font-bold text-[var(--phosphor)]">
          {label}
        </span>
        <span className="font-display text-lg font-bold text-[var(--ink)]">{title}</span>
      </div>
      <div className="font-mono text-sm">
        {lines.map((l, i) => (
          <div
            key={i}
            className={`flex gap-3 px-6 py-2 ${
              l.dim ? 'text-[var(--ink-faint)]' : 'text-[var(--ink)]'
            }`}
          >
            {l.p && <span className="text-[var(--phosphor)]">{l.p}</span>}
            <span className={l.dim ? '' : 'text-[var(--ink)]'}>{l.text}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--line)] px-6 py-3 font-mono text-xs text-[var(--ink-faint)]">
        {note}
      </div>
    </div>
  )
}

function FlagRow({ flag, desc }: { flag: string; desc: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-2">
      <code className="text-[var(--phosphor)]">{flag}</code>
      <span className="text-right text-xs text-[var(--ink-dim)]">{desc}</span>
    </div>
  )
}

/* ============ Footer ============ */

function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--bg-elev)]/50">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Glyph />
              <span className="font-mono text-sm font-bold text-[var(--ink)]">
                wifite<span className="text-[var(--phosphor)]">2</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dim)]">
              Rewrite of the popular wireless network auditor. For auditing
              networks you own or are authorized to test.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2 font-mono text-xs">
            <a href="#attacks" className="text-[var(--ink-dim)] transition-colors hover:text-[var(--phosphor)]">attacks</a>
            <a href="#install" className="text-[var(--ink-dim)] transition-colors hover:text-[var(--phosphor)]">install</a>
            <a href="#requirements" className="text-[var(--ink-dim)] transition-colors hover:text-[var(--phosphor)]">requirements</a>
            <a href="#changelog" className="text-[var(--ink-dim)] transition-colors hover:text-[var(--phosphor)]">changelog</a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--line)] pt-6 font-mono text-[10px] tracking-wider text-[var(--ink-faint)] sm:flex-row sm:items-center sm:justify-between">
          <span>GPL-2.0 LICENSE · 8.1K STARS · 1.7K FORKS</span>
          <span>
            <span className="text-[var(--phosphor-dim)]">●</span> SYSTEM READY
            <span className="blink ml-1 text-[var(--phosphor)]">_</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ============ Shared ============ */

function SectionHeading({
  tag,
  title,
  sub,
}: {
  tag: string
  title: string
  sub: string
}) {
  return (
    <div className="max-w-2xl">
      <span className="section-tag">{tag}</span>
      <h2 className="font-display mt-4 text-4xl font-extrabold leading-tight text-[var(--ink)] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-relaxed text-[var(--ink-dim)]">{sub}</p>
    </div>
  )
}

function Divider({ label }: { label: string }) {
  return (
    <div className="relative z-10 mx-auto flex max-w-7xl items-center gap-4 px-5">
      <span className="h-px flex-1 bg-[var(--line)]" />
      <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--ink-faint)]">
        {label}
      </span>
      <span className="h-px flex-1 bg-[var(--line)]" />
    </div>
  )
}
