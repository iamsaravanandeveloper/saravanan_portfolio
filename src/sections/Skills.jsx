import {
  Braces,
  Boxes,
  Cpu,
  Wrench,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/portfolioData";

const icons = [Braces, Boxes, Wrench, Cpu];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <Reveal>
        <SectionHeading
          index="03"
          eyebrow="SKILLS"
          title="A focused toolkit for end-to-end delivery."
          description="Technologies I actively use for building, debugging and maintaining enterprise applications."
        />
      </Reveal>

      <Reveal className="skills-grid" delay={0.06}>
        {skillGroups.map((group, index) => {
          const Icon = icons[index];

          return (
            <article className="skill-card glass-card" key={group.title}>
              <header>
                <span>
                  <Icon size={21} />
                </span>
                <h3>{group.title}</h3>
              </header>

              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
