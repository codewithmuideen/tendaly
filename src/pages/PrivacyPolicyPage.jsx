import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  Bullet,
  BulletList,
  Callout,
  SubHeading,
} from '../components/PolicyPageLayout';

const PrivacyPolicyPage = () => (
  <PolicyPageLayout
    title="Privacy & Data Collection Policy"
    effectiveDate="June 10, 2026"
    intro={
      <>
        <p>
          Tendaly is a technology marketplace. We collect only what we need to connect care
          seekers with independent providers - and nothing more. This policy explains exactly
          what we collect, why, and how it's protected.
        </p>
        <p className="font-bold text-[#0b5aad]">We do not sell your personal information. Ever.</p>
      </>
    }
    contact={
      <>
        <p>Privacy: privacy@tendaly.com · Legal: legal@tendaly.com</p>
        <p>Tendaly, Inc. 8 The Green, Suite 200 · Dover, Delaware 19901</p>
      </>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="What We Collect">
      <SubHeading>Information You Provide</SubHeading>
      <BulletList items={[
        'Full name, email address, phone number, and date of birth',
        'Profile photo and bio',
        'Service preferences and care needs (e.g. senior care, childcare, pet care)',
        'Emergency contact information',
        'Provider credentials, certifications, and licenses',
        'Identity verification documents',
        'Payment information (processed via Stripe Connect - we do not store card data)',
        'Messages and communications through the Platform',
      ]} />

      <SubHeading>Information Collected Automatically</SubHeading>
      <BulletList items={[
        'Device identifiers, IP addresses, and browser/OS information',
        'App usage analytics and session data',
        'Crash reports and error logs (via Sentry)',
        'Push notification engagement data (via OneSignal)',
      ]} />

      <SubHeading>Location Data</SubHeading>
      <p>
        With your permission, Tendaly collects location data solely to power AI-driven caregiver
        matching. You can revoke location access at any time through your device settings.
      </p>

      <SubHeading>Provider Verification Data</SubHeading>
      <BulletList items={[
        'Government-issued ID',
        'Professional licenses and CPR certifications',
        'Background check results (processed by Checkr, FCRA-compliant)',
      ]} />

      <SubHeading>Cookies &amp; Tracking</SubHeading>
      <p>
        Tendaly uses cookies and similar technologies for session management, analytics, and
        platform performance. You may manage cookie preferences through your browser settings.
        Disabling cookies may affect Platform functionality.
      </p>
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="How We Use Your Data">
      <BulletList items={[
        'Power AI-driven matching between care seekers and providers',
        'Create and manage your account',
        'Process bookings and payments',
        'Verify provider identities and credentials',
        'Send booking notifications, account alerts, and support communications',
        'Detect and prevent fraud and abuse',
        'Improve Platform features and user experience',
        'Comply with applicable legal obligations',
      ]} />
      <Callout variant="info">
        Your data is never used to train external AI models or sold to advertisers.
      </Callout>
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="How Our AI Uses Your Data">
      <p>
        Tendaly's AI matching engine uses your data to connect you with the most relevant
        caregivers. Specifically:
      </p>
      <BulletList items={[
        'Care type, location, and availability preferences power initial matching',
        'Booking history and engagement patterns improve future recommendations',
        'Provider ratings and reviews influence ranking',
        'Your feedback (bookings, skips, ratings) helps the algorithm improve over time',
      ]} />
      <Callout variant="info">
        Our AI does not use protected characteristics - race, religion, gender, disability, or
        similar - as matching inputs. You may opt out of contributing behavioral data to model
        improvement by contacting{' '}
        <a href="mailto:privacy@tendaly.com" className="underline font-medium">privacy@tendaly.com</a>.
      </Callout>
      <p>
        Full details on how our AI works, your rights regarding automated decisions, and our
        human oversight process are available in our{' '}
        <a href="/ai-policy" className="text-[#0099ff] hover:underline font-medium">
          AI &amp; Automated Decision-Making Policy
        </a>.
      </p>
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Data Sharing">
      <SubHeading>Between Users</SubHeading>
      <p>
        Limited profile information (name, photo, ratings, care type) is shared between care
        seekers and providers to facilitate connections.
      </p>

      <SubHeading>Service Providers &amp; Partners</SubHeading>
      <BulletList items={[
        'Stripe Connect - payment processing',
        'Checkr - background screening (FCRA-compliant)',
        'OneSignal - push notifications',
        'Sentry - error monitoring and crash reporting',
        'Analytics providers - platform usage and performance',
      ]} />
      <p>
        All partners are bound by data processing agreements and maintain their own privacy
        practices.
      </p>

      <SubHeading>Legal Requirements</SubHeading>
      <p>
        We may disclose data to comply with applicable law, respond to valid legal process, or
        protect the safety and rights of our users.
      </p>

      <SubHeading>Business Transfers</SubHeading>
      <p>
        In a merger, acquisition, or asset sale, user data may transfer as part of the
        transaction. We will notify users of material changes.
      </p>
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Data Minimization">
      <p>
        Tendaly collects only the data necessary to operate the marketplace. We do not collect
        health records, medical histories, or clinical information. We do not house or manage
        care recipients.
      </p>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="Payment Data">
      <p>
        All payment processing is handled by Stripe Connect. Tendaly does not store complete
        card numbers or sensitive payment credentials on our servers. Providers earning above
        IRS thresholds will receive 1099-K forms.
      </p>
    </PolicySection>

    {/* 7 */}
    <PolicySection number={7} title="Children's Privacy">
      <p>
        Tendaly accounts are for users 18 and older. Parents and guardians may use the Platform
        to arrange care services for minors. Data relating to minors is handled with heightened
        care and used only as necessary to facilitate the requested service.
      </p>
    </PolicySection>

    {/* 8 */}
    <PolicySection number={8} title="Data Retention">
      <p>
        We retain your data only as long as necessary for service delivery, legal compliance,
        fraud prevention, and legitimate business operations. You may request deletion at any time.
      </p>
    </PolicySection>

    {/* 9 */}
    <PolicySection number={9} title="Your Privacy Rights">
      <SubHeading>All Users</SubHeading>
      <BulletList items={[
        'Access or correct your personal information via account settings',
        'Request deletion of your account and associated data',
        'Opt out of non-essential marketing communications',
        'Revoke location permissions through device settings',
      ]} />

      <SubHeading>California Residents (CCPA)</SubHeading>
      <p>
        You have the right to know what data we collect, request deletion, and opt out of sale.
        Tendaly does not sell personal information.
      </p>

      <SubHeading>EEA Users (GDPR)</SubHeading>
      <p>
        You have the right to access, correct, delete, restrict, or port your data, and to
        object to processing. Submit requests to{' '}
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">
          privacy@tendaly.com
        </a>.
      </p>
    </PolicySection>

    {/* 10 */}
    <PolicySection number={10} title="Security">
      <p>
        Tendaly employs industry-standard administrative, technical, and organizational
        safeguards including encryption in transit and at rest, access controls, and regular
        security monitoring. No system is completely immune - please use strong passwords and
        report suspicious activity promptly.
      </p>
    </PolicySection>

    {/* 11 */}
    <PolicySection number={11} title="Account Deletion">
      <p>
        Request account deletion at{' '}
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">
          privacy@tendaly.com
        </a>.{' '}
        Certain data may be retained where legally required (e.g. financial records, active
        investigations).
      </p>
    </PolicySection>

    {/* 12 */}
    <PolicySection number={12} title="Policy Updates">
      <p>
        We may update this Policy periodically. Material changes will be communicated via email
        or in-app notification. Continued use constitutes acceptance.
      </p>
    </PolicySection>

    {/* 13 */}
    <PolicySection number={13} title="Contact">
      <p>
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">privacy@tendaly.com</a>{' '}
        ·{' '}
        <a href="mailto:legal@tendaly.com" className="text-[#0099ff] hover:underline">legal@tendaly.com</a>
        <br />
        Tendaly, Inc. · 8 The Green, Suite 200 · Dover, Delaware 19901
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default PrivacyPolicyPage;
