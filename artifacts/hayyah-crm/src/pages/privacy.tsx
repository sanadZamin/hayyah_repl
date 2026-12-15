import { LegalDocument } from "@/components/legal-document";

/**
 * Public privacy policy — required for App Store / Play Console listings.
 * URL (production): https://hayyah.me/frontend/privacy
 */
export default function PrivacyPolicyPage() {
  return (
    <LegalDocument title="Privacy Policy" updated="December 15, 2026">
      <p>
        Hayyah (“we”, “us”, or “our”) operates the Hayyah website, mobile applications, and related
        services (the “Services”). This Privacy Policy explains how we collect, use, share, and
        protect information when you use the Services.
      </p>

      <h2>1. Information we collect</h2>
      <p>We may collect:</p>
      <ul>
        <li>
          <strong>Account information</strong> — name, email address, phone number, and login
          credentials.
        </li>
        <li>
          <strong>Booking and service details</strong> — addresses, service preferences, scheduling
          information, and communications with providers or support.
        </li>
        <li>
          <strong>Payment information</strong> — processed by our payment partners; we do not store
          full card numbers on our servers.
        </li>
        <li>
          <strong>Device and usage data</strong> — IP address, device type, app version, approximate
          location (if you allow it), and how you interact with the Services.
        </li>
      </ul>

      <h2>2. How we use information</h2>
      <p>We use information to:</p>
      <ul>
        <li>Provide, operate, and improve the Services</li>
        <li>Match you with service providers and manage bookings</li>
        <li>Process payments and send transactional messages</li>
        <li>Provide customer support and respond to requests</li>
        <li>Detect fraud, abuse, and security incidents</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>3. How we share information</h2>
      <p>We may share information with:</p>
      <ul>
        <li>Service providers you book through Hayyah (as needed to fulfill a job)</li>
        <li>Vendors who help us operate the Services (hosting, analytics, payments, messaging)</li>
        <li>Authorities when required by law or to protect rights and safety</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>4. Retention</h2>
      <p>
        We keep information for as long as needed to provide the Services, meet legal and accounting
        requirements, and resolve disputes. When no longer needed, we delete or anonymize it where
        reasonably possible.
      </p>

      <h2>5. Your choices</h2>
      <ul>
        <li>Update account details in the app or by contacting us</li>
        <li>Control location and notification permissions in your device settings</li>
        <li>Request access, correction, or deletion of personal data where applicable law allows</li>
      </ul>

      <h2>6. Children</h2>
      <p>
        The Services are not directed to children under 13 (or the minimum age required in your
        region). We do not knowingly collect personal information from children.
      </p>

      <h2>7. Security</h2>
      <p>
        We use administrative, technical, and organizational measures designed to protect
        information. No method of transmission or storage is completely secure.
      </p>

      <h2>8. International transfers</h2>
      <p>
        If you use the Services from outside the country where we process data, your information may
        be transferred to and processed in other countries that may have different data-protection
        laws.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update this Privacy Policy from time to time. We will post the revised version on this
        page and update the “Last updated” date.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about this Privacy Policy or your data:{" "}
        <a href="mailto:hello@hayyah.com" className="font-medium text-slate-900 underline underline-offset-2">
          hello@hayyah.com
        </a>
        .
      </p>
    </LegalDocument>
  );
}
