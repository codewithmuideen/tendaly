import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  BulletList,
  Callout,
} from '../components/PolicyPageLayout';

const BackgroundCheckPolicyPage = () => (
  <PolicyPageLayout
    title="Background Check & Verification Policy"
    effectiveDate="June 10, 2026"
    intro={
      <p>
        Tendaly verifies provider identities and backgrounds as part of our commitment to a
        safe marketplace. Here's exactly how it works.
      </p>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="What We Verify">
      <BulletList items={[
        'Government-issued ID verification',
        'Criminal history background check',
        'Sex offender registry screening',
        'Sanctions and watchlist screening',
        'Professional license verification (where applicable)',
        'CPR certification verification (for childcare and senior care providers)',
      ]} />
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="Screening Partner">
      <p>
        Tendaly partners with Checkr, an FCRA-compliant background screening provider. All
        checks are conducted in accordance with the Fair Credit Reporting Act and applicable
        state law.
      </p>
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="Limitations">
      <Callout variant="warning">
        Background checks reflect historical records. They do not predict future conduct or
        constitute Tendaly's endorsement of any provider. Care seekers remain responsible for
        evaluating provider suitability.
      </Callout>
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Ongoing Monitoring">
      <p>
        Tendaly may require periodic re-verification. Providers may be asked to update
        certifications, licenses, or identity documents as needed.
      </p>
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Failure to Verify">
      <p>
        Providers who cannot complete required verification may be denied access, suspended,
        or removed from the Platform.
      </p>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="False Information">
      <p>
        Submitting false or fraudulent information during verification results in immediate
        removal and may be reported to relevant authorities.
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default BackgroundCheckPolicyPage;
