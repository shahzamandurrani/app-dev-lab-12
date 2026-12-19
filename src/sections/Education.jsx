import Section from '../components/Section.jsx';
import EducationTimeline from '../components/EducationTimeline.jsx';

export default function Education({ education }) {
  return (
    <Section id="education" eyebrow="Academic history" title="My education" tint>
      <EducationTimeline education={education} />
    </Section>
  );
}
