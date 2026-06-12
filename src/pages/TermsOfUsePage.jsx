import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  Bullet,
  BulletList,
  Callout,
  SubHeading,
} from '../components/PolicyPageLayout';

const TermsOfUsePage = () => (
  <PolicyPageLayout
    title="Terms of Service"
    effectiveDate="June 10, 2026"
    intro={
      <>
        <p>
          Welcome to Tendaly - a modern, community-driven marketplace that connects care seekers
          with independent caregivers. Whether you're finding a trusted senior companion, a reliable
          childcare provider, or a pet sitter, Tendaly makes the connection. The rest is between
          you and your provider.
        </p>
        <p className="font-semibold text-[#0b5aad]">By using the Platform, you agree to these Terms.</p>
      </>
    }
    contact={
      <>
        <p>Tendaly, Inc. · 8 The Green, Suite 200 · Dover, Delaware 19901</p>
        <p>Support: support@tendaly.com · Privacy: privacy@tendaly.com · Legal: legal@tendaly.com</p>
      </>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="About Tendaly">
      <p>
        Tendaly, Inc. operates a technology marketplace that connects care seekers with independent
        care providers. Tendaly facilitates connections for:
      </p>
      <BulletList items={[
        'Senior & elder care - companionship and daily living support',
        'Childcare - babysitting, after-school care, and family support',
        'Pet care - dog walking, pet sitting, and in-home pet support',
        'Housekeeping and related non-medical support services',
      ]} />
      <Callout variant="info">
        Tendaly is a technology platform only. We do not employ caregivers, house care seekers,
        deliver care services, or supervise any service arrangement made through the Platform.
      </Callout>
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="Eligibility">
      <BulletList items={[
        'You must be at least 18 years of age to create an account',
        'All information submitted must be accurate and current',
        'You must agree to these Terms on behalf of yourself or your organization',
      ]} />
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="Account Registration">
      <p>
        You are responsible for maintaining the confidentiality of your credentials and all
        activity under your account. Keep your profile accurate and notify us promptly of any
        unauthorized access. Tendaly may suspend or terminate accounts that violate these Terms.
      </p>
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Marketplace Model & Provider Independence">
      <p>
        Tendaly is a pure marketplace. All providers are independent contractors. Nothing in
        these Terms creates an employment, partnership, agency, or joint venture relationship
        between Tendaly and any provider or care seeker.
      </p>
      <SubHeading>Providers independently control:</SubHeading>
      <BulletList items={[
        'Their rates, availability, and service offerings',
        'How, when, and where services are delivered',
        'Their own certifications, licenses, and insurance',
        'Compliance with all applicable laws',
      ]} />
      <p>
        Service agreements are formed directly between care seekers and providers. Tendaly is
        not a party to those agreements.
      </p>
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Caregiver Vetting">
      <p>
        Tendaly uses AI-powered matching combined with background checks to help surface trusted
        providers. Our process may include:
      </p>
      <BulletList items={[
        'Identity verification',
        'Criminal background checks (FCRA-compliant via Checkr)',
        'License and certification verification where applicable',
        'CPR certification verification for eligible care types',
      ]} />
      <Callout variant="warning">
        Completion of vetting does not guarantee provider suitability. Care seekers are
        responsible for evaluating providers before engaging services.
      </Callout>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="Bookings">
      <p>
        Care seekers may browse and request services through the Platform. Providers may accept
        or decline any request. Upon confirmation, a direct service agreement is formed between
        the care seeker and the provider. Tendaly is not a party to that agreement.
      </p>
    </PolicySection>

    {/* 7 */}
    <PolicySection number={7} title="Payments">
      <p>
        Payments are processed via Stripe Connect or other approved processors. By using the
        Platform, you authorize Tendaly to collect payments, deduct applicable fees, and issue
        refunds per our refund policy. Tendaly is not responsible for third-party payment
        processor failures. Providers earning above IRS thresholds will receive 1099-K forms.
      </p>
    </PolicySection>

    {/* 8 */}
    <PolicySection number={8} title="Cancellations">
      <p>
        Cancellation policies may vary by provider. Tendaly reserves the right to apply
        cancellation fees, no-show charges, or account restrictions for repeated or late
        cancellations.
      </p>
    </PolicySection>

    {/* 9 */}
    <PolicySection number={9} title="Community Standards & Prohibited Activities">
      <p>To protect our community, the following are strictly prohibited:</p>
      <BulletList items={[
        'Harassment, discrimination, or abuse of any kind',
        'Fraudulent, misleading, or false information',
        'Circumventing platform payments or soliciting off-platform transactions',
        'Uploading harmful, offensive, or illegal content',
        'Exploitation, trafficking, or abuse of minors or vulnerable adults',
        'Violations of applicable law',
      ]} />
    </PolicySection>

    {/* 10 */}
    <PolicySection number={10} title="Child & Elder Safety">
      <Callout variant="warning">
        Tendaly maintains zero tolerance for child exploitation, grooming, abuse, or neglect,
        and for elder financial exploitation or coercion. Suspected violations will be reported
        to law enforcement and protective authorities.
      </Callout>
    </PolicySection>

    {/* 11 */}
    <PolicySection number={11} title="User Content">
      <p>
        You retain ownership of content you submit. By posting, you grant Tendaly a worldwide,
        non-exclusive, royalty-free license to use, display, reproduce, and distribute that
        content solely for Platform operations.
      </p>
    </PolicySection>

    {/* 12 */}
    <PolicySection number={12} title="Intellectual Property">
      <p>
        All Platform content, software, branding, trademarks, and design are owned by
        Tendaly, Inc. or its licensors. No rights are granted beyond what is expressly
        provided here.
      </p>
    </PolicySection>

    {/* 13 */}
    <PolicySection number={13} title="Privacy, Data & AI">
      <p>
        Your use of the Platform is governed by our{' '}
        <a href="/privacy-policy" className="text-[#0099ff] hover:underline font-medium">Privacy Policy</a>{' '}
        and{' '}
        <a href="/ai-policy" className="text-[#0099ff] hover:underline font-medium">AI & Automated Decision-Making Policy</a>,
        both incorporated here by reference. Tendaly uses AI to power caregiver matching, search
        ranking, fraud detection, and platform safety. AI surfaces options - you always make the
        final decision. Your data is never sold to third parties or used to train external AI models.
      </p>
    </PolicySection>

    {/* 14 */}
    <PolicySection number={14} title="Disclaimers">
      <Callout variant="dark">
        THE PLATFORM IS PROVIDED "AS IS" AND "AS AVAILABLE." TENDALY DISCLAIMS ALL WARRANTIES
        TO THE MAXIMUM EXTENT PERMITTED BY LAW. TENDALY DOES NOT GUARANTEE provider
        availability, service quality, care outcomes, or uninterrupted platform access.
      </Callout>
    </PolicySection>

    {/* 15 */}
    <PolicySection number={15} title="Limitation of Liability">
      <Callout variant="dark">
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, TENDALY SHALL NOT BE LIABLE FOR ANY INDIRECT,
        INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM USE OF THE
        PLATFORM OR SERVICES ARRANGED THROUGH IT.
      </Callout>
    </PolicySection>

    {/* 16 */}
    <PolicySection number={16} title="Indemnification">
      <p>
        You agree to defend, indemnify, and hold harmless Tendaly, Inc. and its officers,
        directors, employees, and affiliates from claims arising from your use of the Platform,
        services arranged through it, or violations of these Terms or applicable law.
      </p>
    </PolicySection>

    {/* 17 */}
    <PolicySection number={17} title="Dispute Resolution & Arbitration">
      <p>
        Disputes shall be resolved through binding individual arbitration under Delaware law.
        You waive the right to jury trials, class actions, and representative proceedings. You
        may opt out within 30 days of first accepting these Terms by emailing{' '}
        <a href="mailto:legal@tendaly.com" className="text-[#0099ff] hover:underline">
          legal@tendaly.com
        </a>.
      </p>
    </PolicySection>

    {/* 18 */}
    <PolicySection number={18} title="Governing Law">
      <p>
        These Terms are governed by the laws of the State of Delaware, without regard to
        conflict-of-law principles.
      </p>
    </PolicySection>

    {/* 19 */}
    <PolicySection number={19} title="Changes to Terms">
      <p>
        We may update these Terms periodically. Material changes will be communicated via
        email or in-app notification. Continued use after updates constitutes acceptance.
      </p>
    </PolicySection>

    {/* 20 */}
    <PolicySection number={20} title="Contact">
      <p>
        Tendaly, Inc. · 8 The Green, Suite 200 · Dover, Delaware 19901
        <br />
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">support@tendaly.com</a>{' '}
        ·{' '}
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">privacy@tendaly.com</a>{' '}
        ·{' '}
        <a href="mailto:legal@tendaly.com" className="text-[#0099ff] hover:underline">legal@tendaly.com</a>
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default TermsOfUsePage;
