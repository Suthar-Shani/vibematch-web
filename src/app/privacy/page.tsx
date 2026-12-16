import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import {
  LegalContactSection,
  LegalPageLayout,
  LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read VibeMatch's Privacy Policy: anonymous one-to-one text chat and video calling without account registration, permanent chat history, or call history.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "VibeMatch Privacy Policy",
    description:
      "Temporary, anonymous one-to-one text chat and video calling without requiring permanent accounts, profiles, or conversation histories.",
    url: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      badge="Legal & Privacy"
      title="Privacy Policy"
      effectiveDate="December 14, 2026"
      crossLinkHref="/terms"
      crossLinkLabel="View Terms of Service →"
    >
      <LegalSection title="1. Introduction">
        <p>
          Welcome to our anonymous communication platform. We provide
          one-to-one text chat and video calling services that allow users to
          connect with strangers without creating an account or completing
          registration.
        </p>
        <p>
          Our platform is designed with privacy in mind. We do not require users
          to provide their names, email addresses, phone numbers or personal
          profiles to use the service.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Do Not Require">
        <p>Our platform does not require:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Account registration or login.</li>
          <li>Personal names or usernames.</li>
          <li>Email addresses or phone numbers.</li>
          <li>Profile photographs.</li>
          <li>Contact lists or social media accounts.</li>
          <li>Permanent chat history.</li>
          <li>Call history.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Conversations and Temporary Sessions">
        <p>Our platform supports temporary one-to-one conversations.</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Chat messages are not saved as permanent chat history.</li>
          <li>Video calls are not saved as call history.</li>
          <li>
            We do not provide conversation history or previous-call records.
          </li>
          <li>
            Temporary session information is used to manage active connections.
          </li>
          <li>
            When a session ends, its temporary matching and connection data is
            removed according to our session-management process.
          </li>
        </ul>
        <p>
          We do not intentionally record or store conversations or video calls.
        </p>
      </LegalSection>

      <LegalSection title="4. Technical Information">
        <p>
          To operate the service, some technical information may be processed
          temporarily, including:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>IP addresses and network connection information.</li>
          <li>Socket connection identifiers.</li>
          <li>Language preferences.</li>
          <li>Temporary matching information.</li>
          <li>Device and browser compatibility information.</li>
          <li>WebRTC connection information.</li>
        </ul>
        <p>
          This information may be processed to establish connections, maintain
          service functionality, prevent abuse and troubleshoot technical
          problems.
        </p>
        <p>
          We do not use this information to create permanent user profiles.
        </p>
      </LegalSection>

      <LegalSection title="5. Camera and Microphone Permissions">
        <p>
          Our video calling feature requires access to your camera and
          microphone.
        </p>
        <p>
          These permissions are used only when you choose to participate in a
          video call.
        </p>
        <p>
          You can revoke camera and microphone permissions through your device
          or browser settings.
        </p>
        <p>We do not intentionally record video or audio conversations.</p>
      </LegalSection>

      <LegalSection title="6. Third-Party Services">
        <p>Our service may use infrastructure providers for:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Server hosting.</li>
          <li>WebRTC STUN/TURN connectivity.</li>
          <li>Network communication.</li>
          <li>Technical security and service maintenance.</li>
        </ul>
        <p>
          These providers may process technical connection information as
          necessary to deliver their services.
        </p>
        <p>
          Their own privacy policies and data-processing practices may also
          apply.
        </p>
      </LegalSection>

      <LegalSection title="7. Data Retention">
        <p>We do not maintain permanent chat or call histories.</p>
        <p>
          Temporary technical information is retained only as necessary for
          active sessions and the operation of the service, subject to
          applicable legal and security requirements.
        </p>
      </LegalSection>

      <LegalSection title="8. Data Security">
        <p>
          We take reasonable technical measures to protect our platform and its
          communication infrastructure.
        </p>
        <p>
          However, no internet-based communication system can guarantee absolute
          security or anonymity.
        </p>
        <p>
          Users should avoid voluntarily sharing sensitive personal information
          with strangers.
        </p>
      </LegalSection>

      <LegalSection title="9. Children's Privacy">
        <p>
          Our platform is not intended for children below the minimum age
          permitted by applicable law. We do not knowingly encourage children to
          share personal information through our service.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to This Policy">
        <p>
          We may update this Privacy Policy when our services, technology or
          legal obligations change.
        </p>
        <p>
          Updates will be published on this page with a revised effective date.
        </p>
      </LegalSection>

      <LegalContactSection
        title="11. Contact Us"
        intro="For privacy-related questions, concerns or requests, contact us:"
      />

      <p className="rounded-2xl border border-pink-400/25 bg-pink-500/10 p-5 text-center text-sm font-semibold text-pink-100">
        Our goal is to provide temporary, anonymous communication without
        requiring permanent accounts, profiles or conversation histories.
      </p>
    </LegalPageLayout>
  );
}
