import {
  Code2,
  Database,
  Layers3,
  SearchCheck,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { aboutPrinciples } from "../data/portfolioData";

const icons = [Code2, Database, Layers3, SearchCheck];

export default function About() {
  return (
    <section className="section" id="about">
      <Reveal>
        <SectionHeading
          index="01"
          eyebrow="ABOUT"
          title="Engineering practical solutions for real workflows."
          description="I work across application layers, with the strongest focus on backend services, business logic and data reliability."
        />
      </Reveal>

      <Reveal className="about-layout" delay={0.06}>
        <article className="about-introduction glass-card">
          <p>
            I am a Software Developer based in Chennai, Tamil Nadu. I enjoy
            understanding how a business process behaves, identifying failure
            points and converting that knowledge into clean application flows.
          </p>

          <p>
            My approach is simple: keep responsibilities clear, validate early,
            measure bottlenecks and solve issues at their actual source.
          </p>
        </article>

        <div className="about-principles">
          {aboutPrinciples.map((principle, index) => {
            const Icon = icons[index];

            return (
              <article className="principle-card" key={principle.title}>
                <span className="principle-icon">
                  <Icon size={20} />
                </span>

                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
