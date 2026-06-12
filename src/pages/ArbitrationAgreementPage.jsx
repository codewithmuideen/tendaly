import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  BulletList,
  Callout,
} from '../components/PolicyPageLayout';

const ArbitrationAgreementPage = () => (
  <PolicyPageLayout
    title="Arbitration Agreement & Class Action Waiver"
    effectiveDate="June 10, 2026"
    intro={
      <>
        <Callout variant="warning">
          <strong>This agreement affects your legal rights. Please read carefully.</strong>
        </Callout>
      </>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="Agreement to Arbitrate">
      <p>
        By using Tendaly, you agree that disputes arising from or relating to the Platform
        shall be resolved through binding individual arbitration rather than in court.
      </p>
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="Excluded Claims">
      <BulletList items={[
        'Small claims court matters where eligible',
        'Injunctive relief relating to intellectual property',
        'Emergency relief to prevent imminent harm',
      ]} />
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="Class Action Waiver">
      <p>
        All disputes must be resolved individually. You waive the right to participate in any
        class action, collective action, or representative proceeding.
      </p>
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Arbitration Procedures">
      <p>
        Arbitration will be administered by a recognized provider selected by Tendaly.
        Proceedings may be conducted remotely, by written submission, or in another agreed
        format. The arbitrator's decision is final and binding.
      </p>
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Opt-Out Right">
      <p>
        You may opt out of this agreement within 30 days of first accepting Tendaly's Terms
        by emailing{' '}
        <a href="mailto:legal@tendaly.com" className="text-[#0099ff] hover:underline">
          legal@tendaly.com
        </a>{' '}
        with subject line <span className="font-semibold">"Arbitration Opt-Out"</span> and
        your name and account email.
      </p>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="Governing Law">
      <p>
        This agreement is governed by the laws of the State of Delaware.
      </p>
    </PolicySection>

    {/* 7 */}
    <PolicySection number={7} title="Severability & Survival">
      <p>
        If any portion is found unenforceable, the remaining provisions remain in effect.
        This agreement survives account termination.
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default ArbitrationAgreementPage;
