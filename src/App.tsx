import { Mark } from './Mark.tsx'

/**
 * The landing page.
 *
 * One screen of "what is this", then the download, then the detail. Everything
 * a first-time visitor needs before they decide, and nothing they have to
 * scroll past to get to it.
 */

const RELEASES = 'https://github.com/ricklancee/inkling/releases'
/** Points at the newest release regardless of version. */
const DOWNLOAD = `${RELEASES}/latest`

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

export function App() {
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
        <p className="req">Apple Silicon · macOS 12 or later · free</p>
      </header>

      {/* Replace with a real screenshot when there is one to show. Kept as a
          labelled placeholder rather than a stock image, so the page is honest
          about what it is not showing yet. */}
      <figure className="shot">
        <div className="placeholder">Screenshot: the inbox</div>
        <figcaption>
          Your views on the left, the list in the middle, the whole conversation on the
          right — threaded, with the comment you were notified about highlighted.
        </figcaption>
      </figure>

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

      <figure className="shot">
        <div className="placeholder">Screenshot: a notification with its buttons</div>
        <figcaption>
          Open, Snooze, Mute and Done — without leaving what you were doing.
        </figcaption>
      </figure>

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
