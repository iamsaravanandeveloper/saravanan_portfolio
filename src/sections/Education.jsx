import { GraduationCap } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section className="section" id="education">
      <Reveal>
        <SectionHeading
          index="05"
          eyebrow="EDUCATION"
          title="The academic foundation behind my professional journey."
        />
      </Reveal>

      <Reveal className="education-grid" delay={0.06}>
        {education.map((item) => (
          <article className="education-card glass-card" key={item.institution}>
            <GraduationCap size={25} />
            <span>{item.period}</span>
            <h3>{item.qualification}</h3>
            <p>{item.institution}</p>
            <strong>{item.result}</strong>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
