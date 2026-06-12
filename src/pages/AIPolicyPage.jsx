import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  BulletList,
  Callout,
  SubHeading,
} from '../components/PolicyPageLayout';

const AIPolicyPage = () => (
  <PolicyPageLayout
    title="AI & Automated Decision-Making Policy"
    effectiveDate="June 10, 2026"
    intro={
      <>
        <p>
          Artificial intelligence is at the core of how Tendaly works. This policy explains
          how our AI is used, what it does and does not do, and your rights as a user of an
          AI-powered platform.
        </p>
        <p className="font-bold text-[#0b5aad]">
          AI surfaces options. You make the decisions. Always.
        </p>
      </>
    }
    contact={
      <>
        <p>AI &amp; data questions: privacy@tendaly.com</p>
        <p>Account review appeals: support@tendaly.com</p>
        <p>Tendaly, Inc. 8 The Green, Suite 200 · Dover, Delaware 19901</p>
      </>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="How Tendaly Uses AI">
      <p>Tendaly's AI powers the following platform functions:</p>
      <BulletList items={[
        'Caregiver Matching - surfacing relevant providers based on care type, location, availability, and user preferences',
        'Search Ranking - ordering provider results to show the most relevant matches first',
        'Fraud Detection - identifying unusual account behavior, suspicious activity, and potential policy violations',
        'Safety Monitoring - flagging communications or activity patterns that may indicate safety concerns',
        'Platform Improvement - analyzing usage patterns to improve features and user experience',
      ]} />
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="What Our AI Uses as Inputs">
      <p>
        Tendaly's matching algorithm uses the following data points to generate recommendations:
      </p>
      <BulletList items={[
        'Care type requested (senior care, childcare, pet care, housekeeping)',
        'Location and proximity',
        'Provider availability and schedule',
        'User-defined preferences (experience level, languages, certifications)',
        'Provider ratings and review history',
        'Booking history and engagement patterns',
      ]} />
      <Callout variant="info">
        Our AI does not use - and is explicitly prohibited from using - race, color, religion,
        sex, gender identity, sexual orientation, national origin, age, disability, or any other
        protected characteristic as matching inputs.
      </Callout>
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="What Our AI Does Not Do">
      <BulletList items={[
        'Make final hiring or engagement decisions - users always choose',
        'Guarantee provider quality, compatibility, or safety',
        'Access, analyze, or store sensitive health or medical records',
        'Make decisions about account termination without human review',
        'Use your data to train third-party AI models',
        'Infer protected characteristics from behavioral data',
      ]} />
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Human Oversight">
      <p>
        Tendaly maintains human oversight over all consequential AI-driven decisions.
        This includes:
      </p>
      <BulletList items={[
        'Account suspensions and terminations - reviewed by Tendaly trust & safety staff',
        'Safety flags and incident investigations - escalated to human review teams',
        'Fraud detection outcomes - verified before enforcement action is taken',
        'Bias audits - Tendaly periodically reviews matching outcomes to identify and correct disparate impacts',
      ]} />
      <Callout variant="info">
        No account will be permanently terminated based solely on an automated decision.
      </Callout>
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Feedback Loops & Model Improvement">
      <p>
        Tendaly's AI learns from platform activity to improve over time. This includes:
      </p>
      <BulletList items={[
        'Booking completion rates and user satisfaction signals',
        'Provider ratings and review patterns',
        'Search and matching engagement data',
      ]} />
      <p>
        This data is used exclusively to improve Tendaly's own matching quality. It is not
        shared with or sold to third-party AI providers. Users may opt out of contributing
        behavioral data to model improvement by contacting{' '}
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">
          privacy@tendaly.com
        </a>.
      </p>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="AI Transparency & Explainability">
      <p>
        If you want to understand why the AI recommended a particular provider or surfaced a
        specific result, you may contact{' '}
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">
          support@tendaly.com
        </a>.{' '}
        We are committed to being able to explain, in plain language, the primary factors
        behind any AI-generated recommendation.
      </p>
    </PolicySection>

    {/* 7 */}
    <PolicySection number={7} title="Automated Decisions That Affect Your Account">
      <p>
        Tendaly's AI may flag accounts for review based on detected patterns. If automated
        monitoring results in a restriction or suspension notice, you have the right to:
      </p>
      <BulletList items={[
        'Request human review of the decision',
        'Submit additional context or evidence',
        'Appeal the outcome through our support process',
      ]} />
      <p>
        Submit appeals to{' '}
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">
          support@tendaly.com
        </a>{' '}
        with subject line <span className="font-semibold">"Account Review Request."</span>
      </p>
    </PolicySection>

    {/* 8 */}
    <PolicySection number={8} title="GDPR - Automated Decision-Making Rights">
      <p>
        If you are located in the European Economic Area, you have rights under Article 22 of
        the GDPR regarding automated decision-making, including:
      </p>
      <BulletList items={[
        'The right to obtain human review of automated decisions that significantly affect you',
        'The right to express your point of view before a decision is finalized',
        'The right to contest a decision made by automated means',
      ]} />
      <p>
        To exercise these rights, contact{' '}
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">
          privacy@tendaly.com
        </a>.
      </p>
    </PolicySection>

    {/* 9 */}
    <PolicySection number={9} title="AI Limitations Disclaimer">
      <p>
        Tendaly's AI is a tool to help you find relevant caregivers faster. It is not
        infallible. AI recommendations:
      </p>
      <BulletList items={[
        'Are based on available data and may not reflect every relevant factor',
        "Do not constitute Tendaly's endorsement of any provider",
        'Cannot account for interpersonal compatibility or real-world conduct',
        'Should be used as a starting point, not a final decision',
      ]} />
      <Callout variant="warning">
        Always review provider profiles, ratings, and conduct your own evaluation before
        booking any care service.
      </Callout>
    </PolicySection>

    {/* 10 */}
    <PolicySection number={10} title="Third-Party AI Services">
      <p>
        Tendaly may utilize third-party AI infrastructure or APIs to power platform features.
        Any third-party AI providers are bound by data processing agreements that prohibit
        them from using Tendaly user data for their own model training or commercial purposes.
      </p>
    </PolicySection>

    {/* 11 */}
    <PolicySection number={11} title="Policy Updates">
      <p>
        As AI technology and regulations evolve, this policy will be updated accordingly.
        Material changes will be communicated via email or in-app notification.
      </p>
    </PolicySection>

    {/* 12 */}
    <PolicySection number={12} title="Contact">
      <p>
        AI &amp; data questions:{' '}
        <a href="mailto:privacy@tendaly.com" className="text-[#0099ff] hover:underline">privacy@tendaly.com</a>
        <br />
        Account review appeals:{' '}
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">support@tendaly.com</a>
        <br />
        Tendaly, Inc. · 8 The Green, Suite 200 · Dover, Delaware 19901
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default AIPolicyPage;
