import { LegalDocument } from "@/components/legal-document";

/**
 * Public terms of service — for App Store / Play Console and in-app links.
 * URL (production): https://hayyah.me/frontend/terms
 */
export default function TermsOfServicePage() {
  return (
    <LegalDocument title="Terms of Service" updated="December 15, 2026">
      <p>
        These Terms of Service (“Terms”) govern your access to and use of Hayyah’s website, mobile
        applications, and related services (the “Services”). By using the Services, you agree to
        these Terms.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Hayyah provides a platform that connects customers with independent home-service providers
        for cleaning, repair, and related services. Hayyah is a marketplace; unless we say
        otherwise, providers are independent and are not our employees.
      </p>

      <h2>2. Eligibility</h2>
      <p>
        You must be legally able to enter a binding contract in your jurisdiction and provide
        accurate account information. You are responsible for activity under your account.
      </p>

      <h2>3. Bookings and payments</h2>
      <ul>
        <li>Service descriptions, pricing, and availability are shown in the Services and may change.</li>
        <li>You authorize us and our payment partners to charge fees for bookings you place.</li>
        <li>Cancellation and refund rules may vary by service and are described at booking or in-app.</li>
      </ul>

      <h2>4. Your responsibilities</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Misuse the Services or interfere with their operation</li>
        <li>Provide false information or impersonate others</li>
        <li>Harass providers, staff, or other users</li>
        <li>Use the Services for unlawful purposes</li>
      </ul>

      <h2>5. Provider services</h2>
      <p>
        Providers are responsible for the quality and performance of the services they deliver.
        Hayyah may help facilitate communication and dispute resolution but does not guarantee
        specific outcomes of any job.
      </p>

      <h2>6. Intellectual property</h2>
      <p>
        The Services, including branding, software, and content we provide, are owned by Hayyah or
        our licensors. You may not copy, modify, or distribute them except as allowed by these
        Terms or with our written permission.
      </p>

      <h2>7. Disclaimers</h2>
      <p>
        THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE MAXIMUM EXTENT PERMITTED BY
        LAW, HAYYAH DISCLAIMS WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
        NON-INFRINGEMENT.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, HAYYAH WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL,
        SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF PROFITS, DATA, OR GOODWILL,
        ARISING FROM YOUR USE OF THE SERVICES.
      </p>

      <h2>9. Termination</h2>
      <p>
        We may suspend or terminate access if you violate these Terms or if we discontinue the
        Services. You may stop using the Services at any time.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update these Terms. Continued use after changes become effective constitutes
        acceptance of the updated Terms. The “Last updated” date on this page will reflect the
        latest revision.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these Terms:{" "}
        <a href="mailto:hello@hayyah.com" className="font-medium text-slate-900 underline underline-offset-2">
          hello@hayyah.com
        </a>
        .
      </p>
    </LegalDocument>
  );
}
