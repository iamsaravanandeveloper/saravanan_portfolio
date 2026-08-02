import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { currentLearning } from "../data/portfolioData";

export default function Learning() {
  return (
    <section className="section" id="learning">
      <Reveal>
        <SectionHeading
          index="04"
          eyebrow="CURRENT FOCUS"
          title="Learning deliberately, one engineering layer at a time."
        />
      </Reveal>

      <Reveal className="learning-layout" delay={0.06}>
        <div className="learning-list glass-card">
          {currentLearning.map((item, index) => (
            <div key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>

        <aside className="learning-quote">
          <span aria-hidden="true">“</span>
          <p>Build. Measure. Learn. Improve. Repeat.</p>
          <small>My approach to engineering growth</small>
        </aside>
      </Reveal>
    </section>
  );
}
