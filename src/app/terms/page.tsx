import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import {
  LegalContactSection,
  LegalPageLayout,
  LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read VibeMatch's Terms of Service covering anonymous one-to-one text conversations, video calling, user responsibilities, and temporary communication sessions.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "VibeMatch Terms of Service",
    description:
      "Terms of Service for VibeMatch's anonymous one-to-one text chat and video calling platform.",
    url: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      badge="Legal & Terms"
      title="Terms of Service"
      effectiveDate="December 14, 2026"
      crossLinkHref="/privacy"
      crossLinkLabel="View Privacy Policy →"
    >
      <LegalSection title="1. Acceptance of Terms">
        <p>
          By accessing or using our anonymous chat and video calling platform,
          you agree to these Terms of Service.
        </p>
        <p>
          If you do not agree with these terms, please discontinue using the
          service.
        </p>
      </LegalSection>

      <LegalSection title="2. Service Description">
        <p>Our platform provides:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Anonymous one-to-one text conversations.</li>
          <li>Random user matching.</li>
          <li>One-to-one video calling.</li>
          <li>Language-based matching preferences.</li>
          <li>Temporary communication sessions.</li>
          <li>Skip and next-user functionality.</li>
        </ul>
        <p>No account registration is required.</p>
      </LegalSection>

      <LegalSection title="3. User Responsibilities">
        <p>Users agree not to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Harass, threaten or abuse other users.</li>
          <li>Share illegal, harmful or inappropriate content.</li>
          <li>Engage in scams, fraud or impersonation.</li>
          <li>Distribute malware or malicious links.</li>
          <li>Violate another person&apos;s privacy.</li>
          <li>Use the platform for illegal activities.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Anonymous Communication">
        <p>
          Our service does not require users to create accounts or public
          profiles.
        </p>
        <p>
          Users should understand that anonymity does not guarantee that another
          person cannot identify them through information they voluntarily
          disclose, their appearance, voice or other communication.
        </p>
        <p>
          Do not share passwords, financial information, personal addresses or
          other sensitive information with strangers.
        </p>
      </LegalSection>

      <LegalSection title="5. Temporary Conversations">
        <p>
          Our platform does not provide permanent chat history or call history.
        </p>
        <p>
          Conversations are intended to be temporary. Once a user disconnects,
          the active communication session is terminated.
        </p>
        <p>
          Users should not assume that content they share with another
          participant cannot be captured externally, for example through
          screenshots or external recording software.
        </p>
      </LegalSection>

      <LegalSection title="6. Camera and Microphone">
        <p>
          Users are responsible for granting camera and microphone permissions
          when using video calling.
        </p>
        <p>
          Users may disable these permissions at any time through their device
          settings.
        </p>
      </LegalSection>

      <LegalSection title="7. Service Availability">
        <p>
          We aim to provide reliable service, but uninterrupted availability
          cannot be guaranteed.
        </p>
        <p>
          We may temporarily suspend access for maintenance, technical issues or
          security reasons.
        </p>
      </LegalSection>

      <LegalSection title="8. Suspension and Restrictions">
        <p>
          We reserve the right to restrict access to users who violate these
          terms or misuse the platform.
        </p>
      </LegalSection>

      <LegalSection title="9. Limitation of Liability">
        <p>
          We are not responsible for the actions, statements or conduct of other
          users.
        </p>
        <p>
          Users communicate at their own discretion and are responsible for
          their interactions.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to Terms">
        <p>
          We may update these Terms of Service when necessary. Continued use of
          the platform after changes are published constitutes acceptance of the
          updated terms, where permitted by applicable law.
        </p>
      </LegalSection>

      <LegalContactSection
        title="11. Contact"
        intro="For questions or concerns about these Terms of Service:"
      />
    </LegalPageLayout>
  );
}
