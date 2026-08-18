import { useEffect, useState } from 'react'
import { Mark } from './Mark.tsx'

/**
 * The landing page.
 *
 * One screen of "what is this", then the download, then the detail. Everything
 * a first-time visitor needs before they decide, and nothing they have to
 * scroll past to get to it.
 */

const RELEASES = 'https://github.com/ricklancee/inkling/releases'
/**
 * The newest build, whatever it is.
 *
 * GitHub redirects `latest/download/<name>` to the current release, so this link
 * never needs editing — which is why the DMG is built without its version in the
 * filename. Put the version back and every release silently breaks this page.
 */
const DOWNLOAD = `${RELEASES}/latest/download/Inkling-arm64.dmg`

/**
 * Which version that turns out to be.
 *
 * Decoration only. The button above works with this hook failing, rate-limited
 * or switched off entirely — a download link that waits on an API call is a
 * download link that breaks when the API does.
 */
function useLatest(): { version: string; size: string | null } | null {
  const [latest, setLatest] = useState<{ version: string; size: string | null } | null>(null)

  useEffect(() => {
    let live = true
    fetch('https://api.github.com/repos/ricklancee/inkling/releases/latest')
      .then((res) => (res.ok ? res.json() : null))
      .then((release) => {
        if (!live || typeof release?.tag_name !== 'string') return
        const dmg = (release.assets ?? []).find((a: { name?: string }) =>
          a.name?.endsWith('.dmg'),
        )
        setLatest({
          version: release.tag_name.replace(/^v/, ''),
          size: dmg ? `${Math.round(dmg.size / 1_000_000)} MB` : null,
        })
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])

  return latest
}

const FEATURES = [
  {
    title: 'A hard filter, not a louder inbox',
    body: 'GitHub tells you about everything. Inkling checks each notification against what actually happened on the thread — who commented, whether it was a reply to you, whether your review is still outstanding — and only interrupts for the rest.',
  },
  {
    title: 'Act without opening a browser',
    body: 'Snooze it for an hour, mute the thread, or mark it done straight from the notification. The same actions are in the app, so a thread can be dealt with wherever you happen to see it.',
  },
  {
    title: 'Decide who gets to interrupt you',
    body: 'Ignore a bot for good, snooze one account for an hour, or mute a single thread. Each is a different scope, so silencing one does not silence the rest.',
  },
  {
    title: 'An inbox only you can clear',
    body: 'One notification is one item. Reading something is not the same as dealing with it, so nothing leaves the list until you mark it done — and marking one done never disturbs the others.',
  },
  {
    title: 'Views you save yourself',
    body: 'Save any combination — unread review requests, bot threads, a single repository — as a named view in the sidebar with a live count. Group a list by repository, author or pull request, two levels deep.',
  },
  {
    title: 'Quiet when you need it',
    body: 'Mute everything for an hour, until tomorrow, or until you say otherwise. Checking carries on and the inbox keeps filling, so nothing is missed — you simply are not interrupted.',
  },
]

/**
 * A screenshot with its caption.
 *
 * Loaded lazily and given explicit dimensions: the images are wide and the
 * page should not reflow under the reader as each one arrives.
 */
function Shot({
  src,
  alt,
  caption,
  wide,
}: {
  src: string
  alt: string
  caption: string
  wide?: boolean
}) {
  return (
    <figure className={wide ? 'shot shot-wide' : 'shot'}>
      <img
        src={`${import.meta.env.BASE_URL}shots/${src}.webp`}
        alt={alt}
        width={2200}
        height={1441}
        loading="lazy"
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export function App() {
  const latest = useLatest()

  return (
    <>
      <header className="hero">
        <Mark size={76} />
        <h1>Inkling</h1>
        <p className="tagline">GitHub notifications that actually need you.</p>
        <p className="sub">
          A Mac app that watches your GitHub notifications, throws away the parts that
          don’t involve you, and puts the rest in an inbox you can actually clear.
        </p>

        <div className="cta">
          <a className="button" href={DOWNLOAD}>
            Download for Mac
          </a>
          <a className="quiet" href={RELEASES}>
            All releases
          </a>
        </div>
        {/* The version joins this line rather than the button: the button must
            not reflow under someone's cursor as the fetch lands. */}
        <p className="req">
          {latest ? `Version ${latest.version} · ` : ''}
          {latest?.size ? `${latest.size} · ` : ''}
          Apple Silicon · macOS 12 or later · free
        </p>
      </header>

      <Shot
        src="inbox"
        alt="The Inkling window: saved views on the left, the notification list in the middle, and a threaded pull request conversation on the right."
        caption="Your views on the left, the list in the middle, the whole conversation on the right — threaded, with resolved review threads marked."
        wide
      />

      <section className="features">
        {FEATURES.map((f) => (
          <article key={f.title}>
            <h2>{f.title}</h2>
            <p>{f.body}</p>
          </article>
        ))}
      </section>

      <section className="band">
        <h2>How it works</h2>
        <ol>
          <li>
            <strong>It signs in as you.</strong> Inkling reads your notifications with the
            GitHub CLI you already have, or a token you paste. The token is kept in your
            login Keychain and never written to disk in the clear.
          </li>
          <li>
            <strong>It checks every minute.</strong> A check that finds nothing costs
            nothing against GitHub’s limits, so it can look often without being greedy.
          </li>
          <li>
            <strong>Everything stays on your Mac.</strong> No server, no account, no
            analytics. Your notifications are plain files in your own Library folder.
          </li>
        </ol>
      </section>

      <Shot
        src="creating-custom-views"
        alt="The view editor: a name, an icon picker, and criteria for state, urgency, read, muted, bots, kinds and repositories."
        caption="Build a view from any combination. Nothing picked in a group means it doesn’t narrow anything."
      />

      <Shot
        src="setting-control-notifications"
        alt="Settings: every notification kind listed with a High, Medium or Low level and an on/off switch."
        caption="Every kind can be switched off, and the level is yours — only High can play a sound or break through a mute."
      />

      <section className="band">
        <h2>Installing it</h2>
        <p>
          Inkling is signed but not yet notarized by Apple, so the first time you open it
          macOS will say the developer can’t be verified. It’s safe to open: go to{' '}
          <strong>System Settings → Privacy &amp; Security</strong> and choose{' '}
          <strong>Open Anyway</strong>, or run
        </p>
        <pre>
          <code>xattr -dr com.apple.quarantine /Applications/Inkling.app</code>
        </pre>
        <p className="muted">
          You’ll only need to do this once. Notarization is coming.
        </p>
      </section>

      <Shot
        src="welcome"
        alt="Inkling's welcome screen, explaining what it does before asking for anything."
        caption="Setup asks for nothing until it has explained itself. Nothing is checked against GitHub until you’re done."
      />

      <footer>
        <Mark size={28} />
        <p>
          <a href={RELEASES}>Releases</a> · <a href="https://github.com/ricklancee/inkling">GitHub</a>
        </p>
        <p className="muted">Made by Rick Lancee.</p>
      </footer>
    </>
  )
}
