import {
  BriefcaseBusiness,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <Reveal>
        <SectionHeading
          index="02"
          eyebrow="EXPERIENCE"
          title="Engineering measurable impact across the application stack."
          description="Focused on backend architecture, security, API and database performance, scalability and dependable full-stack delivery."
        />
      </Reveal>

      <Reveal className="experience-shell" delay={0.06}>
        <div className="experience-top-accent" aria-hidden="true" />

        <header className="experience-header">
          <div className="experience-identity">
            <span className="experience-icon">
              <BriefcaseBusiness size={22} />
            </span>

            <div>
              <h3>{experience.role}</h3>
              <p>
                {experience.company} · {experience.employmentType}
              </p>
            </div>
          </div>

          <div className="experience-meta">
            <span>{experience.period}</span>
            <span>
              <MapPin size={14} />
              {experience.location}
            </span>
          </div>
        </header>

        <div className="experience-overview">
          <p>{experience.summary}</p>

          <div className="experience-focus-list">
            {experience.focusAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>

        <div className="achievement-grid">
          {experience.achievements.map((achievement, index) => (
            <article className="achievement-item" key={achievement.title}>
              <div className="achievement-topline">
                <span className="achievement-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="achievement-metric">
                  <strong>{achievement.metric}</strong>
                  <span>{achievement.metricLabel}</span>
                </div>
              </div>

              <h4>{achievement.title}</h4>

              <p>
                <CheckCircle2 size={16} />
                <span>{achievement.description}</span>
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
