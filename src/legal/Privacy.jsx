import { SITE } from '../lib/site.js'

// Plain-language GDPR privacy notice. Reviewed content, not boilerplate —
// it describes exactly what this site actually does (and doesn't do).
// Have a legal adviser look it over before launch.
export default function Privacy() {
  return (
    <>
      <h2>Who we are</h2>
      <p>
        Pet Garden, {SITE.address.full} — a family-run pet shop and grooming
        salon. For anything to do with your personal data, write to{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{' '}
        <a href={SITE.phoneHref}>{SITE.phone}</a>. We are the &ldquo;data
        controller&rdquo; for the data described below.
      </p>

      <h2>The short version</h2>
      <p>
        This website has no user accounts, no database and no advertising
        trackers. The only personal data it touches is (1) what you choose to
        send us, and (2) anonymous usage statistics — and those only if you
        say yes to the cookie banner.
      </p>

      <h2>Messages you send us</h2>
      <p>
        The contact form prepares a message in <em>your own</em> email app or
        WhatsApp — this website stores nothing and sends nothing until you
        press send in your own app. When your message reaches us, we receive
        your name, your contact details and whatever you wrote, and we use
        them only to reply and handle your enquiry — booking a groom or
        ordering a product in.
      </p>
      <ul>
        <li>
          <strong>Kept for:</strong> as long as it takes to handle your enquiry
          and any follow-up, then deleted.
        </li>
        <li>
          <strong>Legal basis:</strong> steps taken at your request before
          entering a contract (Art. 6(1)(b) GDPR) and our legitimate interest
          in answering people who write to us (Art. 6(1)(f)).
        </li>
      </ul>

      <h2>Usage statistics — only with your consent</h2>
      <p>
        If you accept analytics in the cookie banner, we load Google
        Analytics 4 to see which parts of the page actually help visitors:
        pages viewed, approximate region, device type. IP addresses are
        truncated; we see aggregated numbers, never a profile of you, and we
        do not use the data for advertising.
      </p>
      <ul>
        <li>
          <strong>Kept for:</strong> up to 14 months, then deleted
          automatically.
        </li>
        <li>
          <strong>Legal basis:</strong> your consent (Art. 6(1)(a) GDPR). You
          can withdraw it any time via &ldquo;Cookie preferences&rdquo; in the
          footer.
        </li>
      </ul>

      <h2>Third parties involved</h2>
      <ul>
        <li>
          <strong>Google Analytics</strong> (Google Ireland Ltd) — statistics,
          only after you consent. Data may be processed in the US under the
          EU–US Data Privacy Framework.
        </li>
        <li>
          <strong>Google Maps</strong> — the map on the contact section is
          embedded from Google. When it loads, Google receives your IP
          address, as with any site you visit. See Google&apos;s own privacy
          policy for details.
        </li>
        <li>
          <strong>WhatsApp</strong> (Meta Platforms Ireland) — only if you
          choose to message us there; Meta&apos;s privacy policy applies to
          the conversation.
        </li>
        <li>
          <strong>Hosting</strong> — like every website, our hosting provider
          records IP addresses in routine server logs for security and
          reliability.
        </li>
      </ul>
      <p>We never sell personal data, and we share nothing beyond the above.</p>

      <h2>Reviews shown on this site</h2>
      <p>
        The reviews on this site are user-generated content from our public
        Google Maps listing, reproduced word for word with the reviewer&apos;s
        public first name. They reflect their authors&apos; opinions; we
        don&apos;t edit them and aren&apos;t responsible for their accuracy.
        If you wrote one and want it removed from this page, just ask.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the GDPR you can ask us to access, correct, delete, restrict or
        export the personal data we hold about you, object to our processing,
        and withdraw consent at any time. Email{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we&apos;ll sort
        it out. You also have the right to complain to the Cyprus Commissioner
        for Personal Data Protection (
        <a href="https://www.dataprotection.gov.cy" target="_blank" rel="noreferrer">
          dataprotection.gov.cy
        </a>
        ).
      </p>

      <h2>Children</h2>
      <p>
        The site is for a general audience and we don&apos;t knowingly collect
        data from children.
      </p>

      <h2>Changes</h2>
      <p>
        If anything here changes, we&apos;ll update this page and the date at
        the top.
      </p>
    </>
  )
}
