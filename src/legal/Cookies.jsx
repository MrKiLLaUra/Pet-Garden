import { SITE } from '../lib/site.js'

export default function Cookies() {
  return (
    <>
      <h2>The one-paragraph summary</h2>
      <p>
        This site sets <strong>no tracking cookies by default</strong>. The
        only thing stored on your device from the start is your own cookie
        choice. Google Analytics cookies appear only if you actively accept
        them in the banner — nothing is pre-ticked, and declining changes
        nothing about how the site works.
      </p>

      <h2>What this site stores</h2>

      <h3>Essential (always on)</h3>
      <table className="legal-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Set by</th>
            <th scope="col">Purpose</th>
            <th scope="col">Lasts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>pg-cookie-consent</code>
            </td>
            <td>This site (localStorage)</td>
            <td>
              Remembers whether you accepted or declined analytics, so the
              banner doesn&apos;t nag you on every visit. Not a tracker.
            </td>
            <td>Until you clear it</td>
          </tr>
        </tbody>
      </table>

      <h3>Analytics (only after you accept)</h3>
      <table className="legal-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Set by</th>
            <th scope="col">Purpose</th>
            <th scope="col">Lasts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>_ga</code>
            </td>
            <td>Google Analytics</td>
            <td>Tells returning visitors apart, anonymously</td>
            <td>About 14 months</td>
          </tr>
          <tr>
            <td>
              <code>_ga_*</code>
            </td>
            <td>Google Analytics</td>
            <td>Keeps count of visits within a session</td>
            <td>About 14 months</td>
          </tr>
        </tbody>
      </table>

      <h3>Embedded services</h3>
      <ul>
        <li>
          <strong>Google Maps</strong> — the map in the contact section is
          served by Google and may set Google&apos;s own cookies when it
          loads.
        </li>
        <li>
          <strong>YouTube</strong> — if a video is shown, it uses
          YouTube&apos;s privacy-enhanced player (youtube-nocookie.com) and
          loads only after you press play.
        </li>
      </ul>

      <h2>Changing your mind</h2>
      <ul>
        <li>
          <strong>On this site:</strong> open &ldquo;Cookie preferences&rdquo;
          in the footer and pick again, any time. Declining stops analytics
          from loading on future visits.
        </li>
        <li>
          <strong>In your browser:</strong> you can block or delete cookies in
          your browser settings — look for &ldquo;cookies and site data&rdquo;
          in the privacy section. Clearing site data also removes the
          analytics cookies that were set earlier.
        </li>
      </ul>

      <h2>Questions</h2>
      <p>
        Ask us anything about this at{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. For how we handle
        personal data generally, see our <a href="/privacy">Privacy Policy</a>.
      </p>
    </>
  )
}
