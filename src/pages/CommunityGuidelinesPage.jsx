import React from 'react';
import PolicyPageLayout, {
  PolicySection,
  BulletList,
  Callout,
} from '../components/PolicyPageLayout';

const CommunityGuidelinesPage = () => (
  <PolicyPageLayout
    title="Community Guidelines"
    effectiveDate="June 10, 2026"
    intro={
      <p>
        Tendaly is built on trust. These guidelines protect every member of our community -
        care seekers, providers, and the people they serve.
      </p>
    }
    contact={
      <p>Support: support@tendaly.com</p>
    }
  >
    {/* 1 */}
    <PolicySection number={1} title="Respectful Conduct">
      <BulletList items={[
        'Treat every person with dignity and respect',
        'Communicate professionally and constructively',
        'Respect cultural, religious, and personal differences',
        'Maintain appropriate professional boundaries',
      ]} />
      <Callout variant="warning">
        Harassment, intimidation, or abusive behavior will result in immediate account action.
      </Callout>
    </PolicySection>

    {/* 2 */}
    <PolicySection number={2} title="Non-Discrimination">
      <p>
        Discrimination of any kind is prohibited, including on the basis of race, color,
        national origin, religion, sex, gender identity, sexual orientation, age, disability,
        veteran status, or any other protected characteristic.
      </p>
    </PolicySection>

    {/* 3 */}
    <PolicySection number={3} title="Honest Representation">
      <p className="font-semibold text-[#061422]">Providers may not:</p>
      <BulletList items={[
        'Misrepresent qualifications, certifications, or experience',
        'Submit falsified or fraudulent documents',
        'Claim credentials they do not hold',
      ]} />
      <p className="font-semibold text-[#061422]">Care Seekers may not:</p>
      <BulletList items={[
        'Provide false information about care needs or the care environment',
        'Misrepresent the individuals who will receive services',
      ]} />
    </PolicySection>

    {/* 4 */}
    <PolicySection number={4} title="Safety">
      <BulletList items={[
        'Prioritize the safety of those in your care at all times',
        'Follow all applicable federal, state, and local laws',
        'Report dangerous or concerning situations immediately',
      ]} />
      <Callout variant="warning">
        Threats, violence, or unsafe conduct are grounds for immediate removal.
      </Callout>
    </PolicySection>

    {/* 5 */}
    <PolicySection number={5} title="Child Protection">
      <Callout variant="warning">
        Zero tolerance for child exploitation, abuse, neglect, grooming, or any sexual
        misconduct involving minors. Violations result in permanent removal and law enforcement
        referral.
      </Callout>
    </PolicySection>

    {/* 6 */}
    <PolicySection number={6} title="Elder & Vulnerable Adult Protection">
      <p>
        Abuse, neglect, exploitation, financial manipulation, or mistreatment of seniors or
        vulnerable adults is strictly prohibited and may be reported to adult protective services.
      </p>
    </PolicySection>

    {/* 7 */}
    <PolicySection number={7} title="Prohibited Activities">
      <BulletList items={[
        'Fraud, theft, or criminal activity',
        'Circumventing platform payments or soliciting off-platform transactions',
        "Sharing another person's private information without consent",
        'Using fake identities or impersonating others',
        'Uploading harmful, offensive, or illegal content',
      ]} />
    </PolicySection>

    {/* 8 */}
    <PolicySection number={8} title="Reporting">
      <p>
        Report safety concerns, suspected abuse, fraud, or harassment to{' '}
        <a href="mailto:support@tendaly.com" className="text-[#0099ff] hover:underline">
          support@tendaly.com
        </a>.{' '}
        All reports are reviewed promptly.
      </p>
    </PolicySection>

    {/* 9 */}
    <PolicySection number={9} title="Enforcement">
      <p>
        Tendaly may warn, suspend, permanently terminate, or restrict accounts, and refer
        conduct to relevant authorities, based on the nature and severity of any violation.
      </p>
    </PolicySection>
  </PolicyPageLayout>
);

export default CommunityGuidelinesPage;
