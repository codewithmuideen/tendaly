import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  BulletList,
  Callout,
} from '../components/PolicyPageLayout';

const TrustSafetyPage = () => (
  <PolicyPageLayout
    title="Trust & Safety Policy"
    effectiveDate="June 10, 2026"
    intro={
      <p>
        As a marketplace, Tendaly's role is to facilitate trusted connections — not to supervise
        care. This policy outlines how we build and maintain that trust through vetting,
        monitoring, and enforcement.
      </p>
    }
    contact={
      <>
        <p>Support: support@tendaly.com · Legal: legal@tendaly.com</p>
      </>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="Our Role as a Marketplace">
      <p>
        Tendaly connects care seekers with independent providers. We do not employ caregivers,
        supervise service delivery, or house care recipients. Our safety commitments are focused
        on who accesses the Platform and how the Platform is used.
      </p>
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="Provider Screening">
      <p>
        Tendaly uses AI-powered matching and structured background checks to help surface
        trusted providers:
      </p>
      <BulletList items={[
        'Identity verification (government-issued ID)',
        'Criminal background checks via Checkr (FCRA-compliant)',
        'License and certification verification',
        'CPR certification verification for childcare and senior care providers',
      ]} />
      <Callout variant="warning">
        Screening reduces risk. It does not guarantee future conduct. Care seekers should
        independently evaluate all providers before booking.
      </Callout>
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="Fraud Prevention">
      <p>
        Tendaly monitors for fraudulent accounts, payment fraud, credential misrepresentation,
        and platform abuse. Suspected fraudulent accounts may be suspended without prior notice.
      </p>
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Account Security">
      <BulletList items={[
        'Use strong, unique passwords and enable multi-factor authentication when available',
        'Never share your login credentials',
        'Report unauthorized account access immediately to support@tendaly.com',
      ]} />
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Incident Reporting">
      <p>
        Report safety incidents, suspected abuse, harassment, fraud, or criminal activity to{' '}
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">
          support@tendaly.com
        </a>.{' '}
        We review all reports and take appropriate action.
      </p>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="Investigations & Enforcement">
      <p>
        Tendaly may investigate safety complaints and policy violations through review of
        platform communications, booking records, and user-submitted evidence. Actions may
        include warnings, suspension, permanent removal, payment holds, or law enforcement
        referral.
      </p>
    </PolicySection>

    {/* 7 */}
    <PolicySection number={7} title="Vulnerable Population Protections">
      <p>
        Heightened protections apply to children, seniors, individuals with disabilities, and
        dependent adults. Abuse, neglect, or exploitation of these individuals is strictly
        prohibited and will result in immediate account action and potential law enforcement
        referral.
      </p>
    </PolicySection>

    {/* 8 */}
    <PolicySection number={8} title="Emergencies">
      <Callout variant="warning">
        Tendaly is not an emergency service. In any emergency, contact local emergency services
        (911) immediately.
      </Callout>
    </PolicySection>

    {/* 9 */}
    <PolicySection number={9} title="Payment Security">
      <p>
        All payments are processed through Stripe Connect. Never share financial information
        or transact outside the Platform. Off-platform transactions are not protected by
        Tendaly's payment safeguards.
      </p>
    </PolicySection>

    {/* 10 */}
    <PolicySection number={10} title="Contact">
      <p>
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">support@tendaly.com</a>{' '}
        ·{' '}
        <a href="mailto:legal@tendaly.com" className="text-[#0099ff] hover:underline">legal@tendaly.com</a>
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default TrustSafetyPage;
